package com.snaperase.backend.repository;

import com.snaperase.backend.entity.OrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<OrderEntity, Long> {
    Optional<OrderEntity> findByOrderId(String orderId);
    List<OrderEntity> findAllByClerkId(String clerkId);
    List<OrderEntity> findAllByClerkIdOrderByCreatedAtDesc(String clerkId);
}
