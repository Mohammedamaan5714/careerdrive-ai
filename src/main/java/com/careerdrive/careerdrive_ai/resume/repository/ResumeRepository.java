package com.careerdrive.careerdrive_ai.resume.repository;

import com.careerdrive.careerdrive_ai.resume.entity.ResumeDocument;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ResumeRepository extends JpaRepository<ResumeDocument, Long> {
    Optional<ResumeDocument> findByUserId(Long userId);
}