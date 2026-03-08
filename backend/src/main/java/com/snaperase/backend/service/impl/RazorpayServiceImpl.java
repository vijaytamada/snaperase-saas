package com.snaperase.backend.service.impl;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.snaperase.backend.dto.UserDTO;
import com.snaperase.backend.entity.OrderEntity;
import com.snaperase.backend.repository.OrderRepository;
import com.snaperase.backend.service.RazorpayService;
import com.snaperase.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class RazorpayServiceImpl implements RazorpayService {

    @Value("${razorpay.key.id}")
    private String razorpayKeyId;
    @Value("${razorpay.key.secret}")
    private String razorpayKeySecret;

    private final OrderRepository orderRepository;

    private final UserService userService;

    @Override
    public Order createOrder(Double amount, String currency) throws RazorpayException {
        try {
            RazorpayClient razorpayClient = new RazorpayClient(razorpayKeyId, razorpayKeySecret);
            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", amount * 100);
            orderRequest.put("currency", currency);
            orderRequest.put("receipt", "order_rcp_id_" + System.currentTimeMillis());
            orderRequest.put("payment_capture", 1);
            return razorpayClient.orders.create(orderRequest);
        } catch (Exception e) {
            throw new RazorpayException("Razorpay Error! " + e.getMessage());
        }
    }

    @Override
    public Map<String, Object> verifyPayment(String razorpayOrderId) throws RazorpayException {
        Map<String, Object> returnVal = new HashMap<>();

        try {
            RazorpayClient razorpayClient = new RazorpayClient(razorpayKeyId, razorpayKeySecret);
            Order orderInfo = razorpayClient.orders.fetch(razorpayOrderId);

            if (orderInfo.get("status").toString().equalsIgnoreCase("paid")) {
                OrderEntity existingOrder = orderRepository.findByOrderId(razorpayOrderId)
                        .orElseThrow(() -> new Exception("Order not found: " + razorpayOrderId));

                if (existingOrder.getPayment()) {
                    returnVal.put("message", "Payment already verified!");
                    return returnVal;
                }

                UserDTO userDTO = userService.getUserByClerkId(existingOrder.getClerkId());
                userDTO.setCredits(userDTO.getCredits() + existingOrder.getCredits());
                userService.saveUser(userDTO);
                existingOrder.setPayment(true);
                orderRepository.save(existingOrder);

                returnVal.put("message", "Credits added!");
                return returnVal;
            }
        } catch (Exception e) {
            e.fillInStackTrace();
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Error while verifying payment!");
        }

        return returnVal;
    }
}
