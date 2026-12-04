import { useEffect, useRef, useState } from "react";
import { Compass } from "lucide-react";

// Ángulo de rotación de la pantalla (0, 90, 180, 270).
const anguloPantalla = () =>
  typeof screen !== "undefined" && screen.orientation && typeof screen.orientation.angle === "number"
    ? screen.orientation.angle
    : (360 - (typeof window !== "undefined" && typeof window.orientation === "number" ? window.orientation : 0)) % 360;

export default function Brujula({ hemisferio }) {
  // En el hemisferio sur el panel se orienta al NORTE; en el norte, al SUR.
  const esSur = hemisferio !== "norte";
  const [activa, setActiva] = useState(false);
  const [rumbo, setRumbo] = useState(null);
  const [sinBrujula, setSinBrujula] = useState(false);
  const recibioDato = useRef(false);

  useEffect(() => {
    if (!activa) return;
    recibioDato.current = false;
    setRumbo(null);
    setSinBrujula(false);
    const onOrientacion = (e) => {
      let heading = null;
      if (e.webkitCompassHeading != null) heading = e.webkitCompassHeading; // iOS
      else if (e.absolute && e.alpha != null) heading = (360 - e.alpha) % 360; // Android
      if (heading == null || Number.isNaN(heading)) return;
      recibioDato.current = true;
      setRumbo(Math.round((heading + anguloPantalla()) % 360) % 360);
    };
    window.addEventListener("deviceorientationabsolute", onOrientacion, true);
    window.addEventListener("deviceorientation", onOrientacion, true);
    const timeout = setTimeout(() => {
      if (!recibioDato.current) setSinBrujula(true);
    }, 3000);
    return () => {
      window.removeEventListener("deviceorientationabsolute", onOrientacion, true);
      window.removeEventListener("deviceorientation", onOrientacion, true);
      clearTimeout(timeout);
    };
  }, [activa]);

  const alternar = async () => {
    if (activa) {
      setActiva(false);
      return;
    }
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      try {
        if ((await DeviceOrientationEvent.requestPermission()) !== "granted") {
          setActiva(true);
          setSinBrujula(true);
          return;
        }
      } catch {
        setActiva(true);
        setSinBrujula(true);
        return;
      }
    }
    setActiva(true);
  };

  const letra = esSur ? "N" : "S";
  const destino = esSur ? "NORTE" : "SUR";

  return (
    <div
      style={{ marginTop: "env(safe-area-inset-top)" }}
      className="absolute left-3 top-[68px] z-30 w-[100px] select-none rounded-2xl border border-neutral-200 bg-white/95 p-2 text-center shadow-[0_10px_30px_rgba(0,0,0,0.16)] backdrop-blur transition-all duration-300 dark:border-neutral-700 dark:bg-neutral-900/95"
    >
      <button
        onClick={alternar}
        title="Brújula magnética"
        aria-label="Brújula magnética"
        className={`flex w-full items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[12px] font-bold transition-colors ${activa ? "bg-[#0066cc] text-white hover:bg-[#0055aa] dark:bg-[#0a66c2] dark:hover:bg-[#084e94]" : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"}`}
      >
        <Compass className="h-4 w-4" />
        Brújula
      </button>
      {activa && rumbo != null && (
        <>
          <div className="relative mx-auto mt-1.5 h-[78px] w-[78px] rounded-full border-2 border-neutral-300 bg-neutral-50 dark:border-neutral-600 dark:bg-neutral-800">
            <div className="absolute inset-0" style={{ transform: `rotate(${-rumbo}deg)`, transition: "transform 0.1s linear" }}>
              <div className="absolute left-1/2 top-0.5 flex -translate-x-1/2 flex-col items-center">
                <span className="text-[13px] font-bold leading-none text-[#d90000] dark:text-red-400">{letra}</span>
                <span className="mt-0.5 block h-3 w-1 rounded bg-[#d90000] dark:bg-red-400" />
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-400 dark:bg-neutral-500" />
          </div>
          <p className="mt-1 text-[11px] font-bold leading-tight text-neutral-600 dark:text-neutral-300">
            {esSur ? "Norte" : "Sur"} magnético
            <span className="block">{rumbo}°</span>
          </p>
        </>
      )}
      {activa && rumbo == null && (
        <p
          className={`mt-1.5 text-[11px] font-bold leading-snug ${sinBrujula ? "text-[#8a6100] dark:text-amber-300" : "text-neutral-500 dark:text-neutral-400"}`}
        >
          {sinBrujula
            ? `Tu teléfono no tiene brújula. En el hemisferio ${esSur ? "sur" : "norte"}, orientá el panel solar hacia el ${destino}.`
            : "Buscando brújula..."}
        </p>
      )}
    </div>
  );
}
