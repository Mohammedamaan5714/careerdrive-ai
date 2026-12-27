package com.careerdrive.careerdrive_ai.learningplan.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
@Getter
@Setter
@Entity
@Table(name = "learning_tasks")
public class LearningTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Many tasks belong to one week
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "week_id", nullable = false)
    private LearningWeek week;

    private String title;       // e.g. "Deep Dive into Maven for Java Projects"
    private String description; // e.g. "Understand Maven lifecycle, dependencies..."

    @Column(name = "duration_hours")
    private int durationHours;  // e.g. 5

    // null means no specific resource — frontend shows "Watch Tutorial" as a generic button
    @Column(name = "resource_url")
    private String resourceUrl;

    @Column(name = "is_completed")
    private boolean completed = false;

    // Set when completed, cleared when un-completed
    @Column(name = "completed_at")
    private LocalDateTime completedAt;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    // ─── Getters & Setters ────────────────────────────────────────────────


}