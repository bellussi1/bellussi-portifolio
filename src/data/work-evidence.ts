import type { LinkItem, LocalizedText, MetricItem } from "./portfolio";

export const fairReport =
  "https://github.com/bellussi1/acervo-usp/blob/main/assets/pos-feira-2026/acervo-usp-metricas.pdf";

export const fairImpact = [
  { value: { pt: "≈65 mil", en: "≈65,000" }, label: { pt: "visitas estimadas", en: "estimated visits" } },
  { value: { pt: "≈130 mil", en: "≈130,000" }, label: { pt: "buscas de texto", en: "text searches" } },
  { value: { pt: "2.309", en: "2,309" }, label: { pt: "listas exportadas em PDF", en: "PDF list exports" } },
] satisfies MetricItem[];

type FeatureNote = {
  short: LocalizedText;
  headline: LocalizedText;
  action: LocalizedText;
  detail: LocalizedText;
};

export const featureNotes: Record<string, FeatureNote> = {
  "acervo-usp": {
    short: {
      pt: "37.197 livros de 187 editoras em uma busca.",
      en: "One search across 37,197 books from 187 publishers.",
    },
    headline: { pt: "37.197 livros em uma busca", en: "37,197 books in one search" },
    action: { pt: "Abrir catálogo", en: "Open catalogue" },
    detail: {
      pt: "Transformei os PDFs das editoras em uma busca por título, autor e ISBN. Os leitores comparavam edições e levavam uma lista por link ou PDF, com os livros agrupados por estande.",
      en: "I turned publishers’ PDFs into a catalogue searchable by title, author and ISBN. Readers compared editions and took a list grouped by publisher booth to the fair, as a link or PDF.",
    },
  },
  koreader: {
    short: {
      pt: "Biblioteca do Calibre e transferências USB para Kindle.",
      en: "Calibre library and USB transfers to Kindle.",
    },
    headline: { pt: "Backups para a biblioteca do Calibre", en: "Local backups for a Calibre library" },
    action: { pt: "Ver no GitHub", en: "View on GitHub" },
    detail: {
      pt: "Criei um app local para organizar o Calibre, fazer backups e verificar arquivos enviados por USB. Uma extensão do KOReader envia o progresso ao Hardcover. Transferências individuais foram testadas no Kindle; envios em lote e o ciclo completo de sincronização ainda não foram validados.",
      en: "I built a local app to organise the Calibre library, back it up and verify files sent over USB. A KOReader plugin sends progress to Hardcover. Individual transfers were tested on a Kindle; batch transfers and full sync are not yet validated.",
    },
  },
  racho: {
    short: { pt: "Divisão de gastos em grupo, mesmo offline.", en: "Split group expenses, even offline." },
    headline: { pt: "Divida sem perder nenhum centavo", en: "A fair split, down to the cent" },
    action: { pt: "Abrir Rachô", en: "Open Rachô" },
    detail: {
      pt: "A divisão usa centavos inteiros para evitar sobras de arredondamento. O histórico fica no navegador e pode ser exportado para outro dispositivo.",
      en: "I calculate splits in whole cents so no money is lost to rounding. History stays in the browser and can be exported to another device.",
    },
  },
};

export const rachoExample = [
  { value: { pt: "R$ 180", en: "R$180" }, label: { pt: "da conta", en: "total bill" } },
  { value: { pt: "4", en: "4" }, label: { pt: "pessoas", en: "people" } },
  { value: { pt: "R$ 45", en: "R$45" }, label: { pt: "por pessoa", en: "per person" } },
] satisfies MetricItem[];

export const mergedDalibre = [
  {
    href: "https://github.com/djyde/dalibre/pull/28",
    label: { pt: "Tradução pt-BR", en: "Brazilian Portuguese translation" },
  },
  { href: "https://github.com/djyde/dalibre/pull/49", label: { pt: "Schema de plugins", en: "Plugin schema" } },
  {
    href: "https://github.com/djyde/dalibre/pull/31",
    label: { pt: "Plugins no marketplace", en: "Plugins in the marketplace" },
  },
] satisfies LinkItem[];
