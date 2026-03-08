package com.snaperase.backend.service;

import com.razorpay.Order;
import com.razorpay.RazorpayException;
import com.snaperase.backend.dto.OrderDTO;
import java.util.List;

public interface OrderService{
     Order createOrder(String planId, String clerkId) throws RazorpayException;
     List<OrderDTO> getAllOrders(String clerkId);
}
