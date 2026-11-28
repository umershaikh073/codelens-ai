package com.codelens.codelens.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReviewRequest {

    @NotBlank(message = "Language is required")
    @Size(max = 30, message = "Invalid language")
    private String language;

    @NotBlank(message = "Source code is required")
    @Size(
            max = 10000,
            message = "Source code cannot exceed 10000 characters"
    )
    private String sourceCode;
}