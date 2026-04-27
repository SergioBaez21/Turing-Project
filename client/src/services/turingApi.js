const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export async function fetchCityData(cityKey) {
  const response = await fetch(`${API_BASE}/api/turing`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cadena_texto: cityKey }),
  });

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const json = await response.json();

  if (json.status !== "success" || json.data?.error) {
    throw new Error(json.data?.error || "Ciudad no encontrada");
  }

  return json.data; // { ciudad, pais, hora, periodo, offset }
}