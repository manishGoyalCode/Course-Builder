package com.courseplatform.repository;

import com.courseplatform.model.Module;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface ModuleRepository extends JpaRepository<Module, UUID> {
}
