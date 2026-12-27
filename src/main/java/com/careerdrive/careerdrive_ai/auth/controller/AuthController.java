package com.careerdrive.careerdrive_ai.auth.controller;

import com.careerdrive.careerdrive_ai.auth.dto.LoginRequest;
import com.careerdrive.careerdrive_ai.auth.dto.LoginResponse;
import com.careerdrive.careerdrive_ai.auth.dto.RegisterRequest;
import com.careerdrive.careerdrive_ai.auth.dto.UserResponse;
import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.auth.exception.InvalidCredentialsException;
import com.careerdrive.careerdrive_ai.auth.repository.UserRepository;
import com.careerdrive.careerdrive_ai.auth.service.JwtService;
import com.careerdrive.careerdrive_ai.auth.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import com.careerdrive.careerdrive_ai.auth.dto.UserMeResponse;


@RestController
@RequestMapping("/api/auth")//giving an end point to the class
public class AuthController {



    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;

    public AuthController(UserService userService,
                          AuthenticationManager authenticationManager,
                          JwtService jwtService,
                          UserRepository userRepository) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }
    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request){
        UserResponse user =userService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
        //HTTP request → validation → controller → service → password hashing → repository → database, and a safe DTO back out.
            }
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.email(), request.password())
            );
        } catch (BadCredentialsException e) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        User user = userRepository.findByEmail(request.email())
                .orElseThrow();

        String token = jwtService.generateToken(user);

        return ResponseEntity.ok(new LoginResponse(token));
    }




// GET /api/users/me — returns the logged-in user's name and email
    @GetMapping("/users/me")
    public ResponseEntity<UserMeResponse> getMe(
            @AuthenticationPrincipal UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new IllegalStateException("User not found"));

        return ResponseEntity.ok(new UserMeResponse(user.getName(), user.getEmail()));
    }


}
