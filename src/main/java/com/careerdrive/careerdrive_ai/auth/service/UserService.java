package com.careerdrive.careerdrive_ai.auth.service;

import com.careerdrive.careerdrive_ai.auth.dto.RegisterRequest;
import com.careerdrive.careerdrive_ai.auth.dto.UserResponse;
import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.auth.exception.EmailAlreadyExistsException;
import com.careerdrive.careerdrive_ai.auth.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {


    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse register(RegisterRequest request) {
        // logic comes next
        //Check userRepository.findByEmail(...) — if present, throw your new exception
        //Create a new User(), set email, name from the request
        //Hash the password using passwordEncoder.encode(...) and set it on the user
        //Save via userRepository.save(...)

        if (userRepository.findByEmail(request.email()).isPresent()){
            throw new EmailAlreadyExistsException("Email already registered: " + request.email());
        }
        User newUser= new User();
        newUser.setEmail(request.email());
        newUser.setName(request.name());
        newUser.setPassword(passwordEncoder.encode(request.password()));

        User savedUser = userRepository.save(newUser);

        return UserResponse.fromUser(savedUser);





    }
}