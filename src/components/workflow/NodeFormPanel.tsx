import { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { getAutomations } from '@/api/mockApi';
import type { Node } from 'reactflow';
import type { 
  WorkflowNodeData, 
  StartNodeData, 
  TaskNodeData, 
  ApprovalNodeData, 
  AutomatedNodeData, 
  EndNodeData,
  AutomationAction 
} from '@/types/workflow';

interface NodeFormPanelProps {
  node: Node<WorkflowNodeData>;
  onUpdate: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  onDelete: (nodeId: string) => void;
  onClose: () => void;
}

export function NodeFormPanel({ node, onUpdate, onDelete, onClose }: NodeFormPanelProps) {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  
  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  const handleUpdate = (updates: Partial<WorkflowNodeData>) => {
    onUpdate(node.id, updates);
  };

  const nodeTypeLabels = {
    start: 'Start Node',
    task: 'Task Node',
    approval: 'Approval Node',
    automated: 'Automated Step',
    end: 'End Node',
  };

  const nodeTypeColors = {
    start: 'bg-node-start',
    task: 'bg-node-task',
    approval: 'bg-node-approval',
    automated: 'bg-node-automated',
    end: 'bg-node-end',
  };

  return (
    <div className="w-80 bg-card border-l border-border h-full overflow-hidden flex flex-col animate-slide-in-right">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${nodeTypeColors[node.data.type]}`} />
          <h3 className="font-semibold text-foreground">{nodeTypeLabels[node.data.type]}</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {node.data.type === 'start' && (
          <StartNodeForm 
            data={node.data as StartNodeData} 
            onUpdate={handleUpdate} 
          />
        )}
        {node.data.type === 'task' && (
          <TaskNodeForm 
            data={node.data as TaskNodeData} 
            onUpdate={handleUpdate} 
          />
        )}
        {node.data.type === 'approval' && (
          <ApprovalNodeForm 
            data={node.data as ApprovalNodeData} 
            onUpdate={handleUpdate} 
          />
        )}
        {node.data.type === 'automated' && (
          <AutomatedNodeForm 
            data={node.data as AutomatedNodeData} 
            onUpdate={handleUpdate}
            automations={automations}
          />
        )}
        {node.data.type === 'end' && (
          <EndNodeForm 
            data={node.data as EndNodeData} 
            onUpdate={handleUpdate} 
          />
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <Button 
          variant="destructive" 
          className="w-full"
          onClick={() => onDelete(node.id)}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete Node
        </Button>
      </div>
    </div>
  );
}

// Start Node Form
function StartNodeForm({ 
  data, 
  onUpdate 
}: { 
  data: StartNodeData; 
  onUpdate: (updates: Partial<StartNodeData>) => void;
}) {
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  const addMetadata = () => {
    if (newKey.trim()) {
      onUpdate({ 
        metadata: { ...data.metadata, [newKey]: newValue } 
      });
      setNewKey('');
      setNewValue('');
    }
  };

  const removeMetadata = (key: string) => {
    const newMetadata = { ...data.metadata };
    delete newMetadata[key];
    onUpdate({ metadata: newMetadata });
  };

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="title">Start Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value, label: e.target.value || 'Start' })}
          placeholder="Workflow Start"
        />
      </div>

      <Separator />

      <div className="space-y-2">
        <Label>Metadata (Key-Value Pairs)</Label>
        <div className="space-y-2">
          {Object.entries(data.metadata).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              <Input value={key} disabled className="flex-1 text-sm" />
              <Input value={value} disabled className="flex-1 text-sm" />
              <Button variant="ghost" size="icon" onClick={() => removeMetadata(key)}>
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Input
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            placeholder="Key"
            className="flex-1"
          />
          <Input
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            placeholder="Value"
            className="flex-1"
          />
          <Button variant="outline" size="icon" onClick={addMetadata}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}

// Task Node Form
function TaskNodeForm({ 
  data, 
  onUpdate 
}: { 
  data: TaskNodeData; 
  onUpdate: (updates: Partial<TaskNodeData>) => void;
}) {
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');

  const addCustomField = () => {
    if (newKey.trim()) {
      onUpdate({ 
        customFields: { ...data.customFields, [newKey]: newValue } 
      });
      setNewKey('');
      setNewValue('');
    }
  };

  const removeCustomField = (key: string) => {
    const newFields = { ...data.customFields };
    delete newFields[key];
    onUpdate({ customFields: newFields });
  };

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value, label: e.target.value || 'Task' })}
          placeholder="Task title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={data.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Task description..."
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="assignee">Assignee</Label>
        <Input
          id="assignee"
          value={data.assignee}
          onChange={(e) => onUpdate({ assignee: e.target.value })}
          placeholder="john@company.com"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="dueDate">Due Date</Label>
        <Input
          id="dueDate"
          type="date"
          value={data.dueDate}
          onChange={(e) => onUpdate({ dueDate: e.target.value })}
        />
      </div>

      <Separator />

      <div className="space-y-2">
        <Label>Custom Fields</Label>
        <div className="space-y-2">
          {Object.entries(data.customFields).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              <Input value={key} disabled className="flex-1 text-sm" />
              <Input value={value} disabled className="flex-1 text-sm" />
              <Button variant="ghost" size="icon" onClick={() => removeCustomField(key)}>
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Input
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            placeholder="Field name"
            className="flex-1"
          />
          <Input
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
            placeholder="Value"
            className="flex-1"
          />
          <Button variant="outline" size="icon" onClick={addCustomField}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </>
  );
}

// Approval Node Form
function ApprovalNodeForm({ 
  data, 
  onUpdate 
}: { 
  data: ApprovalNodeData; 
  onUpdate: (updates: Partial<ApprovalNodeData>) => void;
}) {
  const approverRoles = ['Manager', 'HRBP', 'Director', 'VP', 'CEO'];

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value, label: e.target.value || 'Approval' })}
          placeholder="Approval step title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="approverRole">Approver Role</Label>
        <Select 
          value={data.approverRole} 
          onValueChange={(value) => onUpdate({ approverRole: value })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            {approverRoles.map((role) => (
              <SelectItem key={role} value={role}>{role}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="threshold">Auto-Approve Threshold</Label>
        <Input
          id="threshold"
          type="number"
          min={0}
          value={data.autoApproveThreshold}
          onChange={(e) => onUpdate({ autoApproveThreshold: parseInt(e.target.value) || 0 })}
          placeholder="0"
        />
        <p className="text-xs text-muted-foreground">
          Auto-approve if value is below this threshold
        </p>
      </div>
    </>
  );
}

// Automated Step Node Form
function AutomatedNodeForm({ 
  data, 
  onUpdate,
  automations 
}: { 
  data: AutomatedNodeData; 
  onUpdate: (updates: Partial<AutomatedNodeData>) => void;
  automations: AutomationAction[];
}) {
  const selectedAction = automations.find(a => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    onUpdate({ 
      actionId, 
      actionParams: {} // Reset params when action changes
    });
  };

  const updateParam = (param: string, value: string) => {
    onUpdate({
      actionParams: { ...data.actionParams, [param]: value }
    });
  };

  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onUpdate({ title: e.target.value, label: e.target.value || 'Automated' })}
          placeholder="Automated step title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="action">Action</Label>
        <Select 
          value={data.actionId} 
          onValueChange={handleActionChange}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select action" />
          </SelectTrigger>
          <SelectContent>
            {automations.map((action) => (
              <SelectItem key={action.id} value={action.id}>{action.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <>
          <Separator />
          <div className="space-y-3">
            <Label>Action Parameters</Label>
            {selectedAction.params.map((param) => (
              <div key={param} className="space-y-1">
                <Label htmlFor={param} className="text-xs capitalize">{param}</Label>
                <Input
                  id={param}
                  value={data.actionParams[param] || ''}
                  onChange={(e) => updateParam(param, e.target.value)}
                  placeholder={`Enter ${param}...`}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

// End Node Form
function EndNodeForm({ 
  data, 
  onUpdate 
}: { 
  data: EndNodeData; 
  onUpdate: (updates: Partial<EndNodeData>) => void;
}) {
  return (
    <>
      <div className="space-y-2">
        <Label htmlFor="endMessage">End Message</Label>
        <Textarea
          id="endMessage"
          value={data.endMessage}
          onChange={(e) => onUpdate({ endMessage: e.target.value })}
          placeholder="Workflow completed successfully"
          rows={3}
        />
      </div>

      <div className="flex items-center justify-between py-2">
        <div>
          <Label htmlFor="showSummary">Show Summary</Label>
          <p className="text-xs text-muted-foreground">Display workflow summary at end</p>
        </div>
        <Switch
          id="showSummary"
          checked={data.showSummary}
          onCheckedChange={(checked) => onUpdate({ showSummary: checked })}
        />
      </div>
    </>
  );
}
