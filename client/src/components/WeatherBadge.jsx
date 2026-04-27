const PERIOD_ICONS = {
  Mañana: "wb_twilight",
  Tarde:  "wb_sunny",
  Noche:  "bedtime",
};

//  Muestramos un icono representando el periodo del día (mañana, tarde o noche).

export default function WeatherBadge({ periodo = "Noche" }) {
  
//  Seleccionamos el icono correspondiente al periodo recibido. Schedule como valor por defecto.

  const icon = PERIOD_ICONS[periodo] ?? "schedule";

  return (
    <div className="flex items-center gap-2 bg-[#282a2d] rounded-lg px-3 py-1.5 border border-[#424754]/30">
      <span className="material-symbols-outlined text-[#adc6ff] text-[24px] select-none">
        {icon}
      </span>
    </div>
  );
}