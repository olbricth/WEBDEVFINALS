package com.jasminn1.CRUD.DTO;

public record AuthResponse(String token, String username, Long expiresAt) {
}
