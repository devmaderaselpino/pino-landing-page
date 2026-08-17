import { useEffect, useState } from "react";
import { Menu, X} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { company } from "./data";

const links = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#muebles", label: "Muebles" },
  { href: "#credito", label: "Crédito" },
  { href: "#galeria", label: "Galería" },
  { href: "#faq", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];


export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/95 backdrop-blur shadow-[var(--shadow-soft)]"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:px-8">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              "grid h-10 w-10 shrink-0 place-items-center rounded-md transition-colors",
              scrolled ? "bg-primary text-primary-foreground" : "bg-primary-foreground/15 text-primary-foreground backdrop-blur",
            )}
          >
            <img  src="/el pino.png" className="h-10 w-10" />
          </span>
          <span className="min-w-0">
            <span
              className={cn(
                "block truncate font-display text-base leading-tight font-semibold sm:text-lg",
                scrolled ? "text-foreground" : "text-primary-foreground",
              )}
            >
              Maderas y Ensambles
            </span>
            <span
              className={cn(
                "block text-[0.7rem] tracking-[0.22em] uppercase",
                scrolled ? "text-accent" : "text-primary-foreground/80",
              )}
            >
              El Pino
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors",
                scrolled
                  ? "text-muted-foreground hover:text-primary"
                  : "text-primary-foreground/85 hover:text-primary-foreground",
              )}
            >
              {link.label}
            </a>
          ))}
          <Button asChild size="sm" variant={scrolled ? "forest" : "onDark"}>
            <a href={company.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </Button>
        </nav>

        <button
          type="button"
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-md lg:hidden",
            scrolled ? "text-foreground" : "text-primary-foreground",
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-5 pb-5 lg:hidden">
          <nav className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-3 text-sm font-medium text-foreground"
              >
                {link.label}
              </a>
            ))}
            <Button asChild variant="forest" className="mt-4">
              <a href={company.whatsappHref} target="_blank" rel="noreferrer">
                Escríbenos por WhatsApp
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
