package com.snaperase.backend.controller;

import com.snaperase.backend.dto.UserDTO;
import com.snaperase.backend.response.Response;
import com.snaperase.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping
    public ResponseEntity<Response> createOrUpdateUser(@RequestBody UserDTO user, Authentication auth) {
        try {
            if (!auth.getName().equals(user.getClerkId())) {
                Response res = Response.builder()
                        .success(false)
                        .data("User Unauthorized")
                        .statusCode(HttpStatus.UNAUTHORIZED)
                        .build();

                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(res);
            }

            UserDTO savedUser = userService.saveUser(user);
            Response res = Response.builder()
                    .success(true)
                    .data(savedUser)
                    .statusCode(HttpStatus.OK)
                    .build();
            return ResponseEntity.status(HttpStatus.OK).body(res);
        } catch (Exception e) {
            Response res = Response.builder()
                    .success(false)
                    .data(e.getMessage())
                    .statusCode(HttpStatus.INTERNAL_SERVER_ERROR)
                    .build();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(res);
        }
    }

    @GetMapping("/credits")
    public ResponseEntity<?> getUserCredits(Authentication auth){
        try{
            if(auth.getName().isEmpty() || auth.getName() == null){
                Response res = Response.builder()
                        .success(false)
                        .statusCode(HttpStatus.UNAUTHORIZED)
                        .data("User unauthorized!")
                        .build();
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(res);
            }

            String clerkId = auth.getName();
            UserDTO existingUser = userService.getUserByClerkId(clerkId);
            Map<String, Integer> map = new HashMap<>();
            map.put("credits", existingUser.getCredits());
            Response res = Response.builder()
                    .statusCode(HttpStatus.OK)
                    .data(map)
                    .success(true)
                    .build();
            return ResponseEntity.status(HttpStatus.OK)
                    .body(res);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Internal server error!" + e.getMessage());
        }
    }
}
