package com.sarana_NIS.newTown_backend.controller;

import com.sarana_NIS.newTown_backend.dto.response.common.ApiResponse;
import com.sarana_NIS.newTown_backend.security.annotation.RequiresRole;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
@RequiresRole("STUDENT")
public class StudentPortalController {

    // 1. Dashboard Stats
    @GetMapping("/dashboard/stats")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("avgScore", 85.5);
        stats.put("attendanceRate", 96.2);
        stats.put("pendingHomeworkCount", 2);
        return ResponseEntity.ok(ApiResponse.success(stats));
    }

    // 2. Today's Schedule
    @GetMapping("/schedule/today")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getTodaySchedule() {
        List<Map<String, Object>> schedule = List.of(
                Map.of("time", "08:00 - 09:30", "subject", "Mathematics", "teacher", "Mr. Vann", "room", "Room 5A"),
                Map.of("time", "10:00 - 11:30", "subject", "Science", "teacher", "Ms. Ly", "room", "Lab 1")
        );
        return ResponseEntity.ok(ApiResponse.success(schedule));
    }

    @PostMapping("/homework/{id}/submit")
    public ResponseEntity<ApiResponse<String>> submitHomework(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Homework submitted successfully", null));
    }

    // 4. Events & Gallery
    @GetMapping("/calendar")
    public ResponseEntity<ApiResponse<List<Object>>> getCalendar() {
        return ResponseEntity.ok(ApiResponse.success(new ArrayList<>()));
    }

    @GetMapping("/gallery")
    public ResponseEntity<ApiResponse<List<Object>>> getGallery() {
        return ResponseEntity.ok(ApiResponse.success(new ArrayList<>()));
    }
}