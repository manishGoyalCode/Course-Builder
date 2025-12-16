package com.courseplatform.controller;

import com.courseplatform.dto.DashboardStatsDTO;
import com.courseplatform.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final ProgressRepository progressRepository;

    public AdminDashboardController(UserRepository userRepository, CourseRepository courseRepository,
            EnrollmentRepository enrollmentRepository, ProgressRepository progressRepository) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.progressRepository = progressRepository;
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getStats() {
        long totalUsers = userRepository.count();
        long totalCourses = courseRepository.count();
        long totalEnrollments = enrollmentRepository.count();
        long totalLessonsCompleted = progressRepository.count();

        return ResponseEntity.ok(new DashboardStatsDTO(
                totalUsers,
                totalCourses,
                totalEnrollments,
                totalLessonsCompleted));
    }
}
