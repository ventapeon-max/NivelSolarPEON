import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import Inicio from "@/pages/Inicio";
import Privacidad from "@/pages/Privacidad";
import EliminarCuenta from "@/pages/EliminarCuenta";
import NoEncontrada from "@/pages/NoEncontrada";

// Al navegar, vuelve arriba (o al ancla #id si la hay).
function ScrollAlCambiarRuta() {
  const { pathname, hash } = useLocation();
  const tipo = useNavigationType();
  useEffect(() => {
    if (tipo === "POP") return;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50);
      return () => window.clearTimeout(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, tipo]);
  return null;
}

export default function App() {
  return (
    <>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <ScrollAlCambiarRuta />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="/eliminar-cuenta" element={<EliminarCuenta />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </>
  );
}
