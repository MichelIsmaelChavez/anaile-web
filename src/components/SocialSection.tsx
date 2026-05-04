import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";

export default function SocialSection() {
    
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-[2rem] border border-[var(--beige)] bg-[var(--cream)] px-6 py-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--primary-dark)]">
            Síguenos
          </p>

          <h2 className="mt-3 text-3xl font-semibold text-[var(--foreground)]">
            Descubre más de ANAILE
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-9 text-[var(--muted)]">
            Mira novedades, combinaciones, promociones y contenido especial en
            nuestras redes sociales.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="https://www.instagram.com/anaile_scz/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--primary-dark)] shadow-sm transition hover:-translate-y-1 hover:bg-[var(--primary)] hover:text-white"
              aria-label="Instagram ANAILE"
            >
              <FaInstagram size={22} />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=100063832212331&locale=es_LA"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--primary-dark)] shadow-sm transition hover:-translate-y-1 hover:bg-[var(--primary)] hover:text-white"
              aria-label="Facebook ANAILE"
            >
              <FaFacebookF size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}