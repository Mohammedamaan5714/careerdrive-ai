package com.careerdrive.careerdrive_ai.resume.service;

import com.careerdrive.careerdrive_ai.common.storage.FileStorageService;
import com.careerdrive.careerdrive_ai.resume.entity.ResumeDocument;
import com.careerdrive.careerdrive_ai.resume.exception.TextExtractionException;
import lombok.extern.slf4j.Slf4j;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;

@Slf4j
@Service
public class ResumeTextExtractionService {

    private final FileStorageService fileStorageService;

    public ResumeTextExtractionService(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    public String extractText(ResumeDocument resumeDocument) {
        try (InputStream inputStream = fileStorageService.retrieve(resumeDocument.getStorageKey())) {

            String text = switch (resumeDocument.getContentType()) {
                case "application/pdf" -> extractFromPdf(inputStream);
                case "application/vnd.openxmlformats-officedocument.wordprocessingml.document" -> extractFromDocx(inputStream);
                default -> throw new TextExtractionException("Unsupported content type: " + resumeDocument.getContentType());
            };

            if (text == null || text.isBlank()) {
                throw new TextExtractionException("No readable text found in file: " + resumeDocument.getOriginalFileName());
            }

            return text;

        } catch (IOException e) {
            log.warn("Failed to read file {}", resumeDocument.getOriginalFileName(), e);
            throw new TextExtractionException("Failed to read file: " + resumeDocument.getOriginalFileName());
        }
    }

    private String extractFromPdf(InputStream inputStream) throws IOException {
        try (PDDocument document = Loader.loadPDF(inputStream.readAllBytes())) {
            PDFTextStripper stripper = new PDFTextStripper();
            return stripper.getText(document);
        }
    }

    private String extractFromDocx(InputStream inputStream) throws IOException {
        try (XWPFDocument document = new XWPFDocument(inputStream);
             XWPFWordExtractor extractor = new XWPFWordExtractor(document)) {
            return extractor.getText();
        }
    }
}