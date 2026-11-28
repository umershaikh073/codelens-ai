package com.codelens.codelens.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.List;
import java.util.Map;

@Service
public class GeminiService {

    private final RestClient geminiRestClient;

    @Value("${gemini.api.key}")
    private String apiKey;

    public GeminiService(RestClient geminiRestClient){
        this.geminiRestClient = geminiRestClient;
    }


    private String buildPrompt(String language, String sourceCode) {

        return """
            Act as a professional software code reviewer.

            Programming Language: %s

            Analyze the following code:
            %s

            Provide:
            1. Bugs and errors
            2. Code quality issues
            3. Performance improvements
            4. Security issues
            5. Improved code
            """.formatted(language, sourceCode);

    }
    private Map<String, Object> buildRequestBody(String prompt){
        return Map.of(
                "contents", List.of(
                        Map.of(
                                "parts",List.of(
                                        Map.of("text",prompt)

                                )
                        )
                ));
    }

    public String generateReview(String language, String sourceCode) {

        String prompt = buildPrompt(language, sourceCode);

        Map<String, Object> requestBody = buildRequestBody(prompt);

        JsonNode response = geminiRestClient.post()
                .uri("/v1beta/models/gemini-3.1-flash-lite:generateContent")
                .header("x-goog-api-key", apiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(requestBody)
                .retrieve()
                .body(JsonNode.class);

        return extractReview(response);
    }

    private String extractReview(JsonNode response) {

        if (response == null) {
            throw new IllegalStateException("Gemini response is empty");
        }

        JsonNode text = response
                .path("candidates")
                .path(0)
                .path("content")
                .path("parts")
                .path(0)
                .path("text");

        if (text.isMissingNode() || text.asText().isBlank()) {
            throw new IllegalStateException("Gemini returned no review");
        }

        return text.asText();
    }
}
