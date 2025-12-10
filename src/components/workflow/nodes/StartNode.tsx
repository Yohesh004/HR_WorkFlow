import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Play } from 'lucide-react';
import type { StartNodeData } from '@/types/workflow';

function StartNodeComponent({ data, selected }: NodeProps<StartNodeData>) {
  return (
    <div
      className={`
        relative px-4 py-3 min-w-[160px] rounded-lg
        bg-node-start-bg border-2 
        ${selected ? 'border-node-start shadow-lg ring-2 ring-node-start/30' : 'border-node-start/50'}
        shadow-node transition-all duration-200
      `}
    >
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-node-start">
          <Play className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-medium text-node-start uppercase tracking-wide">Start</p>
          <p className="text-sm font-semibold text-foreground truncate max-w-[120px]">
            {data.title || 'Workflow Start'}
          </p>
        </div>
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-node-start !w-3 !h-3 !border-2 !border-white"
      />
    </div>
  );
}

export const StartNode = memo(StartNodeComponent);
