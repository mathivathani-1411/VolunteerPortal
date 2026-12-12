package com.example.volunteerportal.controller;

import com.example.volunteerportal.dto.AdminDashboardResponse;
import com.example.volunteerportal.dto.RegistrationResponse;
import com.example.volunteerportal.dto.VolunteerResponse;
import com.example.volunteerportal.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/registrations")
    public ResponseEntity<List<RegistrationResponse>> getAllRegistrations() {
        return ResponseEntity.ok(adminService.getAllRegistrations());
    }

    @PutMapping("/registrations/{id}/approve")
    public ResponseEntity<RegistrationResponse> approveRegistration(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.approveRegistration(id));
    }

    @PutMapping("/registrations/{id}/reject")
    public ResponseEntity<RegistrationResponse> rejectRegistration(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.rejectRegistration(id));
    }

    @GetMapping("/volunteers")
    public ResponseEntity<List<VolunteerResponse>> getVolunteers() {
        return ResponseEntity.ok(adminService.getVolunteers());
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardResponse> getDashboard() {
        return ResponseEntity.ok(adminService.getDashboard());
    }
}
