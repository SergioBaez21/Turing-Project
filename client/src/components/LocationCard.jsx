import WeatherBadge from "./WeatherBadge";
import DataModules from "./DataModules";

export default function LocationCard({
  city = "—",
  localTime = "—",
  pais = "—",
  periodo = "—",
  offset = null,
  period = "AM",
  onPeriodChange,
}) {
  return (
    <div className="w-full bg-[#1e2023]/80 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-5 flex flex-col gap-3">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-[24px] leading-8 tracking-[-0.02em] font-bold text-[#e2e2e6]">
            {city}
          </h2>
          <p className="text-sm text-[#c2c6d6] mt-1">{pais}</p>
        </div>
        <WeatherBadge periodo={periodo} />
      </div>

      <DataModules
        localTime={localTime}
        periodo={periodo}
        offset={offset}
        period={period}
        onPeriodChange={onPeriodChange}
      />
    </div>
  );
}