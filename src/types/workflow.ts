// Workflow Types for HR Workflow Designer

export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

// Base node data that all nodes share
export interface BaseNodeData {
  label: string;
  type: NodeType;
}

// Start Node Configuration
export interface StartNodeData extends BaseNodeData {
  type: 'start';
  title: string;
  metadata: Record<string, string>;
}

// Task Node Configuration
export interface TaskNodeData extends BaseNodeData {
  type: 'task';
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Record<string, string>;
}

// Approval Node Configuration
export interface ApprovalNodeData extends BaseNodeData {
  type: 'approval';
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

// Automated Step Node Configuration
export interface AutomatedNodeData extends BaseNodeData {
  type: 'automated';
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

// End Node Configuration
export interface EndNodeData extends BaseNodeData {
  type: 'end';
  endMessage: string;
  showSummary: boolean;
}

// Union type for all node data
export type WorkflowNodeData = 
  | StartNodeData 
  | TaskNodeData 
  | ApprovalNodeData 
  | AutomatedNodeData 
  | EndNodeData;

// Automation action from mock API
export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

// Workflow validation error
export interface ValidationError {
  nodeId?: string;
  message: string;
  type: 'error' | 'warning';
}

// Simulation step result
export interface SimulationStep {
  nodeId: string;
  nodeType: NodeType;
  title: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message: string;
  timestamp: number;
}

// Simulation result
export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors: ValidationError[];
  totalTime: number;
}

// Serialized workflow for API
export interface SerializedWorkflow {
  nodes: Array<{
    id: string;
    type: NodeType;
    data: WorkflowNodeData;
    position: { x: number; y: number };
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
}
