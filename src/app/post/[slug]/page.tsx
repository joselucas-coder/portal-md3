  import Image from "next/image";
  import Link from "next/link";

  const leiaTambemCards = [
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
    {
      slug: "pain-gaming-elenco-proximo-split",
      titulo: "paiN Gaming define elenco principal para a disputa do próximo split",
      meta: "MERCADO • HÁ 4H",
      imagem: "/images/pain.png",
    },
    {
      slug: "t1-renovacao-contrato-faker-2029",
      titulo: "T1 confirma renovação de contrato com Faker até o fim da temporada de 2029",
      meta: "INTERNACIONAL • HÁ 12H",
      imagem: "/images/faker.png",
    },
  ];

  const leiaTambemLista = [
    {
      slug: "melhores-campeoes-subir-elo-2026",
      meta: "NOTÍCIA • HÁ 7H",
      titulo: "Melhores campeões para subir de elo em 2026",
    },
    {
      slug: "riot-teaser-new-dawn",
      meta: "NOTÍCIA • HÁ 2H",
      titulo: 'Riot revela teaser da nova temporada: "New Dawn"',
    },
    {
      slug: "guia-soloq-campeoes-monochamp",
      meta: "GUIA • ATUALIZAÇÃO",
      titulo: "Guia da SoloQ: os melhores campeões para virar Monochamp",
    },
    {
      slug: "pain-gaming-elenco-proximo-split",
      meta: "MERCADO • HÁ 4H",
      titulo: "paiN Gaming define elenco principal para a disputa do próximo split",
    },
    {
      slug: "akshan-bufado-kaisa-nerfada-patch-26-24",
      meta: "PATCH & META • HÁ 1 DIA",
      titulo: "Akshan bufado e Kai'Sa nerfada: o que muda no Patch 26.24",
    },
  ];

  const tags = ["Podcast", "YoDa", "CBLOW", "Bastidores", "Cenário"];

  export default async function PostPage({
    params,
  }: {
    params: Promise<{ slug: string }>;
  }) {
    // No Next.js 15/16 o params é assíncrono (útil quando ligarmos os dados reais)
    const { slug } = await params;

    return (
      <main className="flex-1 py-10" data-slug={slug}>
        <article>
          {/* CABEÇALHO DA MATÉRIA (coluna estreita de leitura) */}
          <header className="mx-auto max-w-2xl px-6">
            <p className="text-xs font-medium text-muted">Podcast</p>

            <h1 className="mt-2 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              YoDa abre o jogo sobre os bastidores do CBLOW e o futuro do cenário
            </h1>

            <p className="mt-4 text-base leading-relaxed text-secondary">
              No episódio #227 do MD3, o streamer analisa os desafios da liga
              independente, o engajamento dos fãs e os próximos passos do projeto.
            </p>

            <p className="mt-4 text-[11px] text-muted">
              Por José Lucas • Com YoDa • Episódio 227 • 30 Nov 2026 • 1h 41min
            </p>
          </header>

          {/* IMAGEM PRINCIPAL (mais larga que o texto) */}
          <figure className="mx-auto mt-6 max-w-4xl px-6">
            <div className="relative aspect-video w-full overflow-hidden bg-line-subtle">
              <Image
                src="/images/yoda.png"
                alt="YoDa no episódio 227 do MD3"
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
            <p>
              No episódio #227 do MD3, YoDa sentou com a bancada para passar a
              limpo os bastidores da criação do CBLOW e explicar o que realmente
              motivou a aposta em um torneio independente no meio de um calendário
              já apertado. Segundo o streamer, o projeto nasceu da vontade de
              resgatar a proximidade entre os jogadores e a torcida, sem as
              amarras tradicionais das transmissões oficiais.
            </p>

            <p>
              Durante quase duas horas de conversa, o criador detalhou os desafios
              financeiros e operacionais de tirar um evento presencial do papel em
              tempo recorde, destacando como a resposta imediata da comunidade foi
              decisiva para viabilizar as primeiras etapas.
            </p>

            <h2 className="pt-2 font-serif text-xl font-medium text-foreground">
              O impacto das ligas independentes no ecossistema
            </h2>

            <p>
              Para a bancada do MD3, o movimento abre espaço para novos talentos
              que muitas vezes ficam fora do radar das grandes franquias. YoDa
              ressaltou que o objetivo nunca foi competir diretamente com o
              circuito principal da Riot Games, mas sim criar uma vitrine paralela
              onde a personalidade dos jogadores pudesse aparecer sem filtros.
            </p>

            <blockquote className="my-8 border-l-2 border-brand pl-5 font-serif text-lg leading-relaxed text-foreground">
              &ldquo;A comunidade sempre pediu por algo com a cara do nosso
              cenário, mais solto e competitivo ao mesmo tempo. Quando a gente viu
              o público abraçando a ideia logo no primeiro dia, ficou claro que
              existia uma demanda represada.&rdquo;
            </blockquote>

            <p>
              Além dos bastidores da competição, o papo também passou pelas
              mudanças recentes no formato da Liga das Américas, o futuro das
              transmissões em co-stream e os próximos planos de expansão do
              projeto para a temporada de 2027.
            </p>
          </section>

          {/* AUTOR E TAGS */}
          <footer className="mx-auto mt-12 max-w-2xl px-6">
            <div className="flex items-center gap-3.5 border-y border-line-subtle py-5">
              <figure className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-line-subtle">
                <Image
                  src="/images/autor-jose.png"
                  alt="Foto de José Lucas"
                  fill
                  sizes="44px"
                  className="object-cover grayscale"
                />
              </figure>
              <div>
                <p className="text-xs font-semibold text-foreground">José Lucas</p>
                <p className="text-xs text-muted">
                  Editor e desenvolvedor do portal MD3
                </p>
              </div>
            </div>

          <div className="py-5">
    <p className="text-[10px] font-medium uppercase tracking-widest text-muted">
      Tags
    </p>
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-tags">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={`/noticias?tag=${tag.toLowerCase()}`}
            className="transition-colors hover:text-brand hover:underline"
          >
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  </div>
          </footer>
        </article>

        {/* LEIA TAMBÉM (mesma largura da imagem principal) */}
        <section className="mx-auto mt-8 max-w-4xl px-6">
          <header className="mb-6 border-b border-line-strong pb-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground">
              Leia Também
            </h2>
          </header>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Esquerda (2 colunas): grade 2x2 de cards com foto */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-2">
              {leiaTambemCards.map((card) => (
                <article key={card.slug}>
                  <Link href={`/post/${card.slug}`} className="group block">
                    <figure className="relative aspect-[4/3] w-full overflow-hidden bg-line-subtle">
                      <Image
                        src={card.imagem}
                        alt={card.titulo}
                        fill
                        sizes="(max-width: 768px) 100vw, 280px"
                        className="object-cover"
                      />
                    </figure>
                    <h3 className="mt-2.5 font-serif text-sm leading-snug text-foreground group-hover:underline">
                      {card.titulo}
                    </h3>
                    <p className="mt-1.5 text-[10px] uppercase tracking-wider text-muted">
                      {card.meta}
                    </p>
                  </Link>
                </article>
              ))}
            </div>

            {/* Direita (1 coluna): lista vertical de 5 matérias */}
            <aside className="flex flex-col divide-y divide-line-subtle md:col-span-1">
              {leiaTambemLista.map((item, index) => (
                <article
                  key={`${item.slug}-${index}`}
                  className="py-3.5 first:pt-0 last:pb-0"
                >
                  <Link href={`/post/${item.slug}`} className="group block">
                    <p className="text-[10px] uppercase tracking-wider text-muted">
                      {item.meta}
                    </p>
                    <h3 className="mt-1 font-serif text-sm leading-snug text-foreground group-hover:underline">
                      {item.titulo}
                    </h3>
                  </Link>
                </article>
              ))}
            </aside>
          </div>
        </section>
      </main>
    );
  }