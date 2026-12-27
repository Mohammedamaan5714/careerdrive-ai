package com.careerdrive.careerdrive_ai.learningplan.dto;

import java.time.LocalDateTime;

public record TaskResponse(
        Long id,
        String title,
        String description,
        int durationHours,
        boolean completed,
        LocalDateTime completedAt
) {}