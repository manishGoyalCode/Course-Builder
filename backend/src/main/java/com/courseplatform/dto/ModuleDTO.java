package com.courseplatform.dto;

import java.util.UUID;

public record ModuleDTO(
        UUID id,
        String title,
        int orderIndex) {
}
