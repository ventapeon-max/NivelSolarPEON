import { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, RadioTower } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { FondoNivel, MarcasLaterales, LecturaAngulo, COLORES } from "@/components/Nivel";
import { MapaArgentina, MapaPais } from "@/components/Mapas";
import SelectorPais from "@/components/SelectorPais";
import Brujula from "@/components/Brujula";
import AjusteManual from "@/components/AjusteManual";
import Tutorial, { IMG_CELULAR_SOBRE_PANEL, ALT_CELULAR_SOBRE_PANEL } from "@/components/Tutorial";
import CarruselLogos from "@/components/CarruselLogos";
import { AR_ZONAS, AR_POS_ETIQUETAS, indiceZonaPorLatitudAR } from "@/data/argentina";
import { MAPAS_PAISES, PAISES } from "@/data/paises";

// Tolerancia (en grados) para considerar que se alcanzó el ángulo de la zona.
const TOLERANCIA = 0.8;
const CLAVE_TUTORIAL = "ns_tutorial_visto";
const GUIA_INICIAL = { texto: "Tocá el mapa o usá GPS", ok: true };

const limitar = (v) => Math.round(Math.min(90, Math.max(0, v)) * 10) / 10;

export default function Inicio() {
  const { toast } = useToast();
  const [angulo, setAngulo] = useState(0);
  const [zona, setZona] = useState(null);
  const [pais, setPais] = useState("AR");
  const [pin, setPin] = useState(null);
  const [guia, setGuia] = useState(GUIA_INICIAL);
  const [estado, setEstado] = useState(
    "Deslice el sensor manual y haga coincidir la inclinación del nivel con la del módulo solar.",
  );
  const [sensoresActivos, setSensoresActivos] = useState(false);
  const [mostrarTutorial, setMostrarTutorial] = useState(() => {
    try {
      return localStorage.getItem(CLAVE_TUTORIAL) !== "1";
    } catch {
      return true;
    }
  });
  const [color, setColor] = useState(COLORES[0]);
  const leerSensores = useRef(false);

  const seleccionarZona = useCallback(({ angulo, nombre, indice, pinX, pinY }) => {
    setPin({ x: pinX ?? 50, y: pinY ?? 50 });
    setZona({ angulo, nombre, indice });
    setGuia({ texto: `🎯 ${nombre} → ${angulo}°`, ok: true });
  }, []);

  // Lectura del acelerómetro/giroscopio: usa beta (inclinación adelante/atrás).
  useEffect(() => {
    if (!sensoresActivos) return;
    const onOrientacion = (e) => {
      if (!leerSensores.current) return;
      let beta = e.beta;
      if (beta == null) return;
      beta = Math.abs(beta);
      if (beta > 90) beta = 180 - beta;
      setAngulo(limitar(beta));
    };
    window.addEventListener("deviceorientation", onOrientacion, true);
    return () => window.removeEventListener("deviceorientation", onOrientacion, true);
  }, [sensoresActivos]);

  const activarSensores = async () => {
    const activar = () => {
      leerSensores.current = true;
      setSensoresActivos(true);
      setEstado(
        "Sensores automáticos activos: apoyá el celular horizontal (acostado y plano) sobre el módulo solar para empezar a medir.",
      );
      toast({
        title: "Nivel automático activo",
        description: (
          <div className="flex flex-col gap-2">
            <span>
              Apoyá el celular horizontal (apoyado sobre su lado largo) sobre el módulo solar para empezar a medir.
            </span>
            <img
              src={IMG_CELULAR_SOBRE_PANEL}
              alt={ALT_CELULAR_SOBRE_PANEL}
              className="h-24 w-full rounded-lg border border-neutral-200 object-contain dark:border-neutral-700"
            />
          </div>
        ),
        duration: 12000,
      });
    };
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      // iOS 13+: hay que pedir permiso explícito.
      try {
        if ((await DeviceOrientationEvent.requestPermission()) === "granted") activar();
        else setEstado("Permiso de sensores denegado.");
      } catch {
        setEstado("Error al activar sensores.");
      }
    } else if (window.DeviceOrientationEvent) {
      activar();
    } else {
      setEstado("Sin sensores. Use la barra manual.");
    }
  };

  const cambiarPais = (id) => {
    setPais(id);
    setPin(null);
    setZona(null);
    setGuia(GUIA_INICIAL);
  };

  const usarGps = () => {
    if (!navigator.geolocation) {
      setGuia({ texto: "GPS no soportado.", ok: false });
      return;
    }
    setGuia({ texto: "Obteniendo GPS...", ok: true });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Math.abs(pos.coords.latitude);
        if (pais !== "AR") {
          const mapa = MAPAS_PAISES[pais];
          const i = mapa.indiceGps(lat);
          seleccionarZona({
            angulo: mapa.zonas[i].angulo,
            nombre: `GPS: ${mapa.zonas[i].nombre}`,
            indice: i,
            pinX: (mapa.zonas[i].x / mapa.w) * 100,
            pinY: (mapa.zonas[i].y / mapa.h) * 100,
          });
          return;
        }
        const i = indiceZonaPorLatitudAR(lat);
        const z = AR_ZONAS[i];
        seleccionarZona({
          angulo: z.angulo,
          nombre: `GPS: ${z.nombre}`,
          indice: i,
          pinX: AR_POS_ETIQUETAS[i].x,
          pinY: AR_POS_ETIQUETAS[i].y,
        });
      },
      () => setGuia({ texto: "GPS denegado. Tocá el mapa.", ok: false }),
      { timeout: 10000 },
    );
  };

  const moverManual = (v) => {
    setAngulo(limitar(v));
    setEstado(`Modo manual (${limitar(v)}°)`);
  };

  const hemisferio = PAISES.find((p) => p.id === pais)?.hemisferio ?? "sur";
  // Verde: ángulo dentro de la tolerancia de la zona elegida.
  // Sin zona: verde en 45° (±0,8°) o en 0° (plano).
  const esVerde = zona
    ? Math.abs(angulo - zona.angulo) <= TOLERANCIA
    : Math.abs(angulo - 45) <= TOLERANCIA || angulo <= 0.5;

  const selector = <SelectorPais pais={pais} onChange={cambiarPais} />;
  const propsMapa = {
    selector,
    pin,
    guia,
    zonaIndice: zona?.indice,
    onSeleccionarZona: seleccionarZona,
    onGps: usarGps,
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-white font-body text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
      <FondoNivel angulo={angulo} color={color} />
      <MarcasLaterales />
      <Brujula hemisferio={hemisferio} />
      <header className="absolute left-1/2 top-3 z-30 -translate-x-1/2">
        <CarruselLogos />
      </header>
      <button
        onClick={() => setMostrarTutorial(true)}
        title="Tutorial"
        aria-label="Tutorial"
        style={{ marginTop: "env(safe-area-inset-top)" }}
        className="absolute left-3 top-3 z-30 flex h-12 w-14 select-none flex-col items-center justify-center gap-0.5 rounded-xl border border-neutral-200 bg-white/95 text-neutral-700 shadow-[0_4px_14px_rgba(0,0,0,0.18)] backdrop-blur transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900/95 dark:text-neutral-200 dark:hover:bg-neutral-800"
      >
        <BookOpen className="h-5 w-5" />
        <span className="text-[10px] font-bold leading-none">Tutorial</span>
      </button>
      <button
        onClick={activarSensores}
        title="Activar sensores automáticos"
        aria-label="Activar sensores automáticos"
        style={{ marginTop: "env(safe-area-inset-top)" }}
        className={`absolute right-3 top-3 z-30 grid h-11 w-11 select-none place-items-center rounded-full border shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-colors ${sensoresActivos ? "border-[#00a000] bg-[#00cc00] text-white" : "border-[#d49a00] bg-[#ffcc00] text-neutral-900"}`}
      >
        <RadioTower className="h-5 w-5" />
      </button>
      {pais === "AR" ? <MapaArgentina {...propsMapa} /> : <MapaPais key={pais} pais={pais} {...propsMapa} />}
      <LecturaAngulo angulo={angulo} esVerde={esVerde} zona={zona} />
      <AjusteManual angulo={angulo} estado={estado} onChange={moverManual} color={color} onChangeColor={setColor} />
      {mostrarTutorial && (
        <Tutorial
          onCerrar={() => setMostrarTutorial(false)}
          onNoMostrarMas={() => {
            try {
              localStorage.setItem(CLAVE_TUTORIAL, "1");
            } catch {
              /* sin almacenamiento */
            }
            setMostrarTutorial(false);
          }}
        />
      )}
    </div>
  );
}
