package com.careerdrive.careerdrive_ai.learningplan.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record LearningPlanResponse(
        Long id,
        String targetRole,
        LocalDateTime generatedAt,
        List<WeekResponse> weeks,
        int totalTasks,
        int completedTasks,
        int totalHours,
        int completedHours,
        int totalWeeks,
        int currentWeek,            // first week index that still has incomplete tasks
        LocalDate estimatedCompletion  // today + (remainingHours / 30h per week)
) {}