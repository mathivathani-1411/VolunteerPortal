package com.example.volunteerportal.service;

import com.example.volunteerportal.dto.AdminDashboardResponse;
import com.example.volunteerportal.dto.RegistrationResponse;
import com.example.volunteerportal.dto.VolunteerResponse;
import com.example.volunteerportal.entity.Activity;
import com.example.volunteerportal.entity.Registration;
import com.example.volunteerportal.entity.RegistrationStatus;
import com.example.volunteerportal.entity.User;
import com.example.volunteerportal.entity.UserRole;
import com.example.volunteerportal.exception.ResourceNotFoundException;
import com.example.volunteerportal.repository.ActivityRepository;
import com.example.volunteerportal.repository.RegistrationRepository;
import com.example.volunteerportal.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final RegistrationRepository registrationRepository;
    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;

    public AdminService(RegistrationRepository registrationRepository,
                        ActivityRepository activityRepository,
                        UserRepository userRepository) {
        this.registrationRepository = registrationRepository;
        this.activityRepository = activityRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<RegistrationResponse> getAllRegistrations() {
        return registrationRepository.findAllByOrderByRegisteredAtDesc().stream()
                .map(RegistrationResponse::from)
                .collect(Collectors.toList());
    }

    @Transactional
    public RegistrationResponse approveRegistration(Long id) {
        Registration registration = findRegistration(id);
        if (registration.getStatus() == RegistrationStatus.APPROVED) {
            throw new IllegalArgumentException("Registration is already approved");
        }
        if (registration.getStatus() == RegistrationStatus.CANCELLED
                || registration.getStatus() == RegistrationStatus.REJECTED) {
            throw new IllegalArgumentException("Cannot approve a " + registration.getStatus() + " registration");
        }

        Activity activity = registration.getActivity();
        long approvedCount = registrationRepository.countByActivityAndStatus(
                activity, RegistrationStatus.APPROVED);
        if (approvedCount >= activity.getMaxVolunteers()) {
            throw new IllegalArgumentException("Activity has reached maximum volunteer capacity");
        }

        registration.setStatus(RegistrationStatus.APPROVED);
        registration = registrationRepository.save(registration);
        return RegistrationResponse.from(registration);
    }

    @Transactional
    public RegistrationResponse rejectRegistration(Long id) {
        Registration registration = findRegistration(id);
        if (registration.getStatus() == RegistrationStatus.CANCELLED) {
            throw new IllegalArgumentException("Cannot reject a cancelled registration");
        }
        registration.setStatus(RegistrationStatus.REJECTED);
        registration = registrationRepository.save(registration);
        return RegistrationResponse.from(registration);
    }

    @Transactional(readOnly = true)
    public AdminDashboardResponse getDashboard() {
        AdminDashboardResponse response = new AdminDashboardResponse();
        response.setTotalUsers(userRepository.count());
        response.setTotalActivities(activityRepository.count());
        response.setTotalRegistrations(registrationRepository.count());
        response.setPendingRegistrations(
                registrationRepository.countByStatus(RegistrationStatus.PENDING));
        response.setApprovedRegistrations(
                registrationRepository.countByStatus(RegistrationStatus.APPROVED));
        response.setRejectedRegistrations(
                registrationRepository.countByStatus(RegistrationStatus.REJECTED));

        List<RegistrationResponse> recent = registrationRepository
                .findAllByOrderByRegisteredAtDesc().stream()
                .limit(5)
                .map(RegistrationResponse::from)
                .collect(Collectors.toList());
        response.setRecentRegistrations(recent);
        return response;
    }

    @Transactional(readOnly = true)
    public List<VolunteerResponse> getVolunteers() {
        return userRepository.findAll().stream()
                .filter(u -> u.getRole() == UserRole.USER)
                .map(u -> new VolunteerResponse(
                        u.getId(), u.getName(), u.getEmail(), u.getRole().name(),
                        registrationRepository.countByUserId(u.getId())))
                .collect(Collectors.toList());
    }

    private Registration findRegistration(Long id) {
        return registrationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found with id: " + id));
    }
}
