package com.careerdrive.careerdrive_ai.resume.controller;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.resume.dto.ResumeAnalysisResponse;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeAnalysis;
import com.careerdrive.careerdrive_ai.resume.service.ResumeAnalysisService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/resumes")
public class ResumeAnalysisController {

    private final ResumeAnalysisService analysisService;
    private final com.careerdrive.careerdrive_ai.auth.repository.UserRepository userRepository;

    public ResumeAnalysisController(
            ResumeAnalysisService analysisService,
            com.careerdrive.careerdrive_ai.auth.repository.UserRepository userRepository) {
        this.analysisService = analysisService;
        this.userRepository = userRepository;
    }

    @PostMapping("/analyze")
    public ResponseEntity<ResumeAnalysisResponse> analyze(
            @AuthenticationPrincipal UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow();

        ResumeAnalysis analysis = analysisService.analyze(user);
        return ResponseEntity.ok(ResumeAnalysisResponse.fromEntity(analysis));
    }
    @GetMapping("/analysis")
    public ResponseEntity<ResumeAnalysisResponse> getLatestAnalysis(
            @AuthenticationPrincipal UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow();

        // Fetch latest analysis from DB (service method shown below)
        Optional<ResumeAnalysis> analysisOpt = analysisService.getLatestAnalysisForUser(user);

        return analysisOpt
                .map(analysis -> ResponseEntity.ok(ResumeAnalysisResponse.fromEntity(analysis)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}