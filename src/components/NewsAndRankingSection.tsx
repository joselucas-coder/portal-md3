import Image from "next/image";
import Link from "next/link";
import { formatPostMeta, type PostWithAuthor } from "@/db/queries";

type NewsAndRankingSectionProps = {
  maisNoticias: PostWithAuthor[];
  maisLidos: PostWithAuthor[];
};

export function NewsAndRankingSection({
  maisNoticias,
  maisLidos,
}: NewsAndRankingSectionProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* ESQUERDA (9 colunas): Mais Notícias */}
        <div className="lg:col-span-9">
          <header className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Mais Notícias
            </h2>
          </header>

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
            {maisNoticias.map((noticia, index) => (
              <article
                key={noticia.slug}
                className={
                  index < 2
                    ? "border-b border-line-subtle pb-8"
                    : "border-b border-line-subtle pb-8 md:border-b-0 md:pb-0"
                }
              >
                <Link
                  href={`/post/${noticia.slug}`}
                  className="group flex h-full justify-between gap-4"
                >
                  <div className="flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-lg leading-snug text-foreground group-hover:underline">
                        {noticia.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-secondary">
                        {noticia.summary}
                      </p>
                    </div>

                    <p className="mt-4 text-[10px] uppercase tracking-wider text-muted">
                      {formatPostMeta(noticia.publishedAt, noticia.readTime)}
                    </p>
                  </div>

                  <figure className="relative h-32 w-32 shrink-0 overflow-hidden bg-line-subtle sm:h-36 sm:w-36">
                    <Image
                      src={noticia.coverImage}
                      alt={noticia.title}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </figure>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* DIREITA (3 colunas): Mais Lidos */}
        <aside className="lg:col-span-3">
          <header className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Mais Lidos
            </h2>
            <Link
              href="/noticias"
              className="text-xs font-medium text-foreground transition-colors hover:text-brand"
            >
              Ver todos
            </Link>
          </header>

          <ol className="divide-y divide-line-subtle">
            {maisLidos.map((item, index) => (
              <li key={item.slug} className="py-4 first:pt-0 last:pb-0">
                <Link
                  href={`/post/${item.slug}`}
                  className="group flex items-baseline gap-4"
                >
                  <span className="font-serif text-2xl leading-none text-muted">
                    {index + 1}
                  </span>
                  <h3 className="font-serif text-sm leading-snug text-foreground group-hover:underline">
                    {item.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}