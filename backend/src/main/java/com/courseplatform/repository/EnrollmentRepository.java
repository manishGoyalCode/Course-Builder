package com.courseplatform.repository;

import com.courseplatform.model.Course;
import com.courseplatform.model.Enrollment;
import com.courseplatform.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import java.util.UUID;

public interface EnrollmentRepository extends JpaRepository<Enrollment, UUID> {
    boolean existsByUserAndCourse(User user, Course course);

    List<Enrollment> findByUser(User user);
}
