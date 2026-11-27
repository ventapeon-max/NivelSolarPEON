// Mapa de Argentina: imagen de fondo, divisorias de zonas (curvas Bézier),
// etiquetas de ángulo y zonas de inclinación recomendadas.

export const MAPA_ARGENTINA_IMG = `${import.meta.env.BASE_URL}mapa-argentina.jpg`;
export const AR_ANCHO = 307;
export const AR_ALTO = 600;

// Divisorias rojas entre zonas (curvas cúbicas, de norte a sur).
export const AR_DIVISORIAS = [
  { d: "M 37.1,152 C 78.4,113.2 102.5,66 111.3,10.4", p: [[37.1, 152], [78.4, 113.2], [102.5, 66], [111.3, 10.4]] },
  { d: "M 34.6,244.1 C 97.4,217.7 166.2,170.7 238.1,104.3", p: [[34.6, 244.1], [97.4, 217.7], [166.2, 170.7], [238.1, 104.3]] },
  { d: "M 25.6,344.3 C 37.3,315.7 102.8,297 220.3,285.8", p: [[25.6, 344.3], [37.3, 315.7], [102.8, 297], [220.3, 285.8]] },
  { d: "M 37.5,420.9 C 55.1,420.6 71.4,422.3 87.7,425.4", p: [[37.5, 420.9], [55.1, 420.6], [71.4, 422.3], [87.7, 425.4]] },
  { d: "M 51.6,539.1 C 57.3,532.9 65.4,527.3 73.2,523.9", p: [[51.6, 539.1], [57.3, 532.9], [65.4, 527.3], [73.2, 523.9]] },
];

// Trazos negros extra (límites provinciales que faltan en la imagen).
export const AR_TRAZOS_EXTRA = [
  "M 76.1,190.6 L 76.1,198.3 L 77.9,200.2 L 79.7,212.7 L 85.9,225 L 90.6,241 L 92.9,255.7",
  "M 206.1,114.1 L 206.1,120.3 L 203.5,127.8 L 200.1,130.5 L 197.4,134.7 L 195.5,140.8 L 195.7,147.9 L 193.9,155.2",
];

// Etiquetas de ángulo dibujadas sobre el mapa.
export const AR_ETIQUETAS = [
  { valor: "20°", x: 76.2, y: 67 },
  { valor: "30°", x: 144.6, y: 114 },
  { valor: "45°", x: 162.7, y: 243.4 },
  { valor: "60°", x: 84.7, y: 338.7 },
  { valor: "65°", x: 62.8, y: 474.8 },
  { valor: "70°", x: 103.2, y: 548.5 },
];

export const AR_ZONAS = [
  { angulo: 20, nombre: "Zona Norte (20°)" },
  { angulo: 30, nombre: "Zona NOA / Cuyo (30°)" },
  { angulo: 45, nombre: "Zona Centro / Pampeana (45°)" },
  { angulo: 60, nombre: "Zona Patagonia Norte (60°)" },
  { angulo: 65, nombre: "Zona Patagonia Sur (65°)" },
  { angulo: 70, nombre: "Zona Tierra del Fuego (70°)" },
];

// Posición (en %) de cada etiqueta: se usa para ubicar el pin cuando se elige por GPS.
export const AR_POS_ETIQUETAS = AR_ETIQUETAS.map((e) => ({
  x: (e.x / AR_ANCHO) * 100,
  y: (e.y / AR_ALTO) * 100,
}));

// Cada divisoria muestreada en 101 puntos para saber de qué lado cae un toque.
const AR_MUESTRAS = AR_DIVISORIAS.map(({ p: [p0, p1, p2, p3] }) => {
  const puntos = [];
  for (let i = 0; i <= 100; i++) {
    const t = i / 100;
    const s = 1 - t;
    const x = s * s * s * p0[0] + 3 * s * s * t * p1[0] + 3 * s * t * t * p2[0] + t * t * t * p3[0];
    const y = s * s * s * p0[1] + 3 * s * s * t * p1[1] + 3 * s * t * t * p2[1] + t * t * t * p3[1];
    puntos.push([x, y]);
  }
  return puntos;
});

// Altura (Y) de la divisoria `indice` en el punto más cercano en X al toque.
export const yDivisoriaAR = (indice, x) => {
  let mejorY = AR_MUESTRAS[indice][0][1];
  let distancia = Infinity;
  for (const [px, py] of AR_MUESTRAS[indice]) {
    const d = Math.abs(px - x);
    if (d < distancia) {
      distancia = d;
      mejorY = py;
    }
  }
  return mejorY;
};

// Zona según latitud (valor absoluto) para el GPS automático.
export const indiceZonaPorLatitudAR = (lat) =>
  lat < 24.5 ? 0 : lat < 30 ? 1 : lat < 39.5 ? 2 : lat < 45 ? 3 : lat < 51 ? 4 : 5;
