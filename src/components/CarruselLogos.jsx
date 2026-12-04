import { useEffect, useState } from "react";

const LOGOS = [
  { url: `${import.meta.env.BASE_URL}img/logo-peon.jpg`, alt: "PEON Cercas Eléctricas" },
  { url: `${import.meta.env.BASE_URL}img/tienda-peon.png`, alt: "Tienda PEON" },
];
const INTERVALO_MS = 3500;

export default function CarruselLogos() {
  const [actual, setActual] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActual((i) => (i + 1) % LOGOS.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      style={{ marginTop: "env(safe-area-inset-top)" }}
      className="flex select-none items-center rounded-xl border border-neutral-200 bg-white px-1.5 py-1 shadow-[0_6px_24px_rgba(0,0,0,0.12)] backdrop-blur dark:border-neutral-700"
    >
      <div className="relative h-20 w-[100px] max-[359px]:h-[60px] max-[359px]:w-[76px]">
        {LOGOS.map((logo, i) => (
          <img
            key={logo.url}
            src={logo.url}
            alt={logo.alt}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ${i === actual ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
