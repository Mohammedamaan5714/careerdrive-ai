package com.careerdrive.careerdrive_ai.common.storage;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Component
public class LocalFileStorageService implements FileStorageService {

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public StoredFile store(MultipartFile file, String subdirectory) {
        try {
            Path directory = Path.of(uploadDir, subdirectory);
            Files.createDirectories(directory);

            String originalFilename = file.getOriginalFilename();
            String storedFilename = UUID.randomUUID() + "_" + originalFilename;

            Path targetPath = directory.resolve(storedFilename);
            file.transferTo(targetPath);

            return new StoredFile(targetPath.toString(), originalFilename);

        } catch (IOException e) {
            throw new UncheckedIOException("Failed to store file: " + file.getOriginalFilename(), e);
        }
    }

    @Override
    public void delete(String storagePath) {
        try {
            Files.deleteIfExists(Path.of(storagePath));
        } catch (IOException e) {
            throw new UncheckedIOException("Failed to delete file: " + storagePath, e);
        }
    }

    @Override
    public InputStream retrieve(String storagePath) {
        try {
            return Files.newInputStream(Path.of(storagePath));
        } catch (IOException e) {
            throw new UncheckedIOException("Failed to retrieve file: " + storagePath, e);
        }
    }
}