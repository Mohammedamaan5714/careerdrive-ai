package com.careerdrive.careerdrive_ai.resume.dto;

import java.util.List;

public record AnalysisResult(
        Integer atsScore,
        String targetRole,
        String summary,
        List<String> coreCapabilities,
        List<String> criticalSkillGaps,
        List<String> acquiredSkills,
        List<String> skillsToDevelop
) {}