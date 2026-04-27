import DayPeriodToggle from "./DayPeriodToggle";

function DataRow({ label, children }) {

  // Renderizar datos
  return (
    <div className="bg-[#333538] rounded-lg p-3 border border-[#424754]/20 flex justify-between items-center">
      <span className="text-[#c2c6d6] text-sm">{label}</span>
      <div className="flex items-center">{children}</div>
    </div>
  );
}

export default function DataModules({ localTime, periodo, offset, period, onPeriodChange }) {
  return (
    <div className="flex flex-col gap-2 mt-2">
      <DataRow label="Hora local">
        <span className="text-sm font-semibold text-[#adc6ff]">{localTime}</span>
      </DataRow>

      <DataRow label="Período">
        <span className="text-sm font-semibold text-[#e2e2e6]">{periodo}</span>
      </DataRow>

      {offset !== null && (
        <DataRow label="Diferencia">
          <span className="text-sm font-semibold text-[#e2e2e6]">+{offset}h</span>
        </DataRow>
      )}

      <DataRow label="AM / PM">
        <DayPeriodToggle active={period} onChange={onPeriodChange} />
      </DataRow>
    </div>
  );
}