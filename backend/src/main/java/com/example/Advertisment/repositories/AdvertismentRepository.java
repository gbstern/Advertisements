package com.example.Advertisment.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Advertisment.entities.Advertisment;

public interface AdvertismentRepository extends JpaRepository<Advertisment, Long>{
    Optional<Advertisment> findByAreaNumberAndActive(int areaNumber, boolean active);
}
