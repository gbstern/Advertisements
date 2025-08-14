package com.example.Advertisment.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Advertisment.entities.User;

public interface UserRepository extends JpaRepository<User, String>{
    boolean existsByEmail(String email);
}
