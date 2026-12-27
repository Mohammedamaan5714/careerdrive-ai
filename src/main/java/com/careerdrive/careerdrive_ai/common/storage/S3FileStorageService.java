package com.careerdrive.careerdrive_ai.common.storage;

import com.careerdrive.careerdrive_ai.common.exception.StorageException;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.exception.SdkException;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.io.InputStream;

@Component
@ConditionalOnProperty(name = "storage.type", havingValue = "s3")
public class S3FileStorageService implements FileStorageService {

    private final S3Client s3Client;
    private final String bucket;

    public S3FileStorageService(S3Client s3Client, S3StorageProperties props) {
        this.s3Client = s3Client;
        this.bucket = props.bucket();
    }

    @Override
    public StoredFile store(MultipartFile file, String directory) {
        String key = StorageKeys.generate(directory, file.getOriginalFilename());
        try (InputStream in = file.getInputStream()) {
            s3Client.putObject(
                    PutObjectRequest.builder()
                            .bucket(bucket).key(key)
                            .contentType(file.getContentType())
                            .build(),
                    RequestBody.fromInputStream(in, file.getSize()));
            return new StoredFile(key, file.getOriginalFilename());
        } catch (IOException | SdkException e) {
            throw new StorageException("Failed to store file", e);
        }
    }

    @Override
    public void delete(String storageKey) {
        try {
            s3Client.deleteObject(b -> b.bucket(bucket).key(storageKey));
        } catch (SdkException e) {
            throw new StorageException("Failed to delete file: " + storageKey, e);
        }
    }

    @Override
    public InputStream retrieve(String storageKey) {
        try {
            return s3Client.getObject(b -> b.bucket(bucket).key(storageKey));
        } catch (SdkException e) {
            throw new StorageException("Failed to retrieve file: " + storageKey, e);
        }
    }
}