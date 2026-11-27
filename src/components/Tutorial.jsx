import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronLeft, Compass, MapPin, RadioTower, SlidersHorizontal, Sun, X } from "lucide-react";

export const IMG_CELULAR_SOBRE_PANEL = `${import.meta.env.BASE_URL}img/celular-sobre-panel.png`;
export const ALT_CELULAR_SOBRE_PANEL = "Celular apoyado sobre el panel solar inclinado del boyero midiendo el ángulo";

const PASOS = [
  {
    icono: Sun,
    titulo: "¡Bienvenido a PEON Nivel Solar!",
    texto:
      "Medí la inclinación del boyero (electrificador) con tu celular, para instalar correctamente tus paneles solares o cercas eléctricas.",
  },
  {
    icono: MapPin,
    titulo: "Paso 1 · Abrí el mapa, elegí tu país y tu zona",
    texto:
      "Tocá «Mapa» y elegí tu país. Hacé 1 clic sobre el mapa para ampliarlo y marcá luego tu zona. También podés usar el botón de GPS Automático.",
  },
  {
    icono: Compass,
    titulo: "Paso 2 · Orientá el panel con la brújula",
    texto:
      "Activá la Brújula (arriba a la izquierda) para orientar el panel: la aguja roja marca el norte magnético —o el sur, según tu país— y con esa referencia orientá el panel solar.",
  },
  {
    icono: RadioTower,
    titulo: "Paso 3 · Nivel automático",
    texto:
      "Tocá el botón de la antena (arriba a la derecha) para medir con los sensores del celular. Para comenzar a medir, el celular tiene que estar horizontal: apoyalo sobre su lado largo en el módulo solar del boyero y cuando el ángulo coincide con tu zona, el número se pone verde.",
    imagen: IMG_CELULAR_SOBRE_PANEL,
    alt: ALT_CELULAR_SOBRE_PANEL,
  },
  {
    icono: SlidersHorizontal,
    titulo: "Alternativa · Ajuste manual",
    texto:
      'Si tu teléfono no tiene sensores: colocá el celular vertical (de pie) al lado del módulo solar, según la imagen ilustrativa, deslizá la barra "Ajuste manual" hasta la inclinación adecuada según tu zona en el mapa y mové el módulo solar hasta igualar el ángulo de inclinación que muestra la app.',
    imagen: `${import.meta.env.BASE_URL}img/celular-vertical.jpg`,
  },
  {
    icono: Check,
    titulo: "¡Listo!",
    texto:
      "Con la zona elegida, el nivel marcando el ángulo correcto (verde) y el panel bien orientado, ya podés instalar. ¡Éxitos!",
  },
];

export default function Tutorial({ onCerrar, onNoMostrarMas }) {
  const [paso, setPaso] = useState(0);
  const [noMostrar, setNoMostrar] = useState(false);
  const esUltimo = paso === PASOS.length - 1;
  const Icono = PASOS[paso].icono;

  const cerrar = () => {
    if (noMostrar) onNoMostrarMas();
    onCerrar();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
      <div className="w-full max-w-sm select-none rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xl dark:border-neutral-700 dark:bg-neutral-900">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex gap-1.5">
            {PASOS.map((_p, i) => (
              <button
                key={i}
                onClick={() => setPaso(i)}
                aria-label={`Ir al paso ${i + 1}`}
                className={`h-2 w-2 rounded-full transition-colors ${i === paso ? "bg-[#ffcc00]" : i < paso ? "bg-[#009900] dark:bg-green-500" : "bg-neutral-300 dark:bg-neutral-600"}`}
              />
            ))}
          </div>
          <button
            onClick={cerrar}
            title="Salir del tutorial"
            aria-label="Salir del tutorial"
            className="grid h-8 w-8 place-items-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-[#ffcc00]/20 dark:bg-[#ffcc00]/10">
            <Icono className="h-7 w-7 text-[#8a6100] dark:text-amber-300" />
          </div>
          <h2 className="text-lg font-bold leading-tight text-neutral-900 dark:text-neutral-100">{PASOS[paso].titulo}</h2>
          <p className="text-[13px] font-medium leading-snug text-neutral-600 dark:text-neutral-300">{PASOS[paso].texto}</p>
          {PASOS[paso].imagen && (
            <img
              src={PASOS[paso].imagen}
              alt={PASOS[paso].alt ?? "Celular vertical junto al boyero solar para igualar el ángulo de inclinación"}
              className="h-40 w-full rounded-xl border border-neutral-200 object-contain dark:border-neutral-700"
            />
          )}
        </div>

        <div className="mt-4 flex flex-col items-center gap-2">
          <label className="flex cursor-pointer items-center justify-center gap-2 text-[12px] font-semibold text-neutral-500 dark:text-neutral-400">
            <input
              type="checkbox"
              checked={noMostrar}
              onChange={(e) => setNoMostrar(e.target.checked)}
              className="h-4 w-4 accent-[#009900]"
            />
            No volver a mostrar
          </label>
          {noMostrar && (
            <button
              onClick={cerrar}
              className="rounded-lg bg-[#009900] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#007700] dark:bg-green-600 dark:hover:bg-green-700"
            >
              Terminar tutorial
            </button>
          )}
        </div>

        <div className="mt-3 flex items-center justify-center gap-3 text-[11px] font-bold text-neutral-500 dark:text-neutral-400">
          <Link to="/privacidad" className="underline decoration-1 underline-offset-2 hover:text-[#0066cc] dark:hover:text-sky-400">
            Privacidad
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/eliminar-cuenta" className="underline decoration-1 underline-offset-2 hover:text-[#0066cc] dark:hover:text-sky-400">
            Eliminar cuenta
          </Link>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            onClick={() => setPaso((p) => Math.max(0, p - 1))}
            disabled={paso === 0}
            className="flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-bold text-neutral-600 transition-colors hover:bg-neutral-100 disabled:opacity-0 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            <ChevronLeft className="h-4 w-4" /> Atrás
          </button>
          <button
            onClick={() => (esUltimo ? cerrar() : setPaso((p) => p + 1))}
            className="flex-1 rounded-lg bg-[#0066cc] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#0055aa] dark:bg-[#0a66c2] dark:hover:bg-[#084e94]"
          >
            {esUltimo ? "¡Empezar!" : "Siguiente"}
          </button>
        </div>
      </div>
    </div>
  );
}
