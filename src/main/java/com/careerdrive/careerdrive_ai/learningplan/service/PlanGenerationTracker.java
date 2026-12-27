package com.careerdrive.careerdrive_ai.learningplan.service;

import com.careerdrive.careerdrive_ai.learningplan.dto.GenerationStatusResponse;
import com.careerdrive.careerdrive_ai.learningplan.entity.GenerationStatus;
import com.careerdrive.careerdrive_ai.learningplan.entity.PlanGeneration;
import com.careerdrive.careerdrive_ai.learningplan.repository.PlanGenerationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;

// Owns the per-user "is a plan being generated?" state (stored in the DB).
@Service
public class PlanGenerationTracker {

    private static final Duration STALE_AFTER = Duration.ofMinutes(5);

    private final PlanGenerationRepository repository;

    public PlanGenerationTracker(PlanGenerationRepository repository) {
        this.repository = repository;
    }

    /** @return true if this caller won the slot; false if generation is already running. */
    @Transactional
    public boolean tryStart(Long userId) {
        repository.insertIfAbsent(userId);
        LocalDateTime now = LocalDateTime.now();
        return repository.claim(userId, GenerationStatus.GENERATING, now, now.minus(STALE_AFTER)) == 1;
    }

    @Transactional
    public void markIdle(Long userId) {
        repository.updateStatus(userId, GenerationStatus.IDLE, null);
    }

    @Transactional
    public void markFailed(Long userId, String message) {
        repository.updateStatus(userId, GenerationStatus.FAILED, message);
    }

    @Transactional(readOnly = true)
    public GenerationStatusResponse currentStatus(Long userId) {
        return repository.findByUserId(userId)
                .map(g -> {
                    if (g.getStatus() == GenerationStatus.GENERATING && isStale(g)) {
                        return new GenerationStatusResponse(GenerationStatus.FAILED,
                                "Generation timed out. Please try again.");
                    }
                    return new GenerationStatusResponse(g.getStatus(), g.getErrorMessage());
                })
                .orElse(new GenerationStatusResponse(GenerationStatus.IDLE, null));
    }

    public boolean isGenerating(Long userId) {
        return currentStatus(userId).status() == GenerationStatus.GENERATING;
    }

    private boolean isStale(PlanGeneration g) {
        return g.getStartedAt() == null
                || g.getStartedAt().isBefore(LocalDateTime.now().minus(STALE_AFTER));
    }
}