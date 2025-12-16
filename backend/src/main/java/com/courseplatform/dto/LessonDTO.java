package com.courseplatform.dto;

import com.courseplatform.model.LessonType;
import java.util.UUID;

public record LessonDTO(
        UUID id,
        String title,
        String slug,
        String content,
        String videoUrl,
        int orderIndex,
        LessonType type) {
}
