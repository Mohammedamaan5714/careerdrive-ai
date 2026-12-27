//package com.careerdrive.careerdrive_ai.resume.service;
//
//import com.careerdrive.careerdrive_ai.common.storage.FileStorageService;
//import com.careerdrive.careerdrive_ai.resume.entity.ResumeDocument;
//import com.careerdrive.careerdrive_ai.resume.exception.TextExtractionException;
//import org.junit.jupiter.api.Test;
//import org.junit.jupiter.api.extension.ExtendWith;
//import org.mockito.InjectMocks;
//import org.mockito.Mock;
//import org.mockito.junit.jupiter.MockitoExtension;
//import static org.assertj.core.api.Assertions.assertThat;
//
//import java.io.InputStream;
//
//import static org.junit.jupiter.api.Assertions.assertThrows;
//import static org.mockito.Mockito.when;
//
//@ExtendWith(MockitoExtension.class)
//public class ResumeTextExtractionServiceTest {
//    @Mock
//    FileStorageService fileStorageService;
//
//    @InjectMocks
//    ResumeTextExtractionService resumeTextExtractionService;
//
//    @Test
//    public void extractText_withValidPdf_returnsText (){
//        String storagePath = "test-resume.pdf";
//
//        InputStream pdfStream = getClass().getResourceAsStream("/test-resume.pdf");
//        when(fileStorageService.retrieve(storagePath)).thenReturn(pdfStream);
//
//
//        ResumeDocument resumeDocument = new ResumeDocument();
//        resumeDocument.setStorage(storagePath);
//        resumeDocument.setContentType("application/pdf");
//        resumeDocument.setOriginalFileName("test-resume.pdf");
//
//        String result = resumeTextExtractionService.extractText(resumeDocument);
//        assertThat(result).isNotBlank();
//
//
//    }
//
//    @Test
//    public void extractText_withUnvalidFormat_returnsException (){
//        String storagePath = "test-img.pdf";
//
//        ResumeDocument resumeDocument = new ResumeDocument();
//        resumeDocument.setStoragePath(storagePath);
//        resumeDocument.setContentType("image/png");
//        resumeDocument.setOriginalFileName("test-img.gif");
//
//        assertThrows(TextExtractionException.class, () -> {
//            resumeTextExtractionService.extractText(resumeDocument);
//
//        });
//
//    }
//    @Test
//    public void extractText_withValidDocx_returnsText (){
//        String storagePath = "test-docs.docx";
//        InputStream docxStream = getClass().getResourceAsStream("/test-docs.docx");
//        when(fileStorageService.retrieve(storagePath)).thenReturn(docxStream);
//
//        ResumeDocument resumeDocument = new ResumeDocument();
//        resumeDocument.setStoragePath(storagePath);
//        resumeDocument.setContentType("application/vnd.openxmlformats-officedocument.wordprocessingml.document");
//        resumeDocument.setOriginalFileName("test-docs.docx");
//
//
//        String result= resumeTextExtractionService.extractText(resumeDocument);
//        assertThat(result).isNotBlank();
//
//
//
//    }
//}
