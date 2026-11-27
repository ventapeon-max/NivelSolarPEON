import { Link } from "react-router-dom";
import PaginaLegal, { CLASE_SUBTITULO as H, CLASE_ENLACE } from "./PaginaLegal";

export default function Privacidad() {
  return (
    <PaginaLegal titulo="Política de privacidad" actualizado="27 de noviembre de 2026">
      <p>
        Esta política explica qué datos usa <strong>PEON Nivel Solar</strong> (en adelante, «la app»), para qué los usa
        y cómo podés eliminarlos. La app es una herramienta de medición de inclinación para instalar paneles solares y
        cercas eléctricas.
      </p>
      <h2 className={H}>1. Datos que usamos</h2>
      <ul className="list-disc pl-5">
        <li>
          <strong>Cuenta:</strong> correo electrónico y, si lo cargás, tu nombre. Se usan solo para identificar tu
          cuenta e iniciar sesión.
        </li>
        <li>
          <strong>Sensores del dispositivo:</strong> las lecturas del giroscopio y del sensor de orientación se procesan
          únicamente en tu celular para calcular el ángulo. No se envían ni se guardan en servidores.
        </li>
        <li>
          <strong>Ubicación:</strong> si tocás «GPS Automático», se lee tu ubicación aproximada una sola vez para
          determinar la zona de inclinación recomendada. No se almacena, no se envía a terceros y no se usa para
          publicidad.
        </li>
        <li>
          <strong>Solicitudes de eliminación:</strong> si pedís borrar tu cuenta, guardamos el correo y el motivo que
          escribas para poder procesar el pedido.
        </li>
      </ul>
      <h2 className={H}>2. Para qué los usamos</h2>
      <p>
        Solo para que la app funcione: mostrarte el ángulo, sugerir la inclinación según tu zona, mantener tu sesión y
        atender pedidos de soporte o de eliminación de datos. No usamos tus datos para publicidad ni perfilado.
      </p>
      <h2 className={H}>3. Con quién los compartimos</h2>
      <p>
        No vendemos ni alquilamos tus datos. No los compartimos con terceros, salvo el proveedor de infraestructura que
        aloja la app y procesa el inicio de sesión y el correo, y solo en la medida necesaria para prestar el servicio.
      </p>
      <h2 className={H}>4. Permisos del dispositivo</h2>
      <p>
        La app puede pedir permiso de <strong>sensores de movimiento</strong> y de <strong>ubicación</strong>. Son
        opcionales: si los rechazás, la app sigue funcionando con la barra de «Ajuste manual». Podés revocarlos en
        cualquier momento desde los ajustes de tu teléfono.
      </p>
      <h2 className={H}>5. Conservación</h2>
      <p>
        Conservamos los datos de tu cuenta mientras exista. Las lecturas de sensores y la ubicación no se almacenan. Los
        pedidos de eliminación se conservan el tiempo necesario para completarlos.
      </p>
      <h2 className={H}>6. Cómo eliminar tu cuenta y tus datos</h2>
      <p>
        Podés pedir la eliminación definitiva de tu cuenta y de los datos asociados desde{" "}
        <Link to="/eliminar-cuenta" className={CLASE_ENLACE}>
          esta página
        </Link>
        . Procesamos el pedido y te contactamos al correo indicado para confirmarlo.
      </p>
      <h2 className={H}>7. Menores</h2>
      <p>
        La app está destinada a personas mayores de 18 años. No recopilamos datos de menores de forma consciente.
      </p>
      <h2 className={H}>8. Seguridad</h2>
      <p>
        Aplicamos medidas razonables para proteger la información: transmisión cifrada y acceso restringido a los datos
        de la cuenta.
      </p>
      <h2 className={H}>9. Cambios</h2>
      <p>
        Si actualizamos esta política, publicaremos la nueva versión en esta misma página con su fecha de
        actualización.
      </p>
      <h2 className={H}>10. Contacto</h2>
      <p>
        Por consultas sobre privacidad o para ejercer tus derechos sobre tus datos, escribinos desde el{" "}
        <Link to="/eliminar-cuenta" className={CLASE_ENLACE}>
          formulario de contacto y eliminación
        </Link>
        .
      </p>
    </PaginaLegal>
  );
}
