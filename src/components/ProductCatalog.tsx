"use client";

import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const categories = [
  "todos",
  "Carteras",
  "Bolsos",
  "Accesorios",
  "Neceser",
  "Billeteras",
];

const genders = ["todos", "femenino", "masculino", "unisex"];

export default function ProductCatalog() {
  const searchParams = useSearchParams();

  const categoriaUrl = searchParams.get("categoria") || "todos";
  const generoUrl = searchParams.get("genero") || "todos";

  const [category, setCategory] = useState(categoriaUrl);
  const [gender, setGender] = useState(generoUrl);

  const filtered = products.filter((product) => {
    const matchCategory =
      category === "todos" || product.category === category;

    const matchGender =
      gender === "todos" || product.gender === gender;

    return matchCategory && matchGender;
  });

  return (
    <section id="catalogo" className="bg-white py-11">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--primary-dark)]">
            Catálogo
          </p>

          <h2 className="mt-3 text-3xl font-semibold text-[var(--foreground)] md:text-4xl">
            {category === "todos" ? "Todos los productos" : category}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">
            Explora nuestra selección y filtra los productos según tu estilo.
          </p>
        </div>

        <div className="mb-8">
          <p className="mb-4 text-center text-sm font-medium text-[var(--muted)]">
            Categorías
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-5 py-2 text-sm transition ${
                  category === cat
                    ? "bg-[var(--primary)] text-white"
                    : "border border-[var(--beige)] bg-white text-[var(--foreground)] hover:border-[var(--primary)]"
                }`}
              >
                {cat === "todos" ? "Todos" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <p className="mb-4 text-center text-sm font-medium text-[var(--muted)]">
            Estilo
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {genders.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={`rounded-full px-5 py-2 text-sm transition ${
                  gender === g
                    ? "bg-[var(--primary-dark)] text-white"
                    : "border border-[var(--beige)] bg-white text-[var(--foreground)] hover:border-[var(--primary)]"
                }`}
              >
                {g === "todos"
                  ? "Todos"
                  : g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[2rem] border border-[var(--beige)] bg-[var(--cream)] p-10 text-center">
            <h3 className="text-2xl font-semibold text-[var(--foreground)]">
              No encontramos productos
            </h3>
            <p className="mt-3 text-[var(--muted)]">
              Prueba con otra categoría o estilo.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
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
        )}
      </div>
    </section>
  );
}