package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.MenuItem;
import com.anupam.FoodDeliveryApp.entities.Restaurant;
import com.anupam.FoodDeliveryApp.repositories.MenuItemRepository;
import com.anupam.FoodDeliveryApp.repositories.RestaurantRepository;
import com.anupam.FoodDeliveryApp.services.MenuItemService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuItemServiceImpl implements MenuItemService {

    @Autowired
    private MenuItemRepository menuRepo;

    @Autowired
    private RestaurantRepository restaurantRepo;

    @Override
    public MenuItem addMenuItem(Long restaurantId, MenuItem menuItem) {
        Restaurant restaurant = restaurantRepo.findById(restaurantId)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        menuItem.setRestaurant(restaurant);
        return menuRepo.save(menuItem);
    }

    @Override
    public List<MenuItem> getMenuItemsByRestaurant(Long restaurantId) {
        Restaurant restaurant = restaurantRepo.findById(restaurantId)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        return menuRepo.findByRestaurant(restaurant);
    }

    @Override
    public MenuItem updateMenuItem(Long itemId, MenuItem menuItem) {
        MenuItem existing = menuRepo.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));

        existing.setName(menuItem.getName());
        existing.setPrice(menuItem.getPrice());
        existing.setVeg(menuItem.isVeg());

        return menuRepo.save(existing);
    }

    @Override
    public void deleteMenuItem(Long itemId) {
        menuRepo.deleteById(itemId);
    }
}
