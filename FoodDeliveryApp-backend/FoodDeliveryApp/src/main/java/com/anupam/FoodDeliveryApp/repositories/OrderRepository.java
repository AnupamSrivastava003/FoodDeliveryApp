package com.anupam.FoodDeliveryApp.repositories;

import com.anupam.FoodDeliveryApp.entities.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserId(Long userId);
    List<Order> findByDeliveryAgentId(Long agentId);
}
