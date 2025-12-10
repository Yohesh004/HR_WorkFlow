import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Square } from 'lucide-react';
import type { EndNodeData } from '@/types/workflow';

function EndNodeComponent({ data, selected }: NodeProps<EndNodeData>) {
  return (
    <div
      className={`
        relative px-4 py-3 min-w-[160px] rounded-lg
        bg-node-end-bg border-2 
        ${selected ? 'border-node-end shadow-lg ring-2 ring-node-end/30' : 'border-node-end/50'}
        shadow-node transition-all duration-200
      `}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-node-end !w-3 !h-3 !border-2 !border-white"
      />
      
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-node-end">
          <Square className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-medium text-node-end uppercase tracking-wide">End</p>
          <p className="text-sm font-semibold text-foreground truncate max-w-[120px]">
            {data.endMessage ? 'Complete' : 'Workflow End'}
          </p>
        </div>
      </div>
      
      {data.showSummary && (
        <p className="mt-2 text-xs text-muted-foreground">
          📋 Summary enabled
        </p>
      )}
    </div>
  );
}

export const EndNode = memo(EndNodeComponent);
