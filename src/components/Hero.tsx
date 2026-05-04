import Image from "next/image";

export default function Hero() {
  return (
    <section id="inicio" className="bg-[var(--cream)] scroll-mt-24">
      <div className="mx-auto grid min-h-[88vh] max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2">
        <div className="space-y-7">
          <div className="inline-flex rounded-full border border-[var(--beige)] bg-white px-4 py-2">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--primary-dark)]">
              Elegancia femenina
            </p>
          </div>

          <h1 className="max-w-xl text-4xl leading-tight font-semibold text-[var(--foreground)] md:text-6xl">
            Accesorios que elevan tu estilo con delicadeza
          </h1>

          <p className="max-w-xl text-base leading-8 text-[var(--muted)] md:text-lg">
            En ANAILE encuentras bolsos, carteras y accesorios femeninos con un
            diseño elegante, moderno y sutil, pensados para acompañarte en cada
            momento con estilo.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#coleccion"
              className="rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[var(--primary-dark)]"
            >
              Ver colección
            </a>

            <a
              href="#contacto"
              className="rounded-full border border-[var(--primary)] px-7 py-3.5 text-sm font-medium text-[var(--primary-dark)] transition hover:bg-white"
            >
              Contactar
            </a>
          </div>

          <div className="grid max-w-md grid-cols-3 gap-4 pt-4">
            <div className="rounded-2xl border border-[var(--beige)] bg-white px-4 py-4 text-center">
              <p className="text-lg font-semibold text-[var(--foreground)]">Fino</p>
              <span className="text-xs text-[var(--muted)]">Estilo cuidado</span>
            </div>
            <div className="rounded-2xl border border-[var(--beige)] bg-white px-4 py-4 text-center">
              <p className="text-lg font-semibold text-[var(--foreground)]">Actual</p>
              <span className="text-xs text-[var(--muted)]">Toque moderno</span>
            </div>
            <div className="rounded-2xl border border-[var(--beige)] bg-white px-4 py-4 text-center">
              <p className="text-lg font-semibold text-[var(--foreground)]">Único</p>
              <span className="text-xs text-[var(--muted)]">Esencia ANAILE</span>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute -left-2 top-10 hidden h-24 w-24 rounded-full bg-white blur-2xl md:block"></div>
          <div className="absolute -right-4 bottom-10 hidden h-28 w-28 rounded-full bg-[var(--beige)] blur-2xl md:block"></div>

          <div className="relative h-[520px] w-full max-w-md overflow-hidden rounded-[2.5rem] border border-[var(--beige)] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
            <Image
              src="/images/hero/hero-anaile.jpg"
              alt="Imagen principal ANAILE"
              fill
              className="object-cover"
              priority
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

            <div className="absolute bottom-0 left-0 right-0 z-10 p-6">
              <div className="rounded-2xl bg-white/85 p-5 backdrop-blur-sm">
                <span className="text-xs uppercase tracking-[0.3em] text-[var(--primary-dark)]">
                  ANAILE
                </span>
                <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">
                  Elegancia femenina en cada detalle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}