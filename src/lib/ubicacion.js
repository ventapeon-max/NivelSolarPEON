// Lectura de la ubicación: en la app nativa usa el plugin de Capacitor
// (pide el permiso del sistema); en el navegador usa navigator.geolocation.
import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";

export const gpsDisponible = () => Capacitor.isNativePlatform() || !!navigator.geolocation;

export async function obtenerLatitud({ timeout = 10000 } = {}) {
  if (Capacitor.isNativePlatform()) {
    const permiso = await Geolocation.checkPermissions();
    if (permiso.location !== "granted" && permiso.coarseLocation !== "granted") {
      const pedido = await Geolocation.requestPermissions({ permissions: ["location", "coarseLocation"] });
      if (pedido.location !== "granted" && pedido.coarseLocation !== "granted") throw new Error("denegado");
    }
    const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: false, timeout });
    return pos.coords.latitude;
  }
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition((pos) => resolve(pos.coords.latitude), reject, { timeout });
  });
}
