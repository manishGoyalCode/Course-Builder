import { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { createCourse, updateCourse } from '../../../api/admin';
import { Button } from '../../common/Button';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface CourseSettingsProps {
    course: any; // Using any for simplicity now, should be CourseDetail
    isNew: boolean;
    onUpdate: () => void;
}

export const CourseSettings = ({ course, isNew, onUpdate }: CourseSettingsProps) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        imageUrl: '',
        published: false,
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (course) {
            setFormData({
                title: course.title,
                description: course.description,
                imageUrl: course.imageUrl || '',
                published: course.published,
            });
        }
    }, [course]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isNew) {
                const newCourse = await createCourse(formData);
                toast.success('Course created!');
                navigate(`/admin/courses/${newCourse.id}`);
            } else {
                await updateCourse(course.id, formData);
                toast.success('Course saved successfully!');
                onUpdate();
            }
        } catch (error) {
            console.error('Failed to save course', error);
            toast.error('Failed to save course.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white shadow rounded-lg p-6 max-w-4xl mx-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Course Settings</h2>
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
                        {loading ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>
            </form>
        </div>
    );
};
