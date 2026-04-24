import type { ChangeEvent } from 'react';
import type {
  ApprovalNodeData,
  AutomatedNodeData,
  AutomationAction,
  EndNodeData,
  Metadata,
  StartNodeData,
  TaskNodeData,
  WorkflowNode
} from '../types/workflow';

interface Props {
  node: WorkflowNode | null;
  actions: AutomationAction[];
  onUpdateNodeData: (nodeId: string, data: unknown) => void;
}

function MetadataEditor({ items, onChange }: { items: Metadata[]; onChange: (items: Metadata[]) => void }) {
  const updateItem = (index: number, key: 'key' | 'value', value: string) => {
    const next = [...items];
    next[index] = { ...next[index], [key]: value };
    onChange(next);
  };

  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div key={`${idx}-${item.key}`} className="grid grid-cols-2 gap-2">
          <input
            value={item.key}
            onChange={(e) => updateItem(idx, 'key', e.target.value)}
            placeholder="key"
            className="rounded border px-2 py-1 text-sm"
          />
          <input
            value={item.value}
            onChange={(e) => updateItem(idx, 'value', e.target.value)}
            placeholder="value"
            className="rounded border px-2 py-1 text-sm"
          />
        </div>
      ))}
      <button onClick={() => onChange([...items, { key: '', value: '' }])} className="rounded bg-gray-200 px-2 py-1 text-xs">
        + Add pair
      </button>
    </div>
  );
}

export function NodeConfigPanel({ node, actions, onUpdateNodeData }: Props) {
  if (!node) {
    return (
      <aside className="w-80 border-l bg-white p-4">
        <h2 className="text-lg font-semibold">Node Configuration</h2>
        <p className="mt-2 text-sm text-gray-500">Select a node to edit.</p>
      </aside>
    );
  }

  const onField = (field: string, value: unknown) => {
    onUpdateNodeData(node.id, { ...(node.data as unknown as Record<string, unknown>), [field]: value });
  };

  const renderByType = () => {
    if (node.type === 'start') {
      const data = node.data as StartNodeData;
      return (
        <>
          <Input label="Start title" value={data.title} onChange={(v) => onField('title', v)} />
          <SectionLabel label="Metadata key/value" />
          <MetadataEditor items={data.metadata} onChange={(items) => onField('metadata', items)} />
        </>
      );
    }

    if (node.type === 'task') {
      const data = node.data as TaskNodeData;
      return (
        <>
          <Input label="Title" value={data.title} onChange={(v) => onField('title', v)} />
          <Input label="Description" value={data.description} onChange={(v) => onField('description', v)} />
          <Input label="Assignee" value={data.assignee} onChange={(v) => onField('assignee', v)} />
          <Input label="Due Date" value={data.dueDate} onChange={(v) => onField('dueDate', v)} type="date" />
          <SectionLabel label="Custom fields" />
          <MetadataEditor items={data.customFields} onChange={(items) => onField('customFields', items)} />
        </>
      );
    }

    if (node.type === 'approval') {
      const data = node.data as ApprovalNodeData;
      return (
        <>
          <Input label="Title" value={data.title} onChange={(v) => onField('title', v)} />
          <Input label="Approver Role" value={data.approverRole} onChange={(v) => onField('approverRole', v)} />
          <Input
            label="Threshold"
            value={String(data.threshold)}
            type="number"
            onChange={(v) => onField('threshold', Number(v || 0))}
          />
        </>
      );
    }

    if (node.type === 'automated') {
      const data = node.data as AutomatedNodeData;
      const selectedAction = actions.find((action) => action.id === data.actionId);
      return (
        <>
          <Input label="Title" value={data.title} onChange={(v) => onField('title', v)} />
          <label className="mb-3 block text-sm">
            <span className="mb-1 block font-medium">Action</span>
            <select
              value={data.actionId}
              onChange={(event) => onField('actionId', event.target.value)}
              className="w-full rounded border px-2 py-1"
            >
              <option value="">Select action</option>
              {actions.map((action) => (
                <option key={action.id} value={action.id}>
                  {action.label}
                </option>
              ))}
            </select>
          </label>

          {selectedAction?.params.map((param) => (
            <Input
              key={param}
              label={param}
              value={data.params[param] ?? ''}
              onChange={(value) => onField('params', { ...data.params, [param]: value })}
            />
          ))}
        </>
      );
    }

    const data = node.data as EndNodeData;
    return (
      <>
        <Input label="End message" value={data.endMessage} onChange={(v) => onField('endMessage', v)} />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={data.summaryFlag}
            onChange={(event) => onField('summaryFlag', event.target.checked)}
          />
          Include summary flag
        </label>
      </>
    );
  };

  return (
    <aside className="w-80 border-l bg-white p-4">
      <h2 className="text-lg font-semibold">Node Configuration</h2>
      <p className="mb-4 text-xs text-gray-500">Node: {node.id}</p>
      <div className="space-y-3">{renderByType()}</div>
    </aside>
  );
}

function SectionLabel({ label }: { label: string }) {
  return <p className="text-xs font-medium uppercase tracking-wide text-gray-500">{label}</p>;
}

function Input({
  label,
  value,
  onChange,
  type = 'text'
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  const onInput = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value);

  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      <input type={type} value={value} onChange={onInput} className="w-full rounded border px-2 py-1" />
    </label>
  );
}
