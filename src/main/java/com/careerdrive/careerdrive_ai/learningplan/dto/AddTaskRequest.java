package com.careerdrive.careerdrive_ai.learningplan.dto;

public record AddTaskRequest(
        String title,
        String description,
        int durationHours
) {}