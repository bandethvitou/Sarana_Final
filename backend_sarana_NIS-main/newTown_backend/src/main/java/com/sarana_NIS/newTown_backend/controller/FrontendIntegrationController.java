package com.sarana_NIS.newTown_backend.controller;

import com.sarana_NIS.newTown_backend.dto.response.common.ApiResponse;
import com.sarana_NIS.newTown_backend.model.entity.core.User;
import com.sarana_NIS.newTown_backend.repository.UserRepository;
import com.sarana_NIS.newTown_backend.repository.StudentRepository;
import com.sarana_NIS.newTown_backend.repository.FeeRepository;
import com.sarana_NIS.newTown_backend.security.annotation.RequiresRole;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.*;

@RestController
@RequestMapping("/api")
public class FrontendIntegrationController {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final FeeRepository feeRepository;

    public FrontendIntegrationController(UserRepository userRepository, StudentRepository studentRepository, FeeRepository feeRepository) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.feeRepository = feeRepository;
    }

    // ============================================================
    // 👑 1. DIRECTOR ROLE
    // ============================================================

    // ============================================================
    // 📊 2. TOP MANAGER ROLE
    // ============================================================

    @GetMapping("/top-manager/enrollment-chart")
    @RequiresRole("TOP_MANAGER")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getTopManagerChart() {
        List<Map<String, Object>> chart = new ArrayList<>();
        chart.add(Map.of("level", "Grade 1-5", "current", 520, "new", 45, "dropouts", 18));
        chart.add(Map.of("level", "Grade 6-12", "current", 840, "new", 60, "dropouts", 12));
        return ResponseEntity.ok(ApiResponse.success(chart));
    }

    // ============================================================
    // 👔 3. MANAGER ROLE
    // ============================================================

    // ============================================================
    // 🔔 8. GLOBAL NOTIFICATIONS & MESSAGES
    // ============================================================

    @GetMapping("/notifications")
    @RequiresRole({"DIRECTOR", "TOP_MANAGER", "MANAGER", "RECEPTIONIST", "TEACHER", "STUDENT", "PARENT"})
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getRecentNotifications() {
        List<Map<String, Object>> notifications = List.of(
                Map.of("id", 1, "title", "Welcome", "message", "System updated to Phase 1", "isRead", false),
                Map.of("id", 2, "title", "Fee Alert", "message", "3 students have overdue fees", "isRead", false)
        );
        return ResponseEntity.ok(ApiResponse.success(notifications));
    }

    @GetMapping("/messages/conversations")
    @RequiresRole({"DIRECTOR", "TOP_MANAGER", "MANAGER", "RECEPTIONIST", "TEACHER", "STUDENT", "PARENT"})
    public ResponseEntity<ApiResponse<List<Object>>> getConversations() {
        return ResponseEntity.ok(ApiResponse.success(new ArrayList<>())); // Empty chat for now
    }
}