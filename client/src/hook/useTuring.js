import { useState, useCallback } from "react";
import { fetchCityData } from "../services/turingApi";

export function useTuring() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const fetchCity = useCallback(async (cityKey) => {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await fetchCityData(cityKey);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchCity };
}