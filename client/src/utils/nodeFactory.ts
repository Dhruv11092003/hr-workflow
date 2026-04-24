import type { Node } from 'reactflow';
import type { NodeType, WorkflowNodeData } from '../types/workflow';

let sequence = 1;

function getDefaultData(type: NodeType): WorkflowNodeData {
  switch (type) {
    case 'start':
      return { title: 'Start', metadata: [] };
    case 'task':
      return {
        title: 'Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: []
      };
    case 'approval':
      return { title: 'Approval', approverRole: '', threshold: 1 };
    case 'automated':
      return { title: 'Automated Step', actionId: '', params: {} };
    case 'end':
      return { endMessage: 'Workflow complete', summaryFlag: false };
    default:
      return { title: 'Node', metadata: [] } as WorkflowNodeData;
  }
}

export function createNode(type: NodeType, position: { x: number; y: number }): Node<WorkflowNodeData> {
  const id = `${type}-${sequence++}`;

  return {
    id,
    type,
    position,
    data: getDefaultData(type)
  };
}
