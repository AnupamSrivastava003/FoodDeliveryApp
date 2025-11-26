package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.DeliveryAgent;
import com.anupam.FoodDeliveryApp.entities.User;
import com.anupam.FoodDeliveryApp.repositories.DeliveryAgentRepository;
import com.anupam.FoodDeliveryApp.repositories.UserRepository;
import com.anupam.FoodDeliveryApp.services.DeliveryAgentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DeliveryAgentServiceImpl implements DeliveryAgentService {

    private final DeliveryAgentRepository deliveryAgentRepository;
    private final UserRepository userRepository;

    @Override
    public DeliveryAgent createAgent(DeliveryAgent agent, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        agent.setUser(user);
        return deliveryAgentRepository.save(agent);
    }

    @Override
    public DeliveryAgent getAgentById(Long id) {
        return deliveryAgentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Delivery agent not found"));
    }

    @Override
    public List<DeliveryAgent> getAllAgents() {
        return deliveryAgentRepository.findAll();
    }

    @Override
    public DeliveryAgent updateAgent(Long id, DeliveryAgent updatedAgent) {
        DeliveryAgent agent = getAgentById(id);

        agent.setAgentName(updatedAgent.getAgentName());
        agent.setPhone(updatedAgent.getPhone());

        return deliveryAgentRepository.save(agent);
    }

    @Override
    public void deleteAgent(Long id) {
        DeliveryAgent agent = getAgentById(id);
        deliveryAgentRepository.delete(agent);
    }
}
