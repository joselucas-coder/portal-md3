import Image from "next/image";
import Link from "next/link";

const cortes = [
  {
    slug: "ninjakiwi-recusou-propostas-cblol",
    titulo: "NinjaKiwi explica por que recusou todas as propostas do CBLOL",
    meta: "Corte • EP. #226 • 19min",
    imagem: "/images/ninjakiwi.png",
  },
  {
    slug: "cariok-2026-pain-gaming",
    titulo: "Cariok fala sobre o 2026 da PaiN Gaming",
    meta: "Corte • EP. #225 • 9min",
    imagem: "/images/cariok.png",
  },
];

const giroNoticias = [
  {
    slug: "riot-teaser-new-dawn",
    titulo: "Riot revela teaser da nova temporada: 'New Dawn'",
    meta: "NOTÍCIA • HÁ 2H",
    imagem: "/images/blitz.png",
  },
  {
    slug: "lol-patch-26-25-notes",
    titulo: "League of Legends Patch 26.25 Notes",
    meta: "NOTÍCIA • HÁ 4H",
    imagem: "/images/sona.png",
  },
  {
    slug: "melhores-campeoes-subir-elo-2026",
    titulo: "Melhores campeões para subir de elo em 2026",
    meta: "NOTÍCIA • HÁ 7H",
    imagem: "/images/sion.png",
  },
  {
    slug: "aprenda-jogar-mid-lane",
    titulo: "Aprenda a jogar na Mid Lane",
    meta: "NOTÍCIA • HÁ 10H",
    imagem: "/images/yasuo.png",
  },
];

export function HeroSection() {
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
                    src={corte.imagem}
                    alt={corte.titulo}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <h2 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                  {corte.titulo}
                </h2>
                <p className="mt-1.5 text-[11px] text-muted">{corte.meta}</p>
              </Link>
            </article>
          ))}
        </aside>

        {/* COLUNA CENTRAL: Destaque da Semana */}
        <article className="lg:col-span-6 lg:border-x-2 lg:border-line-subtle lg:px-7">
          <p className="mb-3 text-[11px] font-medium uppercase tracking-widest text-foreground">
            Destaques da semana
          </p>

          <Link href="/post/yoda-bastidores-cblow" className="group block">
            <div className="relative aspect-video w-full overflow-hidden bg-line-subtle">
              <Image
                src="/images/yoda.png"
                alt="YoDa no episódio 227 do MD3"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <h1 className="mt-4 font-serif text-3xl leading-tight text-foreground group-hover:underline">
              YoDa abre o jogo sobre os bastidores do CBLOW e o futuro do cenário
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-secondary">
              No episódio #227 do MD3, o streamer analisa os desafios da liga
              independente, o engajamento dos fãs e os próximos passos do projeto.
            </p>

            <p className="mt-3 text-[11px] text-muted">
              Com YoDa • Episódio 227 • 30 Nov 2026 • 1h 41min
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
                    {noticia.titulo}
                  </h2>
                  <p className="mt-3 text-[10px] uppercase tracking-wider text-muted">
                    {noticia.meta}
                  </p>
                </div>

                <div className="relative h-[87px] w-[129px] shrink-0 overflow-hidden bg-line-subtle">
  <Image
    src={noticia.imagem}
    alt={noticia.titulo}
    fill
    sizes="129px"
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