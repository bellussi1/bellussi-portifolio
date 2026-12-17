import type { Locale } from "../i18n";
export type LocalizedText = Record<Locale, string>;
export interface LinkItem {
  href: string;
  label: LocalizedText;
}
export interface MetricItem {
  value: LocalizedText;
  label: LocalizedText;
}
export interface WorkItem {
  id: string;
  name: string;
  technologies: string[];
  primaryHref: string;
  links: LinkItem[];
  status?: LocalizedText;
  preview?: { src: LocalizedText; alt: LocalizedText; width: number; height: number };
  items?: { name: string; href: string; summary: LocalizedText }[];
}
export const profile = {
  name: "Enzo Bellussi",
  email: "enzobellussi3@gmail.com",
  siteUrl: "https://bellussi.dev/",
  github: "https://github.com/bellussi1",
  linkedin: "https://www.linkedin.com/in/enzo-bellussi/",
  resumes: { pt: "/curriculo-pt.pdf", en: "/curriculo-en.pdf" } satisfies Record<Locale, string>,
  year: 2026,
};
const atlasVersion = "0.28.0";
export const flagship = {
  name: "ATLAS",
  version: atlasVersion,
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
  preview: {
    src: "/atlas-home.webp",
    width: 1440,
    height: 900,
    alt: {
      pt: "Página inicial do ATLAS com busca e atalhos para explorar o acervo.",
      en: "ATLAS home page with search and shortcuts to explore the collection.",
    },
  },
  chapters: [
    {
      title: { pt: "Que problema o ATLAS resolve?", en: "What problem does ATLAS solve?" },
      body: {
        pt: "No ATLAS, estudantes e leitores curiosos podem consultar a fonte de uma afirmação enquanto leem. O grafo registra quais relações têm evidência documentada, quais são propostas por um autor e quais dependem de interpretação. Quem desenvolve também pode auditar esses dados.",
        en: "ATLAS lets students and curious readers check a claim’s source as they read. The graph records which relationships have documented evidence, which an author proposes and which depend on interpretation. Developers can audit that data.",
      },
    },
    {
      title: { pt: "Como o ATLAS classifica afirmações?", en: "How does ATLAS classify claims?" },
      body: {
        pt: "Cada afirmação tem um tipo e uma citação própria. Valido esses registros com Zod e sinalizo no capítulo o que as fontes ainda não esclarecem.",
        en: "Each claim has a type and its own citation. I validate those records with Zod and flag what the sources leave unresolved in each chapter.",
      },
    },
    {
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
      title: { pt: "Onde a IA entra no projeto?", en: "Where does AI fit in?" },
      body: {
        pt: "A extração com IA só aceita citações que aparecem literalmente na fonte. Um pipeline RAG local sugere relações como rascunho. Identifico revisões feitas por IA, e a decisão de publicar cabe a uma pessoa.",
        en: "AI-assisted extraction accepts only quotations that appear verbatim in the source. A local RAG pipeline suggests draft relationships. I label AI reviews, and a person decides what gets published.",
      },
    },
    {
      title: { pt: "O que passa pelos testes?", en: "What do the tests cover?" },
      body: {
        pt: "Uso Vitest nos componentes, Playwright nos fluxos de navegação e axe nas checagens de acessibilidade. Os scripts de conteúdo e ingestão têm testes com node --test. O CI roda essas verificações junto com lint, checagem de tipos, build e validação dos links.",
        en: "I use Vitest for components, Playwright for navigation flows and axe for automated accessibility checks. I test content and ingestion scripts with node --test. CI runs those checks alongside linting, type checking, the build and link validation.",
      },
    },
    {
      title: { pt: "Onde a cobertura ainda é desigual?", en: "Where is coverage still uneven?" },
      body: {
        pt: "Algumas tradições têm mais material no acervo do que outras. A interface está disponível em português e inglês, e o texto das leituras em inglês carrega sob demanda.",
        en: "Some traditions have more material in the collection than others. The interface is available in Portuguese and English, and English reading texts load on demand.",
      },
    },
  ],
};
export const experiences: { id: string; name: string; period: LocalizedText; role: LocalizedText }[] = [
  {
    id: "marketdata",
    name: "MarketData",
    period: { pt: "Ago. 2024 – atual", en: "Aug. 2024 – present" },
    role: { pt: "Engenheiro front-end", en: "Front-end engineer" },
  },
  {
    id: "banco-do-brasil",
    name: "Banco do Brasil",
    period: { pt: "Out. 2022 – ago. 2024", en: "Oct. 2022 – Aug. 2024" },
    role: { pt: "Estagiário em engenharia front-end", en: "Front-end engineering intern" },
  },
];
export const otherWork: WorkItem[] = [
  {
    id: "acervo-usp",
    name: "Acervo USP",
    status: { pt: "Publicado · 25 a 29 nov. 2026", en: "Published · Nov 25–29, 2026" },
    preview: {
      src: { pt: "/acervousp.webp", en: "/acervousp.webp" },
      alt: {
        pt: "Busca e filtros do catálogo da Festa do Livro da USP.",
        en: "Search and filters in the USP Book Fair catalogue.",
      },
      width: 1280,
      height: 800,
    },
    technologies: ["React 19", "TypeScript", "Vite", "jsPDF", "Cloudflare Pages"],
    primaryHref: "https://acervousp.bellussi.dev",
    links: [
      {
        href: "https://github.com/bellussi1/acervo-usp#readme",
        label: { pt: "Código e balanço", en: "Code and report" },
      },
    ],
  },
  {
    id: "koreader",
    name: "KOReader Ecosystem",
    technologies: ["Python", "TypeScript", "Calibre", "Hardcover"],
    primaryHref: "https://github.com/bellussi1/koreader-ecosystem",
    links: [
      {
        href: "https://github.com/bellussi1/koreader-ecosystem/releases/latest",
        label: { pt: "Versão atual", en: "Latest release" },
      },
    ],
    status: { pt: "Experimental · Windows", en: "Experimental · Windows" },
    preview: {
      src: { pt: "/koreader-library-pt.webp", en: "/koreader-library-en.webp" },
      alt: { pt: "Biblioteca do KOReader Ecosystem.", en: "Library in KOReader Ecosystem." },
      width: 1200,
      height: 1179,
    },
  },
  {
    id: "racho",
    name: "Rachô",
    technologies: ["Angular", "TypeScript", "IndexedDB", "PWA"],
    primaryHref: "https://racho.bellussi.dev",
    links: [{ href: "https://github.com/bellussi1/Racho", label: { pt: "Código", en: "Code" } }],
    status: { pt: "Publicado", en: "Published" },
    preview: {
      src: { pt: "/racho.webp", en: "/racho.webp" },
      alt: { pt: "Calculadora de divisão de despesas no Rachô.", en: "Expense splitting calculator on Rachô." },
      width: 1280,
      height: 800,
    },
  },
  {
    id: "developer-clis",
    name: "Developer CLIs",
    technologies: ["TypeScript", "Node.js", "Docker Compose", "SQLite", "GitHub Actions"],
    primaryHref: "https://github.com/bellussi1/deploy-preflight",
    links: [],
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
    technologies: ["Go", "JavaScript", "SQLite", "GraphQL", "ICU MessageFormat"],
    primaryHref: "https://github.com/bellussi1/dalibre",
    links: [
      { href: "https://github.com/bellussi1/dalibre-hardcover", label: { pt: "Hardcover", en: "Hardcover" } },
      { href: "https://github.com/bellussi1/dalibre-isbn-brasil", label: { pt: "ISBN Brasil", en: "ISBN Brasil" } },
      { href: "https://github.com/bellussi1/dalibre-openlibrary", label: { pt: "Open Library", en: "Open Library" } },
      {
        href: "https://github.com/bellussi1/dalibre-plugin-template",
        label: { pt: "Template SDK", en: "Plugin template" },
      },
    ],
  },
];
