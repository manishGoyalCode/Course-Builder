import client from './client';
import type { Course } from '../types';

export const enrollCourse = async (courseId: string) => {
    const response = await client.post(`/student/enroll/${courseId}`);
    return response.data;
};

export const getEnrolledCourses = async () => {
    const response = await client.get<Course[]>('/student/dashboard');
    return response.data;
};

export const markLessonComplete = async (lessonId: string) => {
    const response = await client.post(`/student/lessons/${lessonId}/complete`);
    return response.data;
};

export const getCourseProgress = async (courseId: string) => {
    const response = await client.get<string[]>(`/student/courses/${courseId}/progress`);
    return response.data;
};
