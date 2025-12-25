package com.Bookstore.Ecomerce.project.Repository;

import com.Bookstore.Ecomerce.project.Entity.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CartRepository extends JpaRepository<Cart, Long> {
}
