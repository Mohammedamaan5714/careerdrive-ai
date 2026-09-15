package com.careerdrive.careerdrive_ai.resume.service;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.profile.entity.UserProfile;
import com.careerdrive.careerdrive_ai.profile.repository.UserProfileRepository;
import com.careerdrive.careerdrive_ai.resume.dto.AnalysisResult;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeAnalysis;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeDocument;
import com.careerdrive.careerdrive_ai.resume.exception.TextExtractionException;
import com.careerdrive.careerdrive_ai.resume.repository.ResumeAnalysisRepository;
import com.careerdrive.careerdrive_ai.resume.repository.ResumeRepository;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class ResumeAnalysisService {

    private final ResumeRepository resumeRepository;
    private final ResumeAnalysisRepository resumeAnalysisRepository;
    private final UserProfileRepository userProfileRepository;
    private final ResumeTextExtractionService extractionService;
    private final ChatClient chatClient;

    public ResumeAnalysisService(
            ResumeRepository resumeRepository,
            ResumeAnalysisRepository resumeAnalysisRepository,
            UserProfileRepository userProfileRepository,
            ResumeTextExtractionService extractionService,
            ChatClient.Builder chatClientBuilder) {
        this.resumeRepository = resumeRepository;
        this.resumeAnalysisRepository = resumeAnalysisRepository;
        this.userProfileRepository = userProfileRepository;
        this.extractionService = extractionService;
        // ChatClient.Builder is auto-configured by Spring AI
        // We build it once here and reuse it
        this.chatClient = chatClientBuilder.build();
    }

    public ResumeAnalysis analyze(User user) {

        // Step 1 — guard: resume must exist
        ResumeDocument resume = resumeRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalStateException(
                        "No resume found. Please upload a resume before running analysis."));

        // Step 2 — guard: profile must exist (we need targetRole)
        UserProfile profile = userProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalStateException(
                        "No profile found. Please complete your profile before running analysis."));

        // Step 3 — extract text from the stored file
        String resumeText = extractionService.extractText(resume);

        // Step 4 — call LLM with structured output
        // Spring AI automatically appends JSON format instructions to the prompt
        // and deserializes the response into AnalysisResult
        AnalysisResult result = chatClient.prompt()
                .system("""
                        You are an expert career coach and ATS resume analyzer.
                        Analyze the resume and return a structured JSON response.
                        Be specific, honest, and actionable.
                        """)
                .user("""
                        Analyze this resume for a candidate targeting the role of: %s
                        Target companies: %s
                        
                        Resume:
                        %s
                        """.formatted(
                        profile.getTargetRole(),
                        profile.getTargetCompanies(),
                        resumeText))
                .call()
                .entity(AnalysisResult.class); // Spring AI handles JSON parsing

        // Step 5 — save or replace existing analysis
        ResumeAnalysis analysis = resumeAnalysisRepository
                .findByUserId(user.getId())
                .orElseGet(ResumeAnalysis::new);

        analysis.setUser(user);
        analysis.setAtsScore(result.atsScore());
        analysis.setTargetRole(result.targetRole());
        analysis.setSummary(result.summary());
        analysis.setCoreCapabilities(result.coreCapabilities());
        analysis.setCriticalSkillGaps(result.criticalSkillGaps());
        analysis.setAcquiredSkills(result.acquiredSkills());
        analysis.setSkillsToDevelop(result.skillsToDevelop());

        return resumeAnalysisRepository.save(analysis);
    }
}