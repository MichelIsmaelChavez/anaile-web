import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  name: string;
  price: string;
  category: string;
  image: string;
  slug: string;
};

export default function ProductCard({
  name,
  price,
  category,
  image,
  slug,
}: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-[1.8rem] border border-[var(--beige)] bg-white transition hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]">
      <Link href={`/productos/${slug}`} className="block">
        <div className="relative h-72 w-full">
          <Image src={image} alt={name} fill className="object-cover" />
        </div>
      </Link>

      <div className="space-y-3 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--primary-dark)]">
          {category}
        </p>

        <h3 className="text-xl font-semibold text-[var(--foreground)]">
          {name}
        </h3>

        <p className="text-lg font-medium text-[var(--foreground)]">{price}</p>

        <Link
          href={`/productos/${slug}`}
          className="inline-block rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--primary-dark)]"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}