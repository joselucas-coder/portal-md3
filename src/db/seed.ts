import "dotenv/config";
import { db } from "./index";
import { authors, posts } from "./schema";

async function seed() {
  console.log("Populando banco do portal MD3...");

  // 1. Autores (idempotente: atualiza se já existir)
  const [jose] = await db
    .insert(authors)
    .values({
      name: "José Lucas",
      slug: "jose-lucas",
      role: "Editor-chefe · MD3",
      avatarUrl: "/images/autor-jose.png",
      bio: "Acompanha o competitivo de League of Legends desde os tempos de CBLOL raiz. Escreve análises, notícias e especiais para o portal MD3.",
    })
    .onConflictDoUpdate({
      target: authors.slug,
      set: {
        name: "José Lucas",
        role: "Editor-chefe · MD3",
        avatarUrl: "/images/autor-jose.png",
      },
    })
    .returning();

  const [djoko] = await db
    .insert(authors)
    .values({
      name: "Djoko",
      slug: "djoko",
      role: "Analista & Reviews · MD3",
      avatarUrl: "/images/djoko-1.png",
      bio: "Treinador, analista e apresentador. Disseca drafts, macro game e o cenário brasileiro de LoL no podcast MD3.",
    })
    .onConflictDoUpdate({
      target: authors.slug,
      set: {
        name: "Djoko",
        role: "Analista & Reviews · MD3",
        avatarUrl: "/images/djoko-1.png",
      },
    })
    .returning();

  // 2. Matérias e Reviews usando as imagens já existentes em public/images/
  const initialPosts = [
    {
      title: "YoDa analisa os novos rumos do cenário brasileiro e o impacto das mudanças na liga",
      slug: "yoda-analisa-novos-rumos-cenario-brasileiro",
      summary:
        "Em entrevista especial, o streamer e ex-jogador comenta a reestruturação das conferências, a pressão por resultados internacionais e o futuro das transmissões da comunidade.",
      content: `O cenário competitivo brasileiro de League of Legends atravessa uma das fases de transformação mais intensas desde a criação da liga nacional. Entre novos formatos, intercâmbio com organizações internacionais e o crescimento das co-streams, o debate sobre identidade e competitividade nunca esteve tão quente.

Para YoDa, o principal desafio não é apenas estrutural, mas cultural. A forma como o público consome partidas mudou drasticamente nos últimos anos: o torcedor quer narrativa, proximidade com os jogadores e análises que vão além do placar de abates.

## O impacto das ligas independentes no ecossistema

Outro ponto levantado foi a formação de novos talentos na base. Com menos espaço para erro em calendários curtos, organizações acabam apostando em nomes já consolidados — o que torna ainda mais importante manter ligas de desenvolvimento fortes e visíveis.

> "A comunidade brasileira sempre carregou o cenário nas costas. Quando a liga entende isso e dá espaço pra criar histórias reais dentro e fora do servidor, o engajamento responde na hora."

Nos próximos meses, a expectativa fica por conta de como as equipes vão adaptar suas comissões técnicas e rotinas de treino para reduzir a distância de macro game em relação às regiões major.`,
      coverImage: "/images/yoda.png",
      category: "noticia",
      tags: ["CBLOL", "Entrevista", "Cenário BR"],
      featured: true,
      readTime: 5,
      authorId: jose.id,
      publishedAt: new Date("2026-12-26T15:00:00Z"),
    },
    {
      title: "Teaser da nova temporada agita a comunidade com pistas sobre mudanças no mapa",
      slug: "teaser-nova-temporada-mudancas-mapa",
      summary:
        "Riot libera primeiras artes conceituais e promete mexer no ritmo dos objetivos neutros já nos primeiros 15 minutos de partida.",
      content: `A prévia oficial da próxima temporada chegou carregada de referências visuais e já colocou jogadores e analistas para especular sobre o novo meta. O foco principal aponta para alterações no ritmo de objetivos iniciais e maior recompensa para rotações coordenadas.

No competitivo, mudanças desse porte costumam favorecer equipes com suporte e caçador altamente sincronizados. Campeões de iniciação rápida, como Blitzcrank e Leona, podem voltar a aparecer como respostas pontuais em drafts de alta pressão.

Os testes iniciais no PBE devem detalhar os números exatos nas próximas semanas, mas a sinalização é clara: jogos passivos focados apenas em escalar até os 35 minutos tendem a perder força.`,
      coverImage: "/images/blitz.png",
      category: "noticia",
      tags: ["Patch", "Meta", "Riot"],
      featured: false,
      readTime: 3,
      authorId: jose.id,
      publishedAt: new Date("2026-12-25T18:00:00Z"),
    },
    {
      title: "Vivo Keyd Stars ajusta comissão técnica e mira topo da tabela no primeiro split",
      slug: "vivo-keyd-stars-ajusta-comissao-tecnica-primeiro-split",
      summary:
        "Após campanha de destaque, organização reforça estrutura de análise de dados e mantém base agressiva para a nova temporada.",
      content: `A Vivo Keyd Stars não quer apenas repetir a boa fase recente — o objetivo declarado para o próximo split é disputar título com consistência do início ao fim da fase regular.

Nos bastidores, o trabalho tem se concentrado em refinar o controle de visão antes dos objetivos neutros e ampliar o leque de composições nos lados azul e vermelho. A comissão técnica destacou que a manutenção da sinergia entre meio e selva é o grande trunfo da equipe.

Com o calendário apertado, começar o split pontuando bem nas séries MD3 será decisivo para garantir vantagem nos playoffs.`,
      coverImage: "/images/keyd.png",
      category: "noticia",
      tags: ["Vivo Keyd Stars", "CBLOL", "Elenco"],
      featured: false,
      readTime: 4,
      authorId: jose.id,
      publishedAt: new Date("2026-12-24T16:30:00Z"),
    },
    {
      title: "paiN Gaming aposta em identidade de macro sólido para defender hegemonia",
      slug: "pain-gaming-aposta-macro-solido-hegemonia",
      summary:
        "Tradicional equipe brasileira manteve peças-chave e chega pressionada a converter domínio doméstico em campanhas fortes lá fora.",
      content: `A paiN Gaming entra em mais uma temporada sob os holofotes. Acostumada a decidir títulos, a organização trabalhou na janela de transferências para equilibrar experiência em séries longas com versatilidade no draft.

O grande ponto de atenção da torcida está na adaptação aos novos formatos de série melhor de três e melhor de cinco com Fearless Draft, que exigem pools mais amplas principalmente na rota superior e na selva.

Se conseguir manter o controle de ritmo que marcou suas melhores apresentações no último ano, a paiN segue como uma das principais candidatas à taça.`,
      coverImage: "/images/pain.png",
      category: "noticia",
      tags: ["paiN Gaming", "CBLOL", "Análise"],
      featured: false,
      readTime: 4,
      authorId: jose.id,
      publishedAt: new Date("2026-12-23T14:00:00Z"),
    },
    {
      title: "Faker e a longevidade impossível: como o mid laner se reinventa a cada meta",
      slug: "faker-longevidade-como-se-reinventa-cada-meta",
      summary:
        "De assassinos mecânicos a maestro de macro game: entendendo por que o maior nome da história do LoL continua decidindo séries no mais alto nível.",
      content: `Poucos atletas em qualquer modalidade esportiva conseguiram permanecer no topo absoluto por mais de uma década enquanto o próprio jogo se transforma a cada quinze dias. No League of Legends, Faker transformou essa exceção em regra.

Enquanto novas gerações chegam com mecânica afiada na fase de rotas, o diferencial do capitão da T1 aparece nos momentos de caos: leitura instantânea de flancos, gestão de ondas laterais e tomada de decisão em lutas decisivas de Barão e Dragão Ancião.

Mais do que títulos, o legado técnico de Faker hoje é uma aula sobre como liderar um mapa inteiro sem precisar vencer a rota com cinco abates de vantagem.`,
      coverImage: "/images/faker.png",
      category: "analise",
      tags: ["Faker", "LCK", "Mundial"],
      featured: false,
      readTime: 6,
      authorId: jose.id,
      publishedAt: new Date("2026-12-22T19:00:00Z"),
    },
    {
      title: "Cariok comenta evolução da selva no Brasil e o peso do ritmo de early game",
      slug: "cariok-evolucao-selva-brasil-early-game",
      summary:
        "Caçador destaca como o novo ritmo de campos e objetivos exige leitura de mapa muito mais precisa desde o nível 3.",
      content: `A posição de caçador segue sendo o termômetro de qualquer equipe competitiva. Para Cariok, a maior mudança recente não está apenas nos campeões escolhidos, mas na velocidade com que uma vantagem pequena na selva vira controle total de mapa.

"Hoje você não pode jogar no automático. Se o suporte adversário desaparece da rota por dez segundos, todo o seu planejamento de rotações precisa se adaptar na hora", explicou.

A conversa completa reforça uma tendência clara no cenário: times que preparam melhor os primeiros seis minutos saem na frente com uma margem difícil de reverter.`,
      coverImage: "/images/cariok.png",
      category: "noticia",
      tags: ["Cariok", "Selva", "CBLOL"],
      featured: false,
      readTime: 3,
      authorId: jose.id,
      publishedAt: new Date("2026-12-21T17:00:00Z"),
    },
    {
      title: "Sistema de PDL passa por ajustes: o que muda na sua escalada nas filas ranqueadas",
      slug: "sistema-pdl-ajustes-filas-ranqueadas",
      summary:
        "Riot detalha correções no cálculo de MMR e promete reduzir a disparidade entre ganho e perda de pontos nos elos mais altos.",
      content: `Quem joga solo queue com frequência sabe que poucas coisas frustram mais do que ganhar 18 pontos e perder 26 mesmo mantendo taxa de vitória positiva. Nas novas notas de desenvolvimento, a Riot prometeu atacar diretamente esse atrito.

As alterações ajustam o peso de sequências recentes de vitórias e corrigem casos extremos em que contas antigas ficavam presas em um MMR defasado em relação ao elo visível.

A promessa é de uma progressão mais transparente, mantendo o nível de desafio nas divisões Mestre e acima sem punir excessivamente quem sobe de divisão rapidamente.`,
      coverImage: "/images/lol-pdl.png",
      category: "noticia",
      tags: ["SoloQ", "PDL", "Riot"],
      featured: false,
      readTime: 3,
      authorId: jose.id,
      publishedAt: new Date("2026-12-20T12:00:00Z"),
    },
    {
      title: "Review do Djoko #01: Onde o draft brasileiro ainda perde jogos antes dos 5 minutos",
      slug: "review-djoko-01-draft-brasileiro",
      summary:
        "Uma análise direta sobre prioridades de pick, resposta de lado vermelho e erros recorrentes de composição em séries decisivas.",
      content: `No primeiro episódio da coluna de reviews, dissecamos três padrões que continuam custando caro para equipes brasileiras em séries importantes.

O primeiro é a falta de plano claro para o meio de jogo: muitas composições juntam bons campeões isolados, mas sem condição de vitória coerente quando o terceiro dragão entra em disputa.

O segundo ponto está na preparação de respostas no lado vermelho — guardar o último pick sem ter uma opção real que puna o adversário desperdiça a principal vantagem estratégica daquele lado do mapa.`,
      coverImage: "/images/djoko-1.png",
      category: "review",
      tags: ["Reviews do Djoko", "Draft", "Macro"],
      featured: false,
      readTime: 6,
      authorId: djoko.id,
      publishedAt: new Date("2026-12-19T20:00:00Z"),
    },
    {
      title: "Review do Djoko #02: Controle de ondas laterais e o segredo das equipes coreanas",
      slug: "review-djoko-02-controle-ondas-laterais",
      summary:
        "Como o gerenciamento de waves 90 segundos antes do Barão define lutas antes mesmo do primeiro feitiço ser usado.",
      content: `Muita gente olha para uma luta de equipe perdida e culpa apenas a execução mecânica. Na maioria das vezes, porém, o jogo já estava perdido um minuto antes — na forma como as rotas laterais foram empurradas.

Quando uma equipe coreana prepara um objetivo, ela primeiro trava a visão no corredor de entrada e obriga o adversário a escolher entre perder duas ondas de tropas ou chegar atrasado no rio.

Neste review, destrinchamos o passo a passo desse setup e como ele pode ser replicado tanto no competitivo quanto em equipes amadoras.`,
      coverImage: "/images/djoko-2.png",
      category: "review",
      tags: ["Reviews do Djoko", "LCK", "Wave Management"],
      featured: false,
      readTime: 5,
      authorId: djoko.id,
      publishedAt: new Date("2026-12-18T20:00:00Z"),
    },
    {
      title: "Review do Djoko #03: Suportes de engage vs. encantadores no meta atual",
      slug: "review-djoko-03-suportes-engage-vs-encantadores",
      summary:
        "Quando vale priorizar pressão de rota com Sona e Nami e quando o time precisa de iniciação pesada para abrir o mapa.",
      content: `A eterna disputa na rota inferior voltou a dividir opiniões nos últimos patches. De um lado, suportes de engage entregam controle de visão seguro e punição imediata de posicionamento. Do outro, encantadores transformam lutas longas em um pesadelo para quem não consegue explodir o atirador.

A resposta certa quase nunca está no campeão isolado, mas no conjunto selva + suporte: sem um caçador capaz de segurar a linha de frente, o encantador sofre para colocar sentinelas no rio sem ser abatido.`,
      coverImage: "/images/djoko-3.png",
      category: "review",
      tags: ["Reviews do Djoko", "Suporte", "Meta"],
      featured: false,
      readTime: 5,
      authorId: djoko.id,
      publishedAt: new Date("2026-12-17T20:00:00Z"),
    },
  ];

  for (const post of initialPosts) {
    await db
      .insert(posts)
      .values(post)
      .onConflictDoUpdate({
        target: posts.slug,
        set: { content: post.content },
      });
  } 
  
  console.log(`Seed concluído! ${initialPosts.length} posts garantidos no banco.`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Erro ao rodar seed:", err);
    process.exit(1);
  });