import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { company } from "@/components/site/data";

const title = "Política de Cookies | Maderas y Ensambles El Pino";
const description =
  "Información sobre el uso de cookies y tecnologías similares en el sitio web de Maderas y Ensambles El Pino.";

export const Route = createFileRoute("/politica-de-cookies")({
  component: Page,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/politica-de-cookies" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/politica-de-cookies" }],
  }),
});

function Page() {
  return (
    <LegalPage title="Política de Cookies">
      <p>
        Este sitio puede utilizar cookies y tecnologías similares para mejorar la experiencia de
        navegación y entender cómo se usa la página.
      </p>
      <h2>Tipos de cookies</h2>
      <p>
        Cookies técnicas, necesarias para el funcionamiento del sitio, y cookies de medición, que
        nos ayudan a conocer de forma agregada las secciones más visitadas.
      </p>
      <h2>Cookies de terceros</h2>
      <p>
        Al incluir contenidos externos, como mapas o enlaces a redes sociales, dichos servicios
        pueden instalar sus propias cookies conforme a sus políticas.
      </p>
      <h2>Cómo desactivarlas</h2>
      <p>
        Puedes bloquear o eliminar las cookies desde la configuración de tu navegador. Algunas
        funciones del sitio podrían verse afectadas.
      </p>
      <h2>Contacto</h2>
      <p>Si tienes dudas sobre esta política, escríbenos a {company.email}.</p>
    </LegalPage>
  );
}
