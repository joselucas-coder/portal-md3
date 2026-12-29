import Image from "next/image";
import Link from "next/link";
import { ChevronRight, X } from "lucide-react";
import {
  formatShortDate,
  getPublishedPosts,
  type PostWithAuthor,
} from "@/db/queries";
import { NewsletterForm } from "@/components/NewsletterForm";

export const dynamic = "force-dynamic";

const categoryLabels: Record<string, string> = {
  noticia: "NOTÍCIA",
  review: "REVIEW",
  episodio: "EPISÓDIO",
  analise: "ANÁLISE",
};

function buildMeta(post: PostWithAuthor) {
  const label = categoryLabels[post.category] ?? post.category.toUpperCase();
  return `${label} · ${formatShortDate(post.publishedAt)}`;
}

type NoticiasPageProps = {
  searchParams: Promise<{
    q?: string;
    tag?: string;
    categoria?: string;
  }>;
};

export default async function NoticiasPage({
  searchParams,
}: NoticiasPageProps) {
  const { q, tag, categoria } = await searchParams;
  const query = q?.trim();
  const activeTag = tag?.trim();
  const activeCategory = categoria?.trim();
  const hasFilter = Boolean(query || activeTag || activeCategory);

  if (hasFilter) {
    const filteredPosts = await getPublishedPosts({
      query,
      tag: activeTag,
      category: activeCategory,
    });

    const filterTitle = query
      ? `Resultados para "${query}"`
      : activeTag
        ? `Tag: ${activeTag}`
        : `Categoria: ${categoryLabels[activeCategory ?? ""] ?? activeCategory}`;

    return (
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
        <header className="mb-10 flex flex-col items-center gap-3 text-center">
          <h1 className="inline-block border-b border-line-strong pb-1.5 font-serif text-3xl text-foreground sm:text-4xl">
            {filterTitle}
          </h1>

          <div className="flex items-center gap-4 text-xs text-muted">
            <span>
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1
                ? "matéria encontrada"
                : "matérias encontradas"}
            </span>
            <Link
              href="/noticias"
              className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-brand"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Limpar filtro</span>
            </Link>
          </div>
        </header>

        {filteredPosts.length === 0 ? (
          <div className="mx-auto max-w-md py-16 text-center">
            <p className="font-serif text-xl text-foreground">
              Nenhuma matéria encontrada
            </p>
            <p className="mt-2 text-sm text-secondary">
              Tente buscar por outro termo ou volte para a página principal de
              notícias.
            </p>
            <Link
              href="/noticias"
              className="mt-6 inline-block bg-foreground px-5 py-2.5 text-xs font-medium text-inverse transition-colors hover:bg-brand"
            >
              Ver todas as notícias
            </Link>
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {filteredPosts.map((post) => (
              <article key={post.slug} className="h-full">
                <Link
                  href={`/post/${post.slug}`}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        className="object-cover"
                      />
                    </figure>

                    <h2 className="mt-3 font-serif text-lg leading-snug text-foreground group-hover:underline">
                      {post.title}
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed text-secondary">
                      {post.summary}
                    </p>
                  </div>

                  <p className="mt-3 text-[10px] uppercase tracking-wider text-muted">
                    {buildMeta(post)}
                  </p>
                </Link>
              </article>
            ))}
          </section>
        )}
      </main>
    );
  }

  // Modo editorial completo (sem filtros)
  const allPosts = await getPublishedPosts();

  const destaquePrincipal = allPosts[0];
  const subDestaques = allPosts.slice(1, 4);
  const destaqueLateral = allPosts[4];
  const giroLateral = allPosts.slice(5, 8);

  const cblolMatches = allPosts.filter((p) =>
    p.tags.some((t) => t.toLowerCase() === "cblol")
  );
  const cblolNoticias = (
    cblolMatches.length >= 2 ? cblolMatches : allPosts
  ).slice(0, 2);

  const internacionalMatches = allPosts.filter((p) =>
    p.tags.some((t) =>
      ["lck", "mundial", "internacional", "riot"].includes(t.toLowerCase())
    )
  );
  const internacionalNoticias = (
    internacionalMatches.length >= 3 ? internacionalMatches : allPosts
  ).slice(0, 3);

  const ultimasExtras = allPosts.slice(-4);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
      {/* TÍTULO DA PÁGINA */}
      <header className="mb-10 text-center">
        <h1 className="inline-block border-b-2 border-line-strong pb-1.5 font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Notícias
        </h1>
      </header>

      {/* DOBRA 1: Grade Principal (Esquerda 9 cols + Lateral 3 cols) */}
      {destaquePrincipal && (
        <section className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12">
          {/* BLOCO ESQUERDO (9 colunas) */}
          <div className="flex h-full flex-col justify-between gap-8 lg:col-span-9">
            {/* Destaque Principal: Texto (5 cols) + Imagem 16:9 (7 cols) */}
            <article>
              <Link
                href={`/post/${destaquePrincipal.slug}`}
                className="group grid grid-cols-1 items-start gap-8 md:grid-cols-12"
              >
                <div className="flex flex-col justify-start md:col-span-5">
                  <h2 className="font-serif text-3xl leading-snug text-foreground group-hover:underline">
                    {destaquePrincipal.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-secondary">
                    {destaquePrincipal.summary}
                  </p>
                  <p className="mt-4 text-[10px] uppercase tracking-wider text-muted">
                    {buildMeta(destaquePrincipal)}
                  </p>
                </div>

                <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle md:col-span-7">
                  <Image
                    src={destaquePrincipal.coverImage}
                    alt={destaquePrincipal.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 640px"
                    className="object-cover"
                  />
                </figure>
              </Link>
            </article>

            {/* 3 Cards abaixo do destaque (bases travadas na mesma linha) */}
            <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-3">
              {subDestaques.map((noticia) => (
                <article key={noticia.slug} className="h-full">
                  <Link
                    href={`/post/${noticia.slug}`}
                    className="group flex h-full flex-col justify-between"
                  >
                    <div>
                      <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle">
                        <Image
                          src={noticia.coverImage}
                          alt={noticia.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover"
                        />
                      </figure>

                      <h3 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                        {noticia.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-secondary">
                        {noticia.summary}
                      </p>
                    </div>

                    <p className="mt-3 text-[10px] uppercase tracking-wider text-muted">
                      {buildMeta(noticia)}
                    </p>
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* COLUNA LATERAL DIREITA (3 colunas — alinhada do topo à base) */}
          <aside className="flex h-full flex-col lg:col-span-3 lg:border-l lg:border-line-subtle lg:pl-6">
            {destaqueLateral && (
              <article className="border-b border-line-subtle pb-6">
                <Link
                  href={`/post/${destaqueLateral.slug}`}
                  className="group block"
                >
                  <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle">
                    <Image
                      src={destaqueLateral.coverImage}
                      alt={destaqueLateral.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover"
                    />
                  </figure>

                  <h3 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                    {destaqueLateral.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-secondary">
                    {destaqueLateral.summary}
                  </p>

                  <p className="mt-3 text-[10px] uppercase tracking-wider text-muted">
                    {buildMeta(destaqueLateral)}
                  </p>
                </Link>
              </article>
            )}

            {/* 3 mini-notícias abaixo (última encosta na linha de base) */}
            <div className="mt-6 flex flex-1 flex-col divide-y divide-line-subtle">
              {giroLateral.map((item) => (
                <article
                  key={item.slug}
                  className="flex flex-1 flex-col justify-center py-4 first:justify-start first:pt-0 last:justify-end last:pb-0"
                >
                  <Link
                    href={`/post/${item.slug}`}
                    className="group flex items-start justify-between gap-3"
                  >
                    <div className="flex flex-col justify-between">
                      <h4 className="font-serif text-xs leading-snug text-foreground group-hover:underline">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">
                        {buildMeta(item)}
                      </p>
                    </div>

                    <figure className="relative aspect-video w-[104px] shrink-0 overflow-hidden bg-line-subtle">
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        sizes="180px"
                        className="object-cover"
                      />
                    </figure>
                  </Link>
                </article>
              ))}
            </div>
          </aside>
        </section>
      )}

      {/* DOBRA 2: CBLOL */}
      {cblolNoticias.length > 0 && (
        <section className="py-10">
          <header className="mb-6 border-b border-line-strong pb-2">
            <Link
              href="/noticias?tag=cblol"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-foreground transition-colors hover:text-brand"
            >
              <span>CBLOL</span>
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </header>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {cblolNoticias.map((item) => (
              <article key={item.slug}>
                <Link href={`/post/${item.slug}`} className="group block">
                  <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="object-cover"
                    />
                  </figure>

                  <h3 className="mt-3 font-serif text-xl leading-snug text-foreground group-hover:underline">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[10px] uppercase tracking-wider text-muted">
                    {buildMeta(item)}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* DOBRA 3: Internacional */}
      {internacionalNoticias.length > 0 && (
        <section className="py-10">
          <header className="mb-6 border-b border-line-strong pb-2">
            <Link
              href="/noticias?tag=lck"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-foreground transition-colors hover:text-brand"
            >
              <span>Internacional</span>
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </header>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {internacionalNoticias.map((item) => (
              <article key={item.slug}>
                <Link href={`/post/${item.slug}`} className="group block">
                  <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover"
                    />
                  </figure>

                  <h3 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[10px] uppercase tracking-wider text-muted">
                    {buildMeta(item)}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* DOBRA 4: Newsletter MD3 Semanal + Grade 2x2 */}
      <section className="mt-6 border-t border-line-subtle pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Esquerda (4 colunas): MD3 SEMANAL com borda em L invertido */}
          <aside className="flex flex-col justify-center border-b-2 border-line-medium pb-8 lg:col-span-4 lg:border-r-2 lg:pr-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
              MD3 Semanal
            </p>
            <p className="mt-2 font-serif text-base leading-snug text-foreground">
              Receba o resumo semanal do cenário e os novos episódios direto no
              seu e-mail.
            </p>

            <NewsletterForm />
          </aside>

          {/* Direita (8 colunas): Grade 2x2 de notícias curtas */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
            {ultimasExtras.map((item) => (
              <article key={item.slug}>
                <Link
                  href={`/post/${item.slug}`}
                  className="group flex items-start justify-between gap-3"
                >
                  <div className="flex flex-col justify-between">
                    <h3 className="font-serif text-sm leading-snug text-foreground group-hover:underline">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">
                      {buildMeta(item)}
                    </p>
                  </div>

                  <figure className="relative aspect-video w-[124px] shrink-0 overflow-hidden bg-line-subtle">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </figure>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}