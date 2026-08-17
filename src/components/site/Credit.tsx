import { ArrowRight, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import creditImage from "@/assets/alacena.jpg";

export function Credit() {
  return (
    <section id="credito" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-elegant)] lg:grid-cols-2">
          <div className="reveal order-2 p-8 sm:p-12 lg:order-1">
            <span className="grid h-12 w-12 place-items-center rounded-md bg-accent text-accent-foreground">
              <Wallet className="h-6 w-6" />
            </span>
            <p className="section-label mt-6">Crédito</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">Lleva tus muebles a crédito</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              En Maderas y Ensambles El Pino contamos con opciones de crédito para que puedas
              adquirir los muebles que necesitas para tu hogar y realizar tus pagos de acuerdo con
              las condiciones disponibles.
            </p>
            <Button asChild size="xl" variant="forest" className="mt-8">
              <a href="#contacto">
                Conoce nuestras opciones de crédito
                <ArrowRight />
              </a>
            </Button>
          </div>

          <div className="reveal order-1 min-h-[18rem] lg:order-2">
            <img
              src={creditImage}
              alt="Alacena de madera sólida en acabado chocolate, disponible a crédito"
              width={1024}
              height={768}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
