import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const destaquePrincipal = {
  slug: "keyd-rompimento-vivo-12-anos",
  titulo: "Keyd anuncia rompimento com Vivo após 12 anos de parceria",
  resumo:
    "Organização passa a atuar com nova identidade visual a partir da próxima etapa do campeonato.",
  meta: "NOTÍCIA • HÁ 3H",
  imagem: "/images/keyd.png",
};

const subDestaques = [
  {
    slug: "riot-ajustes-pdl-jogadores-afk",
    titulo: "Riot detalha ajustes no sistema de PdL para jogadores AFK",
    resumo:
      "Mudança busca reduzir a perda de pontos em filas ranqueadas após detecção de AFK.",
    meta: "ATUALIZAÇÃO • HÁ 8H",
    imagem: "/images/lol-pdl.png",
  },
  {
    slug: "riot-teaser-new-dawn",
    titulo: 'Riot revela teaser da nova temporada: "New Dawn"',
    resumo:
      "Novo vídeo antecipa mudanças temáticas no mapa e pistas sobre o próximo capítulo do LoL.",
    meta: "NOTÍCIA • HÁ 2H",
    imagem: "/images/blitz.png",
  },
  {
    slug: "pain-gaming-elenco-proximo-split",
    titulo: "paiN Gaming define elenco principal para a disputa do próximo split",
    resumo:
      "Organização aposta na manutenção da base e anuncia reforço estrangeiro para a selva.",
    meta: "MERCADO • HÁ 4H",
    imagem: "/images/pain.png",
  },
];

const destaqueLateral = {
  slug: "t1-renovacao-contrato-faker-2029",
  titulo:
    "T1 confirma renovação de contrato com Faker até o fim da temporada de 2029",
  resumo:
    "Midlaner seguirá como peça central do projeto da organização sul-coreana nos próximos anos.",
  meta: "INTERNACIONAL • HÁ 12H",
  imagem: "/images/faker.png",
};

const giroLateral = [
  {
    slug: "melhores-campeoes-subir-elo-2026",
    titulo: "Melhores campeões para subir de elo em 2026",
    meta: "NOTÍCIA • HÁ 7H",
    imagem: "/images/sion.png",
  },
  {
    slug: "lol-patch-26-25-notes",
    titulo: "League of Legends Patch 26.25 Notes",
    meta: "NOTÍCIA • HÁ 4H",
    imagem: "/images/sona.png",
  },
  {
    slug: "aprenda-jogar-mid-lane",
    titulo: "Aprenda a jogar na Mid Lane",
    meta: "NOTÍCIA • HÁ 10H",
    imagem: "/images/yasuo.png",
  },
];

const cblolNoticias = [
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

const internacionalNoticias = [
  {
    id: "int-1",
    slug: "t1-renovacao-contrato-faker-2029",
    titulo:
      "T1 confirma renovação de contrato com Faker até o fim da temporada de 2029",
    meta: "Internacional • Há 12h",
    imagem: "/images/faker.png",
  },
  {
    id: "int-2",
    slug: "t1-renovacao-contrato-faker-2029",
    titulo:
      "T1 confirma renovação de contrato com Faker até o fim da temporada de 2029",
    meta: "Internacional • Há 12h",
    imagem: "/images/faker.png",
  },
  {
    id: "int-3",
    slug: "t1-renovacao-contrato-faker-2029",
    titulo:
      "T1 confirma renovação de contrato com Faker até o fim da temporada de 2029",
    meta: "Internacional • Há 12h",
    imagem: "/images/faker.png",
  },
];

const ultimasExtras = [
  {
    id: "extra-1",
    slug: "riot-teaser-new-dawn",
    titulo: 'Riot revela teaser da nova temporada: "New Dawn"',
    meta: "NOTÍCIA • HÁ 2H",
    imagem: "/images/blitz.png",
  },
  {
    id: "extra-2",
    slug: "riot-teaser-new-dawn",
    titulo: 'Riot revela teaser da nova temporada: "New Dawn"',
    meta: "NOTÍCIA • HÁ 2H",
    imagem: "/images/blitz.png",
  },
  {
    id: "extra-3",
    slug: "riot-teaser-new-dawn",
    titulo: 'Riot revela teaser da nova temporada: "New Dawn"',
    meta: "NOTÍCIA • HÁ 2H",
    imagem: "/images/blitz.png",
  },
  {
    id: "extra-4",
    slug: "riot-teaser-new-dawn",
    titulo: 'Riot revela teaser da nova temporada: "New Dawn"',
    meta: "NOTÍCIA • HÁ 2H",
    imagem: "/images/blitz.png",
  },
];

export default function NoticiasPage() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
      {/* TÍTULO DA PÁGINA */}
      <header className="mb-10 text-center">
        <h1 className="inline-block border-b border-line-strong pb-1.5 font-serif text-3xl text-foreground sm:text-4xl">
          Notícias
        </h1>
      </header>

      {/* DOBRA 1: Grade Principal (Esquerda 9 cols + Lateral 3 cols) */}
      <section className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12">
        {/* BLOCO ESQUERDO (9 colunas) */}
        <div className="flex flex-col gap-8 lg:col-span-9">
          {/* Destaque Principal: Texto (1 col) + Imagem (2 cols) */}
          <article>
  <Link
    href={`/post/${destaquePrincipal.slug}`}
    className="group grid grid-cols-1 items-start gap-8 md:grid-cols-[1fr_470px]"
  >
    <div className="flex flex-col justify-start">
      <h2 className="font-serif text-3xl leading-snug text-foreground group-hover:underline">
        {destaquePrincipal.titulo}
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-secondary">
        {destaquePrincipal.resumo}
      </p>
      <p className="mt-4 text-[10px] uppercase tracking-wider text-muted">
        {destaquePrincipal.meta}
      </p>
    </div>

    <figure className="relative aspect-[692/652] w-full overflow-hidden bg-line-subtle">
      <Image
        src={destaquePrincipal.imagem}
        alt={destaquePrincipal.titulo}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 400px"
        className="object-cover"
      />
    </figure>
  </Link>
</article>

          {/* 3 Cards abaixo do destaque */}
          <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-3">
            {subDestaques.map((noticia) => (
              <article key={noticia.slug}>
                <Link href={`/post/${noticia.slug}`} className="group block">
                  <figure className="relative aspect-video w-full overflow-hidden bg-line-subtle">
  <Image
    src={noticia.imagem}
    alt={noticia.titulo}
    fill
    sizes="(max-width: 768px) 100vw, 600px"
    className="object-cover"
  />
</figure>

                  <h3 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                    {noticia.titulo}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-secondary">
                    {noticia.resumo}
                  </p>

                  <p className="mt-3 text-[10px] uppercase tracking-wider text-muted">
                    {noticia.meta}
                  </p>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* COLUNA LATERAL DIREITA (3 colunas) */}
        <aside className="flex flex-col lg:col-span-3 lg:border-l lg:border-line-subtle lg:pl-6">
          {/* Card superior da lateral (Faker) */}
          <article className="border-b border-line-subtle pb-6">
            <Link href={`/post/${destaqueLateral.slug}`} className="group block">
              <figure className="relative aspect-[4/3] w-full overflow-hidden bg-line-subtle">
                <Image
                  src={destaqueLateral.imagem}
                  alt={destaqueLateral.titulo}
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover"
                />
              </figure>

              <h3 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                {destaqueLateral.titulo}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-secondary">
                {destaqueLateral.resumo}
              </p>

              <p className="mt-3 text-[10px] uppercase tracking-wider text-muted">
                {destaqueLateral.meta}
              </p>
            </Link>
          </article>

          {/* 3 mini-notícias abaixo */}
          <div className="mt-6 flex flex-col divide-y divide-line-subtle">
            {giroLateral.map((item) => (
              <article key={item.slug} className="py-4 first:pt-0 last:pb-0">
                <Link
                  href={`/post/${item.slug}`}
                  className="group flex justify-between gap-3"
                >
                  <div className="flex flex-col justify-between">
                    <h4 className="font-serif text-xs leading-snug text-foreground group-hover:underline">
                      {item.titulo}
                    </h4>
                    <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">
                      {item.meta}
                    </p>
                  </div>

                  <figure className="relative h-[68px] w-[100px] shrink-0 overflow-hidden bg-line-subtle">
                    <Image
                      src={item.imagem}
                      alt={item.titulo}
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  </figure>
                </Link>
              </article>
            ))}
          </div>
        </aside>
      </section>

      {/* DOBRA 2: CBLOL */}
      <section className="py-10">
        <header className="mb-6 border-b border-line-strong pb-2">
          <Link
            href="/noticias?categoria=cblol"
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
                    src={item.imagem}
                    alt={item.titulo}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </figure>

                <h3 className="mt-3 font-serif text-xl leading-snug text-foreground group-hover:underline">
                  {item.titulo}
                </h3>

                <p className="mt-1.5 text-[11px] text-muted">{item.meta}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* DOBRA 3: Internacional */}
      <section className="py-10">
        <header className="mb-6 border-b border-line-strong pb-2">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
            Internacional
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {internacionalNoticias.map((item) => (
            <article key={item.id}>
              <Link href={`/post/${item.slug}`} className="group block">
                <figure className="relative aspect-[4/3] w-full overflow-hidden bg-line-subtle">
                  <Image
                    src={item.imagem}
                    alt={item.titulo}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </figure>

                <h3 className="mt-3 font-serif text-base leading-snug text-foreground group-hover:underline">
                  {item.titulo}
                </h3>

                <p className="mt-1.5 text-[11px] text-muted">{item.meta}</p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* DOBRA 4: Newsletter MD3 Semanal + Grade 2x2 */}
      <section className="mt-6 border-t border-line-subtle pt-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Esquerda (4 colunas): MD3 SEMANAL */}
          <aside className="flex flex-col justify-center lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
              MD3 Semanal
            </p>
            <p className="mt-2 font-serif text-base leading-snug text-foreground">
              Receba o resumo semanal do cenário e os novos episódios direto no
              seu e-mail.
            </p>

            <form className="mt-4">
              <label
                htmlFor="newsletter-email"
                className="block text-[11px] font-medium text-secondary"
              >
                E-mail
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="seunome@exemplo.com"
                  className="w-full border border-line-medium bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted focus:border-brand focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer bg-foreground px-4 py-2 text-xs font-medium text-inverse transition-colors hover:bg-brand"
                >
                  Assinar
                </button>
              </div>
            </form>
          </aside>

          {/* Direita (8 colunas): Grade 2x2 de notícias curtas */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8 lg:border-l lg:border-line-subtle lg:pl-8">
            {ultimasExtras.map((item) => (
              <article key={item.id}>
                <Link
                  href={`/post/${item.slug}`}
                  className="group flex justify-between gap-3"
                >
                  <div className="flex flex-col justify-between">
                    <h3 className="font-serif text-sm leading-snug text-foreground group-hover:underline">
                      {item.titulo}
                    </h3>
                    <p className="mt-2 text-[10px] uppercase tracking-wider text-muted">
                      {item.meta}
                    </p>
                  </div>

                  <figure className="relative h-[82px] w-[124px] shrink-0 overflow-hidden bg-line-subtle">
                    <Image
                      src={item.imagem}
                      alt={item.titulo}
                      fill
                      sizes="124px"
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