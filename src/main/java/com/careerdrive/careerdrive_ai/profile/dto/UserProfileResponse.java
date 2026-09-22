package com.careerdrive.careerdrive_ai.profile.dto;

import com.careerdrive.careerdrive_ai.profile.entity.UserProfile;

import java.time.LocalDateTime;
import java.util.List;

public record UserProfileResponse(
        Long id,
        String experienceLevel,
        Integer graduationYear,
        String targetRole,
        List<String> targetCompanies,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
    public static UserProfileResponse fromEntity(UserProfile profile) {
        return new UserProfileResponse(
                profile.getId(),
                profile.getExperienceLevel(),
                profile.getGraduationYear(),
                profile.getTargetRole(),
                profile.getTargetCompanies(),
                profile.getCreatedAt(),
                profile.getUpdateAt()
        );
    }
}