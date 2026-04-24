import type { DragEvent } from 'react';
import type { NodeType } from '../types/workflow';

const items: Array<{ type: NodeType; label: string }> = [
  { type: 'start', label: 'Start Node' },
  { type: 'task', label: 'Task Node' },
  { type: 'approval', label: 'Approval Node' },
  { type: 'automated', label: 'Automated Step Node' },
  { type: 'end', label: 'End Node' }
];

export function Sidebar() {
  const onDragStart = (event: DragEvent<HTMLDivElement>, type: NodeType) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-60 border-r bg-white p-4">
      <h2 className="mb-3 text-lg font-semibold">Node Library</h2>
      <p className="mb-4 text-xs text-gray-500">Drag items to the canvas.</p>
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.type}
            draggable
            onDragStart={(event) => onDragStart(event, item.type)}
            className="cursor-grab rounded border border-gray-200 bg-gray-50 p-2 text-sm hover:bg-gray-100"
          >
            {item.label}
          </div>
        ))}
      </div>
    </aside>
  );
}
