"use client";

import { useCallback, useEffect, useState } from "react";

export default function useFetchJobs() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [error, setError] = useState<string>();

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    const response = await fetch(`${process.env.BASE_URL}/jobs`);

    if (!response.ok) {
      setError("Could not fetch jobs");
      return;
    }

    const responseJson = await response.json();

    if (responseJson.error) {
      setError(responseJson.error);
      setLoading(false);
      return;
    }

    if (responseJson.data) {
      setData(responseJson.data);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, []);

  return { data, loading, error };
}
