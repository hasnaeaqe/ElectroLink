package com.electrolink.controller;

import com.electrolink.dto.ChatRequest;
import com.electrolink.service.ChatService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public Map<String, String> chat(@Valid @RequestBody ChatRequest request) {
        return Map.of("reply", chatService.repondre(request.message()));
    }

    // 503 : clé absente, quota dépassé ou Gemini injoignable
    @ExceptionHandler(ChatService.ChatIndisponibleException.class)
    public ResponseEntity<Map<String, String>> handleIndisponible(ChatService.ChatIndisponibleException ex) {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(Map.of("message", ex.getMessage()));
    }
}