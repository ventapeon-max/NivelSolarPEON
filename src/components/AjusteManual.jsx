import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { COLORES } from "./Nivel";

function SelectorColor({ color, onChange }) {
  return (
    <div className="flex items-center justify-center gap-2.5">
      {COLORES.map((c) => (
        <button
          key={c.nombre}
          onClick={() => onChange(c)}
          title={`Color ${c.nombre}`}
          aria-label={`Color ${c.nombre}`}
          className={`h-6 w-6 select-none rounded-full border transition-transform ${color.nombre === c.nombre ? "scale-110 border-neutral-900 ring-2 ring-neutral-400 dark:border-white dark:ring-neutral-500" : "border-black/10"}`}
          style={{ backgroundColor: c.base }}
        />
      ))}
    </div>
  );
}

export default function AjusteManual({ angulo, estado, onChange, color, onChangeColor }) {
  const [minimizado, setMinimizado] = useState(false);
  return (
    <div
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      className="absolute bottom-4 left-1/2 z-30 w-[92%] max-w-[430px] -translate-x-1/2 select-none rounded-2xl border border-neutral-200 bg-white/95 px-4 py-2.5 shadow-[0_12px_34px_rgba(0,0,0,0.16)] backdrop-blur landscape:left-4 landscape:w-[280px] landscape:translate-x-0 dark:border-neutral-700 dark:bg-neutral-800/95"
    >
      <button
        type="button"
        onClick={() => setMinimizado((m) => !m)}
        aria-label={minimizado ? "Expandir ajuste manual" : "Minimizar ajuste manual"}
        className="flex w-full items-center justify-between gap-2"
      >
        <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-300">
          Ajuste manual
        </span>
        <span className="flex items-center gap-2">
          {minimizado ? (
            <span className="font-mono text-[13px] font-bold text-[#8a6100] dark:text-amber-300">{angulo.toFixed(1)}°</span>
          ) : (
            <span className="font-mono text-[12px] font-bold text-[#8a6100] dark:text-amber-300">0° – 90°</span>
          )}
          {minimizado ? (
            <ChevronUp className="h-4 w-4 text-neutral-500 dark:text-neutral-300" strokeWidth={3} />
          ) : (
            <ChevronDown className="h-4 w-4 text-neutral-500 dark:text-neutral-300" strokeWidth={3} />
          )}
        </span>
      </button>
      {!minimizado && (
        <>
          <input
            id="inclinacion"
            aria-label="Ajuste manual de inclinación"
            type="range"
            min="0"
            max="90"
            step="0.5"
            value={angulo}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="mt-2 w-full cursor-pointer accent-[#ffcc00]"
          />
          <div className="mt-2">
            <SelectorColor color={color} onChange={onChangeColor} />
          </div>
          <p className="mt-1.5 text-center text-[12px] font-semibold leading-tight text-neutral-500 dark:text-neutral-300">
            {estado}
          </p>
        </>
      )}
    </div>
  );
}
