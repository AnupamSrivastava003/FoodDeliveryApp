package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.dto.LoginRequest;
import com.anupam.FoodDeliveryApp.dto.RegisterRequest;
import com.anupam.FoodDeliveryApp.dto.AuthResponse;
import com.anupam.FoodDeliveryApp.services.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody LoginRequest request) {
        return authService.login(request);
    }
}
