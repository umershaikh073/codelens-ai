package com.codelens.codelens.repository;

import com.codelens.codelens.entity.CodeReview;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CodeReviewRepository
        extends JpaRepository<CodeReview, Long> {

    List<CodeReview> findByClientIdOrderByIdDesc(String clientId);

    Optional<CodeReview> findByIdAndClientId(Long id, String clientId);
}