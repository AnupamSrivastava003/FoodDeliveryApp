package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.dto.LoginRequest;
import com.anupam.FoodDeliveryApp.dto.RegisterRequest;
import com.anupam.FoodDeliveryApp.dto.AuthResponse;
import com.anupam.FoodDeliveryApp.entities.Profile;
import com.anupam.FoodDeliveryApp.entities.Role;
import com.anupam.FoodDeliveryApp.entities.User;
import com.anupam.FoodDeliveryApp.repositories.UserRepository;
import com.anupam.FoodDeliveryApp.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Create blank profile for the user
        Profile profile = new Profile();
        profile.setPhone("");
        profile.setUser(user);
        user.setProfile(profile);

        userRepository.save(user);

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        return new AuthResponse(token, user.getRole().name());
    }

    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());

        return new AuthResponse(token, user.getRole().name());
    }
}

