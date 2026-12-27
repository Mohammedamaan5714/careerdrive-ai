package com.careerdrive.careerdrive_ai.resume.repository;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeAnalysis;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ResumeAnalysisRepository  extends JpaRepository<ResumeAnalysis, Long> {
    Optional<ResumeAnalysis> findByUserId(Long userId);

    Optional<ResumeAnalysis> findTopByUserOrderByAnalyzedAtDesc(User user);
}
