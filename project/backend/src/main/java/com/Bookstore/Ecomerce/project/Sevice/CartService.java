package com.Bookstore.Ecomerce.project.Sevice;

import com.Bookstore.Ecomerce.project.Entity.Cart;
import com.Bookstore.Ecomerce.project.Repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@RequiredArgsConstructor
@Service
public class CartService {
    private final CartRepository cartRepository;

    public Cart saveCart(Cart cart){
        return cartRepository.save(cart);
    }

    public List<Cart> getAllCarts(){
        return cartRepository.findAll();
    }

    public Cart getCartById(Long id){
        return cartRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
    }

    public void deleteCart(Long id){
        cartRepository.deleteById(id);
    }
}
