package com.careerdrive.careerdrive_ai.resume.dto;

import com.careerdrive.careerdrive_ai.resume.entity.ResumeAnalysis;
import java.time.LocalDateTime;
import java.util.List;

public record ResumeAnalysisResponse(
        Integer atsScore,
        String targetRole,
        String summary,
        List<String> coreCapabilities,
        List<String> criticalSkillGaps,
        List<String> acquiredSkills,
        List<String> skillsToDevelop,
        LocalDateTime analyzedAt
) {
    public static ResumeAnalysisResponse fromEntity(ResumeAnalysis analysis) {
        return new ResumeAnalysisResponse(
                analysis.getAtsScore(),
                analysis.getTargetRole(),
                analysis.getSummary(),
                analysis.getCoreCapabilities(),
                analysis.getCriticalSkillGaps(),
                analysis.getAcquiredSkills(),
                analysis.getSkillsToDevelop(),
                analysis.getAnalyzedAt()
        );
    }
}