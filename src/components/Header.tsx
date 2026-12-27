"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, Search } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      if (y > 60) {
        setIsScrolled(true);
      } else if (y < 15) {
        setIsScrolled(false);
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Fica compacto se saiu da Home OU se rolou a tela na Home
  const compact = !isHome || isScrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        compact
          ? "border-b border-line-subtle bg-background/95 backdrop-blur-sm"
          : "border-b border-transparent bg-background"
      }`}
    >
      <div
        className={`mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 transition-all duration-200 ${
          compact ? "py-3" : "pt-4 pb-2"
        }`}
      >
        {/* Esquerda: Menu hambúrguer, Lupa e Links */}
        <div
          className={`flex w-full items-center gap-5 border-b transition-all duration-200 ${
            compact ? "border-transparent pb-0" : "border-line-subtle pb-6"
          }`}
        >
          <div className="flex items-center gap-3 text-foreground">
            <button
              type="button"
              aria-label="Abrir menu"
              className="cursor-pointer transition-colors hover:text-brand"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Buscar"
              className="cursor-pointer transition-colors hover:text-brand"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="hidden items-center gap-5 whitespace-nowrap text-xs font-medium text-foreground lg:flex">
            <Link href="/episodios" className="transition-colors hover:text-brand">
              Episódios
            </Link>
            <Link href="/reviews" className="transition-colors hover:text-brand">
              Reviews do Djoko
            </Link>
            <Link href="/integrantes" className="transition-colors hover:text-brand">
              Integrantes
            </Link>
          </nav>
        </div>

        {/* Centro: Logo quadrada (topo da Home) ou horizontal (scroll / outras páginas) */}
        <div
          className={`justify-self-center transition-transform duration-200 ${
            compact ? "translate-y-0" : "translate-y-2"
          }`}
        >
          <Link href="/" className="block transition-opacity hover:opacity-90">
            {compact ? (
              <Image
                src="/images/logo-md3-horizontal.svg"
                alt="Logo MD3"
                width={120}
                height={32}
                className="h-10 w-auto"
                priority
              />
            ) : (
              <Image
                src="/images/logo-md3.svg"
                alt="Logo MD3"
                width={75}
                height={75}
                priority
              />
            )}
          </Link>
        </div>

        {/* Direita: Entrar | Criar conta */}
        <div
          className={`flex w-full items-center justify-end gap-3 whitespace-nowrap border-b text-xs font-medium text-foreground transition-all duration-200 ${
            compact ? "border-transparent pb-0" : "border-line-subtle pb-6"
          }`}
        >
          <button
            type="button"
            className="cursor-pointer transition-colors hover:text-brand"
          >
            Entrar
          </button>
          <span className="h-3.5 w-px bg-line-medium" aria-hidden="true" />
          <button
            type="button"
            className="cursor-pointer transition-colors hover:text-brand"
          >
            Criar conta
          </button>
        </div>
      </div>
    </header>
  );
}