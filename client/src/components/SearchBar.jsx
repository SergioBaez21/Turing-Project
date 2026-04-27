import { useState } from "react";

export default function SearchBar({ onSearch, onLocate, onToggleLayers }) {
  const [query, setQuery] = useState("");

  // Si el usuario presiona "Enter", ejecuta la búsqueda
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && onSearch) onSearch(query);
  };

  return (
    <div className="flex items-center bg-[#282a2d] rounded-full px-4 py-3 border border-[#424754]/50 shadow-md w-full gap-2">
      {/* Search Icon */}
      <span className="material-symbols-outlined text-[#c2c6d6] text-[20px] select-none"
      onClick={() => onSearch && onSearch(query)}
      >
        search
      </span>

      {/* Input */}
      <input
        className="bg-transparent border-none focus:ring-0 text-[#e2e2e6] text-sm w-full placeholder-[#c2c6d6] outline-none"
        placeholder="Buscar lugar..."
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* Locate Button */}
      <button
        className="text-[#adc6ff] hover:text-[#d8e2ff] transition-colors"
        onClick={onLocate}
        title="My location"
      >
        <span className="material-symbols-outlined text-[20px]">my_location</span>
      </button>
    </div>
  );
}