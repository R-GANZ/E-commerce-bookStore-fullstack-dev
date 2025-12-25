package com.Bookstore.Ecomerce.project.Repository;

import com.Bookstore.Ecomerce.project.Entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookRepository extends JpaRepository<Book, Long> {
}
