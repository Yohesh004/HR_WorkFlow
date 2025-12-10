// Custom hook for managing workflow state
import { useCallback, useState } from 'react';
import {
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  OnConnect,
} from 'reactflow';
import { v4 as uuidv4 } from 'uuid';
import type { 
  WorkflowNodeData, 
  NodeType, 
  StartNodeData, 
  TaskNodeData, 
  ApprovalNodeData, 
  AutomatedNodeData, 
  EndNodeData,
  SerializedWorkflow 
} from '@/types/workflow';

// Default data for each node type
const getDefaultNodeData = (type: NodeType): WorkflowNodeData => {
  switch (type) {
    case 'start':
      return {
        type: 'start',
        label: 'Start',
        title: 'Workflow Start',
        metadata: {},
      } as StartNodeData;
    case 'task':
      return {
        type: 'task',
        label: 'Task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: {},
      } as TaskNodeData;
    case 'approval':
      return {
        type: 'approval',
        label: 'Approval',
        title: 'Approval Required',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      } as ApprovalNodeData;
    case 'automated':
      return {
        type: 'automated',
        label: 'Automated',
        title: 'Automated Action',
        actionId: '',
        actionParams: {},
      } as AutomatedNodeData;
    case 'end':
      return {
        type: 'end',
        label: 'End',
        endMessage: 'Workflow completed successfully',
        showSummary: true,
      } as EndNodeData;
  }
};

export function useWorkflow() {
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNodeData>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Connect two nodes
  const onConnect: OnConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({
        ...connection,
        id: uuidv4(),
        type: 'smoothstep',
        animated: true,
      }, eds));
    },
    [setEdges]
  );

  // Add a new node to the canvas
  const addNode = useCallback(
    (type: NodeType, position: { x: number; y: number }) => {
      const newNode: Node<WorkflowNodeData> = {
        id: uuidv4(),
        type,
        position,
        data: getDefaultNodeData(type),
      };
      setNodes((nds) => [...nds, newNode]);
      return newNode.id;
    },
    [setNodes]
  );

  // Update node data
  const updateNodeData = useCallback(
    (nodeId: string, data: Partial<WorkflowNodeData>) => {
      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === nodeId) {
            return {
              ...node,
              data: { ...node.data, ...data } as WorkflowNodeData,
            };
          }
          return node;
        })
      );
    },
    [setNodes]
  );

  // Delete a node and its connected edges
  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== nodeId));
      setEdges((eds) => eds.filter((e) => e.source !== nodeId && e.target !== nodeId));
      if (selectedNodeId === nodeId) {
        setSelectedNodeId(null);
      }
    },
    [setNodes, setEdges, selectedNodeId]
  );

  // Delete an edge
  const deleteEdge = useCallback(
    (edgeId: string) => {
      setEdges((eds) => eds.filter((e) => e.id !== edgeId));
    },
    [setEdges]
  );

  // Get the selected node
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Serialize workflow for API
  const serializeWorkflow = useCallback((): SerializedWorkflow => {
    return {
      nodes: nodes.map((n) => ({
        id: n.id,
        type: n.data.type,
        data: n.data,
        position: n.position,
      })),
      edges: edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
      })),
    };
  }, [nodes, edges]);

  // Import workflow from JSON
  const importWorkflow = useCallback(
    (workflow: SerializedWorkflow) => {
      const importedNodes: Node<WorkflowNodeData>[] = workflow.nodes.map((n) => ({
        id: n.id,
        type: n.type,
        position: n.position,
        data: n.data,
      }));
      
      const importedEdges: Edge[] = workflow.edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        type: 'smoothstep',
        animated: true,
      }));
      
      setNodes(importedNodes);
      setEdges(importedEdges);
      setSelectedNodeId(null);
    },
    [setNodes, setEdges]
  );

  // Clear the workflow
  const clearWorkflow = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSelectedNodeId(null);
  }, [setNodes, setEdges]);

  return {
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
    deleteEdge,
    serializeWorkflow,
    importWorkflow,
    clearWorkflow,
  };
}
