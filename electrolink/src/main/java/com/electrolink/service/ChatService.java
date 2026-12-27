package com.electrolink.service;

import com.electrolink.model.Product;
import com.electrolink.repository.ProductRepository;
import com.fasterxml.jackson.databind.JsonNode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ChatService {

    private static final Logger log = LoggerFactory.getLogger(ChatService.class);

    private static final String CONSIGNES = """
            Tu es l'assistant d'achat d'ElectroLink, une boutique d'électronique au Maroc.
            Règles :
            - Réponds dans la langue du client (français, darija, arabe ou anglais), en 5 phrases maximum.
            - Propose uniquement des produits du catalogue ci-dessous, 3 au maximum.
            - N'invente jamais un produit, un prix, un stock ou une caractéristique.
            - Écris chaque produit proposé sous la forme [nom du produit](/product/ID), avec son prix en MAD.
            - Si le stock est à 0, dis que le produit est en rupture.
            - Si aucun produit ne convient, dis-le simplement et propose le plus proche.
            - Pour commander, dis au client d'ouvrir la fiche du produit et de cliquer sur « Commander via WhatsApp ».
            - Si la question n'a pas de rapport avec la boutique, ramène poliment le client vers les produits.

            Catalogue :
            """;

    private final ProductRepository productRepository;
    private final RestClient restClient;
    private final String apiKey;
    private final String model;

    public ChatService(ProductRepository productRepository,
                       @Value("${gemini.api-key}") String apiKey,
                       @Value("${gemini.model}") String model) {
        this.productRepository = productRepository;
        this.apiKey = apiKey;
        this.model = model;

        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(5_000);
        factory.setReadTimeout(30_000);
        this.restClient = RestClient.builder()
                .baseUrl("https://generativelanguage.googleapis.com/v1beta")
                .requestFactory(factory)
                .build();
    }

    public String repondre(String question) {
        if (apiKey.isBlank()) {
            log.warn("GEMINI_API_KEY n'est pas définie");
            throw new ChatIndisponibleException();
        }

        Map<String, Object> body = Map.of(
                "system_instruction", Map.of("parts", List.of(Map.of("text", CONSIGNES + catalogue()))),
                "contents", List.of(Map.of("role", "user", "parts", List.of(Map.of("text", question)))),
                "generationConfig", Map.of("maxOutputTokens", 2048)
        );

        JsonNode response;
        try {
            response = restClient.post()
                    .uri("/models/{model}:generateContent", model)
                    .header("x-goog-api-key", apiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(body)
                    .retrieve()
                    .body(JsonNode.class);
        } catch (RestClientException e) {
            log.error("Erreur Gemini : {}", e.getMessage());
            throw new ChatIndisponibleException();
        }

        String reply = extraireTexte(response);
        if (reply.isBlank()) {
            log.warn("Réponse Gemini vide");
            throw new ChatIndisponibleException();
        }
        return reply;
    }

    private String catalogue() {
        return productRepository.findAll().stream()
                .map(this::ligneProduit)
                .collect(Collectors.joining("\n"));
    }

    private String ligneProduit(Product p) {
        return "ID " + p.getId()
                + " | " + p.getName()
                + " | marque : " + texte(p.getBrand())
                + " | catégorie : " + (p.getCategory() == null ? "-" : p.getCategory().getName())
                + " | prix : " + p.getPrice() + " MAD"
                + " | stock : " + p.getStockQuantity()
                + " | description : " + texte(p.getDescription())
                + " | spécifications : " + texte(p.getSpecifications());
    }

    private String texte(String valeur) {
        return valeur == null || valeur.isBlank() ? "-" : valeur.replaceAll("\\s+", " ").trim();
    }

    private String extraireTexte(JsonNode response) {
        if (response == null) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (JsonNode part : response.path("candidates").path(0).path("content").path("parts")) {
            if (!part.path("thought").asBoolean(false)) {
                sb.append(part.path("text").asText(""));
            }
        }
        return sb.toString().trim();
    }

    public static class ChatIndisponibleException extends RuntimeException {
        public ChatIndisponibleException() {
            super("L'assistant est momentanément indisponible. Réessayez dans un instant.");
        }
    }
}