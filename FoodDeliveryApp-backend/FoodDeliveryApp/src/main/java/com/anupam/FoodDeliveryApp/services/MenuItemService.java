package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.MenuItem;

import java.util.List;

public interface MenuItemService {

    // Add a new menu item to a restaurant
    MenuItem addMenuItem(Long restaurantId, MenuItem menuItem);

    // Get all menu items for a specific restaurant
    List<MenuItem> getMenuItemsByRestaurant(Long restaurantId);

    // Update an existing menu item by its ID
    MenuItem updateMenuItem(Long itemId, MenuItem menuItem);

    // Delete a menu item by its ID
    void deleteMenuItem(Long itemId);
}
