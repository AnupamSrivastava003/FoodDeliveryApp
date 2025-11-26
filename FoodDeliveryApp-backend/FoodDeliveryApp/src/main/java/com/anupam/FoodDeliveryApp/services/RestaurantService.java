package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.Restaurant;

import java.util.List;

public interface RestaurantService {
    Restaurant addRestaurant(Restaurant restaurant);
    Restaurant updateRestaurant(Long id, Restaurant restaurant);
    void deleteRestaurant(Long id);
    List<Restaurant> getAllRestaurants();
    Restaurant getRestaurantById(Long id);
}
