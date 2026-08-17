import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { company } from "@/components/site/data";

const title = "Aviso de Privacidad | Maderas y Ensambles El Pino";
const description =
  "Conoce cómo Maderas y Ensambles El Pino recaba, usa y protege los datos personales de sus clientes.";

export const Route = createFileRoute("/aviso-de-privacidad")({
  component: Page,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/aviso-de-privacidad" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/aviso-de-privacidad" }],
  }),
});

function Page() {
  return (
    <LegalPage title="Aviso de Privacidad">
      <p>
        {company.name}, con domicilio en {company.address}, es responsable del tratamiento de los
        datos personales que nos proporcionas.
      </p>
      <h2>Datos que recabamos</h2>
      <p>
        Podemos recabar nombre, teléfono, correo electrónico, domicilio y la información necesaria
        para evaluar y administrar una solicitud de crédito o coordinar la entrega de productos.
      </p>
      <h2>Finalidades del tratamiento</h2>
      <p>
        Utilizamos tus datos para atender solicitudes de información, elaborar cotizaciones,
        gestionar ventas y créditos, programar entregas y dar seguimiento posventa.
      </p>
      <h2>Transferencia de datos</h2>
      <p>
        No compartimos tus datos personales con terceros ajenos a la operación, salvo cuando sea
        necesario para cumplir con la entrega del producto o con una obligación legal.
      </p>
      <h2>Derechos ARCO</h2>
      <p>
        Puedes solicitar el acceso, rectificación, cancelación u oposición al tratamiento de tus
        datos escribiendo a {company.email} o llamando al {company.phone}.
      </p>
      <h2>Cambios al aviso</h2>
      <p>
        Este aviso puede actualizarse; cualquier modificación se publicará en esta misma página.
      </p>
    </LegalPage>
  );
}
