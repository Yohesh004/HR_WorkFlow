import { DragEvent } from 'react';
import { Play, ClipboardList, UserCheck, Zap, Square, GripVertical } from 'lucide-react';
import type { NodeType } from '@/types/workflow';

interface NodeItem {
  type: NodeType;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const nodeItems: NodeItem[] = [
  {
    type: 'start',
    label: 'Start',
    description: 'Entry point',
    icon: <Play className="w-4 h-4" />,
    color: 'bg-node-start text-white',
  },
  {
    type: 'task',
    label: 'Task',
    description: 'Human task',
    icon: <ClipboardList className="w-4 h-4" />,
    color: 'bg-node-task text-white',
  },
  {
    type: 'approval',
    label: 'Approval',
    description: 'Approval step',
    icon: <UserCheck className="w-4 h-4" />,
    color: 'bg-node-approval text-white',
  },
  {
    type: 'automated',
    label: 'Automated',
    description: 'System action',
    icon: <Zap className="w-4 h-4" />,
    color: 'bg-node-automated text-white',
  },
  {
    type: 'end',
    label: 'End',
    description: 'Completion',
    icon: <Square className="w-4 h-4" />,
    color: 'bg-node-end text-white',
  },
];

export function NodePalette() {
  const onDragStart = (event: DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="bg-sidebar p-4 w-64 border-r border-sidebar-border h-full">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-sidebar-foreground">Nodes</h2>
        <p className="text-xs text-sidebar-foreground/60">Drag to canvas</p>
      </div>
      
      <div className="space-y-2">
        {nodeItems.map((item) => (
          <div
            key={item.type}
            draggable
            onDragStart={(e) => onDragStart(e, item.type)}
            className="
              flex items-center gap-3 p-3 rounded-lg
              bg-sidebar-accent hover:bg-sidebar-accent/80
              border border-sidebar-border
              cursor-grab active:cursor-grabbing
              transition-colors duration-150
              group
            "
          >
            <div className={`p-2 rounded-md ${item.color}`}>
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground">{item.label}</p>
              <p className="text-xs text-sidebar-foreground/60">{item.description}</p>
            </div>
            <GripVertical className="w-4 h-4 text-sidebar-foreground/40 group-hover:text-sidebar-foreground/60" />
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-3 rounded-lg bg-sidebar-accent/50 border border-sidebar-border">
        <p className="text-xs text-sidebar-foreground/70 leading-relaxed">
          💡 <strong>Tip:</strong> Connect nodes by dragging from one handle to another.
        </p>
      </div>
    </div>
  );
}
