package com.electrolink.controller;


import com.electrolink.dto.LoginRequest;
import com.electrolink.dto.LoginResponse;
import com.electrolink.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        try {
            LoginResponse response = authService.login(loginRequest);
            return ResponseEntity.ok(response);
        }catch (Exception e){
            return ResponseEntity.status(401).body(Map.of("message", "password ou email incorrect!"));
        }

    }
}
