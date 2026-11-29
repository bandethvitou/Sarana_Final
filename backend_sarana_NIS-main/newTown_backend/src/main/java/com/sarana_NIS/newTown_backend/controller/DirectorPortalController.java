package com.sarana_NIS.newTown_backend.controller;

import com.sarana_NIS.newTown_backend.dto.response.common.ApiResponse;
import com.sarana_NIS.newTown_backend.model.entity.core.User;
import com.sarana_NIS.newTown_backend.model.enums.UserRole;
import com.sarana_NIS.newTown_backend.repository.UserRepository;
import com.sarana_NIS.newTown_backend.security.annotation.RequiresRole;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiresRole("DIRECTOR")
public class DirectorPortalController {

    private final UserRepository userRepository;

    public DirectorPortalController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PutMapping("/users/{id}/promote")
    public ResponseEntity<ApiResponse<User>> promoteUser(@PathVariable Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setRole(UserRole.MANAGER); // Example: Promote a Teacher to Manager
        userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.success("User promoted to Manager", user));
    }

    @PutMapping("/users/{id}/demote")
    public ResponseEntity<ApiResponse<User>> demoteUser(@PathVariable Long id) {
        User user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setRole(UserRole.TEACHER); // FIXED: Demote to Teacher (since STAFF no longer exists)
        userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.success("User demoted to Teacher", user));
    }

    // --- MEETINGS (Mock) ---
    @GetMapping("/meetings")
    public ResponseEntity<ApiResponse<List<Object>>> getMeetings() {
        return ResponseEntity.ok(ApiResponse.success(new ArrayList<>()));
    }
}