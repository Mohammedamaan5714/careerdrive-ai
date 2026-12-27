package com.careerdrive.careerdrive_ai.learningplan.exception;

public class GenerationInProgressException extends RuntimeException {
    public GenerationInProgressException(String message) {
        super(message);
    }
}
