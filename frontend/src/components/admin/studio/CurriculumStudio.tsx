import { useState } from 'react';
import { ModuleList } from '../ModuleList'; // We will modify this to support selection
import { LessonEditor } from './LessonEditor';
import type { CourseDetail, Lesson } from '../../../types';

interface CurriculumStudioProps {
    course: CourseDetail;
    onUpdate: () => void;
}

export const CurriculumStudio = ({ course, onUpdate }: CurriculumStudioProps) => {
    const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

    // Helper to find lesson object by ID
    const selectedLesson = course.modules
        .flatMap(m => m.lessons)
        .find(l => l.id === selectedLessonId);

    return (
        <div className="flex h-[calc(100vh-200px)] border rounded-lg overflow-hidden bg-white shadow-sm">
            {/* Left Sidebar: Outline */}
            <div className="w-1/3 border-r border-gray-200 bg-gray-50 flex flex-col">
                <div className="p-4 border-b border-gray-200 bg-white">
                    <h3 className="font-bold text-gray-700">Course Outline</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                    <ModuleList
                        courseId={course.id}
                        modules={course.modules}
                        onUpdate={onUpdate}
                        selectedLessonId={selectedLessonId}
                        onSelectLesson={setSelectedLessonId}
                    />
                </div>
            </div>

            {/* Right Panel: Editor */}
            <div className="w-2/3 bg-white">
                {selectedLesson ? (
                    <LessonEditor lesson={selectedLesson} onUpdate={onUpdate} />
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400">
                        <p>Select a lesson from the left to edit</p>
                    </div>
                )}
            </div>
        </div>
    );
};
