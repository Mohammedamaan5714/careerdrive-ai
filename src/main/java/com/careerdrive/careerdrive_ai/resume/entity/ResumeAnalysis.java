package com.careerdrive.careerdrive_ai.resume.entity;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.type.SqlTypes;


import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name="resume_analysis")
@Getter
@Setter
public class ResumeAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private Integer atsScore;
    private String targetRole;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "core_capabilities", columnDefinition = "jsonb")
    private List<String> coreCapabilities;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "critical_skill_gaps", columnDefinition = "jsonb")
    private List<String> criticalSkillGaps;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "acquired_skills", columnDefinition = "jsonb")
    private List<String> acquiredSkills;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "skills_to_develop", columnDefinition = "jsonb")
    private List<String> skillsToDevelop;

    // Automatically updates the timestamp every time the row is re-analyzed/replaced
    @UpdateTimestamp
    @Column(name = "analyzed_at")
    private LocalDateTime analyzedAt;


}
