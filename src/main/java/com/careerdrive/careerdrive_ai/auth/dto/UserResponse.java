package com.careerdrive.careerdrive_ai.auth.dto;

import com.careerdrive.careerdrive_ai.auth.entity.User;

public record UserResponse(
        Long id,
        String email,
        String name,
        String role
) {
    public static UserResponse fromUser(User user) {
        return new UserResponse(
                user.getId(),
                user.getEmail(),
                user.getName(),
                user.getRole().name()//if you ever refactor Role internally, this DTO's contract doesn't change. .name() converts the enum constant to its string form ("USER", "ADMIN").
        );
    }
}