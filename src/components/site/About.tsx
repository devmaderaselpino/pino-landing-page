import { Check } from "lucide-react";
import galleryImage from "@/assets/modernos.jpg";

const points = [
  "Venta de muebles para hogar",
  "Atención personalizada en cada compra",
  "Créditos accesibles y flexibles",
  "Compromiso con la calidad y el servicio",
];

export function About() {
  return (
    <section id="nosotros" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="reveal relative">
          <div className="overflow-hidden rounded-lg shadow-[var(--shadow-elegant)]">
            <img
              src={galleryImage}
              alt="Muebles de madera sólida en acabado chocolate exhibidos en tienda"
              width={1024}
              height={768}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 rounded-lg border border-border bg-secondary p-5 sm:absolute sm:-right-4 sm:-bottom-8 sm:mt-0 sm:max-w-[15rem]">
            <p className="font-display text-3xl text-primary">100%</p>
            <p className="mt-1 text-sm text-secondary-foreground">
              Compromiso con la calidad de cada mueble que entregamos.
            </p>
          </div>
        </div>

        <div className="reveal">
          <p className="section-label">Sobre nosotros</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">
            Una empresa establecida, dedicada a amueblar tus espacios
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            En Maderas y Ensambles El Pino nos dedicamos a la venta de muebles para el hogar. Acompañamos a cada cliente con atención personalizada para elegir las piezas
            adecuadas y ofrecemos créditos accesibles que hacen posible amueblar sin comprometer tu
            presupuesto.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Nuestro trabajo se sostiene en el compromiso con la calidad y el servicio: productos
            durables, precios claros y un trato cercano antes, durante y después de tu compra.
          </p>

          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
