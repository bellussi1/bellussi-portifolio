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
  status: LocalizedText;
  metricsNote?: LocalizedText;
  headline: LocalizedText;
  description: LocalizedText;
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

const atlasVersion = "0.28.0";

export const flagship = {
  id: "atlas",
  name: "ATLAS",
  version: atlasVersion,
  release: `https://github.com/bellussi1/ATLAS/releases/tag/v${atlasVersion}`,
  graph: {
    title: { pt: "Quem leu Keynes?", en: "Who read Keynes?" },
    credit: { pt: "Adaptação do grafo do ATLAS", en: "Adapted from the ATLAS graph" },
    hint: {
      pt: "Abra uma conexão para conferir como o ATLAS a classifica e qual fonte a sustenta.",
      en: "Open a connection to see how ATLAS classifies it and check the source.",
    },
    sourceLabel: { pt: "Consultar a fonte", en: "Check the source" },
    target: "John Maynard Keynes",
    edges: [
      {
        name: "Friedrich Hayek",
        relation: { pt: "Análise", en: "Analysis" },
        body: {
          pt: "Em 1931, Hayek analisou a teoria monetária de Keynes na revista Economica. O grafo registra uma associação documentada. A análise, por si só, não implica concordância.",
          en: "In 1931, Hayek examined Keynes’s monetary theory in Economica. The graph records a documented association. Analysis alone doesn’t imply agreement.",
        },
        href: "https://doi.org/10.2307/2548035",
      },
      {
        name: "Mr. Keynes and the ‘Classics’",
        relation: { pt: "Interpretação", en: "Interpretation" },
        body: {
          pt: "O artigo de John Hicks, de 1937, interpreta Keynes à luz da economia clássica. Aqui, a conexão documentada parte de uma obra, e o autor tem seu próprio registro.",
          en: "John Hicks’s 1937 paper interprets Keynes in light of classical economics. This documented connection starts from a work. The author has a separate record.",
        },
        href: "https://public.econ.duke.edu/~kdh9/Courses/Graduate%20Macro%20History/Readings-1/Hicks_Mr.%20Keynes%20and%20the%20Classics.pdf",
        format: "PDF",
      },
      {
        name: "Hyman Minsky",
        relation: { pt: "Influência", en: "Influence" },
        body: {
          pt: "O registro biográfico aponta Keynes como influência na formação de Minsky. A direção importa. Inverter a ligação mudaria o sentido da afirmação.",
          en: "The biographical entry identifies Keynes as an influence on Minsky’s thinking. Direction matters. Reversing this link would change the claim.",
        },
        href: "https://pt.wikipedia.org/wiki/Hyman_Minsky",
        format: "PT",
      },
    ],
  },
  category: "OPEN KNOWLEDGE · KNOWLEDGE GRAPH",
  technologies: ["Angular 21", "TypeScript", "Zod", "Cloudflare R2", "Playwright", "axe"],
  links: [
    { href: "https://atlas.bellussi.dev", label: { pt: "Abrir o ATLAS", en: "Open ATLAS" } },
    { href: "https://github.com/bellussi1/ATLAS", label: { pt: "Ver o código", en: "View the code" } },
  ] satisfies LinkItem[],
  headline: {
    pt: "Uma enciclopédia aberta que conecta pessoas, obras e acontecimentos.",
    en: "An open encyclopedia that connects people, works and events.",
  },
  description: {
    pt: "Modelei o acervo como um grafo de conhecimento. As mesmas fontes e relações aparecem em leituras, verbetes, linhas do tempo e redes interativas.",
    en: "I modeled the collection as a knowledge graph. Readings, entries, timelines and interactive networks draw on the same sources and relationships.",
  },
  tourLabel: {
    pt: "Telas do ATLAS",
    en: "ATLAS screens",
  },
  tour: [
    {
      key: "home",
      href: "https://atlas.bellussi.dev",
      src: "/atlas-home.webp",
      width: 1440,
      height: 900,
      name: { pt: "Início", en: "Home" },
      caption: {
        pt: "Busque no acervo ou comece pelas leituras, pelos itinerários, pelo grafo ou pelo mapa.",
        en: "Search the collection or start with a reading, an itinerary, the graph or the map.",
      },
      alt: {
        pt: "Página inicial do ATLAS com busca e atalhos para explorar o acervo.",
        en: "ATLAS home page with search and shortcuts to explore the collection.",
      },
    },
    {
      key: "reading",
      href: "https://atlas.bellussi.dev/leituras",
      src: "/atlas-reading.webp",
      width: 1440,
      height: 900,
      name: { pt: "Leituras", en: "Readings" },
      caption: {
        pt: "Índice de leituras com filtros por tema e acesso aos capítulos.",
        en: "Browse readings by theme and open their chapters.",
      },
      alt: {
        pt: "ATLAS. índice de leituras contínuas, com trilhas temáticas, filtros e acesso aos capítulos.",
        en: "ATLAS reading index with themed tracks, filters and links to chapters.",
      },
    },
    {
      key: "itineraries",
      href: "https://atlas.bellussi.dev/itinerarios",
      src: "/atlas-itineraries.webp",
      width: 1440,
      height: 900,
      name: { pt: "Itinerários", en: "Itineraries" },
      caption: {
        pt: "Siga roteiros temáticos que conectam leituras, verbetes e o grafo.",
        en: "Follow themed routes through readings, entries and the graph.",
      },
      alt: {
        pt: "Página de itinerários do ATLAS com filtros por tipo e cartões em forma de selo.",
        en: "ATLAS itineraries with filters by type and stamp-shaped cards.",
      },
    },
    {
      key: "graph",
      href: "https://atlas.bellussi.dev/grafos",
      src: "/atlas-graph.webp",
      width: 1440,
      height: 900,
      name: { pt: "Grafo", en: "Graph" },
      caption: {
        pt: "Rede de verbetes com filtros, busca e caminhos entre nós.",
        en: "A network of entries with filters, search and paths between nodes.",
      },
      alt: {
        pt: "Grafo do ATLAS com painel de tipos de nó e sugestões de por onde começar.",
        en: "ATLAS graph with a panel of node types and suggested starting points.",
      },
    },
    {
      key: "map",
      href: "https://atlas.bellussi.dev/mapa",
      src: "/atlas-map.webp",
      width: 1440,
      height: 900,
      name: { pt: "Mapa", en: "Map" },
      caption: {
        pt: "Globo interativo com filtros por território e uma linha do tempo.",
        en: "An interactive globe with territory filters and a timeline.",
      },
      alt: {
        pt: "Globo do ATLAS com conexões históricas e linha do tempo.",
        en: "ATLAS globe showing historical connections alongside a timeline.",
      },
    },
  ] satisfies TourView[],
  metricsLabel: { pt: "ATLAS em números", en: "ATLAS in numbers" },
  metricsNote: {
    pt: `Acervo compilado · ATLAS v${atlasVersion} · 15 de dezembro de 2026`,
    en: `Compiled collection · ATLAS v${atlasVersion} · Dec 15, 2026`,
  },
  metrics: [
    { href: "https://atlas.bellussi.dev/acervo/entidades", value: { en: "1,510", pt: "1.510" }, label: { en: "catalogue records", pt: "registros no acervo" } },
    { href: "https://atlas.bellussi.dev/leituras", value: { en: "235", pt: "235" }, label: { en: "reading packages", pt: "pacotes de leitura" } },
    { href: "https://atlas.bellussi.dev/acervo/fontes", value: { en: "2,024", pt: "2.024" }, label: { en: "sources", pt: "fontes" } },
    { href: "https://atlas.bellussi.dev/grafos", value: { en: "5,677", pt: "5.677" }, label: { en: "typed relations", pt: "relações tipadas" } },
  ] satisfies MetricItem[],
  chapters: [
    {
      label: { pt: "PROBLEMA", en: "PROBLEM" },
      title: { pt: "Que problema o ATLAS resolve?", en: "What problem does ATLAS solve?" },
      body: {
        pt: "No ATLAS, estudantes e leitores curiosos podem consultar a fonte de uma afirmação enquanto leem. O grafo registra quais relações têm evidência documentada, quais são propostas por um autor e quais dependem de interpretação. Quem desenvolve também pode auditar esses dados.",
        en: "ATLAS lets students and curious readers check a claim’s source as they read. The graph records which relationships have documented evidence, which an author proposes and which depend on interpretation. Developers can audit that data.",
      },
    },
    {
      label: { pt: "MODELO EPISTÊMICO", en: "EPISTEMIC MODEL" },
      title: { pt: "Como o ATLAS classifica afirmações?", en: "How does ATLAS classify claims?" },
      body: {
        pt: "Cada afirmação tem um tipo e uma citação própria. Valido esses registros com Zod e sinalizo no capítulo o que as fontes ainda não esclarecem.",
        en: "Each claim has a type and its own citation. I validate those records with Zod and flag what the sources leave unresolved in each chapter.",
      },
    },
    {
      label: { pt: "ARQUITETURA", en: "ARCHITECTURE" },
      title: { pt: "Como o conteúdo chega ao navegador?", en: "How does content reach the browser?" },
      body: {
        pt: "A partir do JSON versionado, gero o manifesto, o índice de busca, as estruturas do grafo e os pacotes de leitura. Publico esses arquivos no Cloudflare R2 com nomes baseados no hash SHA-256. No build, o Angular 21 baixa a versão fixada, confere tamanho e hash e pré-renderiza as rotas. Uma CDN entrega o pacote de cada leitura sob demanda.",
        en: "I build the manifest, search index, graph structures and reading packs from versioned JSON. I publish those files to Cloudflare R2 under names based on their SHA-256 hashes. The Angular 21 build fetches the pinned release, checks file sizes and hashes, and prerenders the routes. A CDN serves each reading pack on demand.",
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
      label: { pt: "USO DE IA", en: "USE OF AI" },
      title: { pt: "Onde a IA entra no projeto?", en: "Where does AI fit in?" },
      body: {
        pt: "A extração com IA só aceita citações que aparecem literalmente na fonte. Um pipeline RAG local sugere relações como rascunho. Identifico revisões feitas por IA, e a decisão de publicar cabe a uma pessoa.",
        en: "AI-assisted extraction accepts only quotations that appear verbatim in the source. A local RAG pipeline suggests draft relationships. I label AI reviews, and a person decides what gets published.",
      },
    },
    {
      label: { pt: "QUALIDADE", en: "QUALITY" },
      title: { pt: "O que passa pelos testes?", en: "What do the tests cover?" },
      body: {
        pt: "Uso Vitest nos componentes, Playwright nos fluxos de navegação e axe nas checagens de acessibilidade. Os scripts de conteúdo e ingestão têm testes com node --test. O CI roda essas verificações junto com lint, checagem de tipos, build e validação dos links.",
        en: "I use Vitest for components, Playwright for navigation flows and axe for automated accessibility checks. I test content and ingestion scripts with node --test. CI runs those checks alongside linting, type checking, the build and link validation.",
      },
    },
    {
      label: { pt: "RESULTADO", en: "OUTCOME" },
      title: { pt: "O que mudou para quem explora o mapa?", en: "What changed for readers exploring the map?" },
      body: {
        pt: "Na versão 0.28.0, o mapa passou a abrir sem baixar o pacote de leituras. Separar os dados reduz o tráfego inicial para quem só quer explorar o mapa. Quem decide ler um capítulo pode precisar aguardar outra requisição.",
        en: "As of version 0.28.0, the map opens without downloading the reading bundle. Splitting the data saves bandwidth for people who only want the map. Opening a chapter can mean waiting for another request.",
      },
    },
    {
      label: { pt: "LIMITES", en: "LIMITS" },
      title: { pt: "Onde a cobertura ainda é desigual?", en: "Where is coverage still uneven?" },
      body: {
        pt: "Algumas tradições têm mais material do que outras. Na versão 0.28.0, 58 relações ainda não tinham evidência vinculada. Mesmo quando existe uma fonte, a validação automática não garante que a interpretação esteja correta.",
        en: "Some traditions have more material than others. In version 0.28.0, 58 relationships still lacked linked evidence. Even with a source, automated validation can’t establish that an interpretation is correct.",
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
    context: { pt: "Consultoria · varejo, cosméticos e setor automotivo", en: "Consulting · retail, cosmetics and automotive" },
    role: { pt: "Engenheiro front-end pleno", en: "Mid-level Front-End Software Engineer" },
    title: { pt: "Responsabilidade técnica em projetos de indústria e meios de pagamento", en: "Technical ownership of manufacturing and digital payments projects" },
    description: {
      pt: "Cuido da arquitetura front-end, da manutenção das aplicações e das entregas em produção.",
      en: "I work across front-end architecture, ongoing maintenance and production releases.",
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
      pt: "Ajudei a reorganizar o portal interno em Vue.js para facilitar a manutenção e o reaproveitamento dos componentes.",
      en: "I helped refactor the internal Vue.js portal so the team could maintain it and reuse its components more easily.",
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
    status: { pt: "Publicado · 25 a 29 de novembro de 2026", en: "Published · Nov 25–29, 2026" },
    metricsNote: {
      pt: "As visualizações incluem navegação interna. O registro de exportações começou na noite do primeiro dia.",
      en: "Page views include in-app navigation. Tracking for PDF exports started on the first evening.",
    },
    featured: true,
    technologies: ["React 19", "TypeScript", "Vite", "jsPDF", "Cloudflare Pages"],
    primaryHref: "https://acervousp.bellussi.dev",
    primaryAriaLabel: { pt: "Acervo USP: Abrir o catálogo", en: "Acervo USP: Open the catalogue" },
    links: [{ href: "https://github.com/bellussi1/acervo-usp#readme", label: { pt: "Código e relatório da feira", en: "Code and fair report" } }],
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
      pt: "Antes da feira, o leitor precisava abrir dezenas de PDFs para comparar preços. Reuni as listas das editoras em um catálogo com busca por título, autor ou ISBN no navegador. Pelo celular, dá para comparar edições, montar uma lista e compartilhar por link ou PDF.",
      en: "Planning a visit meant comparing prices across dozens of PDFs. I combined the publishers’ lists into a catalogue that searches by title, author or ISBN in the browser. Visitors could compare editions on their phones and share a shortlist by link or PDF.",
    },
  },
  {
    id: "koreader-ecosystem",
    name: "KOReader Ecosystem",
    status: { pt: "Experimental · Windows", en: "Experimental · Windows" },
    technologies: ["Python", "TypeScript", "Calibre", "Hardcover"],
    primaryHref: "https://github.com/bellussi1/koreader-ecosystem",
    primaryAriaLabel: { pt: "KOReader Ecosystem no GitHub", en: "KOReader Ecosystem on GitHub" },
    links: [{ href: "https://github.com/bellussi1/koreader-ecosystem/releases/latest", label: { pt: "Versão mais recente", en: "Latest release" } }],
    headline: {
      pt: "Da minha biblioteca no Calibre ao Kindle.",
      en: "From my Calibre library to my Kindle.",
    },
    description: {
      pt: "Criei um aplicativo que mantém os livros no computador, permite editar metadados e verifica transferências por USB. Um plugin envia o progresso da leitura ao Hardcover por Wi-Fi. Ainda falta validar o ciclo completo em um Kindle físico.",
      en: "I built a local-first app to edit metadata and verify USB transfers while keeping books on my computer. A plugin sends reading progress to Hardcover over Wi-Fi. The full sync cycle still needs testing on a physical Kindle.",
    },
  },
  {
    id: "racho",
    name: "Rachô",
    status: { pt: "Publicado", en: "Published" },
    technologies: ["Angular", "TypeScript", "IndexedDB", "PWA"],
    primaryHref: "https://racho.bellussi.dev",
    primaryAriaLabel: { pt: "Abrir o Rachô", en: "Open Rachô" },
    links: [{ href: "https://github.com/bellussi1/Racho", label: { pt: "Código", en: "Code" } }],
    headline: {
      pt: "Divisão de despesas em grupo, mesmo sem conexão.",
      en: "Split group expenses, even offline.",
    },
    description: {
      pt: "Calculo os saldos em centavos inteiros para evitar erros de arredondamento. O histórico fica no navegador, e o grupo pode exportar uma cópia para levar a outro dispositivo.",
      en: "I calculate balances in whole cents to avoid rounding errors. History stays in the browser, and groups can export a backup to move it to another device.",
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
      pt: "Modelei receitas com várias etapas de produção. O navegador e a API compartilham as regras de cálculo de custos.",
      en: "I modeled recipes with multiple production steps. The browser and the API share the cost calculation rules.",
    },
  },
  {
    id: "developer-clis",
    name: "Developer CLIs",
    status: { pt: "Código publicado", en: "Source published" },
    technologies: ["TypeScript", "Node.js", "Docker Compose", "SQLite", "GitHub Actions"],
    primaryHref: "https://github.com/bellussi1/deploy-preflight",
    primaryAriaLabel: { pt: "Developer CLIs: Deploy Preflight", en: "Developer CLIs: Deploy Preflight" },
    links: [],
    headline: {
      pt: "Três ferramentas de linha de comando para deploy, Docker e webhooks.",
      en: "Three command-line tools for deployment, Docker and webhooks.",
    },
    description: {
      pt: "Cada ferramenta oferece saída em texto ou JSON e tem testes no GitHub Actions.",
      en: "Each tool supports text or JSON output and has tests that run in GitHub Actions.",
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
          pt: "Guarda os webhooks originais em SQLite e permite reenviá-los para um endereço local.",
          en: "Stores the original webhooks in local SQLite and replays them to a loopback address.",
        },
      },
    ],
  },
  {
    id: "dalibre-ecosystem",
    name: "Dalibre & Plugins",
    status: { pt: "Contribuição externa e plugins autorais", en: "External contribution and original plugins" },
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
      pt: "Traduzi 1.072 chaves ICU para português, implementei a ordenação de colunas e sincronizei os tipos do SDK. Os plugins conectam o Dalibre a Hardcover, CBL/BrasilAPI e Open Library.",
      en: "I translated 1,072 ICU keys into Brazilian Portuguese, added column sorting and synced SDK types. The plugins connect Dalibre to Hardcover, CBL/BrasilAPI and Open Library.",
    },
  },
];

export const approaches: ApproachItem[] = [
  {
    title: { pt: "Organizo o código para evoluir", en: "I structure code for change" },
    description: {
      pt: "Separo componentes, estado e acesso aos dados para limitar o impacto de uma mudança na interface. Uso o design system para reaproveitar padrões de interação.",
      en: "I separate components, state and data access to limit the impact of an interface change. I use the design system to reuse interaction patterns.",
    },
    stack: "React · Angular · Vue · TypeScript",
  },
  {
    title: { pt: "Testo a interface em uso", en: "I test the interface in use" },
    description: {
      pt: "Percorro os fluxos com teclado, em telas estreitas e com conexão lenta. Uso Playwright, axe e Lighthouse para detectar regressões de navegação, acessibilidade e desempenho.",
      en: "I run through key flows with a keyboard, on narrow screens and on slow connections. I use Playwright, axe and Lighthouse to catch navigation, accessibility and performance regressions.",
    },
    stack: "WCAG · Web Vitals · Responsive UI",
  },
  {
    title: { pt: "Acompanho o caminho dos dados", en: "I follow the data through the system" },
    description: {
      pt: "Investigo de onde vem cada dado e como ele chega à interface. No ATLAS, a importação reproduzível permite rastrear os dados até versões específicas da Wikipédia, do Wikidata e do Commons.",
      en: "I trace where data comes from and how it reaches the interface. In ATLAS, reproducible imports let me trace data back to specific snapshots of Wikipedia, Wikidata and Commons.",
    },
    stack: "Node.js · REST · AWS · CI/CD",
  },
];
