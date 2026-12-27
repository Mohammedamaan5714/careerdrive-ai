package com.careerdrive.careerdrive_ai.learningplan.service;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.learningplan.dto.*;
import com.careerdrive.careerdrive_ai.learningplan.entity.GenerationStatus;
import com.careerdrive.careerdrive_ai.learningplan.entity.LearningPlan;
import com.careerdrive.careerdrive_ai.learningplan.entity.LearningTask;
import com.careerdrive.careerdrive_ai.learningplan.entity.LearningWeek;
import com.careerdrive.careerdrive_ai.learningplan.exception.AiGenerationException;
import com.careerdrive.careerdrive_ai.learningplan.exception.GenerationInProgressException;
import com.careerdrive.careerdrive_ai.learningplan.exception.PlanPrerequisiteException;
import com.careerdrive.careerdrive_ai.learningplan.exception.TaskNotFoundException;
import com.careerdrive.careerdrive_ai.learningplan.repository.LearningPlanRepository;
import com.careerdrive.careerdrive_ai.learningplan.repository.LearningTaskRepository;
import com.careerdrive.careerdrive_ai.profile.entity.UserProfile;
import com.careerdrive.careerdrive_ai.profile.repository.UserProfileRepository;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeAnalysis;
import com.careerdrive.careerdrive_ai.resume.repository.ResumeAnalysisRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionTemplate;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ExecutorService;
import java.util.stream.Collectors;

@Slf4j
@Service
public class LearningPlanService {

    private static final int MAX_TEXT_LENGTH = 255;
    private static final int MIN_TASK_HOURS = 1;
    private static final int MAX_TASK_HOURS = 12;
    private static final double HOURS_PER_WEEK = 30.0;
    private static final String GENERIC_FAILURE = "Plan generation failed. Please try again.";

    private final LearningPlanRepository planRepository;
    private final LearningTaskRepository taskRepository;
    private final UserProfileRepository profileRepository;
    private final ResumeAnalysisRepository analysisRepository;
    private final LearningPlanAiGenerator aiGenerator;
    private final PlanGenerationTracker tracker;
    private final TransactionTemplate transactionTemplate;
    private final ExecutorService executor;

    public LearningPlanService(
            LearningPlanRepository planRepository,
            LearningTaskRepository taskRepository,
            UserProfileRepository profileRepository,
            ResumeAnalysisRepository analysisRepository,
            LearningPlanAiGenerator aiGenerator,
            PlanGenerationTracker tracker,
            TransactionTemplate transactionTemplate,
            @Qualifier("planGenerationExecutor") ExecutorService executor) {
        this.planRepository = planRepository;
        this.taskRepository = taskRepository;
        this.profileRepository = profileRepository;
        this.analysisRepository = analysisRepository;
        this.aiGenerator = aiGenerator;
        this.tracker = tracker;
        this.transactionTemplate = transactionTemplate;
        this.executor = executor;
    }

    // ─── Start generation (async) ─────────────────────────────────────────────
    // POST /api/learning-plan/generate  → 202 Accepted
    // Claims the per-user slot atomically, then runs the AI work in the background.
    public GenerationStatusResponse startGeneration(User user) {

        UserProfile profile = profileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new PlanPrerequisiteException(
                        "Complete your profile before generating a learning plan."));

        ResumeAnalysis analysis = analysisRepository.findByUserId(user.getId())
                .orElseThrow(() -> new PlanPrerequisiteException(
                        "Run resume analysis before generating a learning plan."));

        if (!tracker.tryStart(user.getId())) {
            throw new GenerationInProgressException("A plan is already being generated.");
        }

        try {
            executor.execute(() -> runGeneration(user, profile, analysis));
        } catch (RuntimeException e) {
            tracker.markFailed(user.getId(), GENERIC_FAILURE);
            throw new AiGenerationException(GENERIC_FAILURE, e);
        }

        return new GenerationStatusResponse(GenerationStatus.GENERATING, null);
    }

    public GenerationStatusResponse getGenerationStatus(User user) {
        return tracker.currentStatus(user.getId());
    }

    // Runs on a background thread. Never throws: every outcome ends in IDLE or FAILED.
    private void runGeneration(User user, UserProfile profile, ResumeAnalysis analysis) {
        try {
            // AI call outside any DB transaction (no connection held while waiting)
            LearningPlanResult result = aiGenerator.generate(profile, analysis);

            // Replace old plan + mark IDLE atomically: when the client sees IDLE, the new plan is saved.
            transactionTemplate.executeWithoutResult(status -> {
                planRepository.findByUserId(user.getId())
                        .ifPresent(existing -> {
                            planRepository.delete(existing);
                            planRepository.flush();
                        });
                planRepository.save(buildPlan(user, profile, result));
                tracker.markIdle(user.getId());
            });
        } catch (Exception ex) {
            log.error("Learning plan generation failed for user {}", user.getId(), ex);
            String message = ex instanceof AiGenerationException ? ex.getMessage() : GENERIC_FAILURE;
            try {
                tracker.markFailed(user.getId(), message);
            } catch (Exception inner) {
                log.error("Could not mark generation as failed for user {}", user.getId(), inner);
            }
        }
    }

    // The AI supplies content; this code supplies structure (week numbers) and sanitizes text.
    private LearningPlan buildPlan(User user, UserProfile profile, LearningPlanResult result) {
        LearningPlan plan = new LearningPlan();
        plan.setUser(user);
        plan.setTargetRole(profile.getTargetRole());
        plan.setGeneratedAt(LocalDateTime.now());

        List<LearningPlanResult.WeekResult> weekResults = result.weeks();
        for (int i = 0; i < weekResults.size(); i++) {
            LearningPlanResult.WeekResult weekResult = weekResults.get(i);

            LearningWeek week = new LearningWeek();
            week.setPlan(plan);
            week.setWeekNumber(i + 1);
            week.setTitle(truncate(weekResult.title(), MAX_TEXT_LENGTH));

            for (LearningPlanResult.TaskResult taskResult : weekResult.tasks()) {
                LearningTask task = new LearningTask();
                task.setWeek(week);
                task.setTitle(truncate(taskResult.title(), MAX_TEXT_LENGTH));
                task.setDescription(truncate(taskResult.description(), MAX_TEXT_LENGTH));
                task.setDurationHours(
                        Math.max(MIN_TASK_HOURS, Math.min(MAX_TASK_HOURS, taskResult.durationHours())));
                task.setCreatedAt(LocalDateTime.now());

                week.getTasks().add(task);
            }
            plan.getWeeks().add(week);
        }
        return plan;
    }

    // ─── Get Plan ─────────────────────────────────────────────────────────────
    @Transactional(readOnly = true)
    public Optional<LearningPlanResponse> findPlan(User user) {
        return planRepository.findByUserId(user.getId())
                .map(plan -> {
                    plan.getWeeks().forEach(week -> week.getTasks().size()); // init lazy collections
                    return toResponse(plan);
                });
    }

    // ─── Toggle Task Complete ─────────────────────────────────────────────────
    @Transactional
    public TaskResponse toggleTask(Long taskId, User user) {
        ensureNotGenerating(user);

        LearningTask task = taskRepository
                .findByIdAndWeek_Plan_UserId(taskId, user.getId())
                .orElseThrow(() -> new TaskNotFoundException("Task not found."));

        boolean newState = !task.isCompleted();
        task.setCompleted(newState);
        task.setCompletedAt(newState ? LocalDateTime.now() : null);

        return toTaskResponse(taskRepository.save(task));
    }

    // ─── Delete Task ──────────────────────────────────────────────────────────
    @Transactional
    public void deleteTask(Long taskId, User user) {
        ensureNotGenerating(user);

        LearningTask task = taskRepository
                .findByIdAndWeek_Plan_UserId(taskId, user.getId())
                .orElseThrow(() -> new TaskNotFoundException("Task not found."));

        taskRepository.delete(task);
    }

    private void ensureNotGenerating(User user) {
        if (tracker.isGenerating(user.getId())) {
            throw new GenerationInProgressException("Your plan is being regenerated. Please wait.");
        }
    }

    // ─── Mapping helpers ──────────────────────────────────────────────────────

    private LearningPlanResponse toResponse(LearningPlan plan) {
        List<WeekResponse> weeks = plan.getWeeks().stream()
                .map(this::toWeekResponse)
                .collect(Collectors.toList());

        int totalTasks = weeks.stream().mapToInt(WeekResponse::totalTasks).sum();
        int completedTasks = weeks.stream().mapToInt(WeekResponse::completedTasks).sum();
        int totalHours = weeks.stream()
                .flatMap(w -> w.tasks().stream())
                .mapToInt(TaskResponse::durationHours).sum();
        int completedHours = weeks.stream()
                .flatMap(w -> w.tasks().stream())
                .filter(TaskResponse::completed)
                .mapToInt(TaskResponse::durationHours).sum();

        int currentWeek = weeks.stream()
                .filter(w -> w.completedTasks() < w.totalTasks())
                .mapToInt(WeekResponse::weekNumber)
                .findFirst()
                .orElse(plan.getWeeks().size());

        int remainingHours = totalHours - completedHours;
        int weeksRemaining = (int) Math.ceil(remainingHours / HOURS_PER_WEEK);
        LocalDate estimated = LocalDate.now().plusWeeks(weeksRemaining);

        return new LearningPlanResponse(
                plan.getId(),
                plan.getTargetRole(),
                plan.getGeneratedAt(),
                weeks,
                totalTasks,
                completedTasks,
                totalHours,
                completedHours,
                plan.getWeeks().size(),
                currentWeek,
                estimated
        );
    }

    private WeekResponse toWeekResponse(LearningWeek week) {
        List<TaskResponse> tasks = week.getTasks().stream()
                .map(this::toTaskResponse)
                .collect(Collectors.toList());

        int completed = (int) tasks.stream().filter(TaskResponse::completed).count();

        return new WeekResponse(
                week.getId(),
                week.getWeekNumber(),
                week.getTitle(),
                tasks,
                completed,
                tasks.size()
        );
    }

    private TaskResponse toTaskResponse(LearningTask task) {
        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getDurationHours(),
                task.isCompleted(),
                task.getCompletedAt()
        );
    }

    private static String truncate(String text, int max) {
        if (text == null) return null;
        return text.length() <= max ? text : text.substring(0, max);
    }
}