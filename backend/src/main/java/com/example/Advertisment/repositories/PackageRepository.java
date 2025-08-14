package com.example.Advertisment.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Advertisment.entities.Package;

public interface PackageRepository extends JpaRepository<Package, String>{
    
}
