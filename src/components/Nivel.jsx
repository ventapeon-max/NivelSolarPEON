// Fondo del nivel: horizonte que gira con el ángulo, marcas laterales y lectura central.

export const COLORES = [
  { nombre: "Amarillo", base: "#f0b400", claro: "#ffd633", linea: "#e6b800" },
  { nombre: "Naranja", base: "#f97316", claro: "#ffb066", linea: "#d97706" },
  { nombre: "Verde", base: "#2e9e44", claro: "#66d18a", linea: "#1b7a33" },
  { nombre: "Celeste", base: "#38bdf8", claro: "#8fd8fc", linea: "#0284c7" },
  { nombre: "Rojo", base: "#e53935", claro: "#f28b88", linea: "#c62828" },
];

export function FondoNivel({ angulo, color }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-white">
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: "500vw",
          height: "500vw",
          transform: `translate(-50%, -50%) rotate(${angulo}deg)`,
          transition: "transform 0.06s linear",
          willChange: "transform",
        }}
      >
        <div className="absolute left-0 top-0 h-1/2 w-full bg-gradient-to-b from-white to-[#fbfaf6]" />
        <div
          className="absolute bottom-0 left-0 h-1/2 w-full"
          style={{ background: `linear-gradient(to bottom, ${color.claro}, ${color.base})` }}
        />
        <div
          className="absolute left-0 w-full"
          style={{ top: "50%", height: "4px", marginTop: "-2px", background: color.linea }}
        />
        <div className="absolute left-0 w-full bg-white/70" style={{ top: "50%", height: "1px", marginTop: "-3px" }} />
      </div>
    </div>
  );
}

export function MarcasLaterales() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2">
      <div className="flex items-center justify-between px-2.5">
        <span className="h-3.5 w-px bg-neutral-900/25" />
        <span className="h-3.5 w-px bg-neutral-900/25" />
      </div>
    </div>
  );
}

export function LecturaAngulo({ angulo, esVerde, zona }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-[57%] z-20 -translate-x-1/2">
      <div className="flex flex-col items-center gap-1.5">
        <div
          className={`rounded-2xl border-2 bg-white/95 px-5 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.14)] transition-colors duration-200 dark:bg-neutral-900/95 dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${esVerde ? "border-[#009900] dark:border-green-400" : "border-transparent"}`}
        >
          <span
            className={`font-mono text-[2.7rem] font-bold leading-none tracking-tight select-none transition-colors duration-200 ${esVerde ? "text-[#009900] dark:text-green-400" : "text-[#8a6100] dark:text-amber-300"}`}
          >
            {angulo.toFixed(1)}°
          </span>
        </div>
        <span className="select-none rounded-full bg-white/85 px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-[0.16em] text-neutral-500 shadow-sm backdrop-blur dark:bg-neutral-800/85 dark:text-neutral-300">
          {zona ? "Ángulo alcanzado" : "Inclinación del boyero"}
        </span>
      </div>
    </div>
  );
}
