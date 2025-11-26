package com.anupam.FoodDeliveryApp.controllers;

import com.anupam.FoodDeliveryApp.entities.DeliveryAgent;
import com.anupam.FoodDeliveryApp.services.DeliveryAgentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/delivery-agents")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class DeliveryAgentController {

    private final DeliveryAgentService deliveryAgentService;

    // Create + assign to a user
    @PostMapping
    public DeliveryAgent createAgent(
            @RequestBody DeliveryAgent agent,
            @RequestParam Long userId
    ) {
        return deliveryAgentService.createAgent(agent, userId);
    }

    @GetMapping("/{id}")
    public DeliveryAgent getAgentById(@PathVariable Long id) {
        return deliveryAgentService.getAgentById(id);
    }

    @GetMapping
    public List<DeliveryAgent> getAllAgents() {
        return deliveryAgentService.getAllAgents();
    }

    @PutMapping("/{id}")
    public DeliveryAgent updateAgent(@PathVariable Long id, @RequestBody DeliveryAgent agent) {
        return deliveryAgentService.updateAgent(id, agent);
    }

    @DeleteMapping("/{id}")
    public String deleteAgent(@PathVariable Long id) {
        deliveryAgentService.deleteAgent(id);
        return "Delivery Agent Deleted Successfully";
    }
}
