package com.codelens.codelens.service;

import com.codelens.codelens.dto.ReviewRequest;
import com.codelens.codelens.dto.ReviewResponse;
import com.codelens.codelens.entity.CodeReview;
import com.codelens.codelens.repository.CodeReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final GeminiService geminiService;
    private final CodeReviewRepository repository;

    public ReviewResponse createReview(
            ReviewRequest request, String clientId) {

        String result = geminiService.generateReview(
                request.getLanguage(),
                request.getSourceCode()
        );

        CodeReview review = new CodeReview();

        review.setLanguage(request.getLanguage());
        review.setSourceCode(request.getSourceCode());
        review.setReview(result);
        review.setClientId(clientId);

        return mapToResponse(repository.save(review));
    }

    public List<ReviewResponse> getAllReviews(String clientId) {

        return repository.findByClientIdOrderByIdDesc(clientId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public void deleteReview(Long id, String clientId) {

        CodeReview review = repository
                .findByIdAndClientId(id, clientId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Review not found"
                ));

        repository.delete(review);
    }

    private ReviewResponse mapToResponse(CodeReview review) {

        return new ReviewResponse(
                review.getId(),
                review.getLanguage(),
                review.getSourceCode(),
                review.getReview(),
                review.getCreatedAt()
        );
    }
}