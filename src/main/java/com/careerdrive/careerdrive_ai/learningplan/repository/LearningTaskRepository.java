package com.careerdrive.careerdrive_ai.learningplan.repository;

import com.careerdrive.careerdrive_ai.learningplan.entity.LearningTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LearningTaskRepository extends JpaRepository<LearningTask, Long> {

    // This query traverses: task → week → plan → user
    // The underscore syntax explicitly tells Spring Data JPA to traverse the path:
    // week.plan.user.id
    //
    // Why this instead of just findById?
    // Security: prevents user A from completing/deleting user B's tasks
    // by just knowing a task ID. We verify ownership in the same query.
    Optional<LearningTask> findByIdAndWeek_Plan_UserId(Long taskId, Long userId);
}