import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero.jpg";
import { company } from "./data";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
      <img
        src={heroImage}
        alt="Comedor de madera en acabado chocolate con sillas tapizadas en un hogar, muebles de Maderas y Ensambles El Pino"
        width={1920}
        height={1088}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--forest-deep)]/95 via-[var(--forest-deep)]/75 to-[var(--forest-deep)]/35" />

      <div className="mx-auto w-full max-w-6xl px-5 py-28 lg:px-8">
        <div className="max-w-2xl">
          <p className="reveal text-xs font-semibold tracking-[0.24em] text-primary-foreground/80 uppercase">
            Muebles para hogar
          </p>
          <h1 className="reveal mt-5 font-display text-4xl leading-[1.1] text-primary-foreground sm:text-5xl lg:text-6xl">
            Muebles de calidad para tu hogar
          </h1>
          <p className="reveal mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            En {company.name} vendemos muebles de madera sólida para tu hogar —alacenas, comedores y
            más— con la facilidad de adquirirlos mediante crédito.
          </p>

          <div className="reveal mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="xl" variant="hero">
              <a href="#contacto">
                Contáctanos
                <ArrowRight />
              </a>
            </Button>
            <Button asChild size="xl" variant="onDark">
              <a href={company.phoneHref}>
                <Phone />
                Llamar ahora
              </a>
            </Button>
          </div>

          <dl className="reveal mt-14 grid max-w-lg grid-cols-2 gap-6 border-t border-primary-foreground/20 pt-8 sm:grid-cols-3">
            {[
              { k: "Crédito", v: "Planes accesibles" },
              { k: "Entrega", v: "A tu domicilio" },
              { k: "Atención", v: "Personalizada" },
            ].map((item) => (
              <div key={item.k}>
                <dt className="font-display text-lg text-primary-foreground">{item.k}</dt>
                <dd className="text-sm text-primary-foreground/75">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
