package com.codelens.codelens.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class ReviewResponse {

    private long id ;
    private String language ;
    private String sourceCode;
    private String review;
    private LocalDateTime createdAt;

}
