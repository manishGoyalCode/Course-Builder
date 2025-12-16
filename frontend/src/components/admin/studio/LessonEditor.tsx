import { useState, useEffect, useMemo } from 'react';
import { Button } from '../../common/Button';
import { updateLesson } from '../../../api/admin';
import toast from 'react-hot-toast';
import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import type { Lesson } from '../../../types';

interface LessonEditorProps {
    lesson: Lesson;
    onUpdate: () => void;
}

export const LessonEditor = ({ lesson, onUpdate }: LessonEditorProps) => {
    const [formData, setFormData] = useState<Partial<Lesson>>(lesson);
    const [saving, setSaving] = useState(false);

    // Reset form when lesson changes
    useEffect(() => {
        setFormData(lesson);
    }, [lesson]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await updateLesson(lesson.id, formData);
            toast.success('Lesson saved');
            onUpdate();
        } catch (error) {
            console.error('Failed to save lesson', error);
            toast.error('Failed to save lesson');
        } finally {
            setSaving(false);
        }
    };

    const mdeOptions = useMemo(() => {
        return {
            autofocus: false,
            spellChecker: false,
            status: false,
            placeholder: "Write your lesson content here..."
        };
    }, []);

    return (
        <div className="bg-white h-full flex flex-col">
            <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">Edit Lesson</h2>
                <Button onClick={handleSubmit} disabled={saving} size="sm">
                    {saving ? 'Saving...' : 'Save Changes'}
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Lesson Title</label>
                    <input
                        type="text"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 text-lg font-medium"
                        value={formData.title || ''}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Content Type</label>
                    <select
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    >
                        <option value="VIDEO">Video</option>
                        <option value="TEXT">Text / Article</option>
                        <option value="PRACTICE">Practice / Quiz</option>
                    </select>
                </div>

                {formData.type === 'VIDEO' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Video URL (YouTube/Vimeo)</label>
                        <input
                            type="text"
                            placeholder="https://..."
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            value={formData.videoUrl || ''}
                            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                        />
                    </div>
                )}

                {(formData.type === 'TEXT' || formData.type === 'PRACTICE') && (
                    <div className="markdown-editor prose max-w-none">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                        <SimpleMDE
                            value={formData.content || ''}
                            onChange={(value) => setFormData({ ...formData, content: value })}
                            options={mdeOptions}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};
