package com.courseplatform.controller;

import com.courseplatform.dto.CourseDTO;
import com.courseplatform.dto.LessonDTO;
import com.courseplatform.dto.ModuleDTO;
import com.courseplatform.model.LessonType;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.UUID;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AdminApiTest {

        @Autowired
        private MockMvc mockMvc;

        @Autowired
        private ObjectMapper objectMapper;

        @Test
        void testFullCourseLifecycle() throws Exception {
                // 1. Create Course
                CourseDTO courseDTO = new CourseDTO(null, "New Course", "Desc", "url", true, 0);
                MvcResult courseResult = mockMvc.perform(post("/api/admin/courses")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(courseDTO)))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.id").exists())
                                .andReturn();

                CourseDTO createdCourse = objectMapper.readValue(courseResult.getResponse().getContentAsString(),
                                CourseDTO.class);
                UUID courseId = createdCourse.id();

                // 2. Create Module
                ModuleDTO moduleDTO = new ModuleDTO(null, "Module 1", 1);
                MvcResult moduleResult = mockMvc.perform(post("/api/admin/courses/" + courseId + "/modules")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(moduleDTO)))
                                .andExpect(status().isOk())
                                .andReturn();

                // Simple extraction of Module ID (assuming direct serialization of entity)
                String moduleResp = moduleResult.getResponse().getContentAsString();
                String moduleIdStr = objectMapper.readTree(moduleResp).get("id").asText();
                UUID moduleId = UUID.fromString(moduleIdStr);

                // 3. Create Lesson
                LessonDTO lessonDTO = new LessonDTO(null, "Lesson 1", "l1", "Content", "vid", 1, LessonType.VIDEO);
                mockMvc.perform(post("/api/admin/modules/" + moduleId + "/lessons")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(lessonDTO)))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.title").value("Lesson 1"));

                // 4. Verify Course List
                mockMvc.perform(get("/api/admin/courses"))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$").isArray())
                                .andExpect(jsonPath("$[0].title").value("New Course"));
        }
}
