import type { Edge, Node } from 'reactflow';

export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface Metadata {
  key: string;
  value: string;
}

export interface StartNodeData {
  title: string;
  metadata: Metadata[];
}

export interface TaskNodeData {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Metadata[];
}

export interface ApprovalNodeData {
  title: string;
  approverRole: string;
  threshold: number;
}

export interface AutomatedNodeData {
  title: string;
  actionId: string;
  params: Record<string, string>;
}

export interface EndNodeData {
  endMessage: string;
  summaryFlag: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;
export type WorkflowEdge = Edge;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationResponse {
  orderedSteps: string[];
  validationMessages: string[];
  hasCycle: boolean;
}
