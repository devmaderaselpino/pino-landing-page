import alacena from "@/assets/alacena.jpg";
import alacenaMixta from "@/assets/alacena-mixta.jpg";
import comedorSillas from "@/assets/comedor-6-sillas.jpg";
import comedor from "@/assets/comedor.jpg";
import cocina from "@/assets/cocina.jpg";
import recamara from "@/assets/recamara.jpg";
const CATALOGO_URL = "https://catalogo-el-pino.netlify.app/";

const items = [
  { src: comedorSillas, title: "Comedores con sillas tapizadas", span: "lg:col-span-2 lg:row-span-2" },
  { src: alacenaMixta, title: "Alacenas mixtas", span: "" },
  { src: alacena, title: "Alacenas de madera", span: "" },
  { src: comedor, title: "Comedores de 6 sillas", span: "" },
  { src: recamara, title: "Recámaras de madera", span: "" },
  { src: cocina, title: "Muebles de cocina", span: "lg:col-span-2" },
];

export function Gallery() {
  return (
    <section id="galeria" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="reveal max-w-2xl">
          <p className="section-label">Catálogo</p>
          <h2 className="mt-4 text-3xl sm:text-4xl">Una muestra de nuestros muebles</h2>
          <p className="mt-4 text-muted-foreground">
            Alacenas, comedores y muebles de madera sólida en acabado chocolate que forman parte del
            catálogo de Maderas y Ensambles El Pino.
          </p>
        </div>


        <div className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <figure 
              key={item.title}
              className={`reveal group relative overflow-hidden rounded-lg ${item.span}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >

              <a  href={CATALOGO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full w-full"
                aria-label={`Ver ${item.title} en el catálogo completo`}>
              <img
                 
                src={item.src}
                alt={`${item.title} — mobiliario de Maderas y Ensambles El Pino`}
                width={1024}
                height={768}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--forest-deep)]/85 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-5 font-display text-lg text-primary-foreground">
                {item.title}
              </figcaption>
              </a>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
