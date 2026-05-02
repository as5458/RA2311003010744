import { useEffect, useState, useCallback, useMemo } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "logging-middleware";

export function useNotifications(params) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Stable key derived from params so the effect re-runs only on real changes
  const paramsKey = useMemo(() => JSON.stringify(params || {}), [params]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const parsed = JSON.parse(paramsKey);
      const result = await fetchNotifications(parsed);
      setData(result);
      Log("frontend", "info", "hook", `useNotifications loaded ${result.length}`);
    } catch (err) {
      setError(err);
      Log("frontend", "error", "hook", `useNotifications error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [paramsKey]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}