package com.jasminn1.CRUD.Repository;

import com.jasminn1.CRUD.Class.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Integer> {
    List<Product> findByProductNameContainingIgnoreCaseOrProductTypeContainingIgnoreCase(String name, String type);
}
