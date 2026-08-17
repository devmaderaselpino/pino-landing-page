import { useState } from "react";
import { MapPin, Phone, MessageCircle, Mail, Clock, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { company } from "./data";

export function Contact() {
  const [sending, setSending] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") ?? "");
    const mensaje = String(data.get("mensaje") ?? "");
    const telefono = String(data.get("telefono") ?? "");

    setSending(true);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nTeléfono: ${telefono}\n\nMensaje:\n${mensaje}`,
    );
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      "Solicitud de información — sitio web",
    )}&body=${body}`;
    toast.success("Abrimos tu correo para enviar el mensaje", {
      description: "También puedes escribirnos directamente por WhatsApp.",
    });
    form.reset();
    setSending(false);
  }

  const details = [
    { icon: MapPin, label: "Dirección", value: company.address },
    { icon: Phone, label: "Teléfono", value: company.phone, href: company.phoneHref },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: company.whatsapp,
      href: company.whatsappHref,
    },
    { icon: Mail, label: "Correo electrónico", value: company.email, href: `mailto:${company.email}` },
  ];

  return (
    <section id="contacto" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="section-label">Contacto</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Estamos para atenderte</h2>
          <p className="mt-4 text-muted-foreground">
            Escríbenos para conocer precios, disponibilidad y las condiciones de nuestros planes de
            crédito.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="reveal space-y-6">
            <ul className="space-y-5">
              {details.map((detail) => (
                <li key={detail.label} className="flex min-w-0 items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-secondary text-primary">
                    <detail.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-sm break-words text-foreground hover:text-primary"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm break-words text-foreground">{detail.value}</p>
                    )}
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-secondary text-primary">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                    Horario de atención
                  </p>
                  {company.hours.map((hour) => (
                    <p key={hour.days} className="text-sm text-foreground">
                      {hour.days}: <span className="text-muted-foreground">{hour.time}</span>
                    </p>
                  ))}
                </div>
              </li>
            </ul>

            <div className="overflow-hidden rounded-lg border border-border shadow-[var(--shadow-soft)]">
              <iframe
                title="Ubicación de Maderas y Ensambles El Pino"
                src="https://www.google.com/maps/embed?pb=!4v1786984465882!6m8!1m7!1sshk1OgKChXR9DuBcrt4Vhw!2m2!1d22.99369196129334!2d-105.8545872995486!3f139.16!4f-18.310000000000002!5f0.7820865974627469"
                loading="lazy"
                className="h-64 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="reveal rounded-lg border border-border bg-card p-7 shadow-[var(--shadow-soft)] sm:p-9"
          >
            <h3 className="text-xl">Envíanos un mensaje</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Completa el formulario y te responderemos a la brevedad.
            </p>

            <div className="mt-7 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre completo</Label>
                <Input id="nombre" name="nombre" required placeholder="Tu nombre" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono</Label>
                <Input id="telefono" name="telefono" required placeholder="10 dígitos" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mensaje">Mensaje</Label>
                <Textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  rows={5}
                  placeholder="Cuéntanos qué muebles te interesan"
                />
              </div>
              <Button type="submit" variant="forest" size="lg" className="w-full" disabled={sending}>
                <Send />
                Enviar mensaje
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                También puedes escribirnos por{" "}
                <a
                  href={company.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  WhatsApp
                </a>
                .
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
