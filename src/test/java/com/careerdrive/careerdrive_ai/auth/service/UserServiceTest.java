package com.careerdrive.careerdrive_ai.auth.service;

import com.careerdrive.careerdrive_ai.auth.dto.RegisterRequest;
import com.careerdrive.careerdrive_ai.auth.dto.UserResponse;
import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.auth.exception.EmailAlreadyExistsException;
import com.careerdrive.careerdrive_ai.auth.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserService userService;

    private User sampleUser;

    @BeforeEach
    void setUp() {
        sampleUser = new User();
        sampleUser.setId(1L);
        sampleUser.setEmail("test@careerdrive.ai");
        sampleUser.setName("Test User");
        sampleUser.setPassword("encodedPassword123");
    }

    @Test
    @DisplayName("AUTH-01: Should register a new user when email is not taken")
    void register_Success() {
        RegisterRequest request = new RegisterRequest(
                "test@careerdrive.ai",
                "Test User",
                "plainPassword123"
        );

        when(userRepository.findByEmail(request.email())).thenReturn(Optional.empty());
        when(passwordEncoder.encode(request.password())).thenReturn("encodedPassword123");
        when(userRepository.save(any(User.class))).thenReturn(sampleUser);

        UserResponse response = userService.register(request);

        assertNotNull(response);
        assertEquals("test@careerdrive.ai", response.email());
        assertEquals("Test User", response.name());
        verify(passwordEncoder).encode("plainPassword123");
        verify(userRepository).save(any(User.class));
    }

    @Test
    @DisplayName("AUTH-02: Should throw EmailAlreadyExistsException when email is already registered")
    void register_DuplicateEmail_ThrowsException() {
        RegisterRequest request = new RegisterRequest(
                "test@careerdrive.ai",
                "Test User",
                "plainPassword123"
        );

        when(userRepository.findByEmail(request.email())).thenReturn(Optional.of(sampleUser));

        EmailAlreadyExistsException ex = assertThrows(
                EmailAlreadyExistsException.class,
                () -> userService.register(request)
        );

        assertTrue(ex.getMessage().contains("test@careerdrive.ai"));
        verify(userRepository, never()).save(any(User.class));
        verify(passwordEncoder, never()).encode(anyString());
    }
}