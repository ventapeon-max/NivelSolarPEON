# Guía: probar y publicar PEON Nivel Solar en el celular

La app es la misma para web, Android e iPhone. Se hizo con **Capacitor 8**: el código web (carpeta `src/`) se empaqueta dentro de una app nativa (carpetas `android/` e `ios/`). Funciona sin internet: las fuentes, imágenes y mapas van dentro de la app.

## 1. Probar en tu celular ANTES de publicar

### Android (lo más fácil)
1. Pasá `PEON-Nivel-Solar-prueba.apk` al celular (cable, WhatsApp a vos mismo, Google Drive, AirDroid…).
2. Abrilo. Android va a pedir permiso para "instalar apps de origen desconocido": aceptalo solo para esa app.
3. Probá: antena (nivel automático), Brújula, Mapa + GPS Automático, Ajuste manual y Tutorial.

Ese APK está firmado con una clave de prueba: sirve para probar, no para subir a Play Store.

### iPhone
Para instalar en iPhone hace falta compilar en una **Mac** con Xcode (o usar un servicio en la nube como Codemagic, que compila iOS desde Windows). Mientras tanto, podés probar la versión web en el iPhone:
1. Entrá a https://app.netlify.com/drop y descomprimí `sitio-web.zip` y arrastrá la carpeta (es gratis).
2. Netlify te da una dirección `https://….netlify.app`. Abrila en Safari en el iPhone.
3. Los sensores y el GPS solo funcionan con `https`, por eso no sirve abrirla desde la PC por la red local.

### En la PC (para cambios)
Instalá Node.js 22 o más nuevo (https://nodejs.org). En la carpeta `codigo`:
```
npm install
npm run dev
```
Se abre en el navegador (sin sensores; usá la barra de ajuste manual).

## 2. Volver a compilar (cuando cambies algo)

Necesitás **Android Studio** (https://developer.android.com/studio). Después de instalarlo:
```
npm install
npm run app:android
```
Eso compila la web, la copia a `android/` y abre Android Studio. Ahí:
- Para probar: conectá el celular por USB (con "Depuración USB" activada) y tocá ▶ Run.
- Para la tienda: menú **Build → Generate Signed App Bundle / APK → Android App Bundle**.

Para iPhone (en una Mac con Xcode 26 o más nuevo): `npm install`, `npm run app:ios`, y en Xcode elegí tu equipo de desarrollador en *Signing & Capabilities*.

Antes de cada versión nueva subí el número de versión: en `android/app/build.gradle` (`versionCode` +1 y `versionName`) y en Xcode (*Version* y *Build*).

## 3. Requisitos de Google Play

- **Cuenta de desarrollador**: pago único de US$ 25 en https://play.google.com/console. Se verifica la identidad (DNI o datos de la empresa). Si es para PEON, conviene una **cuenta de organización** (pide número D-U-N-S, que es gratuito).
- **Cuentas personales nuevas**: Google exige una **prueba cerrada con al menos 12 testers durante 14 días seguidos** antes de poder publicar en producción. Las cuentas de organización no tienen este requisito.
- **Formato**: Android App Bundle (`.aab`) firmado. La app ya apunta a Android 16 (API 36), que es lo que pide Google hoy.
- **Clave de firma**: la creás vos la primera vez en Android Studio (*Build → Generate Signed App Bundle → Create new*). Guardala bien: sin ella no podés actualizar la app. Para compilar desde la línea de comandos, copiá `android/keystore.properties.example` como `android/keystore.properties` y completalo.
- **Política de privacidad en una dirección pública**: hay que publicar la versión web (Netlify, Vercel, etc.) y cargar `https://…/privacidad`.
- **Formulario "Seguridad de los datos"**: la app no recopila ni comparte datos (la ubicación y los sensores se usan solo en el teléfono). Respondé "No" a recopilación. Si configurás el formulario de eliminación con un correo o una URL, el correo que escribe el usuario sí se envía: declaralo como "Dirección de correo electrónico, para soporte".
- **Clasificación de contenido**: completar el cuestionario (resulta "Para todos").
- **Público objetivo**: mayores de 18 (así dice la política).
- **Ficha**: ícono 512×512, gráfico destacado 1024×500 y al menos 2 capturas. Están en la carpeta `tiendas/`, junto con los textos (`textos-ficha.md`).

## 4. Requisitos de App Store (Apple)

- **Apple Developer Program**: US$ 99 por año (https://developer.apple.com/programs). Para empresa pide número D-U-N-S.
- **Mac con Xcode 26 o más nuevo** para compilar y subir (o un servicio de compilación en la nube).
- Ya están incluidos los textos que iOS muestra al pedir permisos de **ubicación** y **sensores de movimiento**, y el archivo de privacidad `ios/App/App/PrivacyInfo.xcprivacy`. En Xcode, arrastrá ese archivo dentro de la carpeta *App* del proyecto (tildando "Copy items if needed" y el target *App*) para que se incluya.
- **Privacidad de la app** (App Store Connect): "Datos no recopilados" (o "Correo electrónico, para soporte" si configurás el formulario de eliminación).
- **URL de política de privacidad y de soporte**: igual que en Google, hace falta la versión web publicada.
- **Capturas**: tamaño 6,9" (1290×2796), en `tiendas/appstore-*.png`. Ícono 1024×1024 en `tiendas/`.
- **Revisión**: Apple a veces rechaza apps que "son solo un sitio web" (regla 4.2). Esta usa funciones del teléfono (sensores, brújula, GPS) y funciona sin internet, lo que ayuda. En las notas para el revisor conviene explicar que se usa apoyando el celular sobre el panel solar.
- Se prueba antes con **TestFlight** (instalás la app en tu iPhone antes de publicarla).

## 5. Cosas a revisar antes de publicar

1. **Política de privacidad**: está copiada de la original y habla de "cuenta" e "inicio de sesión", pero esta app no tiene cuentas. Conviene ajustarla.
2. **"Eliminar cuenta"**: sin cuentas, a Apple o Google les puede resultar confuso. Se puede dejar como formulario de contacto o sacarlo. Si se deja, configurá adónde llegan los pedidos (`.env.example`).
3. **Pantallas chicas**: igual que en la original, en celulares muy bajos (menos de ~700 px de alto) el mapa ampliado queda tapado en parte por el panel de "Ajuste manual". Se puede corregir si querés.
4. **Identificador de la app**: `ar.com.peon.nivelsolar`. Una vez publicada no se puede cambiar; si preferís otro, avisame antes de la primera subida.
