import { useMemo, useRef, useState } from "react";
import { Map as MapIcon, Minus } from "lucide-react";
import {
  MAPA_ARGENTINA_IMG,
  AR_ANCHO,
  AR_ALTO,
  AR_DIVISORIAS,
  AR_TRAZOS_EXTRA,
  AR_ETIQUETAS,
  AR_ZONAS,
  yDivisoriaAR,
} from "@/data/argentina";
import { MAPAS_PAISES, muestrearCuadratica, yDivisoria } from "@/data/paises";

// Botón compacto "Mapa" (estado minimizado del panel).
function BotonMostrarMapa({ onClick }) {
  return (
    <button
      onClick={onClick}
      title="Mostrar mapa"
      aria-label="Mostrar mapa"
      style={{ marginTop: "env(safe-area-inset-top)" }}
      className="absolute right-3 top-[68px] z-30 flex w-11 select-none flex-col items-center gap-0.5 rounded-2xl border border-neutral-200 bg-white/95 px-1 py-1.5 text-neutral-700 shadow-[0_4px_14px_rgba(0,0,0,0.18)] backdrop-blur transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900/95 dark:text-neutral-200 dark:hover:bg-neutral-800"
    >
      <MapIcon className="h-5 w-5" />
      <span className="text-[10px] font-bold leading-none">Mapa</span>
    </button>
  );
}

function Pin({ pin, extra = "" }) {
  return (
    <div
      className={`pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-full text-[14px] drop-shadow-[0_2px_2px_rgba(0,0,0,0.45)]${extra}`}
      style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
    >
      📍
    </div>
  );
}

function PieMapa({ onGps, guia, extraBoton }) {
  return (
    <>
      <button
        onClick={onGps}
        className={`mt-2 w-full rounded-lg bg-[#0066cc] px-2 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-[#0055aa] dark:bg-[#0a66c2]${extraBoton}`}
      >
        🛰️ GPS Automático
      </button>
      <p
        className={`mt-1.5 text-[12px] font-bold leading-tight ${guia.ok ? "text-[#006600] dark:text-green-400" : "text-[#d90000] dark:text-red-400"}`}
      >
        {guia.texto}
      </p>
    </>
  );
}

// Mapa de Argentina (imagen + divisorias dibujadas encima).
export function MapaArgentina({ pin, guia, onSeleccionarZona, onGps, zonaIndice, selector }) {
  const ref = useRef(null);
  const [ampliado, setAmpliado] = useState(false);
  const [minimizado, setMinimizado] = useState(true);

  if (minimizado) return <BotonMostrarMapa onClick={() => setMinimizado(false)} />;

  const tocarMapa = (ev) => {
    if (!ampliado) {
      setAmpliado(true);
      return;
    }
    const r = ref.current.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * AR_ANCHO;
    const y = ((ev.clientY - r.top) / r.height) * AR_ALTO;
    const indice = AR_DIVISORIAS.reduce((n, _d, i) => n + +(y >= yDivisoriaAR(i, x)), 0);
    const zona = AR_ZONAS[Math.min(indice, AR_ZONAS.length - 1)];
    onSeleccionarZona({
      angulo: zona.angulo,
      nombre: zona.nombre,
      indice,
      x: (x / AR_ANCHO) * 100,
      y: (y / AR_ALTO) * 100,
      pinX: (x / AR_ANCHO) * 100,
      pinY: (y / AR_ALTO) * 100,
    });
    setAmpliado(false);
  };

  return (
    <div
      style={{ marginTop: "env(safe-area-inset-top)" }}
      className={`absolute right-3 top-[68px] z-30 select-none rounded-2xl border p-2.5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.16)] backdrop-blur transition-all duration-300 dark:border-neutral-700 dark:bg-neutral-900/95 border-neutral-200 bg-white/95 ${ampliado ? "w-[250px]" : "w-[132px]"}`}
    >
      <button
        onClick={() => {
          setAmpliado(false);
          setMinimizado(true);
        }}
        title="Minimizar mapa"
        aria-label="Minimizar mapa"
        className="absolute -left-1.5 -top-1.5 grid h-7 w-7 select-none place-items-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-md transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
      >
        <Minus className="h-4 w-4" strokeWidth={3} />
      </button>
      {ampliado && (
        <button
          onClick={() => setAmpliado(false)}
          title="Cerrar mapa"
          aria-label="Cerrar mapa"
          className="absolute -right-1.5 -top-1.5 grid h-7 w-7 select-none place-items-center rounded-full border border-neutral-200 bg-white text-[14px] font-bold text-neutral-600 shadow-md transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
        >
          ✕
        </button>
      )}
      {selector}
      <span className="mb-1.5 block text-[12px] font-bold uppercase leading-tight tracking-[0.06em] text-neutral-600 dark:text-neutral-300">
        🇦🇷 Tocá tu zona en el mapa
      </span>
      <div
        ref={ref}
        onClick={tocarMapa}
        className={`relative mx-auto cursor-pointer transition-all duration-300 ${ampliado ? "h-[345px] w-[176px]" : "h-[186px] w-[95px]"}`}
      >
        {pin && <Pin pin={pin} extra=" transition-all duration-200" />}
        <svg viewBox={`0 0 ${AR_ANCHO} ${AR_ALTO}`} className="h-full w-full">
          <image href={MAPA_ARGENTINA_IMG} x="0" y="0" width={AR_ANCHO} height={AR_ALTO} />
          {AR_TRAZOS_EXTRA.map((d) => (
            <path key={d.slice(0, 30)} d={d} fill="none" stroke="#000000" strokeWidth="0.65" />
          ))}
          {AR_DIVISORIAS.map((div, i) => (
            <path
              key={div.d}
              d={div.d}
              fill="none"
              stroke="#ff0000"
              strokeWidth={zonaIndice === i || zonaIndice === i + 1 ? 3 : 1.64}
            />
          ))}
          {AR_ETIQUETAS.map((e, i) => (
            <g key={e.valor}>
              {zonaIndice === i && <circle cx={e.x} cy={e.y} r="17" fill="#ffd633" opacity="0.75" />}
              <text
                x={e.x}
                y={e.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="27"
                fontFamily="Helvetica, Arial, sans-serif"
                fill="#ff0000"
                style={{ pointerEvents: "none" }}
              >
                {e.valor}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <PieMapa onGps={onGps} guia={guia} extraBoton=" dark:hover:bg-[#084e94]" />
    </div>
  );
}

// Mapa vectorial del resto de los países.
export function MapaPais({ pais, selector, pin, guia, zonaIndice, onSeleccionarZona, onGps }) {
  const mapa = MAPAS_PAISES[pais];
  const ref = useRef(null);
  const [ampliado, setAmpliado] = useState(false);
  const [minimizado, setMinimizado] = useState(true);
  const muestras = useMemo(() => mapa.muestras ?? mapa.divisorias.map(muestrearCuadratica), [mapa]);

  if (minimizado) return <BotonMostrarMapa onClick={() => setMinimizado(false)} />;

  const tocarMapa = (ev) => {
    if (!ampliado) {
      setAmpliado(true);
      return;
    }
    const r = ref.current.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * mapa.w;
    const y = ((ev.clientY - r.top) / r.height) * mapa.h;
    const indice = muestras.reduce((n, m) => n + +(y >= yDivisoria(m, x)), 0);
    const zona = mapa.zonas[Math.min(indice, mapa.zonas.length - 1)];
    onSeleccionarZona({
      angulo: zona.angulo,
      nombre: zona.nombre,
      indice,
      pinX: (x / mapa.w) * 100,
      pinY: (y / mapa.h) * 100,
    });
    setAmpliado(false);
  };

  const divisorias =
    mapa.divisoriasD ?? mapa.divisorias.map(([a, c, b]) => `M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}`);

  return (
    <div
      style={{ marginTop: "env(safe-area-inset-top)" }}
      className={`absolute right-3 top-[68px] z-30 select-none rounded-2xl border border-neutral-200 bg-white/95 p-2.5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.16)] backdrop-blur transition-all duration-300 dark:border-neutral-700 dark:bg-neutral-900/95 ${ampliado ? "w-[250px]" : "w-[132px]"}`}
    >
      <button
        onClick={() => {
          setAmpliado(false);
          setMinimizado(true);
        }}
        title="Minimizar mapa"
        aria-label="Minimizar mapa"
        className="absolute -left-1.5 -top-1.5 grid h-7 w-7 select-none place-items-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-md transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
      >
        <Minus className="h-4 w-4" strokeWidth={3} />
      </button>
      {ampliado && (
        <button
          onClick={() => setAmpliado(false)}
          aria-label="Cerrar mapa"
          className="absolute -right-1.5 -top-1.5 grid h-7 w-7 place-items-center rounded-full border border-neutral-200 bg-white text-[14px] font-bold text-neutral-600 shadow-md dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
        >
          ✕
        </button>
      )}
      {selector}
      <span className="mb-1.5 block text-[12px] font-bold uppercase leading-tight tracking-[0.06em] text-neutral-600 dark:text-neutral-300">
        Tocá tu zona en el mapa
      </span>
      <div
        ref={ref}
        onClick={tocarMapa}
        style={{ aspectRatio: `${mapa.w} / ${mapa.h}` }}
        className={`relative mx-auto cursor-pointer rounded-md bg-white transition-all duration-300 ${ampliado ? "w-[225px]" : "w-[108px]"}`}
      >
        {pin && <Pin pin={pin} />}
        <svg viewBox={`0 0 ${mapa.w} ${mapa.h}`} className="h-full w-full">
          {mapa.contornos ? (
            mapa.contornos.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#000000" strokeWidth={mapa.trazo} strokeLinejoin="round" />
            ))
          ) : (
            <path d={mapa.contorno} fill="#ffffff" stroke="#000000" strokeWidth="1" strokeLinejoin="round" />
          )}
          {divisorias.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#ff0000"
              strokeWidth={zonaIndice === i || zonaIndice === i + 1 ? 4 : 2.6}
              strokeLinecap="round"
            />
          ))}
          {mapa.zonas.map((z, i) => (
            <g key={i}>
              {zonaIndice === i && <circle cx={z.x} cy={z.y} r="20" fill="#ffd633" opacity="0.75" />}
              <text
                x={z.x}
                y={z.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={mapa.fontSize ?? 28}
                fontWeight="bold"
                fontFamily="Helvetica, Arial, sans-serif"
                fill="#ff0000"
                style={{ pointerEvents: "none" }}
              >
                {z.angulo}°
              </text>
            </g>
          ))}
        </svg>
      </div>
      <PieMapa onGps={onGps} guia={guia} extraBoton="" />
    </div>
  );
}
