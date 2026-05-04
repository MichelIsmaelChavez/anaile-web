export default function Footer() {
  return (
    <footer id="contacto" className="border-t border-[var(--beige)] bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <h3 className="text-2xl font-semibold tracking-[0.3em] text-[var(--primary-dark)]">
            ANAILE
          </h3>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
            Indumentaria y accesorios femeninos con un estilo elegante, moderno
            y delicado para realzar tu esencia.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-[var(--foreground)]">
            Navegación
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-[var(--muted)]">
            <li>
              <a href="#" className="transition hover:text-[var(--primary-dark)]">
                Inicio
              </a>
            </li>
            <li>
              <a href="catalogo" className="transition hover:text-[var(--primary-dark)]">
                Colección
              </a>
            </li>
            <li>
              <a href="#contacto" className="transition hover:text-[var(--primary-dark)]">
                Contacto
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-[var(--foreground)]">
            Contacto
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-[var(--muted)]">
            <li>Santa Cruz, Bolivia</li>
            <li>WhatsApp: +591 69145629</li>
            <li>Instagram: @anaile</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--beige)] px-6 py-5 text-center text-sm text-[var(--muted)]">
        © 2026 ANAILE. Todos los derechos reservados.
      </div>
    </footer>
  );
}