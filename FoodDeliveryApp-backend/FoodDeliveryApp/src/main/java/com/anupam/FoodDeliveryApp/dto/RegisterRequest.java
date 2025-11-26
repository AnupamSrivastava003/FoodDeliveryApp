package com.anupam.FoodDeliveryApp.dto;

import com.anupam.FoodDeliveryApp.entities.Role;
import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private Role role; // CUSTOMER / ADMIN / DELIVERY_AGENT
}
