package com.careerdrive.careerdrive_ai.auth.repository;

import com.careerdrive.careerdrive_ai.auth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> //That single line already gives you save(), findById(), findAll(), deleteById()
{
    //Why Optional<User> specifically, not just User:
    //If you return a raw User and no match exists, Spring Data JPA would return null. Every single call site would then need a manual null-check, easy to forget, and forgetting it means a NullPointerException at runtime — one of the most common bug classes in Java. Optional<User> forces the caller to explicitly handle the "not found" case at compile time (via .isPresent(), .orElseThrow(), etc.), making the absence of a value part of the type system rather than an easy-to-miss edge case.
    Optional<User> findByEmail(String Email);
    //works as SELECT * FROM users WHERE email = ?
}
