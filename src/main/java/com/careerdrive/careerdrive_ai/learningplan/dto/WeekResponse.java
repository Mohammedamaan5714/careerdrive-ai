package com.careerdrive.careerdrive_ai.learningplan.dto;

import java.util.List;

public record WeekResponse(
        Long id,
        int weekNumber,
        String title,
        List<TaskResponse> tasks,
        int completedTasks,   // pre-calculated in service — frontend doesn't need to count
        int totalTasks
) {}