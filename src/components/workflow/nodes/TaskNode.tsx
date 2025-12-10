import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { ClipboardList } from 'lucide-react';
import type { TaskNodeData } from '@/types/workflow';

function TaskNodeComponent({ data, selected }: NodeProps<TaskNodeData>) {
  return (
    <div
      className={`
        relative px-4 py-3 min-w-[180px] rounded-lg
        bg-node-task-bg border-2 
        ${selected ? 'border-node-task shadow-lg ring-2 ring-node-task/30' : 'border-node-task/50'}
        shadow-node transition-all duration-200
      `}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-node-task !w-3 !h-3 !border-2 !border-white"
      />
      
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-node-task">
          <ClipboardList className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-node-task uppercase tracking-wide">Task</p>
          <p className="text-sm font-semibold text-foreground truncate">
            {data.title || 'New Task'}
          </p>
        </div>
      </div>
      
      {data.assignee && (
        <p className="mt-2 text-xs text-muted-foreground truncate">
          👤 {data.assignee}
        </p>
      )}
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-node-task !w-3 !h-3 !border-2 !border-white"
      />
    </div>
  );
}

export const TaskNode = memo(TaskNodeComponent);
