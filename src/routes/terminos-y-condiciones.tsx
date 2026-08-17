import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { company } from "@/components/site/data";

const title = "Términos y Condiciones | Maderas y Ensambles El Pino";
const description =
  "Términos y condiciones de uso del sitio web y de las ventas y créditos de Maderas y Ensambles El Pino.";

export const Route = createFileRoute("/terminos-y-condiciones")({
  component: Page,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terminos-y-condiciones" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/terminos-y-condiciones" }],
  }),
});

function Page() {
  return (
    <LegalPage title="Términos y Condiciones">
      <p>
        El uso de este sitio web implica la aceptación de los presentes términos y condiciones
        establecidos por {company.name}.
      </p>
      <h2>Información del sitio</h2>
      <p>
        La información publicada, incluidas imágenes de referencia, tiene fines informativos. Los
        precios, modelos y disponibilidad pueden cambiar sin previo aviso.
      </p>
      <h2>Ventas y créditos</h2>
      <p>
        Toda venta a crédito está sujeta a evaluación y a la firma del contrato correspondiente, en
        el que se detallan montos, plazos y condiciones de pago.
      </p>
      <h2>Entregas</h2>
      <p>
        Las entregas se realizan en la fecha acordada dentro de nuestra zona de cobertura. Los
        tiempos pueden variar por disponibilidad o causas ajenas a la empresa.
      </p>
      <h2>Propiedad intelectual</h2>
      <p>
        Los contenidos, marca y elementos gráficos de este sitio son propiedad de {company.name} y
        no pueden reproducirse sin autorización.
      </p>
      <h2>Contacto</h2>
      <p>Para cualquier aclaración escríbenos a {company.email}.</p>
    </LegalPage>
  );
}
