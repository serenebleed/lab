import { useEffect, useState } from 'react';

// Универсальный хук: три состояния запроса loading / error / data
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(res.status === 404 ? 'Не найдено' : `Ошибка сервера: ${res.status}`);
        setData(await res.json());
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort(); // cleanup: отменяем запрос при смене url/размонтировании
  }, [url]);

  return { data, loading, error };
}
