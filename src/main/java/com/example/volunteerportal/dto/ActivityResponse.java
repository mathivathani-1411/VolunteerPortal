package com.example.volunteerportal.dto;

import com.example.volunteerportal.entity.Activity;

import java.time.LocalDateTime;

public class ActivityResponse {

    private Long id;
    private String title;
    private String description;
    private String category;
    private String location;
    private LocalDateTime activityDate;
    private Integer maxVolunteers;
    private Integer approvedCount;
    private Integer spotsRemaining;
    private LocalDateTime createdAt;

    public ActivityResponse() {
    }

    public static ActivityResponse from(Activity activity, int approvedCount) {
        ActivityResponse r = new ActivityResponse();
        r.id = activity.getId();
        r.title = activity.getTitle();
        r.description = activity.getDescription();
        r.category = activity.getCategory();
        r.location = activity.getLocation();
        r.activityDate = activity.getActivityDate();
        r.maxVolunteers = activity.getMaxVolunteers();
        r.approvedCount = approvedCount;
        r.spotsRemaining = Math.max(activity.getMaxVolunteers() - approvedCount, 0);
        r.createdAt = activity.getCreatedAt();
        return r;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public LocalDateTime getActivityDate() {
        return activityDate;
    }

    public void setActivityDate(LocalDateTime activityDate) {
        this.activityDate = activityDate;
    }

    public Integer getMaxVolunteers() {
        return maxVolunteers;
    }

    public void setMaxVolunteers(Integer maxVolunteers) {
        this.maxVolunteers = maxVolunteers;
    }

    public Integer getApprovedCount() {
        return approvedCount;
    }

    public void setApprovedCount(Integer approvedCount) {
        this.approvedCount = approvedCount;
    }

    public Integer getSpotsRemaining() {
        return spotsRemaining;
    }

    public void setSpotsRemaining(Integer spotsRemaining) {
        this.spotsRemaining = spotsRemaining;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
