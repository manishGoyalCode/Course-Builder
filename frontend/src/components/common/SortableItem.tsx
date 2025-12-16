import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

interface SortableItemProps {
    id: string;
    children: React.ReactNode;
}

export function SortableItem({ id, children }: SortableItemProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 2 : 1,
        position: 'relative' as const,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex">
            <div
                {...attributes}
                {...listeners}
                className="mr-2 flex items-center justify-center cursor-grab text-gray-300 hover:text-gray-600 active:cursor-grabbing outline-none transition-colors"
                title="Drag to reorder"
            >
                <GripVertical className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
                {children}
            </div>
        </div>
    );
}
