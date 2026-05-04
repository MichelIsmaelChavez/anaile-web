import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";
import Navbar from "@/components/navbar";
import ProductCatalog from "@/components/ProductCatalog";
import { Suspense } from "react";

export default function CatalogoPage() {
  return (
    <main>
      <Navbar />

      <Suspense
        fallback={
          <section className="bg-white py-20 text-center text-[var(--muted)]">
            Cargando catálogo...
          </section>
        }
      >
        <ProductCatalog />
      </Suspense>

      <Footer />
      <FloatingButtons />
    </main>
  );
}