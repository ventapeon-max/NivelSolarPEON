// Envío de pedidos de eliminación de cuenta.
//
// En Base44 esto se guardaba en la entidad "SolicitudEliminacion".
// En el clon se configura con variables de entorno (archivo .env):
//   VITE_ENDPOINT_ELIMINACION  → URL que recibe un POST JSON { email, motivo, fecha }
//                                (por ejemplo un webhook de Formspree, Make, Zapier o tu propio backend)
//   VITE_CORREO_CONTACTO       → si no hay endpoint, se abre el correo del usuario dirigido a esta casilla.
const ENDPOINT = import.meta.env.VITE_ENDPOINT_ELIMINACION;
const CORREO = import.meta.env.VITE_CORREO_CONTACTO;

export async function enviarSolicitudEliminacion({ email, motivo }) {
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email, motivo, fecha: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return;
  }
  if (CORREO) {
    const asunto = encodeURIComponent("Solicitud de eliminación de cuenta - PEON Nivel Solar");
    const cuerpo = encodeURIComponent(`Correo de la cuenta: ${email}\nMotivo: ${motivo || "(sin motivo)"}`);
    window.location.href = `mailto:${CORREO}?subject=${asunto}&body=${cuerpo}`;
    return;
  }
  throw new Error("No hay destino configurado para las solicitudes de eliminación.");
}
