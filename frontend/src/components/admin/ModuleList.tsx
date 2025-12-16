import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import type { Module, Lesson } from '../../types';
import { createModule, updateModule, deleteModule } from '../../api/admin';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { LessonList } from './LessonList';
import toast from 'react-hot-toast';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableItem } from '../common/SortableItem';

interface ModuleWithLessons extends Module {
    lessons: Lesson[];
}

interface ModuleListProps {
    courseId: string;
    modules: ModuleWithLessons[];
    onUpdate: () => void;
}

export const ModuleList = ({ courseId, modules, onUpdate }: ModuleListProps) => {
    const [items, setItems] = useState(modules);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingModule, setEditingModule] = useState<Module | null>(null);
    const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());
    const [formData, setFormData] = useState({ title: '', orderIndex: 0 });

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor)
    );

    useEffect(() => {
        setItems(modules.sort((a, b) => a.orderIndex - b.orderIndex));
    }, [modules]);

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setItems((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id);
                const newIndex = items.findIndex((i) => i.id === over.id);
                const newItems = arrayMove(items, oldIndex, newIndex);

                // Trigger updates
                updateOrder(newItems);

                return newItems;
            });
        }
    };

    const updateOrder = async (newItems: ModuleWithLessons[]) => {
        try {
            const updates = newItems.map((item, index) => {
                if (item.orderIndex !== index) {
                    return updateModule(item.id, { title: item.title, orderIndex: index });
                }
                return Promise.resolve();
            });
            await Promise.all(updates);
            // Silent success, no toast needed for reorder usually
        } catch (error) {
            console.error('Failed to reorder modules', error);
            toast.error('Failed to save new order');
            onUpdate(); // Revert on error
        }
    };

    const toggleExpand = (moduleId: string) => {
        const newExpanded = new Set(expandedModules);
        if (newExpanded.has(moduleId)) {
            newExpanded.delete(moduleId);
        } else {
            newExpanded.add(moduleId);
        }
        setExpandedModules(newExpanded);
    };

    const handleOpenModal = (module?: Module) => {
        if (module) {
            setEditingModule(module);
            setFormData({ title: module.title, orderIndex: module.orderIndex });
        } else {
            setEditingModule(null);
            setFormData({ title: '', orderIndex: items.length + 1 });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingModule) {
                await updateModule(editingModule.id, formData);
            } else {
                await createModule(courseId, formData);
            }
            setIsModalOpen(false);
            onUpdate();
            toast.success(editingModule ? 'Module updated' : 'Module created');
        } catch (error) {
            console.error('Failed to save module', error);
            toast.error('Failed to save module');
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Delete this module? All lessons inside will be deleted.')) return;
        try {
            await deleteModule(id);
            onUpdate();
            toast.success('Module deleted');
        } catch (error) {
            console.error('Failed to delete module', error);
            toast.error('Failed to delete module');
        }
    };

    return (
        <div className="space-y-4">
            <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
            >
                <SortableContext
                    items={items.map(i => i.id)}
                    strategy={verticalListSortingStrategy}
                >
                    <div className="space-y-4">
                        {items.map((module) => (
                            <SortableItem key={module.id} id={module.id}>
                                <div className="bg-white border border-gray-200 rounded-lg p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <button onClick={() => toggleExpand(module.id)} className="text-gray-500 hover:text-gray-700">
                                                {expandedModules.has(module.id) ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                                            </button>
                                            <h3 className="text-lg font-medium text-gray-900">{module.title}</h3>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <button onClick={() => handleOpenModal(module)} className="p-1 text-gray-500 hover:text-blue-600">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button onClick={() => handleDelete(module.id)} className="p-1 text-gray-500 hover:text-red-600">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    {expandedModules.has(module.id) && (
                                        <div className="mt-4 border-t pt-4 pl-8">
                                            <LessonList moduleId={module.id} lessons={module.lessons} onUpdate={onUpdate} />
                                        </div>
                                    )}
                                </div>
                            </SortableItem>
                        ))}
                    </div>
                </SortableContext>
            </DndContext>

            <div className="mt-6">
                <Button onClick={() => handleOpenModal()} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Module
                </Button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingModule ? 'Edit Module' : 'Add Module'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Module Title</label>
                        <input
                            type="text"
                            required
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div className="flex justify-end pt-4">
                        <Button type="submit">Save Module</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};
