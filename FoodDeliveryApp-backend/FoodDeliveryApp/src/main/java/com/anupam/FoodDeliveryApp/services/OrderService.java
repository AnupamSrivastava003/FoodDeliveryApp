package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.Order;

import java.util.List;

public interface OrderService {

    Order placeOrder(Order order);

    Order getOrderById(Long orderId);

    List<Order> getOrdersByUser(Long userId);

    List<Order> getOrdersByDeliveryAgent(Long agentId);

    List<Order> getAllOrders();

    Order updateOrderStatus(Long orderId, String status);

    void deleteOrder(Long orderId);
}
