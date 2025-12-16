package com.courseplatform;

import com.courseplatform.model.Course;
import com.courseplatform.model.Lesson;
import com.courseplatform.model.LessonType;
import com.courseplatform.model.Module;
import com.courseplatform.repository.CourseRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class SchemaTest {

    @Autowired
    CourseRepository courseRepository;

    @Test
    @Transactional
    void verifySchema() {
        // Create Course
        Course course = new Course();
        course.setTitle("Test Course");
        course.setDescription("A course for testing");
        course.setPublished(true);

        // Create Module
        Module module = new Module();
        module.setTitle("Module 1");
        module.setOrderIndex(1);
        module.setCourse(course);
        course.getModules().add(module);

        // Create Lesson
        Lesson lesson = new Lesson();
        lesson.setTitle("Lesson 1");
        lesson.setSlug("lesson-1");
        lesson.setType(LessonType.VIDEO);
        lesson.setOrderIndex(1);
        lesson.setModule(module);
        module.getLessons().add(lesson);

        // Save (Cascade should save everything)
        Course savedCourse = courseRepository.save(course);

        // Verify
        assertThat(savedCourse.getId()).isNotNull();
        assertThat(savedCourse.getModules()).hasSize(1);
        assertThat(savedCourse.getModules().get(0).getLessons()).hasSize(1);
        assertThat(savedCourse.getModules().get(0).getLessons().get(0).getTitle()).isEqualTo("Lesson 1");
    }
}
