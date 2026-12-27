package com.careerdrive.careerdrive_ai.learningplan.entity;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

// One learning plan per user.
// Holds the weeks, which hold the tasks.
// When deleted (on regenerate), cascade removes all weeks and tasks automatically.
@Setter
@Getter
@Entity
@Table(name = "learning_plans")
public class LearningPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // One-to-one with user — each user has at most one active plan
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", unique = true, nullable = false)
    private User user;

    @Column(name = "target_role")
    private String targetRole;

    // CascadeType.ALL = any operation on LearningPlan (persist, delete, merge)
    // cascades to its weeks automatically.
    // orphanRemoval = true = if a week is removed from this list, delete it from DB.
    @OneToMany(mappedBy = "plan", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("weekNumber ASC")
    private List<LearningWeek> weeks = new ArrayList<>();

    @Column(name = "generated_at")
    private LocalDateTime generatedAt;

    // ─── Getters & Setters ────────────────────────────────────────────────


}