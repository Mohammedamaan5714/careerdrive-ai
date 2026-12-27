package com.careerdrive.careerdrive_ai.learningplan.controller;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.auth.repository.UserRepository;
import com.careerdrive.careerdrive_ai.learningplan.dto.GenerationStatusResponse;
import com.careerdrive.careerdrive_ai.learningplan.dto.LearningPlanResponse;
import com.careerdrive.careerdrive_ai.learningplan.dto.TaskResponse;
import com.careerdrive.careerdrive_ai.learningplan.service.LearningPlanService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/learning-plan")
public class LearningPlanController {

    private final LearningPlanService service;
    private final UserRepository userRepository;

    public LearningPlanController(LearningPlanService service, UserRepository userRepository) {
        this.service = service;
        this.userRepository = userRepository;
    }

    private User getUser(UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new IllegalStateException("User not found"));
    }

    // POST /api/learning-plan/generate → 202 Accepted (work continues in the background)
    // 409 if a generation is already running for this user.
    @PostMapping("/generate")
    public ResponseEntity<GenerationStatusResponse> generate(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.accepted().body(service.startGeneration(getUser(userDetails)));
    }

    // GET /api/learning-plan/status → { status: IDLE | GENERATING | FAILED, message }
    // The frontend polls this while status is GENERATING.
    @GetMapping("/status")
    public ResponseEntity<GenerationStatusResponse> status(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(service.getGenerationStatus(getUser(userDetails)));
    }

    // GET /api/learning-plan → saved plan, or 404 if none yet.
    @GetMapping
    public ResponseEntity<LearningPlanResponse> getPlan(
            @AuthenticationPrincipal UserDetails userDetails) {
        return service.findPlan(getUser(userDetails))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/tasks/{taskId}/complete")
    public ResponseEntity<TaskResponse> completeTask(
            @PathVariable Long taskId,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(service.toggleTask(taskId, getUser(userDetails)));
    }

    @DeleteMapping("/tasks/{taskId}")
    public ResponseEntity<Void> deleteTask(
            @PathVariable Long taskId,
            @AuthenticationPrincipal UserDetails userDetails) {
        service.deleteTask(taskId, getUser(userDetails));
        return ResponseEntity.noContent().build();
    }
}