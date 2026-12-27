package com.careerdrive.careerdrive_ai.learningplan.repository;

import com.careerdrive.careerdrive_ai.learningplan.entity.LearningPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface LearningPlanRepository extends JpaRepository<LearningPlan, Long> {

    Optional<LearningPlan> findByUserId(Long userId);
}