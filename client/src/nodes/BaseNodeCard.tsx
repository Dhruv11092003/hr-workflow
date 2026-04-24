import type { PropsWithChildren } from 'react';
import { Handle, Position } from 'reactflow';

interface Props {
  title: string;
  subtitle?: string;
  colorClass: string;
}

export function BaseNodeCard({ title, subtitle, colorClass, children }: PropsWithChildren<Props>) {
  return (
    <div className={`min-w-[170px] rounded-md border p-3 text-sm ${colorClass}`}>
      <Handle type="target" position={Position.Left} />
      <div className="font-semibold">{title}</div>
      {subtitle ? <div className="text-xs text-gray-700">{subtitle}</div> : null}
      {children}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
