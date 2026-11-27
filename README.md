# PEON Nivel Solar (clon)

Clon de la app **Nivel Solar Pro · PEON Cercas Eléctricas** (original en Base44: `solar-level-pro.base44.app`).
Sirve para dar la inclinación correcta al panel solar de los boyeros (electrificadores) usando los sensores del celular.

Es una web app instalable (PWA) hecha con **React 18 + Vite + Tailwind CSS 3**, sin depender de Base44.

## Qué hace la app

### Pantalla principal (`/`)
- **Nivel de fondo**: un horizonte (mitad blanca arriba, mitad de color abajo con una línea) que gira según el ángulo medido. Marcas finas a izquierda y derecha sirven de referencia.
- **Lectura central**: el ángulo con un decimal (fuente JetBrains Mono). Debajo dice «Inclinación del boyero», o «Ángulo alcanzado» cuando ya se eligió una zona.
  - El número se pone **verde** (con borde verde) cuando el ángulo está a ±0,8° del de la zona elegida. Sin zona elegida, se pone verde en 45° (±0,8°) o en 0° (≤0,5°).
- **Botón Tutorial** (arriba a la izquierda): abre el tutorial.
- **Carrusel de logos** (arriba al centro): alterna el logo de PEON Cercas Eléctricas y el de Tienda PEON cada 3,5 s con fundido.
- **Botón de antena** (arriba a la derecha, amarillo): activa el **nivel automático**. En iPhone pide permiso de sensores. Al activarse se pone verde, muestra un aviso (12 s) con la imagen del celular apoyado sobre el panel, y empieza a leer el sensor de orientación:
  - Usa `beta` (inclinación adelante/atrás) del evento `deviceorientation`: toma el valor absoluto y, si pasa de 90°, usa `180 − beta`. Resultado limitado a 0–90° y redondeado a 0,1°.
  - Mensajes de error: «Permiso de sensores denegado.», «Error al activar sensores.», «Sin sensores. Use la barra manual.».
- **Brújula** (debajo de Tutorial): al tocarla lee el rumbo magnético (`webkitCompassHeading` en iPhone, `deviceorientationabsolute` en Android, corregido por la rotación de la pantalla) y muestra un dial con la aguja roja apuntando al **N** (hemisferio sur) o al **S** (hemisferio norte). Si en 3 s no hay datos: «Tu teléfono no tiene brújula. En el hemisferio sur, orientá el panel solar hacia el NORTE.» (o sur/norte según el país).
- **Mapa** (debajo de la antena): arranca minimizado como botón «Mapa». Al abrirlo:
  - Selector de país con buscador (15 países: Argentina, Angola, Bolivia, Colombia, Costa Rica, Cuba, Ecuador, El Salvador, Guatemala, Honduras, México, Panamá, Paraguay, Sudáfrica, Venezuela).
  - Primer toque en el mapa: lo amplía. Segundo toque: marca la zona con un 📍, resalta la etiqueta de ángulo y las divisorias de esa zona, y el mapa vuelve a achicarse.
  - **GPS Automático**: lee la latitud una vez y elige la zona. Argentina: <24,5° → 20°; <30° → 30°; <39,5° → 45°; <45° → 60°; <51° → 65°; resto → 70°. Cada país tiene sus propios cortes (en `src/data/paises.js`).
  - Mensajes: «Tocá el mapa o usá GPS», «Obteniendo GPS...», «🎯 Zona → ángulo», «GPS no soportado.», «GPS denegado. Tocá el mapa.».
  - Botón «−» para minimizar y «✕» para cerrar la vista ampliada.
- **Ajuste manual** (abajo): barra 0°–90° en pasos de 0,5°, 5 colores para el nivel (amarillo, naranja, verde, celeste, rojo) y una línea de estado. Se puede minimizar (muestra el ángulo actual). En horizontal se ubica abajo a la izquierda.

### Tutorial
6 pasos con puntos de progreso (amarillo = actual, verde = vistos): bienvenida, elegir país y zona, brújula, nivel automático (con imagen), alternativa manual (con imagen), «¡Listo!». Tiene «No volver a mostrar» (lo recuerda en el navegador con la clave `ns_tutorial_visto`), enlaces a Privacidad y Eliminar cuenta, y botones Atrás / Siguiente / ¡Empezar!. Se abre solo la primera vez.

### Otras páginas
- `/privacidad`: política de privacidad (10 secciones).
- `/eliminar-cuenta`: formulario de pedido de eliminación (correo + motivo) con pantalla de «Solicitud enviada».
- Cualquier otra ruta: página 404.

Modo oscuro automático según el sistema.

## Diferencias con la original

- **Pedidos de eliminación de cuenta**: en Base44 se guardaban en la base de datos de Base44. Acá hay que configurar adónde van (ver `.env.example`): una URL que reciba un POST JSON, o una casilla de correo (abre el correo del usuario ya armado). Si no se configura nada, el formulario muestra el error «No se pudo enviar la solicitud».
- **Sin inicio de sesión**: la original tenía las pantallas de login/registro estándar de Base44, pero la app no las usaba (todo es público). No se incluyeron. El formulario de eliminación ya no se completa solo con el correo del usuario logueado.
- La política de privacidad se copió textual y todavía menciona «cuenta» e «inicio de sesión»: conviene revisarla si no van a usar cuentas.
- Las imágenes (logos, mapa de Argentina, ilustraciones del tutorial) se copiaron a `public/` para no depender de los servidores de Base44.
- Se quitaron el cartel «Edit with Base44» y la analítica de Base44.

## Uso

```bash
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # genera la carpeta dist/ lista para publicar
npm run preview   # sirve dist/ localmente
```

Los sensores y el GPS solo funcionan en **HTTPS** (o `localhost`), así que para probar en el celular hay que publicarla.

## Publicar

`dist/` es un sitio estático. Sirve cualquier hosting estático (Netlify, Vercel, Cloudflare Pages, Firebase Hosting, un servidor propio). Como usa rutas (`/privacidad`, `/eliminar-cuenta`), configurá el hosting para que toda ruta desconocida devuelva `index.html` (ya se incluye `public/_redirects` para Netlify/Cloudflare y `vercel.json` para Vercel).

## Estructura

```
src/
  pages/        Inicio, Privacidad, EliminarCuenta, NoEncontrada, PaginaLegal
  components/   Nivel (fondo, marcas, lectura), Mapas, SelectorPais, Brujula,
                AjusteManual, Tutorial, CarruselLogos, ui/ (popover, buscador, toast, botón)
  data/         argentina.js (zonas y divisorias), paises.js (mapas del resto de los países)
  lib/          utilidades y envío de pedidos de eliminación
public/         imágenes, mapa de Argentina, manifest.json
```

## Compilación automática (GitHub Actions)

Cada cambio en `main` compila la app (`.github/workflows/compilar-apps.yml`). En la pestaña **Actions** del repositorio, entrá a la última ejecución y bajá:
- `android-apk-prueba`: APK para instalar en Android.
- `ios-app-simulador`: confirma que la versión de iPhone compila (sirve en el simulador de Xcode, no en un iPhone real).

Para generar las versiones firmadas (Play Store / TestFlight), cargá los "secrets" que se indican al principio del workflow.
