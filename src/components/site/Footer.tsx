import { Link } from "@tanstack/react-router";
import { Facebook, TreePine } from "lucide-react";
import { company } from "./data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--forest-deep)] text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary-foreground/10">
                 <img  src="/el pino.png" className="h-10 w-10" />
              </span>
              <span className="font-display text-lg leading-tight">{company.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
              Venta de muebles para hogar con opción de crédito. Calidad, servicio y
              atención personalizada.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={company.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid h-10 w-10 place-items-center rounded-md border border-primary-foreground/20 transition-colors hover:bg-primary-foreground/10"
              >
                <Facebook className="h-4 w-4" />
              </a>
             
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase">
              Secciones
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              {[
                { href: "#nosotros", label: "Sobre nosotros" },
                { href: "#servicios", label: "Servicios" },
                { href: "#galeria", label: "Galería" },
                { href: "#faq", label: "Preguntas frecuentes" },
                { href: "#contacto", label: "Contacto" },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-primary-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.14em] text-primary-foreground/60 uppercase">
              Legal
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link to="/aviso-de-privacidad" className="hover:text-primary-foreground">
                  Aviso de Privacidad
                </Link>
              </li>
              <li>
                <Link to="/terminos-y-condiciones" className="hover:text-primary-foreground">
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link to="/politica-de-cookies" className="hover:text-primary-foreground">
                  Política de Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/60">
          © {year} {company.name}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
