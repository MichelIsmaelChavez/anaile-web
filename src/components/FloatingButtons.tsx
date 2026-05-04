"use client";

import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingButtons() {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 350);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-8 right-6 z-50 flex flex-col gap-4 md:bottom-10 md:right-8">
      <a
        href="https://wa.me/59169145629"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-[0_10px_30px_rgba(0,0,0,0.22)] transition hover:scale-110 md:h-16 md:w-16"
      >
        <MessageCircle size={28} />
      </a>

      {showTopButton && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary)] text-white shadow-[0_10px_30px_rgba(0,0,0,0.22)] transition hover:scale-110 hover:bg-[var(--primary-dark)] md:h-16 md:w-16"
        >
          <ArrowUp size={28} />
        </button>
      )}
    </div>
  );
}