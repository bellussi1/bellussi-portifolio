import type { Locale } from "../i18n";

type Text = Record<Locale, string>;

interface Layer {
  name: Text;
  subject: Text;
  detail: Text;
  href: string;
  link: Text;
}

export const atlasShowcase = {
  headline: {
    pt: "Uma enciclopédia visual para entender como ideias, pessoas e acontecimentos se conectam.",
    en: "A visual encyclopedia that shows how ideas, people and events connect.",
  },
  action: { pt: "Explorar o ATLAS", en: "Explore ATLAS" },
  layersTitle: { pt: "Mapa de camadas", en: "The layers of ATLAS" },
  disclosure: { pt: "Como construí", en: "How I built it" },
  techniques: { pt: "Decisões do projeto", en: "Project decisions" },
  caption: {
    pt: "MASP · Lina Bo Bardi · interpretação arquitetônica",
    en: "MASP · Lina Bo Bardi · architectural interpretation",
  },
  snapshot: {
    date: "2026-12-01",
    href: "https://github.com/bellussi1/ATLAS#the-content-in-numbers",
    label: { pt: "Acervo em 1 dez. 2026", en: "Catalogue, Dec 1, 2026" },
    metrics: [
      { value: 1510, label: { pt: "registros no acervo", en: "catalogue records" } },
      { value: 2016, label: { pt: "fontes", en: "sources" } },
    ],
  },
  layers: [
    {
      name: { pt: "Explorar", en: "Explore" },
      subject: { pt: "História, política e ideologias", en: "History, politics and ideologies" },
      detail: {
        pt: "Comece com uma leitura ou procure um tema no acervo.",
        en: "Start with a reading or look up a subject in the catalogue.",
      },
      href: "https://atlas.bellussi.dev/leituras",
      link: { pt: "Ver leituras", en: "Browse readings" },
    },
    {
      name: { pt: "Conectar", en: "Connect" },
      subject: { pt: "Pessoas, ideias e épocas", en: "People, ideas and eras" },
      detail: {
        pt: "Siga relações no grafo e veja quando os fatos aconteceram.",
        en: "Follow links in the graph and see when events happened.",
      },
      href: "https://atlas.bellussi.dev/grafos",
      link: { pt: "Ver o grafo", en: "Open the graph" },
    },
    {
      name: { pt: "Verificar", en: "Verify" },
      subject: { pt: "Fontes e evidências", en: "Sources and evidence" },
      detail: {
        pt: "Consulte as fontes junto das afirmações e compare interpretações.",
        en: "Find sources alongside claims and compare interpretations.",
      },
      href: "https://atlas.bellussi.dev/acervo/fontes",
      link: { pt: "Consultar fontes", en: "Browse sources" },
    },
  ] satisfies Layer[],
};
