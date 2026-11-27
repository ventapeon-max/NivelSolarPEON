import { Link } from "react-router-dom";
import PaginaLegal, { CLASE_SUBTITULO as H, CLASE_ENLACE } from "./PaginaLegal";

export default function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad" actualizado="27 de noviembre de 2026">
      <p>
        Esta política explica qué datos usa <strong>PEON Nivel Solar</strong> (en adelante, «la app») y para qué. La
        app es una herramienta para medir la inclinación de paneles solares de boyeros y cercas eléctricas.
      </p>
      <p>
        <strong>En resumen:</strong> la app no tiene cuentas ni inicio de sesión, no tiene publicidad y no envía tus
        datos a ningún servidor. Todo se calcula en tu celular.
      </p>
      <h2 className={H}>1. Datos que usa la app</h2>
      <ul className="list-disc pl-5">
        <li>
          <strong>Sensores de movimiento y orientación:</strong> se leen solo mientras el nivel automático o la brújula
          están activos, para calcular el ángulo y el rumbo. Se procesan únicamente en tu celular y no se guardan ni se
          envían.
        </li>
        <li>
          <strong>Ubicación:</strong> solo si tocás «GPS Automático», la app lee tu ubicación una vez para saber en qué
          zona estás y recomendarte el ángulo. Se usa en el momento, en tu celular: no se guarda, no se envía a ningún
          servidor ni a terceros y no se usa para publicidad. La app no usa la ubicación en segundo plano.
        </li>
        <li>
          <strong>Preferencias:</strong> la app guarda en tu celular si elegiste «No volver a mostrar» el tutorial. Ese
          dato no sale del dispositivo.
        </li>
      </ul>
      <h2 className={H}>2. Datos que no recopilamos</h2>
      <p>
        No pedimos nombre, correo, teléfono ni ningún otro dato personal para usar la app. No usamos herramientas de
        analítica, publicidad ni seguimiento, y no creamos perfiles de usuarios.
      </p>
      <h2 className={H}>3. Con quién los compartimos</h2>
      <p>
        Con nadie. Como la app no envía datos, no hay nada que vender, alquilar ni compartir con terceros.
      </p>
      <h2 className={H}>4. Permisos del dispositivo</h2>
      <p>
        La app puede pedir permiso de <strong>sensores de movimiento</strong> y de <strong>ubicación</strong>. Son
        opcionales: si los rechazás, podés seguir usando el mapa (tocando tu zona) y la barra de «Ajuste manual». Podés
        quitarlos en cualquier momento desde los ajustes de tu teléfono.
      </p>
      <h2 className={H}>5. Conservación y eliminación</h2>
      <p>
        No guardamos datos tuyos en servidores, así que no hay nada que borrar de nuestro lado. Para borrar lo que la
        app guarda en tu celular, alcanza con desinstalarla o borrar sus datos desde los ajustes del teléfono.
      </p>
      <h2 className={H}>6. Si nos escribís</h2>
      <p>
        Si nos contactás desde el{" "}
        <Link to="/eliminar-cuenta" className={CLASE_ENLACE}>
          formulario de contacto y eliminación
        </Link>
        , recibimos solo el correo y el mensaje que escribas, y los usamos únicamente para responderte. Los borramos
        cuando ya no hacen falta, o antes si nos lo pedís.
      </p>
      <h2 className={H}>7. Menores</h2>
      <p>
        La app es una herramienta de trabajo pensada para personas adultas. No recopilamos datos de nadie, tampoco de
        menores.
      </p>
      <h2 className={H}>8. Seguridad</h2>
      <p>
        Como los datos de los sensores y la ubicación nunca salen de tu celular, no se exponen en internet. Si nos
        escribís, tratamos tu correo con acceso restringido.
      </p>
      <h2 className={H}>9. Cambios</h2>
      <p>
        Si actualizamos esta política, publicaremos la nueva versión en esta misma página con su fecha de
        actualización.
      </p>
      <h2 className={H}>10. Contacto</h2>
      <p>
        Por cualquier consulta sobre privacidad, escribinos desde el{" "}
        <Link to="/eliminar-cuenta" className={CLASE_ENLACE}>
          formulario de contacto y eliminación
        </Link>
        .
      </p>
    </PaginaLegal>
  );
}
