import type { NodeProps } from 'reactflow';
import { Handle, Position } from 'reactflow';
import type { EndNodeData } from '../types/workflow';

export function EndNode({ data }: NodeProps<EndNodeData>) {
  return (
    <div className="min-w-[170px] rounded-md border border-red-300 bg-red-50 p-3 text-sm">
      <Handle type="target" position={Position.Left} />
      <div className="font-semibold">End</div>
      <div className="text-xs text-gray-700">{data.endMessage || 'Workflow complete'}</div>
    </div>
  );
}
