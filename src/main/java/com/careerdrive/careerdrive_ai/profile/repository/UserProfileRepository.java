package com.careerdrive.careerdrive_ai.profile.repository;

import com.careerdrive.careerdrive_ai.profile.entity.UserProfile;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserProfileRepository  extends JpaRepository<UserProfile, Long> {
    Optional<UserProfile> findByUserId(Long userId);
}
