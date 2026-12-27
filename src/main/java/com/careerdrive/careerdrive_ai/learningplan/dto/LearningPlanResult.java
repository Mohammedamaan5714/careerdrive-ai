package com.careerdrive.careerdrive_ai.learningplan.dto;

import java.util.List;

// This is the shape Spring AI will deserialize the LLM response into.
// Spring AI appends JSON format instructions to our prompt automatically,
// then maps the response to this class — same as AnalysisResult in ResumeAnalysisService.
//
// The nested records mirror the JSON structure we ask the AI to produce.
public record LearningPlanResult(
        List<WeekResult> weeks
) {
    public record WeekResult(
            int weekNumber,
            String title,
            List<TaskResult> tasks
    ) {}

    public record TaskResult(
            String title,
            String description,
            int durationHours
            // We omit resourceUrl — AI hallucinates URLs, so we skip it entirely
    ) {}
}