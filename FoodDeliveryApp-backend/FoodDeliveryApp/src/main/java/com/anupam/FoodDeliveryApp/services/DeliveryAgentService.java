package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.DeliveryAgent;

import java.util.List;

public interface DeliveryAgentService {

    DeliveryAgent createAgent(DeliveryAgent agent, Long userId);

    DeliveryAgent getAgentById(Long id);

    List<DeliveryAgent> getAllAgents();

    DeliveryAgent updateAgent(Long id, DeliveryAgent updatedAgent);

    void deleteAgent(Long id);
}
