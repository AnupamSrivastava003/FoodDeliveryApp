package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.Restaurant;
import com.anupam.FoodDeliveryApp.repositories.RestaurantRepository;
import com.anupam.FoodDeliveryApp.services.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RestaurantServiceImpl implements RestaurantService {

    @Autowired
    private RestaurantRepository repo;

    @Override
    public Restaurant addRestaurant(Restaurant restaurant) {
        return repo.save(restaurant);
    }

    @Override
    public Restaurant updateRestaurant(Long id, Restaurant restaurant) {
        Restaurant existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        existing.setName(restaurant.getName());
        existing.setAddress(restaurant.getAddress());
        existing.setCuisine(restaurant.getCuisine());
        existing.setImageUrl(restaurant.getImageUrl());

        return repo.save(existing);
    }

    @Override
    public void deleteRestaurant(Long id) {
        repo.deleteById(id);
    }

    @Override
    public List<Restaurant> getAllRestaurants() {
        return repo.findAll();
    }

    @Override
    public Restaurant getRestaurantById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
    }
}
