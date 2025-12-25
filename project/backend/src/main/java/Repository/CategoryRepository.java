package com.Bookstore.Ecomerce.project.Repository;



import com.Bookstore.Ecomerce.project.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {


}
