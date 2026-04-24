import type { NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../types/workflow';
import { BaseNodeCard } from './BaseNodeCard';

export function ApprovalNode({ data }: NodeProps<ApprovalNodeData>) {
  return (
    <BaseNodeCard
      title={data.title || 'Approval'}
      subtitle={data.approverRole ? `Role: ${data.approverRole}` : 'Awaiting role'}
      colorClass="bg-yellow-50 border-yellow-400"
    />
  );
}
