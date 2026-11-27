package com.codelens.codelens.controller;

import com.codelens.codelens.dto.ReviewRequest;
import com.codelens.codelens.dto.ReviewResponse;
import com.codelens.codelens.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/review")
    public ReviewResponse createReview(
            @Valid @RequestBody ReviewRequest request,
            @RequestHeader(value = "X-Client-Id", required = false)
            String clientId) {

        validateClientId(clientId);

        return reviewService.createReview(request, clientId);
    }

    @GetMapping("/history")
    public List<ReviewResponse> getAllReviews(
            @RequestHeader(value = "X-Client-Id", required = false)
            String clientId) {

        validateClientId(clientId);

        return reviewService.getAllReviews(clientId);
    }

    @DeleteMapping("/history/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteReview(
            @PathVariable Long id,
            @RequestHeader(value = "X-Client-Id", required = false)
            String clientId) {

        validateClientId(clientId);

        reviewService.deleteReview(id, clientId);
    }

    private void validateClientId(String clientId) {

        if (clientId == null ||
                !clientId.matches("[a-f0-9]{64}")) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid or missing client ID"
            );
        }
    }
}