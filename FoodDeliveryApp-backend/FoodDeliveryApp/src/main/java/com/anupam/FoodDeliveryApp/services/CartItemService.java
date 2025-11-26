package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.CartItem;

import java.util.List;

public interface CartItemService {

    CartItem addToCart(Long userId, Long menuItemId, int quantity);

    List<CartItem> getCartByUser(Long userId);

    CartItem updateQuantity(Long cartItemId, int quantity);

    void removeCartItem(Long cartItemId);

    void clearCart(Long userId);
}
