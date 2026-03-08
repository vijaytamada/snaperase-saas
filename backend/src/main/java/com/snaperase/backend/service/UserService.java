package com.snaperase.backend.service;

import com.snaperase.backend.dto.UserDTO;

public interface UserService {
    UserDTO saveUser(UserDTO newUser);
    UserDTO getUserByClerkId(String clerkId);
    void deleteUserByClerkId(String clerkId);
}
