import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { UserCheck } from 'lucide-react';
import type { ApprovalNodeData } from '@/types/workflow';

function ApprovalNodeComponent({ data, selected }: NodeProps<ApprovalNodeData>) {
  return (
    <div
      className={`
        relative px-4 py-3 min-w-[180px] rounded-lg
        bg-node-approval-bg border-2 
        ${selected ? 'border-node-approval shadow-lg ring-2 ring-node-approval/30' : 'border-node-approval/50'}
        shadow-node transition-all duration-200
      `}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-node-approval !w-3 !h-3 !border-2 !border-white"
      />
      
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-node-approval">
          <UserCheck className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-node-approval uppercase tracking-wide">Approval</p>
          <p className="text-sm font-semibold text-foreground truncate">
            {data.title || 'Approval Required'}
          </p>
        </div>
      </div>
      
      {data.approverRole && (
        <p className="mt-2 text-xs text-muted-foreground">
          🔐 {data.approverRole}
        </p>
      )}
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-node-approval !w-3 !h-3 !border-2 !border-white"
      />
    </div>
  );
}

export const ApprovalNode = memo(ApprovalNodeComponent);
