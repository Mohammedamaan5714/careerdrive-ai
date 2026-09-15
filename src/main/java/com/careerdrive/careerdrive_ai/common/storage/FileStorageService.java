package com.careerdrive.careerdrive_ai.common.storage;

import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.nio.file.Files;

public interface FileStorageService {
    StoredFile store(MultipartFile file, String subdirectory);
    void delete(String storagePath);
    InputStream retrieve(String storagePath);
}