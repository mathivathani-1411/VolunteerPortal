package com.example.volunteerportal.service;

import com.example.volunteerportal.dto.RegistrationResponse;
import com.example.volunteerportal.entity.Activity;
import com.example.volunteerportal.entity.Registration;
import com.example.volunteerportal.entity.RegistrationStatus;
import com.example.volunteerportal.entity.User;
import com.example.volunteerportal.exception.DuplicateRegistrationException;
import com.example.volunteerportal.exception.ResourceNotFoundException;
import com.example.volunteerportal.repository.ActivityRepository;
import com.example.volunteerportal.repository.RegistrationRepository;
import com.example.volunteerportal.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RegistrationService {

    private final RegistrationRepository registrationRepository;
    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;

    public RegistrationService(RegistrationRepository registrationRepository,
                               ActivityRepository activityRepository,
                               UserRepository userRepository) {
        this.registrationRepository = registrationRepository;
        this.activityRepository = activityRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public RegistrationResponse registerForActivity(Long userId, Long activityId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        Activity activity = activityRepository.findById(activityId)
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id: " + activityId));

        if (activity.getActivityDate().isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("Cannot register for a past activity");
        }

        long approvedCount = registrationRepository.countByActivityAndStatus(
                activity, RegistrationStatus.APPROVED);
        if (approvedCount >= activity.getMaxVolunteers()) {
            throw new IllegalArgumentException("This activity is full");
        }

        boolean hasActive = registrationRepository.existsByUserIdAndActivityIdAndStatusIn(
                userId, activityId,
                List.of(RegistrationStatus.PENDING, RegistrationStatus.APPROVED));
        if (hasActive) {
            throw new DuplicateRegistrationException(
                    "You already have an active registration for this activity");
        }

        // Reuse an existing (rejected/cancelled) row if present, else create a new one.
        Registration registration = registrationRepository
                .findByUserIdAndActivityId(userId, activityId)
                .orElseGet(Registration::new);

        registration.setUser(user);
        registration.setActivity(activity);
        registration.setStatus(RegistrationStatus.PENDING);
        registration.setRegisteredAt(LocalDateTime.now());

        registration = registrationRepository.save(registration);
        return RegistrationResponse.from(registration);
    }

    @Transactional(readOnly = true)
    public List<RegistrationResponse> getMyRegistrations(Long userId) {
        return registrationRepository.findByUserIdOrderByRegisteredAtDesc(userId).stream()
                .map(RegistrationResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public RegistrationResponse cancelRegistration(Long registrationId, Long userId) {
        Registration registration = registrationRepository.findById(registrationId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Registration not found with id: " + registrationId));

        if (!registration.getUser().getId().equals(userId)) {
            throw new IllegalArgumentException("You can only cancel your own registrations");
        }
        if (registration.getStatus() == RegistrationStatus.CANCELLED
                || registration.getStatus() == RegistrationStatus.REJECTED) {
            throw new IllegalArgumentException("This registration cannot be cancelled");
        }

        registration.setStatus(RegistrationStatus.CANCELLED);
        registration = registrationRepository.save(registration);
        return RegistrationResponse.from(registration);
    }

    public Long getUserIdByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email))
                .getId();
    }

    public Registration findRegistration(Long id) {
        return registrationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found with id: " + id));
    }
}
