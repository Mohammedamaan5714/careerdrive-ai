package com.careerdrive.careerdrive_ai.auth.entity;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;


import java.time.LocalDateTime;

@Getter
@Setter//we remove @Data because it has tostring which opens path to password
@NoArgsConstructor
@Entity
@Table(name="users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;//
    @Column(unique = true, nullable = false)
    private String email;//
    @NotNull
    private String name;//

    @Enumerated(EnumType.STRING)
    private Role role=Role.USER;//

    @CreationTimestamp
    private LocalDateTime createdAt;//
    @UpdateTimestamp
    private LocalDateTime updatedAt;//

    @Column(nullable = false)
    private String password;//


    public enum Role{
        ADMIN,
        USER;
    }




}
