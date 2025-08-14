package com.example.Advertisment.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.Advertisment.services.PackageService;

@RestController
@RequestMapping("/api/packages")
public class PackageController {
    @Autowired
    private PackageService packageService;

    @GetMapping
    public List<com.example.Advertisment.entities.Package> getAllPackages() {
        return packageService.getAllPackages();
    }
}
