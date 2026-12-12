package com.example.volunteerportal.repository;

import com.example.volunteerportal.entity.Activity;
import com.example.volunteerportal.entity.Registration;
import com.example.volunteerportal.entity.RegistrationStatus;
import com.example.volunteerportal.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    List<Registration> findByUserIdOrderByRegisteredAtDesc(Long userId);

    long countByUserId(Long userId);

    List<Registration> findByActivityId(Long activityId);

    List<Registration> findAllByOrderByRegisteredAtDesc();

    long countByStatus(RegistrationStatus status);

    long countByUserIdAndStatus(Long userId, RegistrationStatus status);

    Optional<Registration> findByUserIdAndActivityId(Long userId, Long activityId);

    boolean existsByUserIdAndActivityIdAndStatusIn(Long userId, Long activityId,
            List<RegistrationStatus> statuses);

    @Query("SELECT COUNT(r) FROM Registration r WHERE r.activity = :activity AND r.status = :status")
    long countByActivityAndStatus(@Param("activity") Activity activity,
            @Param("status") RegistrationStatus status);
}
