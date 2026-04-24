import { useCallback, useMemo, useRef, useState } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type Edge,
  type Node,
  type OnConnect,
  type ReactFlowInstance
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Sidebar } from './components/Sidebar';
import { nodeTypes } from './nodes';
import { NodeConfigPanel } from './panels/NodeConfigPanel';
import { SandboxPanel } from './panels/SandboxPanel';
import { useAutomations } from './hooks/useAutomations';
import type { NodeType, SimulationResponse, WorkflowNodeData } from './types/workflow';
import { createNode } from './utils/nodeFactory';

export default function App() {
  const [nodes, setNodes] = useState<Node<WorkflowNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [simulation, setSimulation] = useState<SimulationResponse | null>(null);
  const reactFlowRef = useRef<HTMLDivElement | null>(null);
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null);

  const { actions, error: actionError } = useAutomations();

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId]
  );

  const onNodesChange = useCallback((changes: Parameters<typeof applyNodeChanges>[0]) => {
    setNodes((current) => applyNodeChanges(changes, current));
  }, []);

  const onEdgesChange = useCallback((changes: Parameters<typeof applyEdgeChanges>[0]) => {
    setEdges((current) => applyEdgeChanges(changes, current));
  }, []);

  const onConnect: OnConnect = useCallback((connection: Connection) => {
    setEdges((current) => addEdge(connection, current));
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!type || !reactFlowInstance.current || !reactFlowRef.current) {
        return;
      }

      const bounds = reactFlowRef.current.getBoundingClientRect();
      const position = reactFlowInstance.current.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top
      });

      setNodes((current) => [...current, createNode(type, position)]);
    },
    [setNodes]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  const onDeleteSelection = useCallback(() => {
    if (!selectedNodeId) {
      return;
    }
    setNodes((current) => current.filter((node) => node.id !== selectedNodeId));
    setEdges((current) => current.filter((edge) => edge.source !== selectedNodeId && edge.target !== selectedNodeId));
    setSelectedNodeId(null);
  }, [selectedNodeId]);

  const onUpdateNodeData = useCallback((nodeId: string, data: unknown) => {
    setNodes((current) => current.map((node) => (node.id === nodeId ? { ...node, data: data as WorkflowNodeData } : node)));
  }, []);

  return (
    <div className="flex h-full flex-col">
      <header className="border-b bg-white px-4 py-2">
        <h1 className="text-xl font-bold">HR Workflow Designer Module</h1>
      </header>
      <main className="flex min-h-0 flex-1">
        <Sidebar />
        <section className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b bg-white px-3 py-2 text-sm">
            <p className="text-gray-600">Drag nodes, connect them, and configure each step.</p>
            <div className="flex gap-2">
              <button onClick={onDeleteSelection} className="rounded border px-2 py-1 hover:bg-gray-50">
                Delete Selected Node
              </button>
            </div>
          </div>
          <div ref={reactFlowRef} className="min-h-0 flex-1">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onInit={(instance) => {
                reactFlowInstance.current = instance;
              }}
              onNodeClick={onNodeClick}
              onPaneClick={onPaneClick}
              fitView
            >
              <MiniMap />
              <Controls />
              <Background />
            </ReactFlow>
          </div>
          <SandboxPanel nodes={nodes} edges={edges} simulation={simulation} onSimulation={setSimulation} />
        </section>
        <NodeConfigPanel node={selectedNode} actions={actions} onUpdateNodeData={onUpdateNodeData} />
      </main>
      {actionError ? <div className="border-t bg-red-50 px-4 py-2 text-xs text-red-700">Automation API error: {actionError}</div> : null}
    </div>
  );
}
