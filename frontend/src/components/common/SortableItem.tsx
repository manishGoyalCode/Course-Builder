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
                className="mr-2 pt-5 cursor-grab text-gray-400 hover:text-gray-600 active:cursor-grabbing outline-none"
            >
                <GripVertical className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
                {children}
            </div>
        </div>
    );
}
