import Image from "next/image";
import Link from "next/link";

const maisNoticias = [
  {
    slug: "keyd-rompimento-vivo-12-anos",
    titulo: "Keyd anuncia rompimento com Vivo após 12 anos de parceria",
    resumo:
      "Organização passa a atuar com nova identidade visual a partir da próxima etapa do campeonato.",
    meta: "NOTÍCIA • HÁ 3H",
    imagem: "/images/keyd.png",
  },
  {
    slug: "pain-gaming-elenco-proximo-split",
    titulo: "paiN Gaming define elenco principal para a disputa do próximo split",
    resumo:
      "Organização aposta na manutenção da base e anuncia reforço estrangeiro para a selva.",
    meta: "MERCADO • HÁ 4H",
    imagem: "/images/pain.png",
  },
  {
    slug: "riot-ajustes-pdl-jogadores-afk",
    titulo: "Riot detalha ajustes no sistema de PdL para jogadores AFK",
    resumo:
      "Mudança busca reduzir a perda de pontos em filas ranqueadas após detecção de AFK.",
    meta: "ATUALIZAÇÃO • HÁ 8H",
    imagem: "/images/lol-pdl.png",
  },
  {
    slug: "t1-renovacao-contrato-faker-2029",
    titulo: "T1 confirma renovação de contrato com Faker até o fim da temporada de 2029",
    resumo:
      "Midlaner seguirá como peça central do projeto da organização sul-coreana nos próximos anos.",
    meta: "INTERNACIONAL • HÁ 12H",
    imagem: "/images/faker.png",
  },
];

const maisLidos = [
  {
    slug: "riot-teaser-new-dawn",
    titulo: 'Riot revela teaser da nova temporada: "New Dawn"',
  },
  {
    slug: "erros-mais-comuns-macro-subida-de-elo",
    titulo: "Os erros mais comuns de macro que travam sua subida de elo",
  },
  {
    slug: "yoda-bastidores-cblow",
    titulo: "YoDa abre o jogo sobre os bastidores do CBLOW e o futuro do cenário",
  },
  {
    slug: "ninjakiwi-recusou-propostas-cblol",
    titulo: "NinjaKiwi explica por que recusou todas as propostas do CBLOL",
  },
  {
    slug: "guia-soloq-campeoes-monochamp",
    titulo: "Guia da SoloQ: os melhores campeões para virar Monochamp na temporada",
  },
];

export function NewsAndRankingSection() {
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
                        {noticia.titulo}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-secondary">
                        {noticia.resumo}
                      </p>
                    </div>

                    <p className="mt-4 text-[10px] uppercase tracking-wider text-muted">
                      {noticia.meta}
                    </p>
                  </div>

                  <figure className="relative h-32 w-32 shrink-0 overflow-hidden bg-line-subtle sm:h-36 sm:w-36">
                    <Image
                      src={noticia.imagem}
                      alt={noticia.titulo}
                      fill
                      sizes="144px"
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
                    {item.titulo}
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