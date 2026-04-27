import { useState } from "react";
import { CITIES } from "./constants/cities";
import { useTuring } from "./hook/useTuring";

import SearchBar    from "./components/SearchBar";
import LocationCard from "./components/LocationCard";
import MapView      from "./components/MapaVista/MapView";

export function App() {
  const { data, loading, error, fetchCity } = useTuring();
  const [period, setPeriod]       = useState("AM");
  const [mapCenter, setMapCenter] = useState([4.711, -74.0721]);
  const [mapLabel, setMapLabel]   = useState(null);

  // Cuando se elige una ciudad 
  const handleSelectCity = (city) => {
    setMapCenter(city.center);
    setMapLabel(city.label);
    fetchCity(city.key);
  };

  // Sincroniza AM/PM cuando llega nueva data
  const resolvedPeriod = data
    ? parseInt(data.hora.split(":")[0], 10) < 12 ? "AM" : "PM"
    : period;

  // Búsqueda por texto libre
  const handleSearch = (query) => {
    const q = query.trim().toLowerCase();
    const found = CITIES.find(
      (c) => c.key === q || c.label.toLowerCase() === q
    );
    if (found) handleSelectCity(found);
  };

  const handleLocate = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setMapCenter([coords.latitude, coords.longitude]);
      setMapLabel("Mi ubicación");
    });
  };

  return (
    <div className="relative w-full h-screen bg-[#111316] overflow-hidden">
      {/* Mapa */}
      <div className="absolute inset-0 z-0">
        <MapView center={mapCenter} zoom={data ? 5 : 2} markerLabel={mapLabel} />
      </div>

      {/* Gradiente */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#111316]/80 via-transparent to-transparent" />

      {/* UI */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-end p-6 pb-12 sm:items-end sm:justify-center pointer-events-none">
        <div className="w-full max-w-[340px] flex flex-col gap-4 pointer-events-auto">

          <SearchBar onSearch={handleSearch} onLocate={handleLocate} />

          {error && (
            <p className="text-center text-sm text-red-400 bg-[#1e2023]/80 rounded-xl px-4 py-3 border border-white/10">
              {error}
            </p>
          )}

          {loading && (
            <p className="text-center text-sm text-[#adc6ff] animate-pulse">
              Consultando la máquina de Turing…
            </p>
          )}

          {data && !loading && (
            <LocationCard
              city={data.ciudad.charAt(0) + data.ciudad.slice(1).toLowerCase()}
              localTime={data.hora}
              pais={data.pais}
              periodo={data.periodo}
              offset={data.offset}
              period={resolvedPeriod}
              onPeriodChange={setPeriod}
            />
          )}

        </div>
      </div>
    </div>
  );
}