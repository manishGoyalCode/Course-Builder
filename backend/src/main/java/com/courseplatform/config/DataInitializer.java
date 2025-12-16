package com.courseplatform.config;

import com.courseplatform.model.Course;
import com.courseplatform.model.Lesson;
import com.courseplatform.model.LessonType;
import com.courseplatform.model.Module;
import com.courseplatform.repository.CourseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class DataInitializer implements CommandLineRunner {

    private final CourseRepository courseRepository;

    public DataInitializer(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        if (courseRepository.count() > 0) {
            return;
        }

        // Course 1: React Mastery
        Course reactCourse = new Course();
        reactCourse.setTitle("React Mastery");
        reactCourse.setDescription("Learn React from scratch to advanced concepts. Hooks, Context, Redux, and more.");
        reactCourse.setImageUrl(
                "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop");
        reactCourse.setPublished(true);

        Module reactModule1 = new Module();
        reactModule1.setTitle("Introduction to React");
        reactModule1.setOrderIndex(1);
        reactModule1.setCourse(reactCourse);

        Lesson reactLesson1 = new Lesson();
        reactLesson1.setTitle("What is React?");
        reactLesson1.setSlug("what-is-react");
        reactLesson1.setType(LessonType.TEXT);
        reactLesson1.setContent(
                "React is a JavaScript library for building user interfaces. It is declarative, component-based, and learn-once-write-anywhere.");
        reactLesson1.setOrderIndex(1);
        reactLesson1.setModule(reactModule1);
        reactModule1.getLessons().add(reactLesson1);

        Lesson reactLesson2 = new Lesson();
        reactLesson2.setTitle("Your First Component");
        reactLesson2.setSlug("first-component");
        reactLesson2.setType(LessonType.VIDEO);
        reactLesson2.setVideoUrl("https://www.youtube.com/watch?v=SqcY0GlETPk"); // Dummy React video
        reactLesson2.setOrderIndex(2);
        reactLesson2.setModule(reactModule1);
        reactModule1.getLessons().add(reactLesson2);

        reactCourse.getModules().add(reactModule1);
        courseRepository.save(reactCourse);

        // Course 2: Spring Boot Essentials
        Course springCourse = new Course();
        springCourse.setTitle("Spring Boot Essentials");
        springCourse.setDescription("Build production-grade applications with Spring Boot. REST APIs, JPA, Security.");
        springCourse.setImageUrl(
                "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"); // Tech
                                                                                                                  // image
        springCourse.setPublished(true);

        Module springModule1 = new Module();
        springModule1.setTitle("Getting Started");
        springModule1.setOrderIndex(1);
        springModule1.setCourse(springCourse);

        Lesson springLesson1 = new Lesson();
        springLesson1.setTitle("Setup Environment");
        springLesson1.setSlug("setup-env");
        springLesson1.setType(LessonType.TEXT);
        springLesson1.setContent("# Setup\nInstall JDK 17+ and Maven. Use start.spring.io to generate project.");
        springLesson1.setOrderIndex(1);
        springLesson1.setModule(springModule1);
        springModule1.getLessons().add(springLesson1);

        springCourse.getModules().add(springModule1);
        courseRepository.save(springCourse);

        // Course 3: Advanced TypeScript (Draft)
        Course tsCourse = new Course();
        tsCourse.setTitle("Advanced TypeScript");
        tsCourse.setDescription("Deep dive into TS types, generics, and decorators. (DRAFT)");
        tsCourse.setImageUrl(
                "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format&fit=crop");
        tsCourse.setPublished(false);

        Module tsModule1 = new Module();
        tsModule1.setTitle("Generics");
        tsModule1.setOrderIndex(1);
        tsModule1.setCourse(tsCourse);

        tsCourse.getModules().add(tsModule1);
        courseRepository.save(tsCourse);

        System.out.println("Sample data seeded!");
    }
}
