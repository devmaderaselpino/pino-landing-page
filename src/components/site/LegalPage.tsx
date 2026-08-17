import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { company } from "./data";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background">
      <div className="bg-primary py-14 text-primary-foreground">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
          <h1 className="mt-6 text-3xl text-primary-foreground sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-primary-foreground/70">{company.name}</p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-14 text-sm leading-relaxed text-muted-foreground lg:px-8 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:text-foreground">
        {children}
      </div>
    </main>
  );
}
