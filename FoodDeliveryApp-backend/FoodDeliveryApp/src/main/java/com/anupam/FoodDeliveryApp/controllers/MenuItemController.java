package com.anupam.FoodDeliveryApp.controllers;

import com.anupam.FoodDeliveryApp.entities.MenuItem;
import com.anupam.FoodDeliveryApp.services.MenuItemService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class MenuItemController {

    @Autowired
    private MenuItemService service;

    @PostMapping("/restaurants/{id}/items")
    public MenuItem addMenuItem(@PathVariable Long id, @RequestBody MenuItem menuItem) {
        return service.addMenuItem(id, menuItem);
    }

    @GetMapping("/restaurants/{id}/items")
    public List<MenuItem> getMenuItems(@PathVariable Long id) {
        return service.getMenuItemsByRestaurant(id);
    }

    @PutMapping("/items/{itemId}")
    public MenuItem updateMenuItem(@PathVariable Long itemId, @RequestBody MenuItem menuItem) {
        return service.updateMenuItem(itemId, menuItem);
    }

    @DeleteMapping("/items/{itemId}")
    public String deleteMenuItem(@PathVariable Long itemId) {
        service.deleteMenuItem(itemId);
        return "Menu item deleted";
    }
}
