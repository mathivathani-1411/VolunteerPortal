package com.example.volunteerportal.controller;

import com.example.volunteerportal.dto.RegistrationResponse;
import com.example.volunteerportal.service.RegistrationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@PreAuthorize("hasRole('USER')")
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping("/{activityId}")
    public ResponseEntity<RegistrationResponse> registerForActivity(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long activityId) {
        Long userId = registrationService.getUserIdByEmail(userDetails.getUsername());
        RegistrationResponse response = registrationService.registerForActivity(userId, activityId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/my")
    public ResponseEntity<List<RegistrationResponse>> getMyRegistrations(
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = registrationService.getUserIdByEmail(userDetails.getUsername());
        return ResponseEntity.ok(registrationService.getMyRegistrations(userId));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<RegistrationResponse> cancelRegistration(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        Long userId = registrationService.getUserIdByEmail(userDetails.getUsername());
        return ResponseEntity.ok(registrationService.cancelRegistration(id, userId));
    }
}
