import type { NodeProps } from 'reactflow';
import type { StartNodeData } from '../types/workflow';
import { BaseNodeCard } from './BaseNodeCard';

export function StartNode({ data }: NodeProps<StartNodeData>) {
  return <BaseNodeCard title={data.title || 'Start'} colorClass="bg-green-50 border-green-300" />;
}
