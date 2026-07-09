package com.careerdrive.careerdrive_ai.resume.service;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.common.storage.FileStorageService;
import com.careerdrive.careerdrive_ai.common.storage.StoredFile;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeDocument;
import com.careerdrive.careerdrive_ai.resume.exception.FileTooLargeException;
import com.careerdrive.careerdrive_ai.resume.exception.InvalidFileTypeException;
import com.careerdrive.careerdrive_ai.resume.repository.ResumeRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

@Service
public class ResumeService {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    private static final List<String> ALLOWED_CONTENT_TYPES = List.of(
            "application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );

    private final FileStorageService fileStorageService;
    private final ResumeRepository resumeRepository;

    public ResumeService(FileStorageService fileStorageService, ResumeRepository resumeRepository) {
        this.fileStorageService = fileStorageService;
        this.resumeRepository = resumeRepository;
    }

    public ResumeDocument uploadResume(MultipartFile file, User user) {
        validateFile(file);

        Optional<ResumeDocument> existing = resumeRepository.findByUserId(user.getId());

        ResumeDocument resumeDocument = existing.orElseGet(ResumeDocument::new);

        if (existing.isPresent()) {
            fileStorageService.delete(existing.get().getStoragePath());
        }

        StoredFile storedFile = fileStorageService.store(file, "resumes/" + user.getId());

        resumeDocument.setUser(user);
        resumeDocument.setStoragePath(storedFile.storagePath());
        resumeDocument.setOriginalFileName(storedFile.originalFilename());
        resumeDocument.setContentType(file.getContentType());
        resumeDocument.setFileSize(file.getSize());

        return resumeRepository.save(resumeDocument);
    }

    private void validateFile(MultipartFile file) {
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new FileTooLargeException("File exceeds maximum size of 5MB: " + file.getSize() + " bytes");
        }

        if (!ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new InvalidFileTypeException("Invalid file type: " + file.getContentType());
        }
    }
}