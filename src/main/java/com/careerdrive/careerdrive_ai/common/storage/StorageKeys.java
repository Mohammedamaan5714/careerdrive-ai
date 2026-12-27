package com.careerdrive.careerdrive_ai.common.storage;

import java.util.UUID;

final class StorageKeys {

    private StorageKeys() {}

    static String generate(String directory, String originalFilename) {
        return directory + "/" + UUID.randomUUID() + extensionOf(originalFilename);
    }

    // Only the extension is taken from user input, and only if it's plain alphanumeric.
    private static String extensionOf(String filename) {
        if (filename == null) return "";
        int dot = filename.lastIndexOf('.');
        if (dot < 0) return "";
        String ext = filename.substring(dot + 1).toLowerCase();
        return ext.matches("[a-z0-9]{1,5}") ? "." + ext : "";
    }
}