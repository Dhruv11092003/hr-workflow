import type { NodeProps } from 'reactflow';
import type { AutomatedNodeData } from '../types/workflow';
import { BaseNodeCard } from './BaseNodeCard';

export function AutomatedNode({ data }: NodeProps<AutomatedNodeData>) {
  return (
    <BaseNodeCard
      title={data.title || 'Automated Step'}
      subtitle={data.actionId ? `Action: ${data.actionId}` : 'No action selected'}
      colorClass="bg-purple-50 border-purple-300"
    />
  );
}
