"use client";

import Image from "next/image";
import { useState } from "react";

type ProductVariant = {
  color: string;
  image: string;
};

type ProductGalleryProps = {
  name: string;
  images: string[];
  variants?: ProductVariant[];
};

export default function ProductGallery({
  name,
  images,
  variants = [],
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedColor, setSelectedColor] = useState(variants[0]?.color ?? "");
  const [zoomOpen, setZoomOpen] = useState(false);

  const handleColorChange = (variant: ProductVariant) => {
    setSelectedColor(variant.color);
    setSelectedImage(variant.image);
  };

  return (
    <>
      <div className="space-y-5">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="relative h-[360px] w-full overflow-hidden rounded-[2rem] border border-[var(--beige)] bg-white md:h-[520px]"
        >
          <Image
            src={selectedImage}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-4"
            priority
          />
        </button>

        {variants.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Colores disponibles
            </h2>

            
          </div>
        )}

        <div className="grid grid-cols-4 gap-3">
          {images.map((image) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`relative h-24 overflow-hidden rounded-2xl border bg-white ${
                selectedImage === image
                  ? "border-[var(--primary-dark)]"
                  : "border-[var(--beige)]"
              }`}
            >
              <Image
                src={image}
                alt={name}
                fill
                sizes="96px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      </div>

      {zoomOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-4">
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black"
          >
            Cerrar
          </button>

          <div className="relative h-[80vh] w-full max-w-5xl rounded-2xl bg-white">
            <Image
              src={selectedImage}
              alt={name}
              fill
              sizes="100vw"
              className="object-contain p-4"
            />
          </div>
        </div>
      )}
    </>
  );
}