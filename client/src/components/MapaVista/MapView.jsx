import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css"; // ¡ESTO ES VITAL!
import L from "leaflet";

// Corregir iconos por defecto de Leaflet que a veces no cargan en React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Componente para animar el cambio de vista
function RecenterMap({ center }) {
  const map = useMap();
  map.setView(center, 12, { animate: true });
  return null;
}

export default function MapView({ center, markerLabel }) {
  return (
    <MapContainer 
      center={center} 
      zoom={12} 
      style={{ width: "100%", height: "100%" }}
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; OpenStreetMap contributors'
      />
      <RecenterMap center={center} />
      <Marker position={center}>
        <Popup className="leaflet-popup-dark">
          {markerLabel}
        </Popup>
      </Marker>
    </MapContainer>
  );
}