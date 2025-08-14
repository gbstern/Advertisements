package com.example.Advertisment.services;

// import com.example.Advertisment.entity.User;
// import com.example.Advertisment.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Advertisment.entities.User;
import com.example.Advertisment.repositories.UserRepository;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public boolean userExists(String email) {
        return userRepository.existsById(email);
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }
}
