package com.snaperase.backend.controller;

import com.snaperase.backend.dto.UserDTO;
import com.snaperase.backend.response.Response;
import com.snaperase.backend.service.RemoveBackgroundService;
import com.snaperase.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/images")
public class ImageController {
    private final RemoveBackgroundService removeBackgroundService;
    private final UserService userService;

    @PostMapping("/remove-background")
    public ResponseEntity<?> removeBackground(@RequestParam("file") MultipartFile file, Authentication auth) {
        Response res = null;
        Map<String, Object> resMap = new HashMap<>();

        try {
            if (auth.getName().isEmpty() || auth.getName() == null) {
                res = Response.builder()
                        .success(false)
                        .statusCode(HttpStatus.FORBIDDEN)
                        .data("User do not have permission!")
                        .build();

                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(res);
            }

            String clerkId = auth.getName();
            UserDTO existingUser = userService.getUserByClerkId(clerkId);

            if (existingUser.getCredits() == 0) {
                resMap.put("message", "No credit balance!");
                resMap.put("credits", existingUser.getCredits());
                res = Response.builder()
                        .success(false)
                        .data(resMap)
                        .statusCode(HttpStatus.BAD_REQUEST)
                        .build();
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(res);
            }

            byte[] imageBytes = removeBackgroundService.removeBackground(file);
            String base64Image = Base64.getEncoder().encodeToString(imageBytes);
            existingUser.setCredits(existingUser.getCredits() - 1);
            userService.saveUser(existingUser);

            return ResponseEntity.ok()
                    .contentType(MediaType.TEXT_PLAIN)
                    .body(base64Image);
        } catch (Exception e) {
            res = Response.builder()
                    .success(false)
                    .statusCode(HttpStatus.INTERNAL_SERVER_ERROR)
                    .data("Internal server error: " + e.getMessage())
                    .build();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(res);
        }
    }
}
