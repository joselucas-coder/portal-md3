import Image from "next/image";
import Link from "next/link";
import { formatPostMeta, type PostWithAuthor } from "@/db/queries";

type ReviewsSectionProps = {
  reviews: PostWithAuthor[];
};

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  if (reviews.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10">
      {/* Cabeçalho da seção */}
      <header className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-2">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
          Reviews do Djoko
        </h2>
        <Link
          href="/noticias?categoria=review"
          className="text-xs font-medium text-foreground transition-colors hover:text-brand"
        >
          Ver todos
        </Link>
      </header>

      {/* Grade de 3 colunas */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <article key={review.slug}>
            <Link href={`/post/${review.slug}`} className="group block">
              <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle">
                <Image
                  src={review.coverImage}
                  alt={review.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </figure>

              <h3 className="mt-3 font-serif text-lg leading-snug text-foreground group-hover:underline">
                {review.title}
              </h3>

              <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">
                REVIEW • {formatPostMeta(review.publishedAt, review.readTime)}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}