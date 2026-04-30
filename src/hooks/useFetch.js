import { useEffect, useState } from "react";

export default function useFetch(fn) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);

        const res = await fn();

        setData(res);
      } catch {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [fn]);

  return { data, loading, error };
}