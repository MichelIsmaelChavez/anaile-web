import Image from "next/image";

const categories = [
  {
    title: "Carteras",
    description: "Diseños elegantes para complementar tu estilo.",
    image: "/images/categories/carteras.jpg",
     href: "/catalogo?categoria=Carteras",
    id: "carteras",
  },
  {
    title: "Bolsos",
    description: "Practicidad y sofisticación para cada ocasión.",
    image: "/images/categories/bolsos.jpg",
    href: "/catalogo?categoria=Bolsos",
    id: "bolsos",
  },
  {
    title: "Accesorios",
    description: "Detalles que realzan tu esencia femenina.",
    image: "/images/categories/accesorios.jpg",
    href: "/catalogo?categoria=Accesorios",
    id: "accesorios",
  },
  {
    title: "Nuevos ingresos",
    description: "Descubre las novedades más especiales de ANAILE.",
    image: "/images/categories/nuevos.jpg",
    href: "/catalogo?categoria=catalogo",
    id: "nuevos",
  },
];

export default function Categories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--primary-dark)]">
            Categorías
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[var(--foreground)] md:text-4xl">
            Descubre nuestra colección
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
            Piezas pensadas para mujeres que buscan elegancia, delicadeza y un
            toque moderno en cada detalle.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article
               id={category.id}
               key={category.title}
               className="scroll-mt-28 overflow-hidden rounded-[1.8rem] border border-[var(--beige)] bg-[var(--cream)] transition hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.06)]"
>
              <div className="relative h-56 w-full">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-[var(--foreground)]">
                  {category.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {category.description}
                </p>

                <a
  href={category.href}
  className="mt-6 inline-block text-sm font-medium text-[var(--primary-dark)] transition hover:text-[var(--primary)]"
>
  Ver más →
</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}