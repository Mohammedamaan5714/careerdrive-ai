package com.careerdrive.careerdrive_ai.resume.exception;

public class FileTooLargeException extends RuntimeException {
    public FileTooLargeException (String message){
        super (message);
    }
}
