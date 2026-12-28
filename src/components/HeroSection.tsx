import Image from "next/image";
import Link from "next/link";
import { formatPostMeta, type PostWithAuthor } from "@/db/queries";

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
    <section className="mx-auto w-full max-w-7xl px-6 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* COLUNA ESQUERDA: Cortes */}
        <aside className="flex flex-col divide-y-2 divide-line-subtle lg:col-span-3">
          {cortes.map((corte) => (
            <article key={corte.slug} className="py-5 first:pt-0 last:pb-0">
              <Link href={`/post/${corte.slug}`} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-line-subtle">
                  <Image
                    src={corte.coverImage}
                    alt={corte.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <h2 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                  {corte.title}
                </h2>
                <p className="mt-1.5 text-[11px] text-muted">
                  {formatPostMeta(corte.publishedAt, corte.readTime)}
                </p>
              </Link>
            </article>
          ))}
        </aside>

        {/* COLUNA CENTRAL: Destaque da Semana */}
        <article className="lg:col-span-6 lg:border-x-2 lg:border-line-subtle lg:px-7">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-foreground">
            Destaques da semana
          </p>

          <Link href={`/post/${destaque.slug}`} className="group block">
            <div className="relative aspect-video w-full overflow-hidden bg-line-subtle">
              <Image
                src={destaque.coverImage}
                alt={destaque.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <h1 className="mt-4 font-serif text-3xl leading-tight text-foreground group-hover:underline">
              {destaque.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-secondary">
              {destaque.summary}
            </p>

            <p className="mt-3 text-[11px] text-muted">
              Por {destaque.author.name} •{" "}
              {formatPostMeta(destaque.publishedAt, destaque.readTime)}
            </p>
          </Link>
        </article>

        {/* COLUNA DIREITA: Giro Rápido */}
        <aside className="flex flex-col divide-y-2 divide-line-subtle lg:col-span-3">
          {giroNoticias.map((noticia) => (
            <article key={noticia.slug} className="py-4 first:pt-0 last:pb-0">
              <Link
                href={`/post/${noticia.slug}`}
                className="group flex justify-between gap-3"
              >
                <div className="flex flex-col justify-between">
                  <h2 className="font-serif text-sm leading-snug text-foreground group-hover:underline">
                    {noticia.title}
                  </h2>
                  <p className="mt-3 text-[10px] uppercase tracking-wider text-muted">
                    {formatPostMeta(noticia.publishedAt, noticia.readTime)}
                  </p>
                </div>

                <div className="relative h-[87px] w-[129px] shrink-0 overflow-hidden bg-line-subtle">
                  <Image
                    src={noticia.coverImage}
                    alt={noticia.title}
                    fill
                    sizes="180px"
                    className="object-cover object-center"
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