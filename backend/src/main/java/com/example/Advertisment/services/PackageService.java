package com.example.Advertisment.services;

import java.util.List;

// import com.example.Advertisment.entity.Package;
// import com.example.Advertisment.repository.PackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Advertisment.repositories.PackageRepository;

@Service
public class PackageService {
    @Autowired
    private PackageRepository packageRepository;

    public List<com.example.Advertisment.entities.Package> getAllPackages() {
        return packageRepository.findAll();
    }
}
