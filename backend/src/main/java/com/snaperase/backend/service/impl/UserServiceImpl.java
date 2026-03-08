package com.snaperase.backend.service.impl;

import com.snaperase.backend.dto.UserDTO;
import com.snaperase.backend.entity.UserEntity;
import com.snaperase.backend.repository.UserRepository;
import com.snaperase.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;

    @Override
    public UserDTO saveUser(UserDTO user) {
        Optional<UserEntity> optionalUser = userRepository.findByClerkId((user.getClerkId()));
        if (optionalUser.isPresent()) {
            UserEntity existingUser = optionalUser.get();
            existingUser.setEmail(user.getEmail());
            existingUser.setFirstName(user.getFirstName());
            existingUser.setLastName(user.getLastName());
            existingUser.setPhotoUrl(user.getPhotoUrl());
            existingUser.setCredits(user.getCredits());
            userRepository.save(existingUser);
            return mapToDTO(existingUser);
        } else {
            UserEntity newUser = mapToEntity(user);
            userRepository.save(newUser);
            return mapToDTO(newUser);
        }
    }

    @Override
    public UserDTO getUserByClerkId(String clerkId) {
        UserEntity userEntity = userRepository.findByClerkId(clerkId).orElseThrow(() -> new UsernameNotFoundException("User not found!"));
        return mapToDTO(userEntity);
    }

    @Override
    public void deleteUserByClerkId(String clerkId) {
        UserEntity userEntity = userRepository.findByClerkId(clerkId).orElseThrow(() -> new UsernameNotFoundException("User not found!"));
        userRepository.delete(userEntity);
    }

    private UserDTO mapToDTO(UserEntity userEntity) {
        return UserDTO.builder()
                .clerkId(userEntity.getClerkId())
                .email(userEntity.getEmail())
                .firstName(userEntity.getFirstName())
                .lastName(userEntity.getLastName())
                .photoUrl(userEntity.getPhotoUrl())
                .credits(userEntity.getCredits())
                .build();
    }

    private UserEntity mapToEntity(UserDTO user) {
        return UserEntity.builder()
                .clerkId(user.getClerkId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .photoUrl(user.getPhotoUrl())
                .build();
    }
}
