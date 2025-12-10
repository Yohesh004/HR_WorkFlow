// Mock API Layer for HR Workflow Designer
import type { AutomationAction, SerializedWorkflow, SimulationResult, SimulationStep, ValidationError } from '@/types/workflow';

// Simulated network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock automation actions available in the system
const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'send_slack', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'create_ticket', label: 'Create Support Ticket', params: ['title', 'priority', 'assignee'] },
  { id: 'update_hris', label: 'Update HRIS Record', params: ['employeeId', 'field', 'value'] },
  { id: 'schedule_meeting', label: 'Schedule Meeting', params: ['attendees', 'duration', 'title'] },
];

// GET /automations - Returns list of available automation actions
export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(300);
  return mockAutomations;
}

// Validate workflow structure
function validateWorkflow(workflow: SerializedWorkflow): ValidationError[] {
  const errors: ValidationError[] = [];
  
  // Check for start node
  const startNodes = workflow.nodes.filter(n => n.type === 'start');
  if (startNodes.length === 0) {
    errors.push({ message: 'Workflow must have a Start node', type: 'error' });
  } else if (startNodes.length > 1) {
    errors.push({ message: 'Workflow can only have one Start node', type: 'error' });
  }
  
  // Check for end node
  const endNodes = workflow.nodes.filter(n => n.type === 'end');
  if (endNodes.length === 0) {
    errors.push({ message: 'Workflow must have an End node', type: 'error' });
  }
  
  // Check for disconnected nodes
  const connectedNodeIds = new Set<string>();
  workflow.edges.forEach(edge => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });
  
  workflow.nodes.forEach(node => {
    if (!connectedNodeIds.has(node.id) && workflow.nodes.length > 1) {
      errors.push({ 
        nodeId: node.id, 
        message: `Node "${node.data.label}" is not connected`, 
        type: 'warning' 
      });
    }
  });
  
  // Check that start node has no incoming edges
  const startNode = startNodes[0];
  if (startNode) {
    const hasIncoming = workflow.edges.some(e => e.target === startNode.id);
    if (hasIncoming) {
      errors.push({ 
        nodeId: startNode.id, 
        message: 'Start node cannot have incoming connections', 
        type: 'error' 
      });
    }
  }
  
  // Check that end node has no outgoing edges
  endNodes.forEach(endNode => {
    const hasOutgoing = workflow.edges.some(e => e.source === endNode.id);
    if (hasOutgoing) {
      errors.push({ 
        nodeId: endNode.id, 
        message: 'End node cannot have outgoing connections', 
        type: 'error' 
      });
    }
  });
  
  // Simple cycle detection using DFS
  const adjacencyList = new Map<string, string[]>();
  workflow.nodes.forEach(n => adjacencyList.set(n.id, []));
  workflow.edges.forEach(e => {
    const list = adjacencyList.get(e.source);
    if (list) list.push(e.target);
  });
  
  const visited = new Set<string>();
  const recStack = new Set<string>();
  
  function hasCycle(nodeId: string): boolean {
    visited.add(nodeId);
    recStack.add(nodeId);
    
    const neighbors = adjacencyList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (hasCycle(neighbor)) return true;
      } else if (recStack.has(neighbor)) {
        return true;
      }
    }
    
    recStack.delete(nodeId);
    return false;
  }
  
  for (const node of workflow.nodes) {
    if (!visited.has(node.id)) {
      if (hasCycle(node.id)) {
        errors.push({ message: 'Workflow contains a cycle', type: 'error' });
        break;
      }
    }
  }
  
  return errors;
}

// POST /simulate - Simulates workflow execution
export async function simulateWorkflow(workflow: SerializedWorkflow): Promise<SimulationResult> {
  await delay(500);
  
  const errors = validateWorkflow(workflow);
  const hasErrors = errors.some(e => e.type === 'error');
  
  if (hasErrors) {
    return {
      success: false,
      steps: [],
      errors,
      totalTime: 0,
    };
  }
  
  // Build execution order using topological sort
  const inDegree = new Map<string, number>();
  const adjacencyList = new Map<string, string[]>();
  
  workflow.nodes.forEach(n => {
    inDegree.set(n.id, 0);
    adjacencyList.set(n.id, []);
  });
  
  workflow.edges.forEach(e => {
    inDegree.set(e.target, (inDegree.get(e.target) || 0) + 1);
    adjacencyList.get(e.source)?.push(e.target);
  });
  
  const queue: string[] = [];
  inDegree.forEach((degree, nodeId) => {
    if (degree === 0) queue.push(nodeId);
  });
  
  const executionOrder: string[] = [];
  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    executionOrder.push(nodeId);
    
    adjacencyList.get(nodeId)?.forEach(neighbor => {
      inDegree.set(neighbor, (inDegree.get(neighbor) || 0) - 1);
      if (inDegree.get(neighbor) === 0) {
        queue.push(neighbor);
      }
    });
  }
  
  // Simulate execution
  const steps: SimulationStep[] = [];
  let currentTime = Date.now();
  
  for (const nodeId of executionOrder) {
    const node = workflow.nodes.find(n => n.id === nodeId);
    if (!node) continue;
    
    await delay(200); // Simulate processing time
    currentTime += Math.random() * 1000 + 500;
    
    let message = '';
    switch (node.type) {
      case 'start':
        message = 'Workflow started';
        break;
      case 'task':
        message = `Task assigned to ${(node.data as any).assignee || 'unassigned'}`;
        break;
      case 'approval':
        message = `Pending approval from ${(node.data as any).approverRole || 'approver'}`;
        break;
      case 'automated':
        const actionId = (node.data as any).actionId;
        const action = mockAutomations.find(a => a.id === actionId);
        message = `Executed: ${action?.label || 'Unknown action'}`;
        break;
      case 'end':
        message = (node.data as any).endMessage || 'Workflow completed';
        break;
    }
    
    steps.push({
      nodeId,
      nodeType: node.type,
      title: node.data.label,
      status: 'completed',
      message,
      timestamp: currentTime,
    });
  }
  
  return {
    success: true,
    steps,
    errors,
    totalTime: steps.length > 0 ? steps[steps.length - 1].timestamp - steps[0].timestamp : 0,
  };
}
