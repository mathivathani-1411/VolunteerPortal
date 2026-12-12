package com.example.volunteerportal.dto;

public class VolunteerResponse {

    private Long id;
    private String name;
    private String email;
    private String role;
    private long registrationCount;

    public VolunteerResponse() {
    }

    public VolunteerResponse(Long id, String name, String email, String role, long registrationCount) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.registrationCount = registrationCount;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public long getRegistrationCount() {
        return registrationCount;
    }

    public void setRegistrationCount(long registrationCount) {
        this.registrationCount = registrationCount;
    }
}
