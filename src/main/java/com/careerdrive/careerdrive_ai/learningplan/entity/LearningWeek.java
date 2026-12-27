package com.careerdrive.careerdrive_ai.learningplan.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "learning_weeks")
public class LearningWeek {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Many weeks belong to one plan
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plan_id", nullable = false)
    private LearningPlan plan;

    @Column(name = "week_number")
    private int weekNumber;   // 1, 2, 3, ... 6

    private String title;     // e.g. "Mastering Java Build Automation"

    // Same cascade pattern — deleting a week deletes its tasks
    @OneToMany(mappedBy = "week", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("id ASC")
    private List<LearningTask> tasks = new ArrayList<>();

    // ─── Getters & Setters ────────────────────────────────────────────────

    public Long getId() { return id; }

    public LearningPlan getPlan() { return plan; }
    public void setPlan(LearningPlan plan) { this.plan = plan; }

    public int getWeekNumber() { return weekNumber; }
    public void setWeekNumber(int weekNumber) { this.weekNumber = weekNumber; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public List<LearningTask> getTasks() { return tasks; }
    public void setTasks(List<LearningTask> tasks) { this.tasks = tasks; }
}