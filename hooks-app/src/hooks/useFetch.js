import { useState, useEffect, useCallback } from "react";

/**
 * useFetch - Custom hook for data fetching with loading/error states
 * Includes cleanup via AbortController to cancel requests on unmount
 */
export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    if (!url) return;

    const controller = new AbortController(); // for cleanup
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(url, {
        signal: controller.signal,
        ...options,
      });

      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);

      const json = await res.json();
      setData(json);
    } catch (err) {
      // Don't set error if request was intentionally cancelled (cleanup)
      if (err.name !== "AbortError") {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }

    return () => controller.abort(); // cleanup: cancel ongoing request
  }, [url]);

  useEffect(() => {
    let cancelFn;
    fetchData().then((cleanup) => {
      cancelFn = cleanup;
    });

    return () => {
      if (cancelFn) cancelFn();
    };
  }, [fetchData]);

  const refetch = () => fetchData();

  return { data, loading, error, refetch };
}