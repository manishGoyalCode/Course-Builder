package com.courseplatform.controller;

import com.courseplatform.dto.LessonDTO;
import com.courseplatform.model.Lesson;
import com.courseplatform.model.Module;
import com.courseplatform.repository.LessonRepository;
import com.courseplatform.repository.ModuleRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
public class AdminLessonController {

    private final ModuleRepository moduleRepository;
    private final LessonRepository lessonRepository;

    public AdminLessonController(ModuleRepository moduleRepository, LessonRepository lessonRepository) {
        this.moduleRepository = moduleRepository;
        this.lessonRepository = lessonRepository;
    }

    @PostMapping("/modules/{moduleId}/lessons")
    public ResponseEntity<Lesson> createLesson(@PathVariable UUID moduleId, @RequestBody LessonDTO dto) {
        return moduleRepository.findById(moduleId)
                .map(module -> {
                    Lesson lesson = new Lesson();
                    updateLessonFromDTO(lesson, dto);
                    lesson.setModule(module);
                    return ResponseEntity.ok(lessonRepository.save(lesson));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/lessons/{id}")
    public ResponseEntity<Lesson> updateLesson(@PathVariable UUID id, @RequestBody LessonDTO dto) {
        return lessonRepository.findById(id)
                .map(lesson -> {
                    updateLessonFromDTO(lesson, dto);
                    return ResponseEntity.ok(lessonRepository.save(lesson));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/lessons/{id}")
    public ResponseEntity<Void> deleteLesson(@PathVariable UUID id) {
        if (lessonRepository.existsById(id)) {
            lessonRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private void updateLessonFromDTO(Lesson lesson, LessonDTO dto) {
        lesson.setTitle(dto.title());
        lesson.setSlug(dto.slug());
        lesson.setContent(dto.content());
        lesson.setVideoUrl(dto.videoUrl());
        lesson.setOrderIndex(dto.orderIndex());
        lesson.setType(dto.type());
    }
}
