package com.example.Advertisment.services;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Advertisment.entities.Advertisment;
import com.example.Advertisment.repositories.AdvertismentRepository;

@Service
public class AdvertismentService {
    @Autowired
    private AdvertismentRepository advertismentRepository;

    public Advertisment saveAdvertisment(Advertisment advertisment) {
        return advertismentRepository.save(advertisment);
    }

    public Optional<Advertisment> getActiveAdForArea(int areaNumber) {
        return advertismentRepository.findByAreaNumberAndActive(areaNumber, true);
    }

    public Advertisment showAdvertisment(int areaNumber) {
        Optional<Advertisment> adOpt = getActiveAdForArea(areaNumber);
        if (adOpt.isEmpty())
            return null;

        Advertisment advertisment = adOpt.get();
        LocalDateTime now = LocalDateTime.now();

        if (advertisment.getCreatedAt().plusDays(advertisment.getType().getDays()).isBefore(now)) {
            advertisment.setActive(false);
            advertismentRepository.save(advertisment);
            return null;
        }

        if (advertisment.getEntries() >= advertisment.getType().getEntries()) {
            advertisment.setActive(false);
            advertismentRepository.save(advertisment);
            return null;
        }

        // בדיקת כמות הכניסות
        // (בפועל יש לשלוף את החבילה ולבדוק את המגבלה)
        advertisment.setEntries(advertisment.getEntries() + 1);
        advertismentRepository.save(advertisment);

        return advertisment;
    }
}
