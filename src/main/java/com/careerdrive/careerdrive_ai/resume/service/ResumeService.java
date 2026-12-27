package com.careerdrive.careerdrive_ai.resume.service;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.common.storage.FileStorageService;
import com.careerdrive.careerdrive_ai.common.storage.StoredFile;
import com.careerdrive.careerdrive_ai.resume.dto.ResumeFile;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeDocument;
import com.careerdrive.careerdrive_ai.resume.exception.FileTooLargeException;
import com.careerdrive.careerdrive_ai.resume.exception.InvalidFileTypeException;
import com.careerdrive.careerdrive_ai.resume.exception.ResumeNotFoundException;
import com.careerdrive.careerdrive_ai.resume.repository.ResumeRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.Arrays;
import java.util.List;

@Slf4j
@Service
public class ResumeService {

    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
    private static final String PDF_TYPE = "application/pdf";
    private static final String DOCX_TYPE =
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    private static final List<String> ALLOWED_CONTENT_TYPES = List.of(PDF_TYPE, DOCX_TYPE);

    private static final byte[] PDF_MAGIC = {0x25, 0x50, 0x44, 0x46, 0x2D}; // "%PDF-"
    private static final byte[] ZIP_MAGIC = {0x50, 0x4B, 0x03, 0x04};       // "PK.." (DOCX is a zip)

    private final FileStorageService fileStorageService;
    private final ResumeRepository resumeRepository;

    public ResumeService(FileStorageService fileStorageService, ResumeRepository resumeRepository) {
        this.fileStorageService = fileStorageService;
        this.resumeRepository = resumeRepository;
    }

    public ResumeDocument uploadResume(MultipartFile file, User user) {
        validateFile(file);

        ResumeDocument resume = resumeRepository.findByUserId(user.getId())
                .orElseGet(ResumeDocument::new);
        String oldKey = resume.getStorageKey(); // null for first upload

        StoredFile stored = fileStorageService.store(file, "resumes/" + user.getId());

        resume.setUser(user);
        resume.setStorageKey(stored.storageKey());
        resume.setOriginalFileName(stored.originalFilename());
        resume.setContentType(file.getContentType());
        resume.setFileSize(file.getSize());

        ResumeDocument saved;
        try {
            saved = resumeRepository.save(resume);
        } catch (RuntimeException e) {
            fileStorageService.delete(stored.storageKey()); // don't leave an orphan
            throw e;
        }

        if (oldKey != null) {
            try {
                fileStorageService.delete(oldKey);
            } catch (RuntimeException e) {
                log.warn("Failed to delete old resume file {}", oldKey, e); // upload still succeeded
            }
        }
        return saved;
    }

    public ResumeFile getResumeFile(User user) {
        ResumeDocument resume = resumeRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResumeNotFoundException("No resume uploaded"));
        return new ResumeFile(resume.getOriginalFileName(), resume.getContentType(),
                fileStorageService.retrieve(resume.getStorageKey()));
    }

    private void validateFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new InvalidFileTypeException("File is empty");
        }
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new FileTooLargeException("File exceeds maximum size of 5MB: " + file.getSize() + " bytes");
        }

        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_CONTENT_TYPES.contains(contentType)) {
            log.warn("Rejected upload with content type {}", contentType);
            throw new InvalidFileTypeException("Invalid file type: " + contentType);
        }

        validateSignature(file, contentType);
    }

    // The Content-Type header is client-supplied, so also check the file's first bytes.
    private void validateSignature(MultipartFile file, String contentType) {
        byte[] expected = PDF_TYPE.equals(contentType) ? PDF_MAGIC : ZIP_MAGIC;
        byte[] header = new byte[expected.length];

        try (InputStream in = file.getInputStream()) {
            int read = in.readNBytes(header, 0, header.length);
            if (read < expected.length || !Arrays.equals(header, expected)) {
                log.warn("Rejected upload: content does not match declared type {}", contentType);
                throw new InvalidFileTypeException("File content does not match its declared type");
            }
        } catch (IOException e) {
            throw new UncheckedIOException("Failed to read uploaded file", e);
        }
    }
}