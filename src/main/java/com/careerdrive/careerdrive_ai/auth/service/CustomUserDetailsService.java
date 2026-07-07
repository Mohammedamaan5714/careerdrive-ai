package com.careerdrive.careerdrive_ai.auth.service;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.auth.repository.UserRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    // constructor-injected UserRepository
    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        // 1. Look up your User entity by email (username = email in our case)
        User user = userRepository.findByEmail(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));

        return org.springframework.security.core.userdetails.User.builder()//I wrote out the entire package path instead of just User.builder(). This is deliberate: your file already imports com.careerdrive.careerdrive_ai.auth.entity.User at the top, so writing plain User
                .username(user.getEmail())
                .password(user.getPassword())
                .authorities(List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name())))
                .build();

        // 2. If not found, throw UsernameNotFoundException
        // 3. If found, build and return a Spring Security User (the wrapper),
        //    populating username, password, and authorities from your entity
    }
}