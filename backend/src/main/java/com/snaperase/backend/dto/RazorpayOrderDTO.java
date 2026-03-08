package com.snaperase.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RazorpayOrderDTO {
    private String id;
    private String entity;
    private String plan;
    private String currency;
    private Double amount;
    private String created_at;
    private String receipt;
    private String status;
}
