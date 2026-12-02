import type { Locale } from "../i18n";

export type LocalizedText = Record<Locale, string>;

export interface LinkItem {
  href: string;
  label: LocalizedText;
}

export interface MetricItem {
  href?: string;
  value: LocalizedText;
  label: LocalizedText;
}

export interface TourView {
  key: "home" | "reading" | "itineraries" | "graph" | "map";
  href: string;
  src: string;
  width: number;
  height: number;
  name: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
}

export interface ChapterItem {
  label: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  points?: Record<Locale, string[]>;
}

export interface ExperienceItem {
  id: string;
  name: string;
  technologies: string[];
  period: LocalizedText;
  pill: LocalizedText;
  role: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  bullets: Record<Locale, string[]>;
  detailsLabel?: LocalizedText;
  details?: LocalizedText;
}

export interface WorkItem {
  id: string;
  name: string;
  featured?: boolean;
  category: string;
  technologies: string[];
  primaryHref: string;
  primaryAriaLabel: LocalizedText;
  links: LinkItem[];
  status?: LocalizedText;
  headline: LocalizedText;
  description: LocalizedText;
  caseSummary?: LocalizedText;
  metrics?: MetricItem[];
}

export interface ApproachItem {
  title: LocalizedText;
  description: LocalizedText;
  stack: string;
}

export const profile = {
  name: "Enzo Bellussi",
  monogram: "eb·",
  email: "enzobellussi3@gmail.com",
  siteUrl: "https://bellussi.dev/",
  github: "https://github.com/bellussi1",
  linkedin: "https://www.linkedin.com/in/enzo-bellussi/",
  resumes: {
    pt: "/curriculo-pt.pdf",
    en: "/curriculo-en.pdf",
  } satisfies Record<Locale, string>,
  year: 2026,
};

export const flagship = {
  id: "atlas",
  name: "ATLAS",
  category: "OPEN KNOWLEDGE · KNOWLEDGE GRAPH",
  technologies: ["Angular 21", "TypeScript", "Zod", "Cloudflare R2", "Playwright", "axe"],
  links: [
    { href: "https://atlas.bellussi.dev", label: { pt: "Abrir o ATLAS", en: "Open ATLAS" } },
    { href: "https://github.com/bellussi1/ATLAS", label: { pt: "Ver o código", en: "View the code" } },
  ] satisfies LinkItem[],
  headline: {
    pt: "História como uma rede navegável, com a fonte ao lado de cada afirmação.",
    en: "History as a navigable network, with the source beside every claim.",
  },
  description: {
    pt: "Enciclopédia visual e interativa de história, política, economia e sociedade. Pessoas, obras, conceitos e acontecimentos formam um único grafo tipado, reaproveitado por todas as telas: leituras longas, verbetes permanentes, linhas do tempo e redes.",
    en: "A visual, interactive encyclopedia of history, politics, economics and society. People, works, concepts and events form one typed knowledge graph that every screen reuses: long-form readings, permanent entries, timelines and network views.",
  },
  tourLabel: {
    pt: "Cinco telas do mesmo grafo",
    en: "Five views of the same graph",
  },
  tour: [
    {
      key: "home",
      href: "https://atlas.bellussi.dev",
      src: "/atlas-home.webp",
      width: 1200,
      height: 716,
      name: { pt: "Início", en: "Home" },
      caption: {
        pt: "Entradas para leituras, grafo, mapa e itinerários, com busca no acervo.",
        en: "Entry points to readings, graph, map and itineraries, with search across the collection.",
      },
      alt: {
        pt: "Captura real da home do ATLAS, com a chamada principal, a busca no acervo e uma composição geométrica.",
        en: "Actual screenshot of the ATLAS home page, with the main headline, catalogue search and a geometric visual composition.",
      },
    },
    {
      key: "reading",
      href: "https://atlas.bellussi.dev/leituras",
      src: "/atlas-reading.webp",
      width: 1200,
      height: 704,
      name: { pt: "Leituras", en: "Readings" },
      caption: {
        pt: "2.232 capítulos com retratos, fontes e perguntas para começar.",
        en: "2,232 chapters with portraits, sources and questions to start from.",
      },
      alt: {
        pt: "Captura real do ATLAS: índice de leituras contínuas, com trilhas temáticas, filtros e acesso aos capítulos.",
        en: "Actual screenshot of ATLAS: the continuous readings index, with thematic tracks, filters and chapter entry points.",
      },
    },
    {
      key: "itineraries",
      href: "https://atlas.bellussi.dev/itinerarios",
      src: "/atlas-itineraries.webp",
      width: 1200,
      height: 704,
      name: { pt: "Itinerários", en: "Itineraries" },
      caption: {
        pt: "110 roteiros em paradas sequenciais que ligam leituras, verbetes e nós do grafo.",
        en: "110 step-by-step routes that link readings, entries and graph nodes.",
      },
      alt: {
        pt: "Captura real do ATLAS: página de itinerários, com filtros por tipo e cartões em forma de selo.",
        en: "Actual screenshot of ATLAS: the itineraries page, with type filters and stamp-style cards.",
      },
    },
    {
      key: "graph",
      href: "https://atlas.bellussi.dev/grafos",
      src: "/atlas-graph.webp",
      width: 1200,
      height: 704,
      name: { pt: "Grafo", en: "Graph" },
      caption: {
        pt: "1.508 nós e 3.390 ligações, com filtros, busca e caminhos entre verbetes.",
        en: "1,508 nodes and 3,390 links, with filters, search and paths between entries.",
      },
      alt: {
        pt: "Captura real do ATLAS: grafo do acervo com painel de tipos de nó e sugestões de por onde começar.",
        en: "Actual screenshot of ATLAS: the collection graph with a node-type panel and suggested starting points.",
      },
    },
    {
      key: "map",
      href: "https://atlas.bellussi.dev/mapa",
      src: "/atlas-map.webp",
      width: 1200,
      height: 704,
      name: { pt: "Mapa", en: "Map" },
      caption: {
        pt: "142 territórios em um globo com linha do tempo.",
        en: "142 territories on a globe with a timeline.",
      },
      alt: {
        pt: "Captura real do ATLAS: mapa-múndi em globo com conexões históricas e linha do tempo.",
        en: "Actual screenshot of ATLAS: a world globe with historical connections and a timeline.",
      },
    },
  ] satisfies TourView[],
  metricsLabel: { pt: "ATLAS em números", en: "ATLAS in numbers" },
  metricsNote: {
    pt: "Dados do ATLAS v0.24.0, lançado em 29 de novembro de 2026.",
    en: "Figures from ATLAS v0.24.0, released on Nov 29, 2026.",
  },
  metrics: [
    { href: "https://atlas.bellussi.dev/acervo/entidades", value: { en: "1,510", pt: "1.510" }, label: { en: "catalogue records", pt: "registros no acervo" } },
    { href: "https://atlas.bellussi.dev/leituras", value: { en: "186", pt: "186" }, label: { en: "continuous readings", pt: "leituras contínuas" } },
    { href: "https://atlas.bellussi.dev/acervo/fontes", value: { en: "2,016", pt: "2.016" }, label: { en: "sources", pt: "fontes" } },
    { href: "https://atlas.bellussi.dev/grafos", value: { en: "4,339", pt: "4.339" }, label: { en: "typed relations", pt: "relações tipadas" } },
  ] satisfies MetricItem[],
  chapters: [
    {
      label: { pt: "PROBLEMA", en: "PROBLEM" },
      title: { pt: "Opinião apresentada como fato.", en: "Opinion presented as fact." },
      body: {
        pt: "Texto enciclopédico costuma misturar fato documentado, tese atribuída e interpretação no mesmo parágrafo. Os grafos de conhecimento que separam essas coisas raramente são legíveis para quem não é especialista. O ATLAS tenta as duas coisas: uma leitura para estudantes e curiosos, apoiada em dados que um desenvolvedor consegue auditar.",
        en: "Encyclopedic text tends to blend documented fact, attributed thesis and interpretation in the same paragraph. Knowledge graphs that keep them apart are rarely readable by non-specialists. ATLAS tries to do both: a reading experience for students and curious readers, backed by data a developer can audit.",
      },
    },
    {
      label: { pt: "MODELO EPISTÊMICO", en: "EPISTEMIC MODEL" },
      title: { pt: "Cada afirmação diz que tipo de afirmação é.", en: "Every claim says what kind of claim it is." },
      body: {
        pt: "Afirmações são registros tipados, com citação própria, validados por um schema Zod. Lacunas conhecidas são declaradas no capítulo, em vez de preenchidas com texto genérico.",
        en: "Claims are typed records with their own citation, validated by a Zod schema. Known gaps are declared at chapter level instead of being filled with generic text.",
      },
    },
    {
      label: { pt: "ARQUITETURA", en: "ARCHITECTURE" },
      title: { pt: "Static-first, endereçado por conteúdo.", en: "Static-first and content-addressed." },
      body: {
        pt: "O conteúdo versionado em JSON é validado e compilado em manifesto, índice de busca, adjacência, layouts e pacotes autocontidos por leitura, e publicado no Cloudflare R2 como objetos imutáveis nomeados pelo SHA-256. O build Angular 21 baixa o release fixado, confere tamanho e hash e pré-renderiza as rotas publicadas. Um CDN próprio entrega os pacotes de leitura sob demanda.",
        en: "Versioned JSON content is validated, compiled into a manifest, search index, adjacency, layouts and self-contained reading packages, and published to Cloudflare R2 as immutable objects named by their SHA-256. The Angular 21 build fetches the pinned release, checks size and hash, and prerenders the published routes. A dedicated CDN serves reading packages on demand.",
      },
      points: {
        pt: [
          "Zod confere IDs, slugs, referências e licenças antes de compilar",
          "Signals, componentes standalone e TransferState para não baixar duas vezes na hidratação",
          "Regra ESLint própria impõe fronteiras entre features e bloqueia ciclos",
        ],
        en: [
          "Zod checks IDs, slugs, references and licenses before anything compiles",
          "Signals, standalone components and TransferState to avoid double downloads during hydration",
          "A custom ESLint rule enforces feature boundaries and blocks import cycles",
        ],
      },
    },
    {
      label: { pt: "IA COM TRAVAS", en: "AI WITH GUARDRAILS" },
      title: { pt: "Uma pessoa publica o que o modelo rascunha.", en: "A person publishes what the model drafts." },
      body: {
        pt: "A ingestão lê capturas reproduzíveis da Wikipédia, do Wikidata e do Commons. A extração assistida por LLM só mantém citações encontradas literalmente na fonte, um pipeline RAG local (embeddings bge-m3 e reranker) sugere relações como rascunho, e a revisão de IA aparece rotulada como tal. Publicar continua sendo decisão humana.",
        en: "Ingestion reads reproducible Wikipedia, Wikidata and Commons snapshots. LLM-assisted extraction keeps only quotes found verbatim in the source, a local RAG pipeline (bge-m3 embeddings and a reranker) suggests relations as drafts, and AI review is labelled as such. Publishing stays a human decision.",
      },
    },
    {
      label: { pt: "QUALIDADE", en: "QUALITY" },
      title: { pt: "Testado no CI.", en: "Tested in CI." },
      body: {
        pt: "Vitest nos componentes, Playwright nas jornadas, axe na acessibilidade automatizada e na estabilidade de layout, e node --test nos scripts de conteúdo e ingestão. Tudo roda no CI, junto com lint, typecheck, build e verificação de links.",
        en: "Vitest for components, Playwright for user journeys, axe for automated accessibility and layout stability checks, and node --test for the content and ingestion scripts. All of it runs in CI alongside lint, typecheck, build and link checks.",
      },
    },
    {
      label: { pt: "LIMITES", en: "LIMITS" },
      title: { pt: "O que ainda falta.", en: "What is not done yet." },
      body: {
        pt: "A cobertura varia entre as tradições. A interface tem português, inglês e modo escuro nativo. As leituras em inglês carregam sob demanda.",
        en: "Coverage varies across traditions. The interface supports Portuguese and English and includes a native dark mode. English readings load on demand.",
      },
    },
  ] satisfies ChapterItem[],
};

export const experiences: ExperienceItem[] = [
  {
    id: "marketdata",
    name: "MarketData",
    technologies: ["Angular", "React", "TypeScript", "REST APIs", "AWS S3", "GitLab CI/CD"],
    period: { pt: "Ago. 2024 – atual", en: "Aug. 2024 – present" },
    pill: { pt: "Consultoria · múltiplos clientes", en: "Consulting · multiple clients" },
    role: { pt: "ENGENHEIRO DE SOFTWARE PLENO (FRONT-END)", en: "MID-LEVEL SOFTWARE ENGINEER (FRONT-END)" },
    title: { pt: "Da interface à responsabilidade técnica.", en: "From interface development to technical ownership." },
    description: {
      pt: "Desenvolvimento e sustentação de aplicações com Angular, React e TypeScript. Responsável técnico pelos projetos Dexco e RecargaPay, com atuação em arquitetura, manutenção e entrega em produção.",
      en: "Development and maintenance of applications with Angular, React and TypeScript. Technical ownership of Dexco and RecargaPay projects, contributing to architecture, maintenance and production delivery.",
    },
    bullets: {
      pt: [
        "Integração com APIs REST e back-ends em ASP.NET MVC.",
        "Interfaces responsivas e acessíveis, com atenção a SEO técnico.",
        "Modernização gradual de sistemas legados e acompanhamento de pipelines no GitLab.",
      ],
      en: [
        "Integration with REST APIs and ASP.NET MVC back-ends.",
        "Responsive, accessible interfaces with attention to technical SEO.",
        "Gradual legacy modernization and deployment pipeline monitoring in GitLab.",
      ],
    },
    detailsLabel: { pt: "Mais sobre o contexto", en: "More about the context" },
    details: {
      pt: "Atuação em projetos para clientes de diferentes setores, incluindo Natura, Nissan e Dexco. Trabalho com Tailwind CSS e SASS, armazenamento de assets no AWS S3 e migração gradual de jQuery para frameworks modernos.",
      en: "Work on projects for clients across different industries, including Natura, Nissan and Dexco. Experience with Tailwind CSS and SASS, asset storage on AWS S3 and gradual migration from jQuery to modern frameworks.",
    },
  },
  {
    id: "banco-do-brasil",
    name: "Banco do Brasil",
    technologies: ["Vue.js", "Node.js", "Design System", "Code Review", "Scrum"],
    period: { pt: "Out. 2022 – ago. 2024", en: "Oct. 2022 – Aug. 2024" },
    pill: { pt: "Tecnologia · operações internacionais", en: "Technology · international operations" },
    role: { pt: "ESTAGIÁRIO EM ENGENHARIA DE SOFTWARE (FRONT-END)", en: "SOFTWARE ENGINEER INTERN (FRONT-END)" },
    title: { pt: "Uma nova base para um sistema legado.", en: "A new foundation for a legacy system." },
    description: {
      pt: "Atuação no portal interno da Unidade de Negócios Internacionais. Refatoração do sistema legado em Vue.js, com uma arquitetura voltada à reutilização e à manutenção.",
      en: "Work on the internal portal of the International Business Unit. Refactoring of a legacy system using Vue.js, with an architecture focused on reuse and maintainability.",
    },
    bullets: {
      pt: [
        "Criação de componentes reutilizáveis e manutenção de Design System interno.",
        "Integração com microsserviços Node.js e tratamento de dados na interface.",
        "Otimização de carregamento, compatibilidade entre navegadores e revisão de código.",
      ],
      en: [
        "Reusable components and maintenance of an internal Design System.",
        "Integration with Node.js microservices and data handling in the interface.",
        "Loading performance optimization, browser compatibility and code reviews.",
      ],
    },
  },
];

export const otherWork: WorkItem[] = [
  {
    id: "acervo-usp",
    name: "Acervo USP",
    featured: true,
    category: "CASE STUDY · PUBLIC PRODUCT",
    technologies: ["React 19", "TypeScript", "Vite", "jsPDF", "Cloudflare Pages"],
    primaryHref: "https://acervousp.bellussi.dev",
    primaryAriaLabel: { pt: "Acervo USP: Abrir o catálogo", en: "Acervo USP: Open the catalogue" },
    links: [{ href: "https://github.com/bellussi1/acervo-usp", label: { pt: "Código", en: "Code" } }],
    metrics: [
      { value: { en: "~65,000", pt: "~65 mil" }, label: { en: "visits in 5 days", pt: "visitas em 5 dias" } },
      { value: { en: "822,000", pt: "822 mil" }, label: { en: "page views", pt: "visualizações de página" } },
      { value: { en: "37,197", pt: "37.197" }, label: { en: "books · 187 publishers", pt: "livros · 187 editoras" } },
      { value: { en: "2,309", pt: "2.309" }, label: { en: "PDF lists exported", pt: "listas em PDF" } },
    ],
    headline: {
      pt: "Catálogo pesquisável da 28ª Festa do Livro da USP.",
      en: "A searchable catalogue for the 28th USP Book Fair.",
    },
    description: {
      pt: "37.197 livros de 187 editoras indexados em um app web sem backend para a 28ª Festa do Livro da USP (25–29 nov. 2026).",
      en: "37,197 books from 187 publishers indexed in one zero-backend web app for the 28th USP Book Fair (Nov 25–29, 2026).",
    },
    caseSummary: {
      pt: "Quem vai à feira normalmente precisa abrir dezenas de PDFs de editoras para comparar edições e planejar o orçamento. O Acervo USP unificou as listas com busca instantânea no navegador, comparador de edições, Modo Feira para uso com uma mão no celular, links compartilháveis compactos (LEB128 + Base64URL) e exportação em PDF A4 sob demanda via jsPDF.",
      en: "Fairgoers normally have to open dozens of scattered publisher PDFs to compare editions and plan a budget. Acervo USP unified all lists with instant client-side search, multi-edition price comparison, one-handed mobile Fair Mode, compact LEB128 + Base64URL shareable list links, and on-demand A4 PDF export via jsPDF.",
    },
  },
  {
    id: "koreader-ecosystem",
    name: "KOReader Ecosystem",
    category: "DESKTOP · READING TOOLS",
    technologies: ["Electron", "React", "TypeScript", "Python", "SQLite"],
    primaryHref: "https://github.com/bellussi1/koreader-ecosystem",
    primaryAriaLabel: { pt: "KOReader Ecosystem: Código", en: "KOReader Ecosystem: Code" },
    links: [],
    status: { pt: "Em desenvolvimento", en: "In development" },
    headline: {
      pt: "Calibre, Hardcover e um Kindle com KOReader em um só app para Windows.",
      en: "Calibre, Hardcover and a Kindle running KOReader in one Windows app.",
    },
    description: {
      pt: "Interface React e Electron sobre um serviço Python local, com edição de metadados, backups criptografados e sincronização de progresso ainda em validação no dispositivo.",
      en: "A React and Electron interface over a local Python service, with metadata editing, encrypted backups and reading-progress sync still being validated on device.",
    },
  },
  {
    id: "black-market",
    name: "Black Market",
    category: "WEB · GAME TOOLS",
    technologies: ["Angular SSR", "NestJS", "PostgreSQL", "Drizzle", "Docker"],
    primaryHref: "https://github.com/bellussi1/Black-Market",
    primaryAriaLabel: { pt: "Black Market: Código", en: "Black Market: Code" },
    links: [],
    status: { pt: "Em desenvolvimento", en: "In development" },
    headline: {
      pt: "Planejador de receitas, produção e mercado para Black Desert Online.",
      en: "Recipe, production and market planner for Black Desert Online.",
    },
    description: {
      pt: "Monorepo TypeScript para a comunidade brasileira: receitas aninhadas, custos de produção e dados de mercado, com as regras de cálculo compartilhadas entre navegador e API.",
      en: "A TypeScript monorepo for the Brazilian player community: nested recipes, production costs and market data, with calculation rules shared by the browser and the API.",
    },
  },
  {
    id: "deploy-preflight",
    name: "Deploy Preflight",
    category: "CLI · DEPLOY / CI",
    technologies: ["TypeScript", "Node.js", "GitHub Actions"],
    primaryHref: "https://github.com/bellussi1/deploy-preflight",
    primaryAriaLabel: { pt: "Deploy Preflight: Código", en: "Deploy Preflight: Code" },
    links: [{ href: "https://github.com/bellussi1/deploy-preflight/actions", label: { pt: "Testes e CI", en: "Tests and CI" } }],
    headline: { pt: "Configuração validada antes do deploy.", en: "Validate configuration before deployment." },
    description: {
      pt: "Variáveis ausentes, artefatos ilegíveis e endpoints com falha em um só relatório, com códigos de saída para CI e valores de ambiente fora do output.",
      en: "Missing variables, unreadable artifacts and failing endpoints in one report, with CI exit codes and environment values kept out of the output.",
    },
  },
  {
    id: "compose-doctor",
    name: "Compose Doctor",
    category: "CLI · INFRA / DOCKER",
    technologies: ["TypeScript", "Docker Compose", "CLI"],
    primaryHref: "https://github.com/bellussi1/compose-doctor",
    primaryAriaLabel: { pt: "Compose Doctor: Código", en: "Compose Doctor: Code" },
    links: [{ href: "https://github.com/bellussi1/compose-doctor/actions", label: { pt: "Testes e CI", en: "Tests and CI" } }],
    headline: { pt: "Entenda o estado do seu ambiente Compose.", en: "Understand the state of your Compose environment." },
    description: {
      pt: "Diagnóstico somente leitura de healthchecks, reinícios e portas publicadas, em texto ou JSON.",
      en: "Read-only diagnostics for healthchecks, restarts and published ports, as text or JSON.",
    },
  },
  {
    id: "local-webhook-recorder",
    name: "Local Webhook Recorder",
    category: "CLI · INTEGRATIONS",
    technologies: ["TypeScript", "Node.js", "SQLite"],
    primaryHref: "https://github.com/bellussi1/local-webhook-recorder",
    primaryAriaLabel: { pt: "Local Webhook Recorder: Código", en: "Local Webhook Recorder: Code" },
    links: [{ href: "https://github.com/bellussi1/local-webhook-recorder/actions", label: { pt: "Testes e CI", en: "Tests and CI" } }],
    headline: { pt: "Um webhook, reproduzido quantas vezes precisar.", en: "One webhook, replayed as often as you need." },
    description: {
      pt: "Captura com bytes preservados em SQLite local e replay explícito para handlers em loopback.",
      en: "Byte-preserving capture in local SQLite and explicit replay to loopback handlers.",
    },
  },
  {
    id: "dalibre",
    name: "Dalibre",
    category: "OPEN SOURCE · GO",
    technologies: ["Go", "MyGo UI", "SQLite", "ICU MessageFormat"],
    primaryHref: "https://github.com/bellussi1/dalibre",
    primaryAriaLabel: { pt: "Dalibre: Ver o fork", en: "Dalibre: View the fork" },
    links: [{ href: "https://github.com/bellussi1/dalibre-plugin-template", label: { pt: "Template de plugin", en: "Plugin template" } }],
    headline: {
      pt: "Contribuições para uma alternativa nativa ao Calibre, em Go.",
      en: "Contributions to a native Go alternative to Calibre.",
    },
    description: {
      pt: "Localização completa para pt-BR (1.072 chaves ICU), ordenação de colunas na listagem e sincronização de tipos no SDK de plugins.",
      en: "Full pt-BR localization (1,072 ICU keys), list-view column sorting and type sync in the plugin SDK.",
    },
  },
  {
    id: "dalibre-plugins",
    name: "Dalibre Plugins",
    category: "PLUGINS · E-BOOK METADATA",
    technologies: ["JavaScript", "GraphQL", "BrasilAPI", "Open Library"],
    primaryHref: "https://github.com/bellussi1/dalibre-hardcover",
    primaryAriaLabel: { pt: "Dalibre Plugins: Hardcover", en: "Dalibre Plugins: Hardcover" },
    links: [
      { href: "https://github.com/bellussi1/dalibre-isbn-brasil", label: { pt: "ISBN Brasil", en: "ISBN Brasil" } },
      { href: "https://github.com/bellussi1/dalibre-openlibrary", label: { pt: "Open Library", en: "Open Library" } },
    ],
    headline: {
      pt: "Sincronização com o Hardcover e metadados brasileiros para o Dalibre.",
      en: "Hardcover sync and Brazilian metadata for Dalibre.",
    },
    description: {
      pt: "Três plugins sem dependências: leitura sincronizada nos dois sentidos com o Hardcover, ISBN brasileiro via CBL/BrasilAPI e Open Library.",
      en: "Three zero-dependency plugins: two-way Hardcover reading sync, Brazilian ISBN lookup via CBL/BrasilAPI, and Open Library.",
    },
  },
  {
    id: "scriptorium",
    name: "Scriptorium",
    category: "PYTHON · LOCAL LLM",
    technologies: ["Python", "Ollama", "EPUB"],
    primaryHref: "https://github.com/bellussi1/Scriptorium",
    primaryAriaLabel: { pt: "Scriptorium: Código", en: "Scriptorium: Code" },
    links: [],
    headline: {
      pt: "Tradução literária retomável com modelos locais.",
      en: "Resumable literary translation with local models.",
    },
    description: {
      pt: "Fork pessoal de TranslateBooksWithLLMs com glossário por série, checkpoints e saída EPUB, rodando no Ollama.",
      en: "A personal fork of TranslateBooksWithLLMs with per-series glossaries, checkpoints and EPUB output, running on Ollama.",
    },
  },
];

export const approaches: ApproachItem[] = [
  {
    title: { pt: "Arquitetura que acompanha.", en: "Architecture that keeps up." },
    description: {
      pt: "Componentes reutilizáveis, Design Systems e gerenciamento de estado. Uma base consistente para evoluir interfaces sem multiplicar complexidade. No ATLAS, cada registro passa por schemas Zod antes de chegar à página.",
      en: "Reusable components, Design Systems and state management. A consistent foundation for evolving interfaces without multiplying complexity. In ATLAS, every content record passes Zod schemas before it reaches the page.",
    },
    stack: "React · Angular · Vue · TypeScript",
  },
  {
    title: { pt: "Experiência que funciona.", en: "An experience that works." },
    description: {
      pt: "Responsividade, acessibilidade, performance e SEO técnico. Atenção ao comportamento real da aplicação, em diferentes telas e navegadores. Esta página tem Lighthouse 100 em desempenho, acessibilidade, boas práticas e SEO, no mobile e no desktop.",
      en: "Responsive design, accessibility, performance and technical SEO. Attention to how applications behave across screens and browsers. This page scores 100 in Lighthouse for performance, accessibility, best practices and SEO, on mobile and desktop.",
    },
    stack: "WCAG · Web Vitals · Responsive UI",
  },
  {
    title: { pt: "Integração de ponta a ponta.", en: "End-to-end integration." },
    description: {
      pt: "APIs REST, microsserviços e dados na interface. Vivência com Node.js, PostgreSQL, AWS S3 e pipelines de entrega. No ATLAS, Wikipédia, Wikidata e Commons entram por um pipeline reproduzível.",
      en: "REST APIs, microservices and data in the interface. Experience with Node.js, PostgreSQL, AWS S3 and delivery pipelines. ATLAS ingests Wikipedia, Wikidata and Commons through a reproducible pipeline.",
    },
    stack: "Node.js · REST · AWS · CI/CD",
  },
];
