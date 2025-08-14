package com.example.Advertisment.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.Advertisment.entities.User;
import com.example.Advertisment.services.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private UserService userService;

    @GetMapping("/exists/{email}")
    public boolean userExists(@PathVariable String email) {
        return userService.userExists(email);
    }

    @PostMapping
    public User savaeUser(@RequestBody User user) {
        return userService.saveUser(user);
    }
}
