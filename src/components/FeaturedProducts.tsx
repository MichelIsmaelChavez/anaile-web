import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import Link from "next/link";

export default function FeaturedProducts() {
  const featured = products.slice(0, 6);

  return (
    <section id="coleccion" className="bg-[var(--cream)] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--primary-dark)]">
            Destacados
          </p>

          <h2 className="mt-3 text-3xl font-semibold text-[var(--foreground)] md:text-4xl">
            Productos seleccionados para ti
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
            Una selección especial de productos ANAILE. Para ver todos nuestros
            modelos, visita el catálogo completo.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              image={product.image}
              slug={product.slug}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/catalogo"
            className="inline-block rounded-full bg-[var(--primary)] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[var(--primary-dark)]"
          >
            Ver catálogo completo
          </Link>
        </div>
      </div>
    </section>
  );
}