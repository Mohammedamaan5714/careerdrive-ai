package com.careerdrive.careerdrive_ai.resume.dto;

import java.io.InputStream;

public record ResumeFile(
        String fileName,
        String contentType,
        InputStream content
) {}