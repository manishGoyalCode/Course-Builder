package com.courseplatform.dto;

public record DashboardStatsDTO(
        long totalUsers,
        long totalCourses,
        long totalEnrollments,
        long totalLessonsCompleted) {
}
