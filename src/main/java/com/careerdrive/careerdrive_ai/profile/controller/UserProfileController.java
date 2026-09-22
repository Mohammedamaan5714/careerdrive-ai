package com.careerdrive.careerdrive_ai.profile.controller;


import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.auth.repository.UserRepository;
import com.careerdrive.careerdrive_ai.profile.dto.CreateProfileRequest;
import com.careerdrive.careerdrive_ai.profile.dto.UserProfileResponse;

import com.careerdrive.careerdrive_ai.profile.entity.UserProfile;
import com.careerdrive.careerdrive_ai.profile.service.UserProfileService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class UserProfileController {

    private final UserProfileService userProfileService;
    private final UserRepository userRepository;

    public UserProfileController(UserRepository userRepository, UserProfileService userProfileService){
        this.userProfileService=userProfileService;
        this.userRepository=userRepository;
    }

    @GetMapping
    public ResponseEntity<UserProfileResponse> getProfile(
            @AuthenticationPrincipal UserDetails userDetails){
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow();

        UserProfile userProfile=userProfileService.getProfile(user);

        return  ResponseEntity.ok(UserProfileResponse.fromEntity(userProfile));


    }

    @PostMapping
    public ResponseEntity<UserProfileResponse> createOrUpdate(
            @AuthenticationPrincipal UserDetails userDetails    ,
            @Valid @RequestBody CreateProfileRequest createProfileRequest){
        System.out.println("🔥 POST /api/profile CONTROLLER REACHED");
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow();

        UserProfile userProfile=userProfileService.createOrUpdate(user,createProfileRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(UserProfileResponse.fromEntity(userProfile));
        // return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

}
