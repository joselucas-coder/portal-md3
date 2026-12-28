import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPostMeta, getPostBySlug, getRelatedPosts } from "@/db/queries";

const categoryLabels: Record<string, string> = {
  noticia: "Notícia",
  review: "Review",
  episodio: "Episódio",
  analise: "Análise",
};

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Matéria não encontrada | Portal MD3" };
  }

  return {
    title: `${post.title} | Portal MD3`,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      images: [post.coverImage],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  const [post, relatedPosts] = await Promise.all([
    getPostBySlug(slug),
    getRelatedPosts(slug, 9),
  ]);

  if (!post) {
    notFound();
  }

  const categoryLabel = categoryLabels[post.category] ?? post.category;
  const formattedMeta = formatPostMeta(post.publishedAt, post.readTime);
  const paragraphs = post.content
    .split(/\n\n+/)
    .map((block) => block.trim())
    .filter(Boolean);

  const leiaTambemCards = relatedPosts.slice(0, 4);
  const leiaTambemLista = relatedPosts.slice(4, 9);

  return (
    <main className="flex-1 py-10">
      <article>
        {/* CABEÇALHO DA MATÉRIA (coluna estreita de leitura) */}
        <header className="mx-auto max-w-2xl px-6">
          <p className="text-xs font-medium text-muted">{categoryLabel}</p>

          <h1 className="mt-2 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-secondary">
            {post.summary}
          </p>

          <p className="mt-4 text-[11px] text-muted">
            Por {post.author.name} • {formattedMeta}
          </p>
        </header>

        {/* IMAGEM PRINCIPAL (mais larga que o texto) */}
        <figure className="mx-auto mt-6 max-w-4xl px-6">
          <div className="relative aspect-video w-full overflow-hidden bg-line-subtle">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          <hr className="mt-8 border-line-subtle" />
        </figure>

        {/* CORPO EDITORIAL */}
        <section className="mx-auto mt-8 max-w-2xl space-y-6 px-6 text-[15px] leading-relaxed text-secondary">
          {paragraphs.map((block, index) => {
            if (block.startsWith("## ")) {
              return (
                <h2
                  key={index}
                  className="pt-2 font-serif text-xl font-medium text-foreground"
                >
                  {block.replace(/^##\s+/, "")}
                </h2>
              );
            }

            if (block.startsWith("> ")) {
              return (
                <blockquote
                  key={index}
                  className="my-8 border-l-2 border-brand pl-5 font-serif text-lg leading-relaxed text-foreground"
                >
                  {block.replace(/^>\s+/, "")}
                </blockquote>
              );
            }

            return <p key={index}>{block}</p>;
          })}
        </section>

        {/* AUTOR E TAGS */}
        <footer className="mx-auto mt-12 max-w-2xl px-6">
          <div className="flex items-center gap-3.5 border-y border-line-subtle py-5">
            <figure className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-line-subtle">
              {post.author.avatarUrl ? (
                <Image
                  src={post.author.avatarUrl}
                  alt={`Foto de ${post.author.name}`}
                  fill
                  sizes="44px"
                  className="object-cover grayscale"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-serif text-sm text-foreground">
                  {post.author.name.charAt(0)}
                </div>
              )}
            </figure>
            <div>
              <p className="text-xs font-semibold text-foreground">
                {post.author.name}
              </p>
              <p className="text-xs text-muted">{post.author.role}</p>
            </div>
          </div>

          {post.tags.length > 0 && (
            <div className="py-5">
              <p className="text-[10px] font-medium uppercase tracking-widest text-muted">
                Tags
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-tags">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/noticias?tag=${encodeURIComponent(tag.toLowerCase())}`}
                      className="transition-colors hover:text-brand hover:underline"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </footer>
      </article>

      {/* LEIA TAMBÉM (mesma largura da imagem principal) */}
      {relatedPosts.length > 0 && (
        <section className="mx-auto mt-8 max-w-4xl px-6">
          <header className="mb-6 border-b border-line-strong pb-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Leia Também
            </h2>
          </header>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Esquerda (2 colunas): grade 2x2 de cards com foto */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-2">
              {leiaTambemCards.map((card) => {
                const cardCategory =
                  categoryLabels[card.category] ?? card.category;
                return (
                  <article key={card.slug}>
                    <Link href={`/post/${card.slug}`} className="group block">
                      <figure className="relative aspect-[4/3] w-full overflow-hidden bg-line-subtle">
                        <Image
                          src={card.coverImage}
                          alt={card.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 450px"
                          className="object-cover"
                        />
                      </figure>
                      <h3 className="mt-2.5 font-serif text-sm leading-snug text-foreground group-hover:underline">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[10px] uppercase tracking-wider text-muted">
                        {cardCategory} •{" "}
                        {formatPostMeta(card.publishedAt, card.readTime)}
                      </p>
                    </Link>
                  </article>
                );
              })}
            </div>

            {/* Direita (1 coluna): lista vertical de até 5 matérias */}
            {leiaTambemLista.length > 0 && (
              <aside className="flex flex-col divide-y divide-line-subtle md:col-span-1">
                {leiaTambemLista.map((item) => {
                  const itemCategory =
                    categoryLabels[item.category] ?? item.category;
                  return (
                    <article
                      key={item.slug}
                      className="py-3.5 first:pt-0 last:pb-0"
                    >
                      <Link href={`/post/${item.slug}`} className="group block">
                        <p className="text-[10px] uppercase tracking-wider text-muted">
                          {itemCategory} •{" "}
                          {formatPostMeta(item.publishedAt, item.readTime)}
                        </p>
                        <h3 className="mt-1 font-serif text-sm leading-snug text-foreground group-hover:underline">
                          {item.title}
                        </h3>
                      </Link>
                    </article>
                  );
                })}
              </aside>
            )}
          </div>
        </section>
      )}
    </main>
  );
}