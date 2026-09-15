package com.careerdrive.careerdrive_ai.profile.entity;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.List;


@Entity
@Table(name="user_profile")
@Getter
@Setter
public class UserProfile {


    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false,unique = true)
    private User user;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String experienceLevel;
    private Integer graduationYear ;
    private String targetRole;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "target_companies", columnDefinition = "jsonb")
    List<String> targetCompanies;
    @UpdateTimestamp
    private LocalDateTime updateAt;
    @CreationTimestamp
    private LocalDateTime createdAt;


}
