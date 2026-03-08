package com.snaperase.backend.service.impl;

import com.razorpay.Order;
import com.razorpay.RazorpayException;
import com.snaperase.backend.dto.OrderDTO;
import com.snaperase.backend.entity.OrderEntity;
import com.snaperase.backend.repository.OrderRepository;
import com.snaperase.backend.service.OrderService;
import com.snaperase.backend.service.RazorpayService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {
    private final RazorpayService razorpayService;
    private final OrderRepository orderRepository;

    private static final Map<String, PlanDetails> PLAN_DETAILS_MAP = Map.of(
            "1", new PlanDetails("Basic", 100, 199.0),
            "2", new PlanDetails("Premium", 300, 499.0),
            "3", new PlanDetails("Ultimate", 1000, 1499.0)
    );

    private record PlanDetails(String name, Integer credits, Double amount) {

    }

    @Override
    public Order createOrder(String planId, String clerkId) throws RazorpayException {
        PlanDetails planDetails = PLAN_DETAILS_MAP.get(planId);
        if (planDetails == null) {
            throw new IllegalArgumentException("Invalid Plan Id: " + planId);
        }

        try {
            Order razorpayOrder = razorpayService.createOrder(planDetails.amount(), "INR");
            OrderEntity newOrder = OrderEntity.builder()
                    .clerkId(clerkId)
                    .amount(planDetails.amount())
                    .plan(planId)
                    .credits(planDetails.credits())
                    .orderId(razorpayOrder.get("id"))
                    .build();
            orderRepository.save(newOrder);
            return razorpayOrder;
        } catch (Exception e) {
            throw new RazorpayException("Error while creating the order: " + e.getMessage());
        }
    }

    @Override
    public List<OrderDTO> getAllOrders(String clerkId) {
        List<OrderEntity> allOrders = orderRepository.findAllByClerkIdOrderByCreatedAtDesc(clerkId);
        List<OrderDTO> res = new ArrayList<>();
        for (OrderEntity order : allOrders) {
            res.add(OrderDTO
                    .builder()
                    .orderId(order.getOrderId())
                    .createdAt(order.getCreatedAt())
                    .payment(order.getPayment())
                    .amount(order.getAmount())
                    .clerkId(order.getClerkId())
                    .credits(order.getCredits())
                    .plan(order.getPlan())
                    .build());
        }
        return res;
    }
}
