package com.jasminn1.CRUD.Repository;

import com.jasminn1.CRUD.Class.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SupplierRepository extends JpaRepository<Supplier, Long> {
}

