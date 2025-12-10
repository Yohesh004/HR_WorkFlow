// Custom hook for workflow simulation
import { useState, useCallback } from 'react';
import { simulateWorkflow } from '@/api/mockApi';
import type { SerializedWorkflow, SimulationResult } from '@/types/workflow';

export function useSimulation() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  const runSimulation = useCallback(async (workflow: SerializedWorkflow) => {
    setIsSimulating(true);
    setSimulationResult(null);
    
    try {
      const result = await simulateWorkflow(workflow);
      setSimulationResult(result);
      return result;
    } catch (error) {
      console.error('Simulation failed:', error);
      setSimulationResult({
        success: false,
        steps: [],
        errors: [{ message: 'Simulation failed unexpectedly', type: 'error' }],
        totalTime: 0,
      });
      return null;
    } finally {
      setIsSimulating(false);
    }
  }, []);

  const clearSimulation = useCallback(() => {
    setSimulationResult(null);
  }, []);

  return {
    isSimulating,
    simulationResult,
    runSimulation,
    clearSimulation,
  };
}
