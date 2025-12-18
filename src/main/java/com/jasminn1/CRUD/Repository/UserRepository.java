package com.jasminn1.CRUD.Repository;



import com.jasminn1.CRUD.Class.User;
import org.springframework.data.jpa.repository.JpaRepository;


import java.util.Optional;


public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByUsername(String username);
}



