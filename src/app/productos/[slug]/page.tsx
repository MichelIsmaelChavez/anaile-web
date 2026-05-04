import Footer from "@/components/Footer";
import Navbar from "@/components/navbar";
import ProductGallery from "@/components/ProductGallery";
import { products } from "@/data/products";
import Link from "next/link";
import { notFound } from "next/navigation";
import FloatingButtons from "@/components/FloatingButtons";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <Navbar />

      <section className="bg-[var(--cream)] px-4 py-10 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-12">
          <ProductGallery
  name={product.name}
  images={product.images ?? [product.image]}
  variants={product.variants}
/>

          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--primary-dark)] md:text-sm">
              {product.category}
            </p>

            <h1 className="mt-4 text-3xl font-semibold text-[var(--foreground)] md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-xl font-medium text-[var(--foreground)] md:text-2xl">
              {product.price}
            </p>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)] md:text-base md:leading-8">
              {product.description}
            </p>


            <div className="mt-8">
              <h2 className="text-lg font-semibold text-[var(--foreground)] md:text-xl">
                Características
              </h2>

              <ul className="mt-4 space-y-3 text-sm text-[var(--muted)] md:text-base">
                {product.details.map((detail) => (
                  <li key={detail}>• {detail}</li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={`https://wa.me/59169145629?text=Hola,%20quiero%20consultar%20por%20${encodeURIComponent(
                  product.name
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--primary)] px-7 py-3.5 text-center text-sm font-medium text-white transition hover:bg-[var(--primary-dark)]"
              >
                Consultar por WhatsApp
              </a>

              <Link
                href="/"
                className="rounded-full border border-[var(--primary)] px-7 py-3.5 text-center text-sm font-medium text-[var(--primary-dark)] transition hover:bg-white"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}