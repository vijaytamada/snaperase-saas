package com.snaperase.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.sql.Timestamp;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class OrderDTO {
    private String orderId;
    private String clerkId;
    private String plan;
    private Integer credits;
    private Double amount;
    private Boolean payment;
    private Timestamp createdAt;
}
