import { useCallback, useRef, DragEvent } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
  ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { nodeTypes } from './nodes';
import { NodePalette } from './NodePalette';
import { NodeFormPanel } from './NodeFormPanel';
import { SandboxPanel } from './SandboxPanel';
import { useWorkflow } from '@/hooks/useWorkflow';
import type { NodeType } from '@/types/workflow';

function WorkflowCanvasInner() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null);
  
  const {
    nodes,
    edges,
    selectedNode,
    selectedNodeId,
    setSelectedNodeId,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    serializeWorkflow,
    importWorkflow,
    clearWorkflow,
  } = useWorkflow();

  const onInit = useCallback((instance: ReactFlowInstance) => {
    reactFlowInstance.current = instance;
  }, []);

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type || !reactFlowWrapper.current || !reactFlowInstance.current) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.current.screenToFlowPosition({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const nodeId = addNode(type, position);
      setSelectedNodeId(nodeId);
    },
    [addNode, setSelectedNodeId]
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: { id: string }) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  return (
    <div className="flex h-screen bg-canvas-background">
      {/* Left Sidebar - Node Palette */}
      <NodePalette />

      {/* Main Canvas */}
      <div 
        ref={reactFlowWrapper} 
        className="flex-1 relative"
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={onInit}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          fitView
          snapToGrid
          snapGrid={[15, 15]}
          defaultEdgeOptions={{
            type: 'smoothstep',
            animated: true,
          }}
          deleteKeyCode={['Backspace', 'Delete']}
        >
          <Background gap={15} size={1} color="hsl(var(--canvas-grid))" />
          <Controls className="!bg-card !border-border !shadow-md" />
          <MiniMap 
            className="!bg-card !border-border" 
            nodeColor={(node) => {
              const colors: Record<string, string> = {
                start: 'hsl(142, 71%, 45%)',
                task: 'hsl(217, 91%, 60%)',
                approval: 'hsl(280, 67%, 55%)',
                automated: 'hsl(32, 95%, 50%)',
                end: 'hsl(0, 84%, 60%)',
              };
              return colors[node.type || ''] || '#888';
            }}
          />
        </ReactFlow>

        {/* Header Overlay */}
        <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-md border border-border">
          <h1 className="text-lg font-semibold text-foreground">HR Workflow Designer</h1>
          <p className="text-xs text-muted-foreground">Drag nodes to build your workflow</p>
        </div>
      </div>

      {/* Right Panel - Form or Sandbox */}
      {selectedNode ? (
        <NodeFormPanel
          node={selectedNode}
          onUpdate={updateNodeData}
          onDelete={deleteNode}
          onClose={() => setSelectedNodeId(null)}
        />
      ) : (
        <SandboxPanel
          serializeWorkflow={serializeWorkflow}
          importWorkflow={importWorkflow}
          clearWorkflow={clearWorkflow}
        />
      )}
    </div>
  );
}

export function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner />
    </ReactFlowProvider>
  );
}
