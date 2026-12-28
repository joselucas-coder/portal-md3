"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navPrincipal = [
  { label: "Episódios", href: "/episodios" },
  { label: "Reviews do Djoko", href: "/reviews" },
  { label: "Integrantes", href: "/integrantes" },
];

const linksGaveta = [
  { label: "Início", href: "/" },
  { label: "Notícias", href: "/noticias" },
  { label: "Episódios", href: "/episodios" },
  { label: "Reviews do Djoko", href: "/reviews" },
  { label: "Integrantes", href: "/integrantes" },
];

const linksInstitucionais = [
  { label: "Sobre o MD3", href: "/sobre" },
  { label: "Fale conosco", href: "/contato" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchInputRef = useRef<HTMLInputElement>(null);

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

  // Fecha menu ou busca ao pressionar ESC
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Trava o scroll da página quando a gaveta está aberta
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Foca automaticamente no input quando abre a busca
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  function handleToggleMenu() {
    setSearchOpen(false);
    setMenuOpen((prev) => !prev);
  }

  function handleToggleSearch() {
    setMenuOpen(false);
    setSearchOpen((prev) => !prev);
  }

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const termo = query.trim();
    if (!termo) return;

    setSearchOpen(false);
    setQuery("");
    router.push(`/noticias?q=${encodeURIComponent(termo)}`);
  }

  // Fica compacto se saiu da Home OU se rolou a tela na Home
  const compact = !isHome || isScrolled;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          compact || searchOpen
            ? "border-b border-line-subtle bg-background/95 backdrop-blur-sm"
            : "border-b border-transparent bg-background"
        }`}
      >
        <div
          className={`mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 transition-all duration-200 ${
            compact ? "py-3" : "pt-4 pb-2"
          }`}
        >
          {/* Esquerda: Menu hambúrguer, Lupa, Tema e Links */}
          <div
            className={`flex w-full items-center gap-5 border-b transition-all duration-200 ${
              compact ? "border-transparent pb-0" : "border-line-subtle pb-6"
            }`}
          >
            <div className="flex items-center gap-3 text-foreground">
              <button
                type="button"
                onClick={handleToggleMenu}
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                className="cursor-pointer transition-colors hover:text-brand"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleSearch}
                aria-label={searchOpen ? "Fechar busca" : "Buscar"}
                aria-expanded={searchOpen}
                className={`cursor-pointer transition-colors hover:text-brand ${
                  searchOpen ? "text-brand" : ""
                }`}
              >
                <Search className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <ThemeToggle />
            </div>

            <nav className="hidden items-center gap-5 whitespace-nowrap text-xs font-medium text-foreground lg:flex">
              {navPrincipal.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition-colors hover:text-brand ${
                      active ? "text-brand" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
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
            <span
              className="hidden h-3.5 w-px bg-line-medium sm:inline-block"
              aria-hidden="true"
            />
            <button
              type="button"
              className="hidden cursor-pointer transition-colors hover:text-brand sm:inline-block"
            >
              Criar conta
            </button>
          </div>
        </div>

        {/* Barra de busca expansível */}
        {searchOpen && (
          <div className="border-t border-line-subtle bg-background">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-3xl items-center gap-3 px-6 py-4"
            >
              <Search
                className="h-4 w-4 shrink-0 text-muted"
                strokeWidth={1.5}
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar notícias, episódios, campeões ou times..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 bg-foreground px-4 py-2 text-xs font-medium text-inverse transition-colors hover:bg-brand"
              >
                <span>Buscar</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Fechar busca"
                className="cursor-pointer p-1 text-muted transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Gaveta Lateral (Menu Drawer) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          {/* Fundo escuro clicável para fechar */}
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />

          {/* Painel lateral */}
          <aside className="relative z-10 flex h-full w-full max-w-xs flex-col justify-between border-r border-line-subtle bg-background p-6">
            <div>
              <div className="flex items-center justify-between border-b border-line-subtle pb-4">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="block"
                >
                  <Image
                    src="/images/logo-md3-horizontal.svg"
                    alt="Logo MD3"
                    width={108}
                    height={28}
                    className="h-8 w-auto"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="cursor-pointer p-1 text-foreground transition-colors hover:text-brand"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-muted">
                Seções
              </p>
              <nav className="mt-3 flex flex-col divide-y divide-line-subtle">
                {linksGaveta.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`py-3 font-serif text-xl transition-colors hover:text-brand ${
                        active ? "text-brand" : "text-foreground"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-muted">
                Portal
              </p>
              <nav className="mt-3 flex flex-col gap-2.5 text-xs text-secondary">
                {linksInstitucionais.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Ações de conta no rodapé da gaveta */}
            <div className="flex flex-col gap-2.5 border-t border-line-subtle pt-5">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-full cursor-pointer bg-foreground py-2.5 text-xs font-medium text-inverse transition-colors hover:bg-brand"
              >
                Criar conta
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="w-full cursor-pointer border border-line-strong py-2.5 text-xs font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
              >
                Entrar
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}