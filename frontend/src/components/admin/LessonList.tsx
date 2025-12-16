import { useState } from 'react';
import { Plus, Edit, Trash2, FileVideo, FileText, CheckSquare } from 'lucide-react';
import type { Lesson } from '../../types';
import { createLesson, updateLesson, deleteLesson } from '../../api/admin';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface LessonListProps {
    moduleId: string;
    lessons: Lesson[];
    onUpdate: () => void;
}

export const LessonList = ({ moduleId, lessons, onUpdate }: LessonListProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
    const [formData, setFormData] = useState<Partial<Lesson>>({
        title: '',
        slug: '',
        videoUrl: '',
        content: '',
        type: 'VIDEO',
        orderIndex: 0
    });

    const handleOpenModal = (lesson?: Lesson) => {
        if (lesson) {
            setEditingLesson(lesson);
            setFormData(lesson);
        } else {
            setEditingLesson(null);
            setFormData({
                title: '',
                slug: '',
                videoUrl: '',
                content: '',
                type: 'VIDEO',
                orderIndex: lessons.length + 1
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingLesson) {
                await updateLesson(editingLesson.id, formData);
            } else {
                await createLesson(moduleId, formData);
            }
            setIsModalOpen(false);
            onUpdate();
        } catch (error) {
            console.error('Failed to save lesson', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Delete this lesson?')) return;
        try {
            await deleteLesson(id);
            onUpdate();
        } catch (error) {
            console.error('Failed to delete lesson', error);
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'VIDEO': return <FileVideo className="w-4 h-4 text-blue-500" />;
            case 'TEXT': return <FileText className="w-4 h-4 text-gray-500" />;
            case 'PRACTICE': return <CheckSquare className="w-4 h-4 text-green-500" />;
            default: return <FileText className="w-4 h-4" />;
        }
    };

    return (
        <div className="mt-2 space-y-2">
            {lessons.sort((a, b) => a.orderIndex - b.orderIndex).map((lesson) => (
                <div key={lesson.id} className="flex items-center justify-between bg-gray-50 p-2 rounded ml-6 border border-gray-200">
                    <div className="flex items-center space-x-3">
                        {getIcon(lesson.type)}
                        <span className="text-sm text-gray-700">{lesson.title}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button onClick={() => handleOpenModal(lesson)} className="p-1 text-gray-500 hover:text-blue-600">
                            <Edit className="w-3 h-3" />
                        </button>
                        <button onClick={() => handleDelete(lesson.id)} className="p-1 text-gray-500 hover:text-red-600">
                            <Trash2 className="w-3 h-3" />
                        </button>
                    </div>
                </div>
            ))}

            <div className="ml-6 mt-2">
                <Button size="sm" variant="secondary" onClick={() => handleOpenModal()}>
                    <Plus className="w-3 h-3 mr-1" /> Add Lesson
                </Button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingLesson ? 'Edit Lesson' : 'Add Lesson'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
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
                        <label className="block text-sm font-medium text-gray-700">Type</label>
                        <select
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                        >
                            <option value="VIDEO">Video</option>
                            <option value="TEXT">Text</option>
                            <option value="PRACTICE">Practice</option>
                        </select>
                    </div>

                    {formData.type === 'VIDEO' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Video URL</label>
                            <input
                                type="text"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                                value={formData.videoUrl}
                                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                            />
                        </div>
                    )}

                    {(formData.type === 'TEXT' || formData.type === 'PRACTICE') && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Content (Markdown)</label>
                            <textarea
                                rows={4}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            />
                        </div>
                    )}

                    <div className="flex justify-end pt-4">
                        <Button type="submit">Save Lesson</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};
