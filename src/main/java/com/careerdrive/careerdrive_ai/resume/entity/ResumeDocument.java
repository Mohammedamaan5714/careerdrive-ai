package com.careerdrive.careerdrive_ai.resume.entity;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Getter
@Setter
@Entity
@Table(name="resume_documents")
public class ResumeDocument {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false,unique = true)
    private User user;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String storagePath;
    private String originalFileName;
    private String contentType;
    private long fileSize;
    @UpdateTimestamp
    private LocalDateTime uploadedAt;


}
