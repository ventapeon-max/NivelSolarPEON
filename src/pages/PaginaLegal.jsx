import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export const CLASE_SUBTITULO = "text-[15px] font-extrabold text-neutral-900 dark:text-neutral-100";
export const CLASE_ENLACE = "font-bold text-[#0066cc] underline decoration-2 underline-offset-2 dark:text-sky-400";

export default function PaginaLegal({ titulo, actualizado, children }) {
  return (
    <div className="min-h-[100dvh] w-full bg-white px-4 py-8 font-body text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
      <div
        className="mx-auto w-full max-w-2xl"
        style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[13px] font-bold text-[#0066cc] transition-colors hover:bg-[#0066cc]/10 dark:text-sky-400 dark:hover:bg-sky-400/10"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={3} /> Volver a la app
        </Link>
        <h1 className="text-2xl font-extrabold leading-tight">{titulo}</h1>
        {actualizado && (
          <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-neutral-500 dark:text-neutral-400">
            Última actualización: {actualizado}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-4 text-[14px] font-medium leading-relaxed text-neutral-700 dark:text-neutral-300">
          {children}
        </div>
      </div>
    </div>
  );
}
