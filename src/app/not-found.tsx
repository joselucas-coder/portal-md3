import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-brand">
        Erro 404
      </p>

      <h1 className="mt-3 font-serif text-4xl leading-tight text-foreground sm:text-5xl">
        Página não encontrada
      </h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-secondary">
        O conteúdo que você tentou acessar não existe, foi movido ou ainda está
        em construção no portal MD3.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="bg-foreground px-5 py-2.5 text-xs font-medium text-inverse transition-colors hover:bg-brand"
        >
          Voltar para a Home
        </Link>

        <Link
          href="/noticias"
          className="border border-line-strong px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-brand hover:text-brand"
        >
          Ver Notícias
        </Link>
      </div>
    </main>
  );
}