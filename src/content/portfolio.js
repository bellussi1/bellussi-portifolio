import { atlasReleaseCopy } from "../translations.js";

// One bilingual source for experience and project facts used by both layouts.
export const portfolioContent = {
  experiences: [
    {
      id: "marketdata",
      name: "MarketData",
      technologies: [
        "Angular",
        "React",
        "TypeScript",
        "REST APIs",
        "AWS S3",
        "GitLab CI/CD",
      ],
      pt: {
        period: "Ago. 2024 – atual",
        pill: "Consultoria · múltiplos clientes",
        role: "ENGENHEIRO DE SOFTWARE PLENO (FRONT-END)",
        title: "Da interface à responsabilidade técnica.",
        description:
          "Desenvolvimento e sustentação de aplicações com Angular, React e TypeScript. Responsável técnico pelos projetos Dexco e RecargaPay, com atuação em arquitetura, manutenção e entrega em produção.",
        bullets: [
          "Integração com APIs REST e back-ends em ASP.NET MVC.",
          "Interfaces responsivas e acessíveis, com atenção a SEO técnico.",
          "Modernização gradual de sistemas legados e acompanhamento de pipelines no GitLab.",
        ],
        detailsLabel: "Mais sobre o contexto",
        details:
          "Atuação em projetos para clientes de diferentes setores, incluindo Natura, Nissan e Dexco. Trabalho com Tailwind CSS e SASS, armazenamento de assets no AWS S3 e migração gradual de jQuery para frameworks modernos.",
      },
      en: {
        period: "Aug. 2024 – present",
        pill: "Consulting · multiple clients",
        role: "MID-LEVEL SOFTWARE ENGINEER (FRONT-END)",
        title: "From interface development to technical ownership.",
        description:
          "Development and maintenance of applications with Angular, React and TypeScript. Technical ownership of Dexco and RecargaPay projects, contributing to architecture, maintenance and production delivery.",
        bullets: [
          "Integration with REST APIs and ASP.NET MVC back-ends.",
          "Responsive, accessible interfaces with attention to technical SEO.",
          "Gradual legacy modernization and deployment pipeline monitoring in GitLab.",
        ],
        detailsLabel: "More about the context",
        details:
          "Work on projects for clients across different industries, including Natura, Nissan and Dexco. Experience with Tailwind CSS and SASS, asset storage on AWS S3 and gradual migration from jQuery to modern frameworks.",
      },
    },
    {
      id: "banco-do-brasil",
      name: "Banco do Brasil",
      technologies: [
        "Vue.js",
        "Node.js",
        "Design System",
        "Code Review",
        "Scrum",
      ],
      pt: {
        period: "Out. 2022 – ago. 2024",
        pill: "Tecnologia · operações internacionais",
        role: "ESTAGIÁRIO EM ENGENHARIA DE SOFTWARE (FRONT-END)",
        title: "Uma nova base para um sistema legado.",
        description:
          "Atuação no portal interno da Unidade de Negócios Internacionais. Refatoração do sistema legado em Vue.js, com uma arquitetura voltada à reutilização e à manutenção.",
        bullets: [
          "Criação de componentes reutilizáveis e manutenção de Design System interno.",
          "Integração com microsserviços Node.js e tratamento de dados na interface.",
          "Otimização de carregamento, compatibilidade entre navegadores e revisão de código.",
        ],
      },
      en: {
        period: "Oct. 2022 – Aug. 2024",
        pill: "Technology · international operations",
        role: "SOFTWARE ENGINEER INTERN (FRONT-END)",
        title: "A new foundation for a legacy system.",
        description:
          "Work on the internal portal of the International Business Unit. Refactoring of a legacy system using Vue.js, with an architecture focused on reuse and maintainability.",
        bullets: [
          "Reusable components and maintenance of an internal Design System.",
          "Integration with Node.js microservices and data handling in the interface.",
          "Loading performance optimization, browser compatibility and code reviews.",
        ],
      },
    },
  ],
  flagship: {
    id: "atlas",
    name: "ATLAS",
    category: "OPEN KNOWLEDGE · KNOWLEDGE GRAPH",
    technologies: ["Angular 21", "TypeScript", "Zod", "Cloudflare R2", "Playwright", "axe"],
    links: [
      { type: "live", href: "https://atlas.bellussi.dev" },
      { type: "repository", href: "https://github.com/bellussi1/ATLAS" },
    ],
    images: {
      home: { src: "/atlas-home.webp", width: 1200, height: 716 },
      reading: { src: "/atlas-reading.webp", width: 1200, height: 704 },
      itineraries: { src: "/atlas-itineraries.webp", width: 1200, height: 704 },
      graph: { src: "/atlas-graph.webp", width: 1200, height: 704 },
      map: { src: "/atlas-map.webp", width: 1200, height: 704 },
    },
    tour: [
      { key: "home", href: "https://atlas.bellussi.dev" },
      { key: "reading", href: "https://atlas.bellussi.dev/leituras" },
      { key: "itineraries", href: "https://atlas.bellussi.dev/itinerarios" },
      { key: "graph", href: "https://atlas.bellussi.dev/grafos" },
      { key: "map", href: "https://atlas.bellussi.dev/mapa" },
    ],
    metrics: [
      { href: "https://atlas.bellussi.dev/acervo/entidades", value: { en: "1,510", pt: "1.510" }, label: { en: "catalogue records", pt: "registros no acervo" } },
      { href: "https://atlas.bellussi.dev/leituras", value: { en: "186", pt: "186" }, label: { en: "continuous readings", pt: "leituras contínuas" } },
      { href: "https://atlas.bellussi.dev/acervo/fontes", value: { en: "2,016", pt: "2.016" }, label: { en: "sources", pt: "fontes" } },
      { href: "https://atlas.bellussi.dev/grafos", value: { en: "4,339", pt: "4.339" }, label: { en: "typed relations", pt: "relações tipadas" } },
    ],
    pt: {
      headline: "História como uma rede navegável, com a fonte ao lado de cada afirmação.",
      description:
        "Enciclopédia visual e interativa de história, política, economia e sociedade. Pessoas, obras, conceitos e acontecimentos formam um único grafo tipado, reaproveitado por todas as telas: leituras longas, verbetes permanentes, linhas do tempo e redes.",
      metricsNote: atlasReleaseCopy.pt.metricsNote,
      metricsLabel: "ATLAS em números",
      tourLabel: "Cinco telas do mesmo grafo",
      tourOpen: "Abrir",
      tour: {
        home: { name: "Início", caption: "Entradas para leituras, grafo, mapa e itinerários, com busca no acervo.", alt: "Captura real da home do ATLAS, com a chamada principal, a busca no acervo e uma composição geométrica." },
        reading: { name: "Leituras", caption: "2.232 capítulos com retratos, fontes e perguntas para começar.", alt: "Captura real do ATLAS: índice de leituras contínuas, com trilhas temáticas, filtros e acesso aos capítulos." },
        itineraries: { name: "Itinerários", caption: "110 roteiros em paradas sequenciais que ligam leituras, verbetes e nós do grafo.", alt: "Captura real do ATLAS: página de itinerários, com filtros por tipo e cartões em forma de selo." },
        graph: { name: "Grafo", caption: "1.508 nós e 3.390 ligações, com filtros, busca e caminhos entre verbetes.", alt: "Captura real do ATLAS: grafo do acervo com painel de tipos de nó e sugestões de por onde começar." },
        map: { name: "Mapa", caption: "142 territórios em um globo com linha do tempo.", alt: "Captura real do ATLAS: mapa-múndi em globo com conexões históricas e linha do tempo." },
      },
      linkLabels: { live: "Abrir o ATLAS", repository: "Ver o código" },
      chapters: [
        {
          label: "PROBLEMA",
          title: "Opinião apresentada como fato.",
          body: "Texto enciclopédico costuma misturar fato documentado, tese atribuída e interpretação no mesmo parágrafo. Os grafos de conhecimento que separam essas coisas raramente são legíveis para quem não é especialista. O ATLAS tenta as duas coisas: uma leitura para estudantes e curiosos, apoiada em dados que um desenvolvedor consegue auditar.",
        },
        {
          label: "MODELO EPISTÊMICO",
          title: "Cada afirmação diz que tipo de afirmação é.",
          body: "Afirmações são registros tipados, com citação própria, validados por um schema Zod. Lacunas conhecidas são declaradas no capítulo, em vez de preenchidas com texto genérico.",
        },
        {
          label: "ARQUITETURA",
          title: "Static-first, endereçado por conteúdo.",
          body: "O conteúdo versionado em JSON é validado e compilado em manifesto, índice de busca, adjacência, layouts e pacotes autocontidos por leitura, e publicado no Cloudflare R2 como objetos imutáveis nomeados pelo SHA-256. O build Angular 21 baixa o release fixado, confere tamanho e hash e pré-renderiza as rotas publicadas. Um CDN próprio entrega os pacotes de leitura sob demanda.",
          points: [
            "Zod confere IDs, slugs, referências e licenças antes de compilar",
            "Signals, componentes standalone e TransferState para não baixar duas vezes na hidratação",
            "Regra ESLint própria impõe fronteiras entre features e bloqueia ciclos",
          ],
        },
        {
          label: "IA COM TRAVAS",
          title: "Uma pessoa publica o que o modelo rascunha.",
          body: "A ingestão lê capturas reproduzíveis da Wikipédia, do Wikidata e do Commons. A extração assistida por LLM só mantém citações encontradas literalmente na fonte, um pipeline RAG local (embeddings bge-m3 e reranker) sugere relações como rascunho, e a revisão de IA aparece rotulada como tal. Publicar continua sendo decisão humana.",
        },
        {
          label: "QUALIDADE",
          title: "Testado no CI.",
          body: "Vitest nos componentes, Playwright nas jornadas, axe na acessibilidade automatizada e na estabilidade de layout, e node --test nos scripts de conteúdo e ingestão. Tudo roda no CI, junto com lint, typecheck, build e verificação de links.",
        },
        {
          label: "LIMITES",
          title: "O que ainda falta.",
          body: atlasReleaseCopy.pt.coverage,
        },
      ],
    },
    en: {
      headline: "History as a navigable network, with the source beside every claim.",
      description:
        "A visual, interactive encyclopedia of history, politics, economics and society. People, works, concepts and events form one typed knowledge graph that every screen reuses: long-form readings, permanent entries, timelines and network views.",
      metricsNote: atlasReleaseCopy.en.metricsNote,
      metricsLabel: "ATLAS in numbers",
      tourLabel: "Five views of the same graph",
      tourOpen: "Open",
      tour: {
        home: { name: "Home", caption: "Entry points to readings, graph, map and itineraries, with search across the collection.", alt: "Actual screenshot of the ATLAS home page, with the main headline, catalogue search and a geometric visual composition." },
        reading: { name: "Readings", caption: "2,232 chapters with portraits, sources and questions to start from.", alt: "Actual screenshot of ATLAS: the continuous readings index, with thematic tracks, filters and chapter entry points." },
        itineraries: { name: "Itineraries", caption: "110 step-by-step routes that link readings, entries and graph nodes.", alt: "Actual screenshot of ATLAS: the itineraries page, with type filters and stamp-style cards." },
        graph: { name: "Graph", caption: "1,508 nodes and 3,390 links, with filters, search and paths between entries.", alt: "Actual screenshot of ATLAS: the collection graph with a node-type panel and suggested starting points." },
        map: { name: "Map", caption: "142 territories on a globe with a timeline.", alt: "Actual screenshot of ATLAS: a world globe with historical connections and a timeline." },
      },
      linkLabels: { live: "Open ATLAS", repository: "View the code" },
      chapters: [
        {
          label: "PROBLEM",
          title: "Opinion presented as fact.",
          body: "Encyclopedic text tends to blend documented fact, attributed thesis and interpretation in the same paragraph. Knowledge graphs that keep them apart are rarely readable by non-specialists. ATLAS tries to do both: a reading experience for students and curious readers, backed by data a developer can audit.",
        },
        {
          label: "EPISTEMIC MODEL",
          title: "Every claim says what kind of claim it is.",
          body: "Claims are typed records with their own citation, validated by a Zod schema. Known gaps are declared at chapter level instead of being filled with generic text.",
        },
        {
          label: "ARCHITECTURE",
          title: "Static-first and content-addressed.",
          body: "Versioned JSON content is validated, compiled into a manifest, search index, adjacency, layouts and self-contained reading packages, and published to Cloudflare R2 as immutable objects named by their SHA-256. The Angular 21 build fetches the pinned release, checks size and hash, and prerenders the published routes. A dedicated CDN serves reading packages on demand.",
          points: [
            "Zod checks IDs, slugs, references and licenses before anything compiles",
            "Signals, standalone components and TransferState to avoid double downloads during hydration",
            "A custom ESLint rule enforces feature boundaries and blocks import cycles",
          ],
        },
        {
          label: "AI WITH GUARDRAILS",
          title: "A person publishes what the model drafts.",
          body: "Ingestion reads reproducible Wikipedia, Wikidata and Commons snapshots. LLM-assisted extraction keeps only quotes found verbatim in the source, a local RAG pipeline (bge-m3 embeddings and a reranker) suggests relations as drafts, and AI review is labelled as such. Publishing stays a human decision.",
        },
        {
          label: "QUALITY",
          title: "Tested in CI.",
          body: "Vitest for components, Playwright for user journeys, axe for automated accessibility and layout stability checks, and node --test for the content and ingestion scripts. All of it runs in CI alongside lint, typecheck, build and link checks.",
        },
        {
          label: "LIMITS",
          title: "What is not done yet.",
          body: atlasReleaseCopy.en.coverage,
        },
      ],
    },
  },
  otherWork: [
    {
      id: "acervo-usp",
      name: "Acervo USP",
      featured: true,
      category: "CASE STUDY · PUBLIC PRODUCT",
      technologies: ["React 19", "TypeScript", "Vite", "jsPDF", "Cloudflare Pages"],
      links: [
        { type: "live", href: "https://acervousp.bellussi.dev" },
        { type: "code", href: "https://github.com/bellussi1/acervo-usp" },
      ],
      metrics: [
        { value: { en: "~65,000", pt: "~65 mil" }, label: { en: "visits in 5 days", pt: "visitas em 5 dias" } },
        { value: { en: "822,000", pt: "822 mil" }, label: { en: "page views", pt: "visualizações de página" } },
        { value: { en: "37,197", pt: "37.197" }, label: { en: "books · 187 publishers", pt: "livros · 187 editoras" } },
        { value: { en: "2,309", pt: "2.309" }, label: { en: "PDF lists exported", pt: "listas em PDF" } },
      ],
      en: {
        headline: "A searchable catalogue for the 28th USP Book Fair.",
        description:
          "37,197 books from 187 publishers indexed in one zero-backend web app for the 28th USP Book Fair (Nov 25–29, 2026).",
        caseSummary:
          "Fairgoers normally have to open dozens of scattered publisher PDFs to compare editions and plan a budget. Acervo USP unified all lists with instant client-side search, multi-edition price comparison, one-handed mobile Fair Mode, compact LEB128 + Base64URL shareable list links, and on-demand A4 PDF export via jsPDF.",
        linkLabels: { live: "Open the catalogue" },
      },
      pt: {
        headline: "Catálogo pesquisável da 28ª Festa do Livro da USP.",
        description:
          "37.197 livros de 187 editoras indexados em um app web sem backend para a 28ª Festa do Livro da USP (25–29 nov. 2026).",
        caseSummary:
          "Quem vai à feira normalmente precisa abrir dezenas de PDFs de editoras para comparar edições e planejar o orçamento. O Acervo USP unificou as listas com busca instantânea no navegador, comparador de edições, Modo Feira para uso com uma mão no celular, links compartilháveis compactos (LEB128 + Base64URL) e exportação em PDF A4 sob demanda via jsPDF.",
        linkLabels: { live: "Abrir o catálogo" },
      },
    },
    {
      id: "koreader-ecosystem",
      name: "KOReader Ecosystem",
      category: "DESKTOP · READING TOOLS",
      technologies: ["Electron", "React", "TypeScript", "Python", "SQLite"],
      links: [{ type: "code", href: "https://github.com/bellussi1/koreader-ecosystem" }],
      pt: {
        status: "Em desenvolvimento",
        headline: "Calibre, Hardcover e um Kindle com KOReader em um só app para Windows.",
        description:
          "Interface React e Electron sobre um serviço Python local, com edição de metadados, backups criptografados e sincronização de progresso ainda em validação no dispositivo.",
      },
      en: {
        status: "In development",
        headline: "Calibre, Hardcover and a Kindle running KOReader in one Windows app.",
        description:
          "A React and Electron interface over a local Python service, with metadata editing, encrypted backups and reading-progress sync still being validated on device.",
      },
    },
    {
      id: "black-market",
      name: "Black Market",
      category: "WEB · GAME TOOLS",
      technologies: ["Angular SSR", "NestJS", "PostgreSQL", "Drizzle", "Docker"],
      links: [{ type: "code", href: "https://github.com/bellussi1/Black-Market" }],
      pt: {
        status: "Em desenvolvimento",
        headline: "Planejador de receitas, produção e mercado para Black Desert Online.",
        description:
          "Monorepo TypeScript para a comunidade brasileira: receitas aninhadas, custos de produção e dados de mercado, com as regras de cálculo compartilhadas entre navegador e API.",
      },
      en: {
        status: "In development",
        headline: "Recipe, production and market planner for Black Desert Online.",
        description:
          "A TypeScript monorepo for the Brazilian player community: nested recipes, production costs and market data, with calculation rules shared by the browser and the API.",
      },
    },
    {
      id: "deploy-preflight",
      name: "Deploy Preflight",
      category: "CLI · DEPLOY / CI",
      command: "deploy-preflight check --env-file .env.local --json",
      technologies: ["TypeScript", "Node.js", "GitHub Actions"],
      links: [
        { type: "code", href: "https://github.com/bellussi1/deploy-preflight" },
        { type: "tests", href: "https://github.com/bellussi1/deploy-preflight/actions" },
      ],
      pt: {
        headline: "Configuração validada antes do deploy.",
        description:
          "Variáveis ausentes, artefatos ilegíveis e endpoints com falha em um só relatório, com códigos de saída para CI e valores de ambiente fora do output.",
      },
      en: {
        headline: "Validate configuration before deployment.",
        description:
          "Missing variables, unreadable artifacts and failing endpoints in one report, with CI exit codes and environment values kept out of the output.",
      },
    },
    {
      id: "compose-doctor",
      name: "Compose Doctor",
      category: "CLI · INFRA / DOCKER",
      command: "compose-doctor check --file compose.yaml --service api --json",
      technologies: ["TypeScript", "Docker Compose", "CLI"],
      links: [
        { type: "code", href: "https://github.com/bellussi1/compose-doctor" },
        { type: "tests", href: "https://github.com/bellussi1/compose-doctor/actions" },
      ],
      pt: {
        headline: "Entenda o estado do seu ambiente Compose.",
        description:
          "Diagnóstico somente leitura de healthchecks, reinícios e portas publicadas, em texto ou JSON.",
      },
      en: {
        headline: "Understand the state of your Compose environment.",
        description:
          "Read-only diagnostics for healthchecks, restarts and published ports, as text or JSON.",
      },
    },
    {
      id: "local-webhook-recorder",
      name: "Local Webhook Recorder",
      category: "CLI · INTEGRATIONS",
      command: "webhook-recorder replay EVENT_ID --to http://127.0.0.1:3000/webhooks",
      technologies: ["TypeScript", "Node.js", "SQLite"],
      links: [
        { type: "code", href: "https://github.com/bellussi1/local-webhook-recorder" },
        { type: "tests", href: "https://github.com/bellussi1/local-webhook-recorder/actions" },
      ],
      pt: {
        headline: "Um webhook, reproduzido quantas vezes precisar.",
        description:
          "Captura com bytes preservados em SQLite local e replay explícito para handlers em loopback.",
      },
      en: {
        headline: "One webhook, replayed as often as you need.",
        description:
          "Byte-preserving capture in local SQLite and explicit replay to loopback handlers.",
      },
    },
    {
      id: "dalibre",
      name: "Dalibre",
      category: "OPEN SOURCE · GO",
      technologies: ["Go", "MyGo UI", "SQLite", "ICU MessageFormat"],
      links: [
        { type: "code", href: "https://github.com/bellussi1/dalibre" },
        { type: "template", href: "https://github.com/bellussi1/dalibre-plugin-template" },
      ],
      pt: {
        headline: "Contribuições para uma alternativa nativa ao Calibre, em Go.",
        description:
          "Localização completa para pt-BR (1.072 chaves ICU), ordenação de colunas na listagem e sincronização de tipos no SDK de plugins.",
        linkLabels: { code: "Ver o fork", template: "Template de plugin" },
      },
      en: {
        headline: "Contributions to a native Go alternative to Calibre.",
        description:
          "Full pt-BR localization (1,072 ICU keys), list-view column sorting and type sync in the plugin SDK.",
        linkLabels: { code: "View the fork", template: "Plugin template" },
      },
    },
    {
      id: "dalibre-plugins",
      name: "Dalibre Plugins",
      category: "PLUGINS · E-BOOK METADATA",
      technologies: ["JavaScript", "GraphQL", "BrasilAPI", "Open Library"],
      links: [
        { type: "hardcover", href: "https://github.com/bellussi1/dalibre-hardcover" },
        { type: "isbnBrasil", href: "https://github.com/bellussi1/dalibre-isbn-brasil" },
        { type: "openLibrary", href: "https://github.com/bellussi1/dalibre-openlibrary" },
      ],
      pt: {
        headline: "Sincronização com o Hardcover e metadados brasileiros para o Dalibre.",
        description:
          "Três plugins sem dependências: leitura sincronizada nos dois sentidos com o Hardcover, ISBN brasileiro via CBL/BrasilAPI e Open Library.",
        linkLabels: { hardcover: "Hardcover", isbnBrasil: "ISBN Brasil", openLibrary: "Open Library" },
      },
      en: {
        headline: "Hardcover sync and Brazilian metadata for Dalibre.",
        description:
          "Three zero-dependency plugins: two-way Hardcover reading sync, Brazilian ISBN lookup via CBL/BrasilAPI, and Open Library.",
        linkLabels: { hardcover: "Hardcover", isbnBrasil: "ISBN Brasil", openLibrary: "Open Library" },
      },
    },
    {
      id: "scriptorium",
      name: "Scriptorium",
      category: "PYTHON · LOCAL LLM",
      technologies: ["Python", "Ollama", "EPUB"],
      links: [{ type: "code", href: "https://github.com/bellussi1/Scriptorium" }],
      pt: {
        headline: "Tradução literária retomável com modelos locais.",
        description:
          "Fork pessoal de TranslateBooksWithLLMs com glossário por série, checkpoints e saída EPUB, rodando no Ollama.",
      },
      en: {
        headline: "Resumable literary translation with local models.",
        description:
          "A personal fork of TranslateBooksWithLLMs with per-series glossaries, checkpoints and EPUB output, running on Ollama.",
      },
    },
  ],
};
