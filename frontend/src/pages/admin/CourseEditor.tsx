import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Layout, Settings } from 'lucide-react';
import { getCourse } from '../../api/admin';
import type { CourseDetail } from '../../types';
import { CourseSettings } from '../../components/admin/studio/CourseSettings';
import { CurriculumStudio } from '../../components/admin/studio/CurriculumStudio';

export const CourseEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = !id;

    const [course, setCourse] = useState<CourseDetail | null>(null);
    const [activeTab, setActiveTab] = useState<'settings' | 'curriculum'>(isNew ? 'settings' : 'curriculum');

    useEffect(() => {
        if (!isNew && id) {
            loadCourse(id);
        }
    }, [id, isNew]);

    const loadCourse = async (courseId: string) => {
        try {
            const data = await getCourse(courseId);
            setCourse(data);
        } catch (error) {
            console.error('Failed to load course', error);
            navigate('/admin/courses');
        }
    };

    if (isNew) {
        return (
            <div>
                <div className="flex items-center mb-6 max-w-4xl mx-auto">
                    <button onClick={() => navigate('/admin/courses')} className="mr-4 text-gray-500 hover:text-gray-700">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
                    <h1 className="text-2xl font-bold text-gray-900">Create New Course</h1>
                </div>
                {/* For new courses, we force Settings view first */}
                <CourseSettings course={null} isNew={true} onUpdate={() => { }} />
            </div>
        );
    }

    if (!course) return <div>Loading...</div>;

    return (
        <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
                <div className="flex items-center">
                    <button onClick={() => navigate('/admin/courses')} className="mr-4 text-gray-500 hover:text-gray-700">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <h1 className="text-xl font-bold text-gray-900">{course.title}</h1>
                    <span className={`ml-4 px-2 py-0.5 rounded text-xs font-semibold uppercase ${course.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {course.published ? 'Published' : 'Draft'}
                    </span>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('curriculum')}
                        className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'curriculum' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <Layout className="w-4 h-4 mr-2" />
                        Curriculum
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'settings' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                    </button>
                </div>

                <div className="w-32">{/* Spacer for symmetry if needed */}</div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-hidden p-6">
                {activeTab === 'curriculum' && (
                    <CurriculumStudio course={course} onUpdate={() => loadCourse(course.id)} />
                )}
                {activeTab === 'settings' && (
                    <CourseSettings course={course} isNew={false} onUpdate={() => loadCourse(course.id)} />
                )}
            </div>
        </div>
    );
};
