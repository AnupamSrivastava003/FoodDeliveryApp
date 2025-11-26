package com.anupam.FoodDeliveryApp.services;

import com.anupam.FoodDeliveryApp.entities.CartItem;
import com.anupam.FoodDeliveryApp.entities.MenuItem;
import com.anupam.FoodDeliveryApp.entities.User;
import com.anupam.FoodDeliveryApp.repositories.CartItemRepository;
import com.anupam.FoodDeliveryApp.repositories.MenuItemRepository;
import com.anupam.FoodDeliveryApp.repositories.UserRepository;
import com.anupam.FoodDeliveryApp.services.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CartItemServiceImpl implements CartItemService {

    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final MenuItemRepository menuItemRepository;

    @Override
    public CartItem addToCart(Long userId, Long menuItemId, int quantity) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        MenuItem menuItem = menuItemRepository.findById(menuItemId)
                .orElseThrow(() -> new RuntimeException("Menu item not found"));

        // Check if item already exists in cart → increase quantity
        List<CartItem> userCart = cartItemRepository.findByUserId(userId);

        for (CartItem item : userCart) {
            if (item.getMenuItem().getId().equals(menuItemId)) {
                item.setQuantity(item.getQuantity() + quantity);
                return cartItemRepository.save(item);
            }
        }

        // Otherwise add new item
        CartItem cartItem = CartItem.builder()
                .quantity(quantity)
                .menuItem(menuItem)
                .user(user)
                .build();

        return cartItemRepository.save(cartItem);
    }

    @Override
    public List<CartItem> getCartByUser(Long userId) {
        return cartItemRepository.findByUserId(userId);
    }

    @Override
    public CartItem updateQuantity(Long cartItemId, int quantity) {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        item.setQuantity(quantity);

        return cartItemRepository.save(item);
    }

    @Override
    public void removeCartItem(Long cartItemId) {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        cartItemRepository.delete(item);
    }

    @Override
    public void clearCart(Long userId) {
        List<CartItem> items = cartItemRepository.findByUserId(userId);
        cartItemRepository.deleteAll(items);
    }
}
