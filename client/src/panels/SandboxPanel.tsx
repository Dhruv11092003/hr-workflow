import type { Edge, Node } from 'reactflow';
import type { SimulationResponse, WorkflowNodeData } from '../types/workflow';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000';

interface Props {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  simulation: SimulationResponse | null;
  onSimulation: (result: SimulationResponse) => void;
}

export function SandboxPanel({ nodes, edges, simulation, onSimulation }: Props) {
  const runSimulation = async () => {
    const response = await fetch(`${API_BASE}/api/simulate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nodes, edges })
    });

    if (!response.ok) {
      return;
    }

    const result = (await response.json()) as SimulationResponse;
    onSimulation(result);
  };

  return (
    <section className="h-52 border-t bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Sandbox</h2>
        <button onClick={() => void runSimulation()} className="rounded bg-indigo-600 px-3 py-1 text-sm text-white hover:bg-indigo-500">
          Run Workflow
        </button>
      </div>
      <div className="grid h-[calc(100%-38px)] grid-cols-2 gap-4 text-sm">
        <div className="overflow-auto rounded border p-2">
          <p className="mb-2 font-medium">Serialized Graph</p>
          <pre className="text-xs">{JSON.stringify({ nodes, edges }, null, 2)}</pre>
        </div>
        <div className="overflow-auto rounded border p-2">
          <p className="mb-2 font-medium">Execution Logs</p>
          {simulation ? (
            <>
              <p className="text-xs">Cycle detected: {simulation.hasCycle ? 'Yes' : 'No'}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs">
                {simulation.orderedSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <p className="mt-3 font-medium">Validation</p>
              <ul className="list-disc space-y-1 pl-4 text-xs text-red-600">
                {simulation.validationMessages.length === 0 ? <li>No validation errors.</li> : null}
                {simulation.validationMessages.map((msg) => (
                  <li key={msg}>{msg}</li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-xs text-gray-500">Run simulation to see logs and validation errors.</p>
          )}
        </div>
      </div>
    </section>
  );
}
