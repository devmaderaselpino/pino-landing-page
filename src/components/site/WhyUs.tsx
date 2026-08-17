import { Award, Wallet, ShieldCheck, Building2, Smile } from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Productos de calidad",
    text: "Muebles seleccionados por su durabilidad, buen acabado y resistencia al uso diario.",
  },
  {
    icon: Wallet,
    title: "Créditos accesibles",
    text: "Planes de pago pensados para distintos presupuestos, con condiciones claras.",
  },
  {
    icon: ShieldCheck,
    title: "Atención confiable",
    text: "Información transparente y seguimiento real de tu compra y de tu crédito.",
  },
  {
    icon: Building2,
    title: "Empresa establecida",
    text: "Un negocio formal, con domicilio fijo y presencia constante para nuestros clientes.",
  },
  {
    icon: Smile,
    title: "Excelente servicio",
    text: "Trato cercano y respetuoso, antes, durante y después de tu compra.",
  },
];

export function WhyUs() {
  return (
    <section id="beneficios" className="relative bg-primary py-20 text-primary-foreground lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary-foreground/70 uppercase">
            ¿Por qué elegirnos?
          </p>
          <h2 className="mt-4 text-3xl text-primary-foreground sm:text-4xl">
            Confianza construida con hechos
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            Miles de hogares se amueblan mejor cuando hay calidad, claridad y un buen trato.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => (
            <article
              key={benefit.title}
              className="reveal rounded-lg border border-primary-foreground/15 bg-primary-foreground/[0.06] p-7 backdrop-blur transition-colors hover:bg-primary-foreground/[0.12]"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <benefit.icon className="h-7 w-7 text-primary-foreground" />
              <h3 className="mt-5 text-lg text-primary-foreground">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                {benefit.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
