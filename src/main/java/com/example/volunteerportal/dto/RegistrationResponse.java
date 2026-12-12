package com.example.volunteerportal.dto;

import com.example.volunteerportal.entity.Activity;
import com.example.volunteerportal.entity.Registration;
import com.example.volunteerportal.entity.RegistrationStatus;

import java.time.LocalDateTime;

public class RegistrationResponse {

    private Long id;
    private Long userId;
    private String userName;
    private String userEmail;
    private Long activityId;
    private String activityTitle;
    private String activityCategory;
    private LocalDateTime activityDate;
    private RegistrationStatus status;
    private LocalDateTime registeredAt;

    public RegistrationResponse() {
    }

    public static RegistrationResponse from(Registration registration) {
        RegistrationResponse r = new RegistrationResponse();
        r.id = registration.getId();
        r.userId = registration.getUser().getId();
        r.userName = registration.getUser().getName();
        r.userEmail = registration.getUser().getEmail();
        Activity activity = registration.getActivity();
        r.activityId = activity.getId();
        r.activityTitle = activity.getTitle();
        r.activityCategory = activity.getCategory();
        r.activityDate = activity.getActivityDate();
        r.status = registration.getStatus();
        r.registeredAt = registration.getRegisteredAt();
        return r;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public Long getActivityId() {
        return activityId;
    }

    public void setActivityId(Long activityId) {
        this.activityId = activityId;
    }

    public String getActivityTitle() {
        return activityTitle;
    }

    public void setActivityTitle(String activityTitle) {
        this.activityTitle = activityTitle;
    }

    public String getActivityCategory() {
        return activityCategory;
    }

    public void setActivityCategory(String activityCategory) {
        this.activityCategory = activityCategory;
    }

    public LocalDateTime getActivityDate() {
        return activityDate;
    }

    public void setActivityDate(LocalDateTime activityDate) {
        this.activityDate = activityDate;
    }

    public RegistrationStatus getStatus() {
        return status;
    }

    public void setStatus(RegistrationStatus status) {
        this.status = status;
    }

    public LocalDateTime getRegisteredAt() {
        return registeredAt;
    }

    public void setRegisteredAt(LocalDateTime registeredAt) {
        this.registeredAt = registeredAt;
    }
}
