package com.example.Advertisment.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.Advertisment.entities.Advertisment;
import com.example.Advertisment.services.AdvertismentService;


@RestController
@RequestMapping("/api/advertisments")
public class AdvertismentController {
    @Autowired
    private AdvertismentService advertismentService;

    @PostMapping
    public Advertisment saveAdvertisment(@RequestBody Advertisment advertisment) {
        return advertismentService.saveAdvertisment(advertisment);
    }

    @GetMapping("/show/{areaNumber}")
    public Advertisment showAdvertisment(@PathVariable int areaNumber) {
        return advertismentService.showAdvertisment(areaNumber);
    }
}
