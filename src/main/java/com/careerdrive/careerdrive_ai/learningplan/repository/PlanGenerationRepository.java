package com.careerdrive.careerdrive_ai.learningplan.repository;

import com.careerdrive.careerdrive_ai.learningplan.entity.GenerationStatus;
import com.careerdrive.careerdrive_ai.learningplan.entity.PlanGeneration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.Optional;

public interface PlanGenerationRepository extends JpaRepository<PlanGeneration, Long> {

    Optional<PlanGeneration> findByUserId(Long userId);

    // Postgres-specific: safe even if two requests race to create the first row.
    @Modifying
    @Query(value = "insert into learning_plan_generation (user_id, status) " +
            "values (:userId, 'IDLE') on conflict (user_id) do nothing", nativeQuery = true)
    void insertIfAbsent(@Param("userId") Long userId);

    // Atomic claim: only ONE caller gets 1 back. A GENERATING row older than
    // staleBefore counts as dead (crash/restart) and can be claimed again.
    @Modifying
    @Query("update PlanGeneration g set g.status = :generating, g.startedAt = :now, g.errorMessage = null " +
            "where g.userId = :userId and (g.status <> :generating or g.startedAt is null " +
            "or g.startedAt < :staleBefore)")
    int claim(@Param("userId") Long userId,
              @Param("generating") GenerationStatus generating,
              @Param("now") LocalDateTime now,
              @Param("staleBefore") LocalDateTime staleBefore);

    @Modifying
    @Query("update PlanGeneration g set g.status = :status, g.errorMessage = :message where g.userId = :userId")
    int updateStatus(@Param("userId") Long userId,
                     @Param("status") GenerationStatus status,
                     @Param("message") String message);
}