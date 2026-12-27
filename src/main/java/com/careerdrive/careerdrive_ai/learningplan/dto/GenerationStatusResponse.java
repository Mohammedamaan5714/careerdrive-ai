package com.careerdrive.careerdrive_ai.learningplan.dto;

import com.careerdrive.careerdrive_ai.learningplan.entity.GenerationStatus;

public record GenerationStatusResponse(GenerationStatus status, String message) {}