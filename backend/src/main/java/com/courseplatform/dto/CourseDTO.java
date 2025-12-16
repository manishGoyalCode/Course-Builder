package com.courseplatform.dto;

import java.util.UUID;

public record CourseDTO(
                UUID id,
                String title,
                String description,
                String imageUrl,
                boolean published,
                int moduleCount) {
}
