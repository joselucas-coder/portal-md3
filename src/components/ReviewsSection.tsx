import Image from "next/image";
import Link from "next/link";

const reviews = [
  {
    slug: "akshan-bufado-kaisa-nerfada-patch-26-24",
    titulo: "Akshan bufado e Kai'Sa nerfada: o que muda no Patch 26.24",
    meta: "PATCH & META • 16MIN • HÁ 1 DIA",
    imagem: "/images/djoko-1.png",
  },
  {
    slug: "erros-mais-comuns-macro-subida-de-elo",
    titulo: "Os erros mais comuns de macro que travam sua subida de elo",
    meta: "SOLOQ • 24MIN • HÁ 4 DIAS",
    imagem: "/images/djoko-2.png",
  },
  {
    slug: "wild-rift-futuro-lol-2",
    titulo: "Wild Rift é o futuro do League of Legends? O que pode mudar no LoL 2",
    meta: "OPINIÃO • 18MIN • HÁ 1 SEMANA",
    imagem: "/images/djoko-3.png",
  },
];

export function ReviewsSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-10">
      {/* Cabeçalho da seção */}
      <header className="mb-6 flex items-baseline justify-between border-b border-line-strong pb-2">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
          Reviews do Djoko
        </h2>
        <Link
          href="/reviews"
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
                  src={review.imagem}
                  alt={review.titulo}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </figure>

              <h3 className="mt-3 font-serif text-lg leading-snug text-foreground group-hover:underline">
                {review.titulo}
              </h3>

              <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">
                {review.meta}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}