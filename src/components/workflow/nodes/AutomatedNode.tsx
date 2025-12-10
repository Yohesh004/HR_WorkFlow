import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Zap } from 'lucide-react';
import type { AutomatedNodeData } from '@/types/workflow';

function AutomatedNodeComponent({ data, selected }: NodeProps<AutomatedNodeData>) {
  return (
    <div
      className={`
        relative px-4 py-3 min-w-[180px] rounded-lg
        bg-node-automated-bg border-2 
        ${selected ? 'border-node-automated shadow-lg ring-2 ring-node-automated/30' : 'border-node-automated/50'}
        shadow-node transition-all duration-200
      `}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-node-automated !w-3 !h-3 !border-2 !border-white"
      />
      
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-node-automated">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-node-automated uppercase tracking-wide">Automated</p>
          <p className="text-sm font-semibold text-foreground truncate">
            {data.title || 'Automated Action'}
          </p>
        </div>
      </div>
      
      {data.actionId && (
        <p className="mt-2 text-xs text-muted-foreground truncate">
          ⚡ {data.actionId}
        </p>
      )}
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-node-automated !w-3 !h-3 !border-2 !border-white"
      />
    </div>
  );
}

export const AutomatedNode = memo(AutomatedNodeComponent);
