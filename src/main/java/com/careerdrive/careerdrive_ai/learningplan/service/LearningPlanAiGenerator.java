package com.careerdrive.careerdrive_ai.learningplan.service;

import com.careerdrive.careerdrive_ai.learningplan.dto.LearningPlanResult;
import com.careerdrive.careerdrive_ai.learningplan.exception.AiGenerationException;
import com.careerdrive.careerdrive_ai.profile.entity.UserProfile;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeAnalysis;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Component;

@Slf4j
@Component
public class LearningPlanAiGenerator {

    private static final int MAX_ATTEMPTS = 2;

    private static final String SYSTEM_PROMPT = """
            You are an expert career coach creating a personalized learning roadmap.
            Respond with JSON only. Keep every task title under 8 words and every
            description to one sentence (max 20 words) so the response stays compact.
            """;

    private final ChatClient chatClient;

    public LearningPlanAiGenerator(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public LearningPlanResult generate(UserProfile profile, ResumeAnalysis analysis) {
        RuntimeException lastException = null;

        for (int attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
            try {
                LearningPlanResult result = chatClient.prompt()
                        .system(SYSTEM_PROMPT)
                        .user(buildUserPrompt(profile, analysis))
                        .call()
                        .entity(LearningPlanResult.class);

                validate(result);
                return result;

            } catch (RuntimeException ex) {
                lastException = ex;
                log.warn("Learning plan AI attempt {}/{} failed: {}",
                        attempt, MAX_ATTEMPTS, ex.getMessage());
            }
        }

        throw new AiGenerationException(
                "Plan generation is unavailable right now. Please try again.", lastException);
    }

    private String buildUserPrompt(UserProfile profile, ResumeAnalysis analysis) {
        return """
                Create a 6-week learning plan for a %s targeting: %s
                Companies: %s
                Critical skill gaps to close: %s
                Skills to develop: %s

                Generate exactly 6 weeks with 3 tasks each (18 tasks total).
                Each week needs: weekNumber (1-6) and a short title.
                Each task needs: title, description, durationHours (integer 1-12).
                Prioritize critical gaps in weeks 1-2; progress from fundamentals
                to applied practice by weeks 5-6.
                """.formatted(
                profile.getExperienceLevel(),
                profile.getTargetRole(),
                profile.getTargetCompanies(),
                analysis.getCriticalSkillGaps(),
                analysis.getSkillsToDevelop());
    }

    // Validation failures throw inside the retry loop, so a bad response triggers a retry.
    private void validate(LearningPlanResult result) {
        if (result == null || result.weeks() == null || result.weeks().isEmpty()) {
            throw new IllegalStateException("AI returned an empty plan");
        }
        for (LearningPlanResult.WeekResult week : result.weeks()) {
            if (week.tasks() == null || week.tasks().isEmpty()) {
                throw new IllegalStateException("AI returned a week without tasks");
            }
        }
    }
}