import type { Edge } from 'reactflow';
import type { WorkflowNode } from '../types/workflow';

interface ValidationResult {
  messages: string[];
  hasCycle: boolean;
  disconnectedNodeIds: string[];
}

export function validateWorkflow(nodes: WorkflowNode[], edges: Edge[]): ValidationResult {
  const messages: string[] = [];

  const startNodes = nodes.filter((node) => node.type === 'start');
  const endNodes = nodes.filter((node) => node.type === 'end');

  if (startNodes.length === 0) {
    messages.push('Workflow must contain at least one Start node.');
  }

  if (endNodes.length === 0) {
    messages.push('Workflow must contain at least one End node.');
  }

  for (const start of startNodes) {
    const incoming = edges.some((edge) => edge.target === start.id);
    if (incoming) {
      messages.push(`Start node (${start.id}) should not have incoming edges.`);
    }
  }

  const graph = new Map<string, string[]>();
  nodes.forEach((node) => graph.set(node.id, []));
  edges.forEach((edge) => {
    graph.get(edge.source)?.push(edge.target);
  });

  const hasCycle = detectCycle(graph);
  if (hasCycle) {
    messages.push('Workflow contains a cycle.');
  }

  const disconnectedNodeIds = nodes
    .filter((node) => {
      const connected = edges.some((edge) => edge.source === node.id || edge.target === node.id);
      return !connected;
    })
    .map((node) => node.id);

  if (disconnectedNodeIds.length > 0) {
    messages.push(`Disconnected nodes found: ${disconnectedNodeIds.join(', ')}`);
  }

  return { messages, hasCycle, disconnectedNodeIds };
}

function detectCycle(graph: Map<string, string[]>): boolean {
  const visited = new Set<string>();
  const stack = new Set<string>();

  const dfs = (nodeId: string): boolean => {
    if (stack.has(nodeId)) {
      return true;
    }

    if (visited.has(nodeId)) {
      return false;
    }

    visited.add(nodeId);
    stack.add(nodeId);

    const neighbors = graph.get(nodeId) ?? [];
    for (const neighbor of neighbors) {
      if (dfs(neighbor)) {
        return true;
      }
    }

    stack.delete(nodeId);
    return false;
  };

  for (const nodeId of graph.keys()) {
    if (dfs(nodeId)) {
      return true;
    }
  }

  return false;
}
