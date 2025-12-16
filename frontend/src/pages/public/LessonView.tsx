import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPublicLesson, getPublicCourse } from '../../api/public';
import type { Lesson, CourseDetail } from '../../types';
import { ArrowLeft, PlayCircle, FileText, CheckSquare, ChevronDown, ChevronRight, Menu } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Skeleton } from '../../components/common/Skeleton';
import { useAuth } from '../../context/AuthContext';
import { markLessonComplete } from '../../api/student';
import toast from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';
import confetti from 'canvas-confetti';

export const LessonView = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();

    const [lesson, setLesson] = useState<Lesson | null>(null);
    const [course, setCourse] = useState<CourseDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(true); // For mobile toggle
    const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());
    const { user } = useAuth();
    const [completing, setCompleting] = useState(false);

    useEffect(() => {
        if (courseId && lessonId) {
            loadData(courseId, lessonId);
        }
    }, [courseId, lessonId]);

    const loadData = async (cId: string, lId: string) => {
        try {
            setLoading(true);
            // Parallel fetch
            const [lessonData, courseData] = await Promise.all([
                getPublicLesson(lId),
                getPublicCourse(cId)
            ]);

            setLesson(lessonData);
            setCourse(courseData);

            // Auto-expand the module containing this lesson
            // We find which module has this lesson
            const activeModule = courseData.modules.find(m => m.lessons.some(l => l.id === lId));
            if (activeModule) {
                setExpandedModules(prev => new Set(prev).add(activeModule.id));
            }

        } catch (error) {
            console.error('Failed to load data', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleModule = (modId: string) => {
        const newSet = new Set(expandedModules);
        if (newSet.has(modId)) newSet.delete(modId);
        else newSet.add(modId);
        setExpandedModules(newSet);
    };

    if (loading) return (
        <div className="flex h-screen bg-gray-50">
            <div className="w-80 border-r border-gray-200 bg-white p-4 hidden md:block">
                <Skeleton className="h-8 w-3/4 mb-6" />
                <Skeleton className="h-12 w-full mb-2" />
                <Skeleton className="h-12 w-full mb-2" />
                <Skeleton className="h-12 w-full mb-2" />
            </div>
            <div className="flex-1 p-8">
                <Skeleton className="h-8 w-1/2 mb-4" />
                <Skeleton className="h-96 w-full rounded-xl" />
            </div>
        </div>
    );

    if (!lesson || !course) return <div className="p-12 text-center">Content not found.</div>;

    return (
        <div className="flex h-[calc(100vh-64px)] bg-gray-50"> {/* Subtract header height */}

            {/* Mobile Sidebar Toggle */}
            <div className="md:hidden fixed bottom-4 right-4 z-50">
                <Button onClick={() => setSidebarOpen(!sidebarOpen)} className="rounded-full shadow-lg w-12 h-12 flex items-center justify-center p-0">
                    <Menu className="w-6 h-6" />
                </Button>
            </div>

            {/* Sidebar Navigation */}
            <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative z-40 w-80 h-full bg-white border-r border-gray-200 overflow-y-auto transition-transform duration-300 flex-shrink-0`}>
                <div className="p-4 border-b border-gray-100 bg-gray-50">
                    <Button variant="secondary" size="sm" onClick={() => navigate(`/courses/${courseId}`)} className="mb-2 w-full justify-start text-gray-600">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Course
                    </Button>
                    <h2 className="font-bold text-gray-900 truncate" title={course.title}>{course.title}</h2>
                </div>

                <div className="">
                    {course.modules.sort((a, b) => a.orderIndex - b.orderIndex).map(module => (
                        <div key={module.id} className="border-b border-gray-100 last:border-0">
                            <button
                                onClick={() => toggleModule(module.id)}
                                className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors text-left"
                            >
                                <span className="font-medium text-gray-800 text-sm">{module.title}</span>
                                {expandedModules.has(module.id) ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                            </button>

                            {expandedModules.has(module.id) && (
                                <div className="bg-gray-50">
                                    {module.lessons.sort((a, b) => a.orderIndex - b.orderIndex).map(l => {
                                        const isActive = l.id === lessonId;
                                        return (
                                            <Link
                                                key={l.id}
                                                to={`/courses/${courseId}/lessons/${l.id}`}
                                                className={`flex items-center px-4 py-3 text-sm transition-colors border-l-4 ${isActive ? 'bg-blue-50 border-blue-600 text-blue-700' : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100'}`}
                                            >
                                                <div className="mr-3 flex-shrink-0">
                                                    {l.type === 'VIDEO' && <PlayCircle className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />}
                                                    {l.type === 'TEXT' && <FileText className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />}
                                                    {l.type === 'PRACTICE' && <CheckSquare className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />}
                                                </div>
                                                <span className="truncate">{l.title}</span>
                                            </Link>
                                        );
                                    })}
                                    {module.lessons.length === 0 && <div className="p-4 text-xs text-gray-400 italic">No lessons</div>}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6 pb-6 border-b border-gray-200">
                        <div className="flex items-center text-sm text-gray-500 mb-2">
                            <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wide mr-2">{lesson.type}</span>
                            <span>Lesson {lesson.orderIndex}</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">{lesson.title}</h1>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                        {lesson.type === 'VIDEO' && lesson.videoUrl && (
                            <div className="aspect-video bg-black">
                                <iframe
                                    src={lesson.videoUrl.replace("watch?v=", "embed/")}
                                    className="w-full h-full"
                                    title={lesson.title}
                                    allowFullScreen
                                />
                            </div>
                        )}

                        {/* Mark Complete Button (Sticky or Top) */}
                        <div className="p-4 border-b border-gray-100 flex justify-end">
                            <Button onClick={async () => {
                                if (!user) return;
                                setCompleting(true);
                                try {
                                    if (lessonId) await markLessonComplete(lessonId);
                                    toast.success('Lesson completed!');
                                    // Trigger confetti
                                    confetti({
                                        particleCount: 100,
                                        spread: 70,
                                        origin: { y: 0.6 }
                                    });
                                } catch (e) {
                                    toast.error('Failed to mark complete');
                                } finally {
                                    setCompleting(false);
                                }
                            }} disabled={completing}
                                className={completing ? 'opacity-50' : 'bg-green-600 hover:bg-green-700 text-white border-none'}>
                                {completing ? 'Saving...' : 'Mark as Complete'}
                            </Button>
                        </div>

                        <div className="p-8 md:p-10 prose prose-lg prose-slate max-w-none prose-headings:font-extrabold prose-a:text-blue-600">
                            {lesson.content ? (
                                <ReactMarkdown>{lesson.content}</ReactMarkdown>
                            ) : (
                                lesson.type !== 'VIDEO' && <p className="text-gray-500 italic">No content available for this lesson.</p>
                            )}
                        </div>
                    </div>

                    {/* Navigation Footer */}
                    <div className="mt-8 flex justify-between">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                if (!course || !lessonId) return;
                                // Flatten all lessons
                                const allLessons = course.modules
                                    .sort((a, b) => a.orderIndex - b.orderIndex)
                                    .flatMap(m => m.lessons.sort((a, b) => a.orderIndex - b.orderIndex));
                                const currentIndex = allLessons.findIndex(l => l.id === lessonId);
                                if (currentIndex > 0) {
                                    navigate(`/courses/${courseId}/lessons/${allLessons[currentIndex - 1].id}`);
                                }
                            }}
                            disabled={!course || !lessonId || (() => {
                                const allLessons = course.modules
                                    .sort((a, b) => a.orderIndex - b.orderIndex)
                                    .flatMap(m => m.lessons.sort((a, b) => a.orderIndex - b.orderIndex));
                                const currentIndex = allLessons.findIndex(l => l.id === lessonId);
                                return currentIndex <= 0;
                            })()}
                        >
                            Previous Lesson
                        </Button>
                        <Button
                            onClick={() => {
                                if (!course || !lessonId) return;
                                // Flatten all lessons
                                const allLessons = course.modules
                                    .sort((a, b) => a.orderIndex - b.orderIndex)
                                    .flatMap(m => m.lessons.sort((a, b) => a.orderIndex - b.orderIndex));
                                const currentIndex = allLessons.findIndex(l => l.id === lessonId);
                                if (currentIndex >= 0 && currentIndex < allLessons.length - 1) {
                                    navigate(`/courses/${courseId}/lessons/${allLessons[currentIndex + 1].id}`);
                                }
                            }}
                            disabled={!course || !lessonId || (() => {
                                const allLessons = course.modules
                                    .sort((a, b) => a.orderIndex - b.orderIndex)
                                    .flatMap(m => m.lessons.sort((a, b) => a.orderIndex - b.orderIndex));
                                const currentIndex = allLessons.findIndex(l => l.id === lessonId);
                                return currentIndex < 0 || currentIndex >= allLessons.length - 1;
                            })()}
                        >
                            Next Lesson
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
