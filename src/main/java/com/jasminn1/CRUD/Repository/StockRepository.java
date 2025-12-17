package com.jasminn1.CRUD.Repository;

import com.jasminn1.CRUD.Class.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StockRepository extends JpaRepository<Stock, Integer> {
}

