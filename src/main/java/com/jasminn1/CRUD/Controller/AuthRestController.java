package com.jasminn1.CRUD.Controller;



import com.jasminn1.CRUD.DTO.UserDTO;
import com.jasminn1.CRUD.Service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // allow frontend
public class AuthRestController {


    private final UserService userService;


    public AuthRestController(UserService userService) {
        this.userService = userService;
    }


    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserDTO userDTO) {
        try {
            userService.registerUser(userDTO.getUsername(), userDTO.getPassword());
            return ResponseEntity.ok().body("{\"message\":\"User registered successfully\"}");
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("{\"message\":\"" + e.getMessage() + "\"}");
        }
    }


    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserDTO userDTO) {
        try {
            String token = userService.loginUser(userDTO.getUsername(), userDTO.getPassword());
            return ResponseEntity.ok().body("{\"token\":\"" + token + "\"}");
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("{\"message\":\"" + e.getMessage() + "\"}");
        }
    }
}



