export default function DayPeriodToggle({ active = "AM", onChange }) {
  const periods = ["AM", "PM"];

  return (
    <div className="flex gap-1">
      {periods.map((period) => (
        <button
          key={period}
          onClick={() => onChange?.(period)}
          className={`text-[11px] leading-4 tracking-[0.05em] font-bold px-2 py-0.5 rounded transition-colors ${
            active === period
              ? "bg-[#adc6ff] text-[#002e6a]"
              : "bg-[#333538] text-[#c2c6d6] hover:bg-[#424754]"
          }`}
        >
          {period}
        </button>
      ))}
    </div>
  );
}