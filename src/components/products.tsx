const categories = [
  {
    title: "Carteras",
    description: "Diseños elegantes para complementar tu estilo.",
  },
  {
    title: "Bolsos",
    description: "Practicidad y sofisticación para cada ocasión.",
  },
  {
    title: "Accesorios",
    description: "Detalles que realzan tu esencia femenina.",
  },
  {
    title: "Nuevos ingresos",
    description: "Descubre las novedades más especiales de ANAILE.",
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
              key={category.title}
              className="rounded-[1.8rem] border border-[var(--beige)] bg-[var(--cream)] p-8 transition hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.06)]"
            >
              <div className="mb-6 h-40 rounded-[1.5rem] bg-white"></div>

              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                {category.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {category.description}
              </p>

              <a
                href="#coleccion"
                className="mt-6 inline-block text-sm font-medium text-[var(--primary-dark)] transition hover:text-[var(--primary)]"
              >
                Ver más →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}