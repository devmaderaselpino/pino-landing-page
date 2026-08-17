import { Sofa, CreditCard, HeartHandshake, Truck } from "lucide-react";

const services = [
  {
    icon: Sofa,
    title: "Venta de muebles",
    text: "recámaras, comedores, roperos con acabados de calidad.",
  },
  {
    icon: CreditCard,
    title: "Crédito para muebles",
    text: "Planes de crédito directo con abonos accesibles y requisitos sencillos.",
  },
  {
    icon: HeartHandshake,
    title: "Atención personalizada",
    text: "Te asesoramos para elegir los muebles que mejor se adaptan a tu espacio y presupuesto.",
  },
  {
    icon: Truck,
    title: "Entrega de productos",
    text: "Coordinamos la entrega de tus muebles en la fecha acordada dentro de nuestra cobertura.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="section-label">Nuestros servicios</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Todo lo que necesitas para amueblar</h2>
          <p className="mt-4 text-muted-foreground">
            Un servicio completo, desde la elección del mueble hasta la entrega en tu domicilio.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="reveal group rounded-lg border border-border bg-card p-7 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="grid h-12 w-12 place-items-center rounded-md bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
                <service.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-lg">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
