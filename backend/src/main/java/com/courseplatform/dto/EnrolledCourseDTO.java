package com.courseplatform.dto;

import java.util.UUID;

public record EnrolledCourseDTO(
        UUID id,
        String title,
        String description,
        String imageUrl,
        boolean published,
        int moduleCount,
        int progressPercentage,
        int completedLessons,
        int totalLessons) {
}
