import Image from "next/image";
import Link from "next/link";
import { formatShortDate, type PostWithAuthor } from "@/db/queries";

type HeroSectionProps = {
  destaque: PostWithAuthor;
  cortes: PostWithAuthor[];
  giroNoticias: PostWithAuthor[];
};

export function HeroSection({
  destaque,
  cortes,
  giroNoticias,
}: HeroSectionProps) {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.15fr)_minmax(0,1.05fr)] lg:gap-0">
        {/* COLUNA ESQUERDA: Cortes */}
        <aside className="flex h-full flex-col divide-y divide-line-subtle lg:pr-5">
          {cortes.map((corte) => (
            <article
              key={corte.slug}
              className="flex flex-1 flex-col justify-center py-4 first:justify-start first:pt-0 last:justify-end last:pb-0"
            >
              <Link href={`/post/${corte.slug}`} className="group block">
                <div className="relative aspect-video w-full overflow-hidden bg-line-subtle">
                  <Image
                    src={corte.coverImage}
                    alt={corte.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 320px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <h2 className="mt-2.5 line-clamp-3 font-serif text-[15px] leading-snug text-foreground group-hover:underline">
                  {corte.title}
                </h2>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {formatShortDate(corte.publishedAt)}
                </p>
              </Link>
            </article>
          ))}
        </aside>

        {/* COLUNA CENTRAL: Manchete Principal */}
        <article className="flex flex-col lg:border-x lg:border-line-subtle lg:px-6">
          <Link href={`/post/${destaque.slug}`} className="group block">
            <div className="relative aspect-video w-full overflow-hidden bg-line-subtle">
              <Image
                src={destaque.coverImage}
                alt={destaque.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </div>

            <div className="mx-auto mt-4 max-w-xl text-center">
              <h1 className="font-serif text-2xl leading-tight text-foreground group-hover:underline sm:text-[32px]">
                {destaque.title}
              </h1>

              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-secondary">
                {destaque.summary}
              </p>

              <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted">
                {destaque.author.name} · {formatShortDate(destaque.publishedAt)}
              </p>
            </div>
          </Link>
        </article>

        {/* COLUNA DIREITA: Giro Rápido */}
        <aside className="flex h-full flex-col divide-y divide-line-subtle lg:pl-5">
          {giroNoticias.map((noticia) => (
            <article
              key={noticia.slug}
              className="flex flex-1 flex-col justify-center py-3.5 first:justify-start first:pt-0 last:justify-end last:pb-0"
            >
              <Link
                href={`/post/${noticia.slug}`}
                className="group flex items-start justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <h2 className="line-clamp-3 font-serif text-[14px] leading-snug text-foreground group-hover:underline">
                    {noticia.title}
                  </h2>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                    {formatShortDate(noticia.publishedAt)}
                  </p>
                </div>

                <div className="relative aspect-video w-[96px] shrink-0 overflow-hidden bg-line-subtle">
                  <Image
                    src={noticia.coverImage}
                    alt={noticia.title}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              </Link>
            </article>
          ))}
        </aside>
      </div>
    </section>
  );
}