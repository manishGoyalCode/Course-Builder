package com.courseplatform.controller;

import com.courseplatform.dto.CourseDTO;
import com.courseplatform.dto.LessonDTO;
import com.courseplatform.dto.ModuleDTO;
import com.courseplatform.model.Course;
import com.courseplatform.model.Lesson;
import com.courseplatform.model.Module;
import com.courseplatform.repository.CourseRepository;
import com.courseplatform.repository.LessonRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/public")
public class PublicCourseController {

    private final CourseRepository courseRepository;
    private final LessonRepository lessonRepository;

    public PublicCourseController(CourseRepository courseRepository, LessonRepository lessonRepository) {
        this.courseRepository = courseRepository;
        this.lessonRepository = lessonRepository;
    }

    @GetMapping("/courses")
    public List<CourseDTO> getPublishedCourses() {
        return courseRepository.findAll().stream()
                .filter(Course::isPublished)
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @GetMapping("/courses/{id}")
    public ResponseEntity<Course> getCourseDetails(@PathVariable UUID id) {
        return courseRepository.findById(id)
                .filter(Course::isPublished)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/lessons/{id}")
    public ResponseEntity<Lesson> getLessonDetails(@PathVariable UUID id) {
        return lessonRepository.findById(id)
                .filter(lesson -> lesson.getModule().getCourse().isPublished())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    private CourseDTO convertToDTO(Course course) {
        return new CourseDTO(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getImageUrl(),
                course.isPublished());
    }
}
