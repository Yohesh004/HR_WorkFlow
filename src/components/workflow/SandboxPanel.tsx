import { useState } from 'react';
import { Play, Loader2, CheckCircle, XCircle, AlertTriangle, Clock, Download, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useSimulation } from '@/hooks/useSimulation';
import type { SerializedWorkflow, SimulationResult } from '@/types/workflow';
import { toast } from '@/hooks/use-toast';

interface SandboxPanelProps {
  serializeWorkflow: () => SerializedWorkflow;
  importWorkflow: (workflow: SerializedWorkflow) => void;
  clearWorkflow: () => void;
}

export function SandboxPanel({ serializeWorkflow, importWorkflow, clearWorkflow }: SandboxPanelProps) {
  const { isSimulating, simulationResult, runSimulation, clearSimulation } = useSimulation();
  const [showJson, setShowJson] = useState(false);

  const handleRunSimulation = async () => {
    const workflow = serializeWorkflow();
    if (workflow.nodes.length === 0) {
      toast({
        title: 'Empty Workflow',
        description: 'Add some nodes to the canvas first.',
        variant: 'destructive',
      });
      return;
    }
    await runSimulation(workflow);
  };

  const handleExport = () => {
    const workflow = serializeWorkflow();
    const json = JSON.stringify(workflow, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Exported',
      description: 'Workflow saved as workflow.json',
    });
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        try {
          const text = await file.text();
          const workflow = JSON.parse(text) as SerializedWorkflow;
          importWorkflow(workflow);
          toast({
            title: 'Imported',
            description: 'Workflow loaded successfully',
          });
        } catch {
          toast({
            title: 'Import Failed',
            description: 'Invalid workflow file',
            variant: 'destructive',
          });
        }
      }
    };
    input.click();
  };

  const handleClear = () => {
    clearWorkflow();
    clearSimulation();
    toast({
      title: 'Cleared',
      description: 'Canvas has been cleared',
    });
  };

  return (
    <div className="w-80 bg-card border-l border-border h-full overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Workflow Sandbox</h3>
        <p className="text-xs text-muted-foreground mt-1">Test and validate your workflow</p>
      </div>

      {/* Actions */}
      <div className="p-4 border-b border-border space-y-2">
        <Button 
          className="w-full" 
          onClick={handleRunSimulation}
          disabled={isSimulating}
        >
          {isSimulating ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Play className="w-4 h-4 mr-2" />
          )}
          {isSimulating ? 'Simulating...' : 'Run Simulation'}
        </Button>
        
        <div className="grid grid-cols-3 gap-2">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="w-3 h-3 mr-1" />
            Export
          </Button>
          <Button variant="outline" size="sm" onClick={handleImport}>
            <Upload className="w-3 h-3 mr-1" />
            Import
          </Button>
          <Button variant="outline" size="sm" onClick={handleClear}>
            <Trash2 className="w-3 h-3 mr-1" />
            Clear
          </Button>
        </div>
      </div>

      {/* Results */}
      <ScrollArea className="flex-1 p-4">
        {simulationResult ? (
          <SimulationResults result={simulationResult} showJson={showJson} />
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Play className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="text-sm">Run a simulation to see results</p>
          </div>
        )}
      </ScrollArea>

      {/* Footer */}
      {simulationResult && (
        <div className="p-4 border-t border-border">
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full"
            onClick={() => setShowJson(!showJson)}
          >
            {showJson ? 'Hide' : 'Show'} Workflow JSON
          </Button>
        </div>
      )}
    </div>
  );
}

function SimulationResults({ result, showJson }: { result: SimulationResult; showJson: boolean }) {
  const formatTime = (ms: number) => {
    if (ms < 1000) return `${ms}ms`;
    return `${(ms / 1000).toFixed(1)}s`;
  };

  return (
    <div className="space-y-4">
      {/* Status Banner */}
      <div className={`
        p-3 rounded-lg flex items-center gap-2
        ${result.success 
          ? 'bg-node-start-bg text-node-start' 
          : 'bg-destructive/10 text-destructive'
        }
      `}>
        {result.success ? (
          <CheckCircle className="w-5 h-5" />
        ) : (
          <XCircle className="w-5 h-5" />
        )}
        <span className="font-medium">
          {result.success ? 'Simulation Completed' : 'Simulation Failed'}
        </span>
      </div>

      {/* Errors */}
      {result.errors.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Issues</h4>
          {result.errors.map((error, i) => (
            <div 
              key={i}
              className={`
                p-2 rounded-md text-sm flex items-start gap-2
                ${error.type === 'error' 
                  ? 'bg-destructive/10 text-destructive' 
                  : 'bg-node-automated-bg text-node-automated'
                }
              `}
            >
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Execution Timeline */}
      {result.steps.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">Execution Log</h4>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatTime(result.totalTime)}
            </span>
          </div>
          
          <div className="space-y-1">
            {result.steps.map((step, i) => (
              <div 
                key={step.nodeId}
                className="p-2 rounded-md bg-muted/50 text-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{step.title}</span>
                  <CheckCircle className="w-3 h-3 text-node-start" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{step.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* JSON View */}
      {showJson && (
        <>
          <Separator />
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Workflow JSON</h4>
            <pre className="p-2 bg-muted rounded-md text-xs overflow-x-auto max-h-48">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        </>
      )}
    </div>
  );
}
