export interface Course {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
    published: boolean;
    moduleCount?: number;
    progressPercentage?: number;
    completedLessons?: number;
    totalLessons?: number;
}

export interface Module {
    id: string;
    title: string;
    orderIndex: number;
}

export interface Lesson {
    id: string;
    title: string;
    slug: string;
    content: string;
    videoUrl: string;
    orderIndex: number;
    type: 'VIDEO' | 'TEXT' | 'PRACTICE';
}

export interface CourseDetail extends Course {
    modules: (Module & { lessons: Lesson[] })[];
}
