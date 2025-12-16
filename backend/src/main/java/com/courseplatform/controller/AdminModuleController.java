package com.courseplatform.controller;

import com.courseplatform.dto.ModuleDTO;
import com.courseplatform.model.Course;
import com.courseplatform.model.Module;
import com.courseplatform.repository.CourseRepository;
import com.courseplatform.repository.ModuleRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
public class AdminModuleController {

    private final CourseRepository courseRepository;
    private final ModuleRepository moduleRepository;

    public AdminModuleController(CourseRepository courseRepository, ModuleRepository moduleRepository) {
        this.courseRepository = courseRepository;
        this.moduleRepository = moduleRepository;
    }

    @PostMapping("/courses/{courseId}/modules")
    public ResponseEntity<Module> createModule(@PathVariable UUID courseId, @RequestBody ModuleDTO dto) {
        return courseRepository.findById(courseId)
                .map(course -> {
                    Module module = new Module();
                    module.setTitle(dto.title());
                    module.setOrderIndex(dto.orderIndex());
                    module.setCourse(course);
                    return ResponseEntity.ok(moduleRepository.save(module));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/modules/{id}")
    public ResponseEntity<Module> updateModule(@PathVariable UUID id, @RequestBody ModuleDTO dto) {
        return moduleRepository.findById(id)
                .map(module -> {
                    module.setTitle(dto.title());
                    module.setOrderIndex(dto.orderIndex());
                    return ResponseEntity.ok(moduleRepository.save(module));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/modules/{id}")
    public ResponseEntity<Void> deleteModule(@PathVariable UUID id) {
        if (moduleRepository.existsById(id)) {
            moduleRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
