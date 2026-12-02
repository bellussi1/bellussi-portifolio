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
  context: LocalizedText;
  role: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  bullets: Record<Locale, string[]>;
}

export interface WorkSubItem {
  name: string;
  href: string;
  summary: LocalizedText;
}

export interface WorkItem {
  id: string;
  name: string;
  featured?: boolean;
  technologies: string[];
  primaryHref: string;
  primaryAriaLabel: LocalizedText;
  links: LinkItem[];
  status?: LocalizedText;
  headline: LocalizedText;
  description: LocalizedText;
  caseSummary?: LocalizedText;
  metrics?: MetricItem[];
  items?: WorkSubItem[];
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
    pt: "Uma enciclopédia para explorar as relações entre pessoas, obras e acontecimentos.",
    en: "An encyclopedia for exploring connections between people, works and events.",
  },
  description: {
    pt: "Modelei o acervo como um grafo tipado. As mesmas fontes e relações alimentam leituras, verbetes, linhas do tempo e redes.",
    en: "I modeled the collection as a typed graph. Readings, entries, timelines and network views share the same sources and relationships.",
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
      title: { pt: "Que problema o ATLAS resolve?", en: "What problem does ATLAS solve?" },
      body: {
        pt: "Texto enciclopédico costuma misturar fato documentado, tese atribuída e interpretação no mesmo parágrafo. Os grafos de conhecimento que separam essas coisas raramente são legíveis para quem não é especialista. O ATLAS tenta as duas coisas: uma leitura para estudantes e curiosos, apoiada em dados que um desenvolvedor consegue auditar.",
        en: "Encyclopedic text tends to blend documented fact, attributed thesis and interpretation in the same paragraph. Knowledge graphs that keep them apart are rarely readable by non-specialists. ATLAS tries to do both: a reading experience for students and curious readers, backed by data a developer can audit.",
      },
    },
    {
      label: { pt: "MODELO EPISTÊMICO", en: "EPISTEMIC MODEL" },
      title: { pt: "Como o ATLAS classifica afirmações?", en: "How does ATLAS classify claims?" },
      body: {
        pt: "Afirmações são registros tipados, com citação própria, validados por um schema Zod. Lacunas conhecidas são declaradas no capítulo, em vez de preenchidas com texto genérico.",
        en: "Claims are typed records with their own citation, validated by a Zod schema. Known gaps are declared at chapter level instead of being filled with generic text.",
      },
    },
    {
      label: { pt: "ARQUITETURA", en: "ARCHITECTURE" },
      title: { pt: "Como o conteúdo chega ao navegador?", en: "How does content reach the browser?" },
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
      title: { pt: "Onde a IA entra no projeto?", en: "Where does AI fit in?" },
      body: {
        pt: "A ingestão lê capturas reproduzíveis da Wikipédia, do Wikidata e do Commons. A extração assistida por LLM só mantém citações encontradas literalmente na fonte, um pipeline RAG local (embeddings bge-m3 e reranker) sugere relações como rascunho, e a revisão de IA aparece rotulada como tal. Publicar continua sendo decisão humana.",
        en: "Ingestion reads reproducible Wikipedia, Wikidata and Commons snapshots. LLM-assisted extraction keeps only quotes found verbatim in the source, a local RAG pipeline (bge-m3 embeddings and a reranker) suggests relations as drafts, and AI review is labelled as such. Publishing stays a human decision.",
      },
    },
    {
      label: { pt: "QUALIDADE", en: "QUALITY" },
      title: { pt: "O que passa pelos testes?", en: "What do the tests cover?" },
      body: {
        pt: "Vitest nos componentes, Playwright nas jornadas, axe na acessibilidade automatizada e na estabilidade de layout, e node --test nos scripts de conteúdo e ingestão. Tudo roda no CI, junto com lint, typecheck, build e verificação de links.",
        en: "Vitest for components, Playwright for user journeys, axe for automated accessibility and layout stability checks, and node --test for the content and ingestion scripts. All of it runs in CI alongside lint, typecheck, build and link checks.",
      },
    },
    {
      label: { pt: "LIMITES", en: "LIMITS" },
      title: { pt: "Onde a cobertura ainda é desigual?", en: "Where is coverage still uneven?" },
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
    technologies: ["Angular", "React", "TypeScript", "Tailwind CSS", "Sass", "AWS S3", "GitLab CI/CD"],
    period: { pt: "Ago. 2024 – atual", en: "Aug. 2024 – present" },
    context: { pt: "Consultoria · projetos para Natura e Nissan", en: "Consulting · projects for Natura and Nissan" },
    role: { pt: "Engenheiro front-end pleno", en: "Mid-level front-end engineer" },
    title: { pt: "Responsabilidade técnica nos projetos Dexco e RecargaPay", en: "Technical ownership of the Dexco and RecargaPay projects" },
    description: {
      pt: "Atuo na arquitetura front-end, na manutenção das aplicações e nas entregas em produção.",
      en: "I work on front-end architecture, application maintenance and production releases.",
    },
    bullets: {
      pt: [
        "Integro interfaces em Angular, React e TypeScript a APIs REST e sistemas em ASP.NET MVC.",
        "Desenvolvo interfaces responsivas e acessíveis com atenção a SEO técnico.",
        "Modernizo sistemas legados, migro código jQuery por etapas e acompanho os deploys no GitLab.",
      ],
      en: [
        "I integrate Angular, React and TypeScript interfaces with REST APIs and ASP.NET MVC systems.",
        "I build responsive, accessible interfaces and work on technical SEO.",
        "I modernize legacy systems, migrate jQuery code in stages and monitor deployments in GitLab.",
      ],
    },
  },
  {
    id: "banco-do-brasil",
    name: "Banco do Brasil",
    technologies: ["Vue.js", "Node.js", "Design System", "Code Review", "Scrum"],
    period: { pt: "Out. 2022 – ago. 2024", en: "Oct. 2022 – Aug. 2024" },
    context: { pt: "Unidade de Negócios Internacionais", en: "International Business Unit" },
    role: { pt: "Estagiário em engenharia front-end", en: "Front-end engineering intern" },
    title: { pt: "Refatoração do portal de operações internacionais", en: "Refactoring the international operations portal" },
    description: {
      pt: "Trabalhei na refatoração do portal interno em Vue.js para facilitar a manutenção e a reutilização de componentes.",
      en: "I helped refactor the internal portal in Vue.js to make it easier to maintain and reuse components.",
    },
    bullets: {
      pt: [
        "Criei componentes reutilizáveis e ajudei a manter o design system interno.",
        "Integrei a interface a microsserviços em Node.js.",
        "Trabalhei em melhorias de carregamento, compatibilidade entre navegadores e revisões de código.",
      ],
      en: [
        "I built reusable components and helped maintain the internal design system.",
        "I integrated the interface with Node.js microservices.",
        "I worked on loading performance, cross-browser compatibility and code reviews.",
      ],
    },
  },
];

export const otherWork: WorkItem[] = [
  {
    id: "acervo-usp",
    name: "Acervo USP",
    featured: true,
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
      pt: "Reuni as listas das editoras em um catálogo que roda no navegador, sem servidor de aplicação.",
      en: "I combined the publishers’ lists into a catalogue that runs in the browser without an application server.",
    },
    caseSummary: {
      pt: "Quem visita a feira pode comparar edições, montar uma lista pelo celular e compartilhar a seleção por link ou PDF.",
      en: "Fair visitors can compare editions, build a list on their phones and share it as a link or PDF.",
    },
  },
  {
    id: "black-market",
    name: "Black Market",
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
    id: "developer-clis",
    name: "Developer CLIs",
    technologies: ["TypeScript", "Node.js", "Docker Compose", "SQLite", "GitHub Actions"],
    primaryHref: "https://github.com/bellussi1/deploy-preflight",
    primaryAriaLabel: { pt: "Developer CLIs: Deploy Preflight", en: "Developer CLIs: Deploy Preflight" },
    links: [],
    headline: {
      pt: "Três ferramentas de linha de comando para deploy, Docker e webhooks.",
      en: "Three command-line tools for deployment, Docker and webhooks.",
    },
    description: {
      pt: "Utilitários tipados com saída em texto ou JSON e pipelines de teste no GitHub Actions.",
      en: "Typed utilities with text or JSON output and CI test suites on GitHub Actions.",
    },
    items: [
      {
        name: "Deploy Preflight",
        href: "https://github.com/bellussi1/deploy-preflight",
        summary: {
          pt: "Valida variáveis, artefatos e endpoints antes do deploy sem vazar segredos.",
          en: "Validates env vars, artifacts and endpoints before deployment without leaking secrets.",
        },
      },
      {
        name: "Compose Doctor",
        href: "https://github.com/bellussi1/compose-doctor",
        summary: {
          pt: "Diagnóstico somente leitura de healthchecks, reinícios e portas no Compose.",
          en: "Read-only diagnostics for Compose healthchecks, restarts and published ports.",
        },
      },
      {
        name: "Local Webhook Recorder",
        href: "https://github.com/bellussi1/local-webhook-recorder",
        summary: {
          pt: "Captura webhooks em SQLite local com bytes preservados e replay em loopback.",
          en: "Byte-preserving webhook capture in local SQLite with loopback replay.",
        },
      },
    ],
  },
  {
    id: "dalibre-ecosystem",
    name: "Dalibre & Plugins",
    technologies: ["Go", "JavaScript", "SQLite", "GraphQL", "ICU MessageFormat"],
    primaryHref: "https://github.com/bellussi1/dalibre",
    primaryAriaLabel: { pt: "Dalibre & Plugins: Ver o fork", en: "Dalibre & Plugins: View the fork" },
    links: [
      { href: "https://github.com/bellussi1/dalibre-hardcover", label: { pt: "Hardcover", en: "Hardcover" } },
      { href: "https://github.com/bellussi1/dalibre-isbn-brasil", label: { pt: "ISBN Brasil", en: "ISBN Brasil" } },
      { href: "https://github.com/bellussi1/dalibre-openlibrary", label: { pt: "Open Library", en: "Open Library" } },
      { href: "https://github.com/bellussi1/dalibre-plugin-template", label: { pt: "Template SDK", en: "Plugin template" } },
    ],
    headline: {
      pt: "Contribuições ao núcleo em Go e três plugins de metadados sem dependências.",
      en: "Core Go contributions and three zero-dependency metadata plugins.",
    },
    description: {
      pt: "Localização pt-BR (1.072 chaves ICU), ordenação de colunas, sync de tipos no SDK e plugins para Hardcover (sync bidirecional), CBL/BrasilAPI e Open Library.",
      en: "Full pt-BR localization (1,072 ICU keys), column sorting, SDK type sync, plus plugins for two-way Hardcover sync, CBL/BrasilAPI ISBN lookup and Open Library.",
    },
  },
];

export const approaches: ApproachItem[] = [
  {
    title: { pt: "Defino limites no código", en: "I define clear boundaries in code" },
    description: {
      pt: "Componentes reutilizáveis, Design Systems e gerenciamento de estado. Uma base consistente para evoluir interfaces sem multiplicar complexidade. No ATLAS, cada registro passa por schemas Zod antes de chegar à página.",
      en: "Reusable components, Design Systems and state management. A consistent foundation for evolving interfaces without multiplying complexity. In ATLAS, every content record passes Zod schemas before it reaches the page.",
    },
    stack: "React · Angular · Vue · TypeScript",
  },
  {
    title: { pt: "Testo o uso real da interface", en: "I test how people use the interface" },
    description: {
      pt: "Confiro o que acontece em telas estreitas, com teclado e sob rede lenta. Uso axe, Playwright e Lighthouse para medir os problemas que encontro.",
      en: "I check what happens on narrow screens, with a keyboard and on slow connections. I use axe, Playwright and Lighthouse to measure the problems I find.",
    },
    stack: "WCAG · Web Vitals · Responsive UI",
  },
  {
    title: { pt: "Acompanho o caminho dos dados", en: "I follow the data through the system" },
    description: {
      pt: "APIs REST, microsserviços e dados na interface. Vivência com Node.js, PostgreSQL, AWS S3 e pipelines de entrega. No ATLAS, Wikipédia, Wikidata e Commons entram por um pipeline reproduzível.",
      en: "REST APIs, microservices and data in the interface. Experience with Node.js, PostgreSQL, AWS S3 and delivery pipelines. ATLAS ingests Wikipedia, Wikidata and Commons through a reproducible pipeline.",
    },
    stack: "Node.js · REST · AWS · CI/CD",
  },
];
