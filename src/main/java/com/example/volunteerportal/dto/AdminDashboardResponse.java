package com.example.volunteerportal.dto;

import java.util.List;

public class AdminDashboardResponse {

    private long totalUsers;
    private long totalActivities;
    private long totalRegistrations;
    private long pendingRegistrations;
    private long approvedRegistrations;
    private long rejectedRegistrations;
    private List<RegistrationResponse> recentRegistrations;

    public AdminDashboardResponse() {
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public long getTotalActivities() {
        return totalActivities;
    }

    public void setTotalActivities(long totalActivities) {
        this.totalActivities = totalActivities;
    }

    public long getTotalRegistrations() {
        return totalRegistrations;
    }

    public void setTotalRegistrations(long totalRegistrations) {
        this.totalRegistrations = totalRegistrations;
    }

    public long getPendingRegistrations() {
        return pendingRegistrations;
    }

    public void setPendingRegistrations(long pendingRegistrations) {
        this.pendingRegistrations = pendingRegistrations;
    }

    public long getApprovedRegistrations() {
        return approvedRegistrations;
    }

    public void setApprovedRegistrations(long approvedRegistrations) {
        this.approvedRegistrations = approvedRegistrations;
    }

    public long getRejectedRegistrations() {
        return rejectedRegistrations;
    }

    public void setRejectedRegistrations(long rejectedRegistrations) {
        this.rejectedRegistrations = rejectedRegistrations;
    }

    public List<RegistrationResponse> getRecentRegistrations() {
        return recentRegistrations;
    }

    public void setRecentRegistrations(List<RegistrationResponse> recentRegistrations) {
        this.recentRegistrations = recentRegistrations;
    }
}
