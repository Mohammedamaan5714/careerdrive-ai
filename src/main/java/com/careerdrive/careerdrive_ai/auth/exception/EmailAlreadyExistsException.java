package com.careerdrive.careerdrive_ai.auth.exception;

public class EmailAlreadyExistsException extends RuntimeException{
    public EmailAlreadyExistsException (String message){
        super (message);
    }
}
