import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPublicLesson } from '../../api/public';
import type { Lesson } from '../../types';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';

export const LessonView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [lesson, setLesson] = useState<Lesson | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) loadLesson(id);
    }, [id]);

    const loadLesson = async (lessonId: string) => {
        try {
            const data = await getPublicLesson(lessonId);
            setLesson(data);
        } catch (error) {
            console.error('Failed to load lesson', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-12 text-center">Loading...</div>;
    if (!lesson) return <div className="p-12 text-center">Lesson not found.</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Button variant="secondary" onClick={() => navigate(-1)} className="mb-4">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Course
                </Button>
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

                <div className="p-8 prose max-w-none">
                    {lesson.content ? (
                        <div className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                            {lesson.content}
                        </div>
                    ) : (
                        lesson.type !== 'VIDEO' && <p className="text-gray-500 italic">No content available for this lesson.</p>
                    )}
                </div>
            </div>
        </div>
    );
};
