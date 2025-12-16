package com.courseplatform.repository;

import com.courseplatform.model.Lesson;
import com.courseplatform.model.Progress;
import com.courseplatform.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;
import java.util.List;

public interface ProgressRepository extends JpaRepository<Progress, UUID> {
    Optional<Progress> findByUserAndLesson(User user, Lesson lesson);

    List<Progress> findByUserAndLesson_Module_Course_Id(User user, UUID courseId);
}
