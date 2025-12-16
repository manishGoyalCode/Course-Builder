import axios from 'axios';
import type { Course, CourseDetail, Lesson } from '../types';

const client = axios.create({
    baseURL: 'http://localhost:8080/api/public',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getPublicCourses = async () => {
    const response = await client.get<Course[]>('/courses');
    return response.data;
};

export const getPublicCourse = async (id: string) => {
    const response = await client.get<CourseDetail>(`/courses/${id}`);
    return response.data;
};

export const getPublicLesson = async (id: string) => {
    const response = await client.get<Lesson>(`/lessons/${id}`);
    return response.data;
};
