package com.example.volunteerportal.service;

import com.example.volunteerportal.dto.ActivityRequest;
import com.example.volunteerportal.dto.ActivityResponse;
import com.example.volunteerportal.entity.Activity;
import com.example.volunteerportal.entity.RegistrationStatus;
import com.example.volunteerportal.exception.ResourceNotFoundException;
import com.example.volunteerportal.repository.ActivityRepository;
import com.example.volunteerportal.repository.RegistrationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final RegistrationRepository registrationRepository;

    public ActivityService(ActivityRepository activityRepository,
                           RegistrationRepository registrationRepository) {
        this.activityRepository = activityRepository;
        this.registrationRepository = registrationRepository;
    }

    @Transactional(readOnly = true)
    public List<ActivityResponse> getAllActivities() {
        return activityRepository.findAllByOrderByActivityDateAsc().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ActivityResponse getActivityById(Long id) {
        Activity activity = findActivity(id);
        return toResponse(activity);
    }

    @Transactional
    public ActivityResponse createActivity(ActivityRequest request) {
        Activity activity = new Activity();
        applyRequest(activity, request);
        activity = activityRepository.save(activity);
        return toResponse(activity);
    }

    @Transactional
    public ActivityResponse updateActivity(Long id, ActivityRequest request) {
        Activity activity = findActivity(id);
        applyRequest(activity, request);
        activity = activityRepository.save(activity);
        return toResponse(activity);
    }

    @Transactional
    public void deleteActivity(Long id) {
        Activity activity = findActivity(id);
        // Remove registrations first so foreign keys stay consistent
        registrationRepository.findByActivityId(id)
                .forEach(registrationRepository::delete);
        activityRepository.delete(activity);
    }

    public Activity findActivity(Long id) {
        return activityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id: " + id));
    }

    private void applyRequest(Activity activity, ActivityRequest request) {
        activity.setTitle(request.getTitle());
        activity.setDescription(request.getDescription());
        activity.setCategory(request.getCategory());
        activity.setLocation(request.getLocation());
        activity.setActivityDate(request.getActivityDate());
        activity.setMaxVolunteers(request.getMaxVolunteers());
        activity.setCapacity(request.getMaxVolunteers());
    }

    private ActivityResponse toResponse(Activity activity) {
        int approved = (int) registrationRepository.countByActivityAndStatus(
                activity, RegistrationStatus.APPROVED);
        return ActivityResponse.from(activity, approved);
    }
}
