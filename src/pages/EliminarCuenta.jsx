import { useState } from "react";
import { Link } from "react-router-dom";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { enviarSolicitudEliminacion } from "@/lib/solicitudes";
import PaginaLegal, { CLASE_ENLACE } from "./PaginaLegal";

const CLASE_ETIQUETA = "mb-1 block text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500 dark:text-neutral-400";
const CLASE_CAMPO =
  "w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[14px] text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-300 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:ring-neutral-600";

export default function EliminarCuenta() {
  const [email, setEmail] = useState("");
  const [motivo, setMotivo] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");

  if (enviado) {
    return (
      <PaginaLegal titulo="Eliminar mi cuenta">
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-neutral-200 p-6 text-center dark:border-neutral-700">
          <CircleCheck className="h-12 w-12 text-[#009900] dark:text-green-500" />
          <p className="text-[15px] font-bold">Solicitud enviada</p>
          <p className="text-[13px] text-neutral-600 dark:text-neutral-300">
            Recibimos tu pedido de eliminación para {email}. Te contactaremos a ese correo para confirmarlo y borrar la
            cuenta junto con sus datos.
          </p>
          <Link
            to="/"
            className="mt-2 rounded-lg bg-[#0066cc] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#0055aa] dark:bg-[#0a66c2] dark:hover:bg-[#084e94]"
          >
            Volver a la app
          </Link>
        </div>
      </PaginaLegal>
    );
  }

  const enviar = async () => {
    setEnviando(true);
    setError("");
    try {
      await enviarSolicitudEliminacion({ email: email.trim(), motivo: motivo.trim() });
      setEnviado(true);
    } catch {
      setError("No se pudo enviar la solicitud. Probá de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <PaginaLegal titulo="Eliminar mi cuenta">
      <p>
        Desde acá podés pedir la eliminación definitiva de tu cuenta de <strong>PEON Nivel Solar</strong> y de los datos
        asociados (correo, nombre y solicitudes guardadas). El pedido se procesa de forma manual: te contactamos al
        correo indicado para confirmarlo antes de borrar la información.
      </p>
      <div className="flex flex-col gap-3 rounded-2xl border border-neutral-200 p-4 dark:border-neutral-700">
        <div>
          <label htmlFor="email-eliminar" className={CLASE_ETIQUETA}>
            Correo de la cuenta
          </label>
          <input
            id="email-eliminar"
            type="email"
            inputMode="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tucorreo@ejemplo.com"
            className={CLASE_CAMPO}
          />
        </div>
        <div>
          <label htmlFor="motivo-eliminar" className={CLASE_ETIQUETA}>
            Motivo (opcional)
          </label>
          <textarea
            id="motivo-eliminar"
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            rows={3}
            placeholder="Contanos por qué querés eliminar tu cuenta..."
            className={`resize-none ${CLASE_CAMPO}`}
          />
        </div>
        {error && <p className="text-[12px] font-bold text-[#d90000] dark:text-red-400">{error}</p>}
        <Button
          onClick={enviar}
          disabled={enviando || !email.trim()}
          className="bg-[#d90000] text-white hover:bg-[#b00000] dark:bg-red-600 dark:hover:bg-red-700"
        >
          {enviando ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" /> Enviando...
            </>
          ) : (
            "Solicitar eliminación"
          )}
        </Button>
      </div>
      <p className="text-[13px] text-neutral-500 dark:text-neutral-400">
        Más detalles sobre el tratamiento de datos en la{" "}
        <Link to="/privacidad" className={CLASE_ENLACE}>
          política de privacidad
        </Link>
        .
      </p>
    </PaginaLegal>
  );
}
