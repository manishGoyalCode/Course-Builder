import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getPublicCourse } from '../../api/public';
import type { CourseDetail } from '../../types';
import { PlayCircle, FileText, CheckSquare, Clock } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { enrollCourse, getEnrolledCourses } from '../../api/student';
import toast from 'react-hot-toast';

export const CourseDetails = () => {
    const { id } = useParams();
    const [course, setCourse] = useState<CourseDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());
    const [enrolling, setEnrolling] = useState(false);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) loadCourse(id);
    }, [id]);

    const loadCourse = async (courseId: string) => {
        try {
            const data = await getPublicCourse(courseId);
            setCourse(data);
        } catch (error) {
            console.error('Failed to load course', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user && id) {
            checkEnrollment();
        }
    }, [user, id]);

    const checkEnrollment = async () => {
        try {
            console.log("Checking enrollment for course:", id);
            const courses = await getEnrolledCourses();
            console.log("Enrolled courses:", courses);
            const matches = courses.some(c => c.id === id);
            console.log("Is enrolled?", matches);
            if (matches) {
                setIsEnrolled(true);
            }
        } catch (error: any) {
            console.error('Failed to check enrollment', error);
            if (error.response) {
                console.error('Error status:', error.response.status);
                console.error('Error data:', error.response.data);
            }
        }
    };

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        if (!id) return;

        setEnrolling(true);
        try {
            await enrollCourse(id);
            toast.success('Enrolled successfully!');
            navigate('/dashboard');
        } catch (error: any) {
            if (error.response && error.response.status === 400) {
                toast.error('You are already enrolled.');
                navigate('/dashboard');
            } else {
                toast.error('Failed to enroll.');
            }
        } finally {
            setEnrolling(false);
        }
    };

    const toggleModule = (modId: string) => {
        const newSet = new Set(expandedModules);
        if (newSet.has(modId)) newSet.delete(modId);
        else newSet.add(modId);
        setExpandedModules(newSet);
    };

    // Auto-expand first module on load
    useEffect(() => {
        if (course && course.modules.length > 0) {
            // Sort to find the first one
            const sorted = [...course.modules].sort((a, b) => a.orderIndex - b.orderIndex);
            if (sorted[0]) setExpandedModules(new Set([sorted[0].id]));
        }
    }, [course]);

    if (loading) return <div className="p-12 text-center">Loading...</div>;
    if (!course) return <div className="p-12 text-center">Course not found.</div>;

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{course.title}</h1>
                            <p className="text-lg text-gray-600 mb-8">{course.description}</p>
                            <div className="flex items-center space-x-4">
                                {isEnrolled ? (
                                    <Link to="/dashboard">
                                        <Button size="lg">Go to Dashboard</Button>
                                    </Link>
                                ) : (
                                    <Button size="lg" onClick={handleEnroll} disabled={enrolling}>
                                        {enrolling ? 'Enrolling...' : 'Enroll Now'}
                                    </Button>
                                )}
                                <div className="flex items-center text-gray-500 text-sm">
                                    <Clock className="w-5 h-5 mr-2" />
                                    <span>Self-paced</span>
                                </div>
                            </div>
                        </div>
                        <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden shadow-lg">
                            {course.imageUrl ? (
                                <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <PlayCircle className="w-20 h-20 text-gray-300" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Curriculum */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                    {course.modules.sort((a, b) => a.orderIndex - b.orderIndex).map((module) => (
                        <div key={module.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                            <button
                                onClick={() => toggleModule(module.id)}
                                className="w-full flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-200 hover:bg-gray-100 transition-colors"
                            >
                                <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
                                <div className="flex items-center text-gray-500">
                                    <span className="text-sm mr-4">{module.lessons.length} Lessons</span>
                                    {expandedModules.has(module.id) ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                    )}
                                </div>
                            </button>

                            {expandedModules.has(module.id) && (
                                <div className="divide-y divide-gray-100">
                                    {module.lessons.sort((a, b) => a.orderIndex - b.orderIndex).map((lesson) => (
                                        <Link to={`/courses/${course.id}/lessons/${lesson.id}`} key={lesson.id} className="flex items-center px-6 py-4 hover:bg-blue-50 transition-colors group">
                                            <div className="mr-4">
                                                {lesson.type === 'VIDEO' && <PlayCircle className="w-5 h-5 text-blue-600" />}
                                                {lesson.type === 'TEXT' && <FileText className="w-5 h-5 text-gray-600" />}
                                                {lesson.type === 'PRACTICE' && <CheckSquare className="w-5 h-5 text-green-600" />}
                                            </div>
                                            <span className="text-gray-700 font-medium group-hover:text-blue-700">{lesson.title}</span>
                                            <span className="ml-auto text-sm text-gray-400">Start</span>
                                        </Link>
                                    ))}
                                    {module.lessons.length === 0 && (
                                        <div className="px-6 py-4 text-sm text-gray-500 italic">No lessons in this module.</div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                {course.modules.length === 0 && (
                    <div className="text-center py-8 text-gray-500">Curriculum coming soon.</div>
                )}
            </div>
        </div>
    );
};
