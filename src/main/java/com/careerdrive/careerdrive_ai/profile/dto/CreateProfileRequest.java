package com.careerdrive.careerdrive_ai.profile.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record CreateProfileRequest(
        @NotBlank String experienceLevel,
        @NotNull Integer graduationYear,
        @NotBlank String targetRole,
        List<String> targetCompanies

) {
}
