package com.careerdrive.careerdrive_ai.common.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@Configuration
public class AsyncConfig {

    // Virtual threads (Java 21): ideal for work that mostly waits on network I/O like AI calls.
    @Bean(name = "planGenerationExecutor")
    public ExecutorService planGenerationExecutor() {
        return Executors.newVirtualThreadPerTaskExecutor();
    }
}