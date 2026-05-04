"use client";

import Image from "next/image";
import { useState } from "react";

const menuItems = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Carteras", href: "/catalogo?categoria=Carteras" },
  { label: "Bolsos", href: "/catalogo?categoria=Bolsos" },
  { label: "Accesorios", href: "/catalogo?categoria=Accesorios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--beige)] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="flex flex-col items-center justify-center leading-none">
          <div className="relative h-12 w-12 overflow-hidden bg-transparent">
            <Image
              src="/images/logo-anaile.png"
              alt="Logo ANAILE"
              fill
              sizes="48px"
              className="object-contain"
              priority
            />
          </div>

          <span className="mt-1 text-lg font-semibold tracking-[0.35em] text-[var(--primary-dark)]">
            ANAILE
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--beige)] bg-[var(--cream)] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span className="flex flex-col gap-1">
            <span className="h-0.5 w-5 bg-[var(--foreground)]"></span>
            <span className="h-0.5 w-5 bg-[var(--foreground)]"></span>
            <span className="h-0.5 w-5 bg-[var(--foreground)]"></span>
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--beige)] bg-white md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="border-b border-[var(--beige)] py-3 text-sm font-medium text-[var(--foreground)] last:border-b-0"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}