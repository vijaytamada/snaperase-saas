package com.snaperase.backend.controller;

import com.razorpay.Order;
import com.razorpay.RazorpayException;
import com.snaperase.backend.dto.OrderDTO;
import com.snaperase.backend.dto.RazorpayOrderDTO;
import com.snaperase.backend.response.Response;
import com.snaperase.backend.service.OrderService;
import com.snaperase.backend.service.RazorpayService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;


@Controller
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final RazorpayService razorpayService;

    @GetMapping
    public ResponseEntity<?> getAllOrders(Authentication auth){
        Response res = null;
        if (auth.getName().isEmpty() || auth.getName() == null) {
            res = Response.builder()
                    .statusCode(HttpStatus.UNAUTHORIZED)
                    .data("Invalid webhook signature!")
                    .success(false)
                    .build();
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(res);
        }

        String clerkId = auth.getName();

        try {
            List<OrderDTO> allOrders = orderService.getAllOrders(clerkId);
            res = Response.builder()
                    .data(allOrders)
                    .success(true)
                    .statusCode(HttpStatus.OK)
                    .build();
            return ResponseEntity.status(HttpStatus.OK).body(res);
        } catch (Exception e){
            res = Response.builder()
                    .statusCode(HttpStatus.INTERNAL_SERVER_ERROR)
                    .success(false)
                    .data("Internal Server Error while fetching order!")
                    .build();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(res);
        }
    }

    @PostMapping
    public ResponseEntity<?> createRazorpayOrder(@RequestParam String planId, Authentication auth) throws RazorpayException {
        Response res = null;

        if (auth.getName().isEmpty() || auth.getName() == null) {
            res = Response.builder()
                    .statusCode(HttpStatus.UNAUTHORIZED)
                    .data("Invalid webhook signature!")
                    .success(false)
                    .build();
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(res);
        }

        String clerkId = auth.getName();

        try {
            Order order = orderService.createOrder(planId, clerkId);
            RazorpayOrderDTO responseDTO = convertToDTO(order);

            res = Response.builder()
                    .success(true)
                    .statusCode(HttpStatus.OK)
                    .data(responseDTO)
                    .build();

            return ResponseEntity.status(HttpStatus.OK).body(res);
        } catch (Exception e) {
            res = Response.builder()
                    .statusCode(HttpStatus.INTERNAL_SERVER_ERROR)
                    .success(false)
                    .data("Internal Server Error while creating order!")
                    .build();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(res);
        }
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyOrder(@RequestBody Map<String, Object> request) throws RazorpayException {
        Response res = null;

        try {
            String razorpayOrderId = request.get("razorpay_order_id").toString();
            Map<String, Object> returnVal = razorpayService.verifyPayment(razorpayOrderId);
            res = Response.builder()
                    .success(true)
                    .statusCode(HttpStatus.OK)
                    .data(returnVal)
                    .build();
            return ResponseEntity.status(HttpStatus.OK).body(res);
        } catch (RazorpayException e) {
            res = Response.builder()
                    .statusCode(HttpStatus.INTERNAL_SERVER_ERROR)
                    .success(false)
                    .data("Internal Server Error!")
                    .build();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(res);
        }
    }

    private RazorpayOrderDTO convertToDTO(Order order) {
        return RazorpayOrderDTO.builder()
                .id(order.get("id").toString())
                .entity(order.get("entity").toString())
                .amount(Double.parseDouble(order.get("amount").toString()))
                .currency(order.get("currency").toString())
                .status(order.get("status").toString())
                .receipt(order.get("receipt").toString())
                .created_at(order.get("created_at").toString())
                .build();
    }
}
