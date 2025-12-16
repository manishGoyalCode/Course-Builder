import client from './client';
import type { Course, CourseDetail, Module, Lesson } from '../types';

// Dashboard
export const getDashboardStats = async () => {
    const response = await client.get('/admin/dashboard/stats');
    return response.data;
};

export const getCourses = async () => {
    const response = await client.get<Course[]>('/admin/courses');
    return response.data;
};

export const getCourse = async (id: string) => {
    const response = await client.get<CourseDetail>(`/admin/courses/${id}`);
    return response.data;
};

export const createCourse = async (data: Partial<Course>) => {
    const response = await client.post<Course>('/admin/courses', data);
    return response.data;
};

export const updateCourse = async (id: string, data: Partial<Course>) => {
    const response = await client.put<Course>(`/admin/courses/${id}`, data);
    return response.data;
};

export const deleteCourse = async (id: string) => {
    await client.delete(`/admin/courses/${id}`);
};

// Modules
export const createModule = async (courseId: string, data: Partial<Module>) => {
    const response = await client.post<Module>(`/admin/courses/${courseId}/modules`, data);
    return response.data;
};

export const updateModule = async (moduleId: string, data: Partial<Module>) => {
    const response = await client.put<Module>(`/admin/modules/${moduleId}`, data);
    return response.data;
};

export const deleteModule = async (moduleId: string) => {
    await client.delete(`/admin/modules/${moduleId}`);
};

// Lessons
export const createLesson = async (moduleId: string, data: Partial<Lesson>) => {
    const response = await client.post<Lesson>(`/admin/modules/${moduleId}/lessons`, data);
    return response.data;
};

export const updateLesson = async (lessonId: string, data: Partial<Lesson>) => {
    const response = await client.put<Lesson>(`/admin/lessons/${lessonId}`, data);
    return response.data;
};

export const deleteLesson = async (lessonId: string) => {
    await client.delete(`/admin/lessons/${lessonId}`);
};
