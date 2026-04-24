import { useEffect, useState } from 'react';
import type { AutomationAction } from '../types/workflow';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000';

export function useAutomations() {
  const [actions, setActions] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/automations`);
        if (!response.ok) {
          throw new Error('Failed to fetch automations.');
        }
        const data = (await response.json()) as AutomationAction[];
        setActions(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error.');
      } finally {
        setLoading(false);
      }
    };

    void run();
  }, []);

  return { actions, loading, error };
}
