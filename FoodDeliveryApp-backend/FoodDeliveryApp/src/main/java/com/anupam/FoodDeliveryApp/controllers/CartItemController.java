package com.anupam.FoodDeliveryApp.controllers;

import com.anupam.FoodDeliveryApp.entities.CartItem;
import com.anupam.FoodDeliveryApp.services.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CartItemController {

    private final CartItemService cartItemService;

    // Add to cart
    @PostMapping("/add")
    public CartItem addToCart(
            @RequestParam Long userId,
            @RequestParam Long menuItemId,
            @RequestParam int quantity
    ) {
        return cartItemService.addToCart(userId, menuItemId, quantity);
    }

    // Get cart by user
    @GetMapping("/{userId}")
    public List<CartItem> getUserCart(@PathVariable Long userId) {
        return cartItemService.getCartByUser(userId);
    }

    // Update quantity
    @PutMapping("/{cartItemId}")
    public CartItem updateQuantity(
            @PathVariable Long cartItemId,
            @RequestParam int quantity
    ) {
        return cartItemService.updateQuantity(cartItemId, quantity);
    }

    // Remove cart item
    @DeleteMapping("/{cartItemId}")
    public String removeItem(@PathVariable Long cartItemId) {
        cartItemService.removeCartItem(cartItemId);
        return "Cart item removed successfully";
    }

    // Clear entire cart
    @DeleteMapping("/clear/{userId}")
    public String clearCart(@PathVariable Long userId) {
        cartItemService.clearCart(userId);
        return "Cart cleared successfully";
    }
}
