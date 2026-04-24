import type { NodeProps } from 'reactflow';
import type { TaskNodeData } from '../types/workflow';
import { BaseNodeCard } from './BaseNodeCard';

export function TaskNode({ data }: NodeProps<TaskNodeData>) {
  return (
    <BaseNodeCard title={data.title || 'Task'} subtitle={data.assignee ? `Assignee: ${data.assignee}` : 'Task'} colorClass="bg-blue-50 border-blue-300" />
  );
}
