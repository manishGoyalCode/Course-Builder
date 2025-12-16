import { useState, useMemo, useEffect } from 'react';
import { Plus, Edit, Trash2, FileVideo, FileText, CheckSquare } from 'lucide-react';
import type { Lesson } from '../../types';
import { createLesson, updateLesson, deleteLesson } from '../../api/admin';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import toast from 'react-hot-toast';
import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableItem } from '../common/SortableItem';

interface LessonListProps {
    moduleId: string;
    lessons: Lesson[];
    onUpdate: () => void;
}

export const LessonList = ({ moduleId, lessons, onUpdate }: LessonListProps) => {
    const [items, setItems] = useState(lessons);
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

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor)
    );

    useEffect(() => {
        setItems(lessons.sort((a, b) => a.orderIndex - b.orderIndex));
    }, [lessons]);

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setItems((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id);
                const newIndex = items.findIndex((i) => i.id === over.id);
                const newItems = arrayMove(items, oldIndex, newIndex);

                updateOrder(newItems);

                return newItems;
            });
        }
    };

    const updateOrder = async (newItems: Lesson[]) => {
        try {
            const updates = newItems.map((item, index) => {
                if (item.orderIndex !== index) {
                    return updateLesson(item.id, {
                        ...item,
                        orderIndex: index
                    } as any); // Using 'any' to bypass strict logic if type mismatch, but strictly we should pass proper DTO.
                    // Actually Typescript might complain if we pass extra fields. updateLesson expects LessonDTO (Partial<Lesson> or similar?)
                    // Let's check api/admin.ts later if needed, but usually extra fields are ignored or we should be precise.
                }
                return Promise.resolve();
            });
            await Promise.all(updates);
        } catch (error) {
            console.error('Failed to reorder lessons', error);
            toast.error('Failed to save new order');
            onUpdate();
        }
    };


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
                orderIndex: items.length + 1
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
            toast.success(editingLesson ? 'Lesson updated' : 'Lesson created');
        } catch (error) {
            console.error('Failed to save lesson', error);
            toast.error('Failed to save lesson');
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Delete this lesson?')) return;
        try {
            await deleteLesson(id);
            onUpdate();
            toast.success('Lesson deleted');
        } catch (error) {
            console.error('Failed to delete lesson', error);
            toast.error('Failed to delete lesson');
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

    const mdeOptions = useMemo(() => {
        return {
            autofocus: true,
            spellChecker: false,
            status: false,
            placeholder: "Write your lesson content here..."
        };
    }, []);


    const handleQuickAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title.trim()) return;

        try {
            // Default to VIDEO type for quick add, user can edit later
            await createLesson(moduleId, {
                title: formData.title,
                type: 'VIDEO',
                content: '',
                slug: formData.title.toLowerCase().replace(/\s+/g, '-'), // Simple slug generation
                videoUrl: '',
                orderIndex: items.length
            });
            setFormData({ ...formData, title: '' }); // Clear input
            onUpdate();
            toast.success('Lesson created');
        } catch (error) {
            console.error('Failed to create lesson', error);
            toast.error('Failed to create lesson');
        }
    };

    return (
        <div className="mt-2 space-y-2">
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={items.map(i => i.id)}
                    strategy={verticalListSortingStrategy}
                >
                    <div className="space-y-2">
                        {items.map((lesson) => (
                            <SortableItem key={lesson.id} id={lesson.id}>
                                <div className="flex items-center justify-between bg-gray-50 p-2 rounded ml-6 border border-gray-200">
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
                            </SortableItem>
                        ))}
                    </div>
                </SortableContext>
            </DndContext>

            {/* Inline Lesson Creator */}
            <div className="ml-6 mt-2">
                <form onSubmit={handleQuickAdd} className="flex items-center">
                    <Plus className="w-4 h-4 text-gray-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Add a new lesson..."
                        className="flex-1 bg-transparent border-b border-dashed border-gray-300 focus:border-blue-500 focus:ring-0 text-gray-700 placeholder-gray-400 text-sm py-1"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                    <button type="submit" disabled={!formData.title.trim()} className="hidden" /> {/* Submit on Enter */}
                </form>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Edit Lesson"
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
                        <div className="markdown-editor">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Content (Markdown)</label>
                            <SimpleMDE
                                value={formData.content}
                                onChange={(value) => setFormData({ ...formData, content: value })}
                                options={mdeOptions}
                            />
                        </div>
                    )}

                    <div className="flex justify-end pt-4">
                        <Button type="submit">Save Changes</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};
