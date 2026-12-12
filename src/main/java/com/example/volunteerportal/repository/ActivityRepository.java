package com.example.volunteerportal.repository;

import com.example.volunteerportal.entity.Activity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActivityRepository extends JpaRepository<Activity, Long> {
    List<Activity> findAllByOrderByActivityDateAsc();
}
