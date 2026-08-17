import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import alacenaMixta from "@/assets/alacena-mixta.jpg";
import comedorSillas from "@/assets/comedor-6-sillas.jpg";

const products = [
  {
    src: alacenaMixta,
    name: "Alacena Mixta",
    text: "Una solución integral para organizar electrodomésticos, vajilla y despensa en un solo lugar. Su estructura de madera sólida y acabado color chocolate combina funcionalidad, capacidad de almacenamiento y elegancia.",
    alt: "Alacena Mixta de madera sólida en acabado chocolate dentro de una cocina",
  },
  {
    src: comedorSillas,
    name: "Comedor 6 sillas tapiz",
    text: "Transforma tu espacio con este elegante juego de comedor de 6 sillas, diseñado para brindar el equilibrio perfecto entre funcionalidad, durabilidad y estética contemporánea. Su acabado limpio y sofisticado en color chocolate semi-mate lo convierte en la pieza central ideal para compartir momentos inolvidables en familia.",
    alt: "Comedor de madera con 6 sillas tapizadas en acabado chocolate semi-mate",
  },
];

export function Products() {
  return (
    <section id="muebles" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="section-label">Nuestros muebles</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Muebles pensados para tu hogar</h2>
          <p className="mt-4 text-muted-foreground">
            Conoce algunos de los muebles que forman parte de nuestro catálogo. Diseñados para
            ofrecer funcionalidad, durabilidad y un estilo que se adapta a tu hogar.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {products.map((product, i) => (
            <article
              key={product.name}
              className="reveal group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="overflow-hidden">
                <img
                  src={product.src}
                  alt={product.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl">{product.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {product.text}
                </p>
                <Button asChild variant="forest" className="mt-6 self-start">
                  <a href="https://catalogo-el-pino.netlify.app/">
                    Ver catalogo de productos
                    <ArrowRight />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
