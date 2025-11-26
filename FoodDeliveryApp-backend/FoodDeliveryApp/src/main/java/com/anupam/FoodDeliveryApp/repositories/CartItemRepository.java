package com.anupam.FoodDeliveryApp.repositories;

import com.anupam.FoodDeliveryApp.entities.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUserId(Long userId);
}
