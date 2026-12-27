package com.electrolink.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ChatRequest(
        @NotBlank(message = "Le message est obligatoire")
        @Size(max = 500, message = "Le message ne doit pas dépasser 500 caractères")
        String message) {
}