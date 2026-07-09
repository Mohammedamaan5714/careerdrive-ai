package com.careerdrive.careerdrive_ai.resume.dto;

import com.careerdrive.careerdrive_ai.resume.entity.ResumeDocument;

import java.time.LocalDateTime;

public record ResumeResponse(
        Long id,
        String originalFileName,
        String contentType,
        long fileSize,
        LocalDateTime uploadedAt
) {
    public static ResumeResponse fromEntity(ResumeDocument resumeDocument) {
        return new ResumeResponse(
                resumeDocument.getId(),
                resumeDocument.getOriginalFileName(),
                resumeDocument.getContentType(),
                resumeDocument.getFileSize(),
                resumeDocument.getUploadedAt()
        );
    }
}