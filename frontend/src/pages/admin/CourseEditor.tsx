import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { createCourse, getCourse, updateCourse } from '../../api/admin';
import type { CourseDetail } from '../../types';
import { Button } from '../../components/common/Button';
import { ModuleList } from '../../components/admin/ModuleList';
import toast from 'react-hot-toast';

export const CourseEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = !id; // If no ID, we are creating

    const [course, setCourse] = useState<CourseDetail | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        imageUrl: '',
        published: false,
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isNew && id) {
            loadCourse(id);
        }
    }, [id, isNew]);

    const loadCourse = async (courseId: string) => {
        try {
            const data = await getCourse(courseId);
            setCourse(data);
            setFormData({
                title: data.title,
                description: data.description,
                imageUrl: data.imageUrl || '',
                published: data.published,
            });
        } catch (error) {
            console.error('Failed to load course', error);
            navigate('/admin/courses');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isNew) {
                await createCourse(formData);
                navigate('/admin/courses');
            } else if (id) {
                await updateCourse(id, formData);
                toast.success('Course saved successfully!');
                loadCourse(id); // Reload to get fresh state
            }
        } catch (error) {
            console.error('Failed to save course', error);
            toast.error('Failed to save course.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
                <button onClick={() => navigate('/admin/courses')} className="mr-4 text-gray-500 hover:text-gray-700">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-bold text-gray-900">{isNew ? 'Create Course' : 'Edit Course'}</h1>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input
                            type="text"
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            rows={4}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Image URL</label>
                        <input
                            type="url"
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            value={formData.imageUrl}
                            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        />
                    </div>

                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            checked={formData.published}
                            onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                        />
                        <label className="ml-2 block text-sm text-gray-900">Published</label>
                    </div>

                    <div className="flex justify-end">
                        <Button type="submit" disabled={loading}>
                            <Save className="w-4 h-4 mr-2" />
                            {loading ? 'Saving...' : 'Save Course'}
                        </Button>
                    </div>
                </form>
            </div>

            {!isNew && course && (
                <div className="mt-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Curriculum</h2>
                    <ModuleList
                        courseId={course.id}
                        modules={course.modules}
                        onUpdate={() => loadCourse(course.id)}
                    />
                </div>
            )}
        </div>
    );
};
