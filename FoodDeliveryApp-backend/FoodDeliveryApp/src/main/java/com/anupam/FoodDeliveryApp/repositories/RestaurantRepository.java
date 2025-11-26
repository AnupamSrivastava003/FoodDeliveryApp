package com.anupam.FoodDeliveryApp.repositories;

import com.anupam.FoodDeliveryApp.entities.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
}
