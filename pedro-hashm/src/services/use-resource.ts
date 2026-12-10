import { useCallback, useEffect, useState } from 'react';
import { api, message } from './api';

export function useResource<T>(path: string | null) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<{ path: string; version: number; data?: T; error?: string }>();
  const reload = useCallback(() => setVersion(value => value + 1), []);
  useEffect(() => {
    if (!path) return;
    let active = true;
    api<T>(path).then(
      data => { if (active) setState({ path, version, data }); },
      error => { if (active) setState({ path, version, error: message(error) }); },
    );
    return () => { active = false; };
  }, [path, version]);
  const current = state?.path === path && state.version === version ? state : undefined;
  return { data: current?.data, error: current?.error, busy: !!path && !current, reload };
}
