package com.courseplatform.controller;

import com.courseplatform.dto.CourseDTO;
import com.courseplatform.model.*;
import com.courseplatform.repository.*;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final ProgressRepository progressRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;

    public StudentController(CourseRepository courseRepository, EnrollmentRepository enrollmentRepository,
            ProgressRepository progressRepository, LessonRepository lessonRepository,
            UserRepository userRepository) {
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.progressRepository = progressRepository;
        this.lessonRepository = lessonRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PostMapping("/enroll/{courseId}")
    public ResponseEntity<?> enroll(@PathVariable UUID courseId) {
        User user = getCurrentUser();
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        if (enrollmentRepository.existsByUserAndCourse(user, course)) {
            return ResponseEntity.badRequest().body("Already enrolled");
        }

        Enrollment enrollment = new Enrollment(user, course);
        enrollmentRepository.save(enrollment);

        return ResponseEntity.ok("Enrolled successfully");
    }

    @GetMapping("/dashboard")
    @org.springframework.transaction.annotation.Transactional(readOnly = true)
    public ResponseEntity<List<com.courseplatform.dto.EnrolledCourseDTO>> getDashboard() {
        User user = getCurrentUser();
        List<Enrollment> enrollments = enrollmentRepository.findByUser(user);

        List<com.courseplatform.dto.EnrolledCourseDTO> courses = enrollments.stream()
                .map(enrollment -> {
                    Course c = enrollment.getCourse();

                    // Calculate progress
                    List<UUID> completedLessonIds = progressRepository
                            .findByUserAndLesson_Module_Course_Id(user, c.getId())
                            .stream()
                            .filter(Progress::isCompleted)
                            .map(p -> p.getLesson().getId())
                            .collect(Collectors.toList());

                    int completedLessons = completedLessonIds.size();

                    int totalLessons = c.getModules().stream()
                            .mapToInt(m -> m.getLessons().size())
                            .sum();

                    int progressPercentage = totalLessons > 0 ? (int) ((double) completedLessons / totalLessons * 100)
                            : 0;

                    return new com.courseplatform.dto.EnrolledCourseDTO(
                            c.getId(),
                            c.getTitle(),
                            c.getDescription(),
                            c.getImageUrl(),
                            c.isPublished(),
                            c.getModules().size(),
                            progressPercentage,
                            completedLessons,
                            totalLessons);
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(courses);
    }

    @PostMapping("/lessons/{lessonId}/complete")
    public ResponseEntity<?> splitLesson(@PathVariable UUID lessonId) {
        User user = getCurrentUser();
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));

        // Check if already completed
        if (progressRepository.findByUserAndLesson(user, lesson).isPresent()) {
            return ResponseEntity.ok("Already completed");
        }

        Progress progress = new Progress(user, lesson);
        progressRepository.save(progress);

        return ResponseEntity.ok("Lesson marked as complete");
    }

    @GetMapping("/courses/{courseId}/progress")
    public ResponseEntity<List<UUID>> getCourseProgress(@PathVariable UUID courseId) {
        User user = getCurrentUser();
        List<Progress> progressList = progressRepository.findByUserAndLesson_Module_Course_Id(user, courseId);

        List<UUID> completedLessonIds = progressList.stream()
                .filter(Progress::isCompleted)
                .map(p -> p.getLesson().getId())
                .collect(Collectors.toList());

        return ResponseEntity.ok(completedLessonIds);
    }
}
