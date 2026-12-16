# Project evidence · 16 December 2026

## ATLAS

The [v0.28.0 release](https://github.com/bellussi1/ATLAS/releases/tag/v0.28.0) shipped on 15 December. Its README still reports v0.24.0 figures. For this edition, the source is the [pinned content pointer](https://github.com/bellussi1/ATLAS/blob/v0.28.0/content/content-pointer.json), release `c5a30d54…`. The audit downloaded `manifest` and `bundle` from `{baseUrl}/c/{sha256}.json` and verified both SHA-256 hashes. The portfolio does not fetch these files at runtime.

To reproduce the counts, flatten each array across `bundle.graph.atlases` and count distinct IDs. All 26 collections together contain 1,510 entities, 2,024 sources, 13,350 claims and 5,677 relations. Of those relations, 5,619 have nonempty `evidenceIds`. A reference does not establish accuracy. The manifest contains 235 reading packages and 146 itineraries. The bundle has 2,820 chapters across its 235 ideology pages. These counts describe compiled content, including items that may be absent from public listings.

The interactive excerpt adapts three relations pointing to `wiki-topic-john-maynard-keynes`. Follow each relation’s evidence IDs to the evidence records, then use their source IDs to check the links. The labels and explanations are condensed and translated under [CC BY-SA 4.0](https://github.com/bellussi1/ATLAS/blob/v0.28.0/LICENSE-CONTEUDO.md).

| Relation | Source |
| --- | --- |
| rel-hayek-keynes-economica-1931 | src-hayek-economica-1931 |
| rel-integracao-hicks-keynes | src-integracao-hicks |
| rel-onda30-wiki-pessoa-hyman-minsky-wiki-topic-john-maynard-keynes | src-wiki-pessoa-hyman-minsky |

## Product and professional claims

- [Acervo USP fair report](https://github.com/bellussi1/acervo-usp#balan%C3%A7o-da-feira) covers 25–29 November 2026. The project reports about 65,000 visits, 822,000 page views including internal navigation, and 2,309 PDF exports. Action tracking began on the first evening. Its catalogue section lists 37,197 titles from 187 publishers, superseding the older repository description. These are first-party reports without independent analytics access.
- [KOReader Ecosystem](https://github.com/bellussi1/koreader-ecosystem#readme) has a Windows release but lacks a complete physical Kindle sync test. [Dalibre](https://github.com/bellussi1/dalibre) is a fork. The metadata plugins are separate repositories. [Rachô](https://github.com/bellussi1/Racho#readme) adds offline persistence and monetary arithmetic. [Black Market](https://github.com/bellussi1/Black-Market) remains in development. The CLI examples cover operational checks and local replay. [Comandinha](https://github.com/bellussi1/comandinha) overlaps with existing interface examples.
- Professional scope and title follow the bilingual sources in `cv/` and the [profile](https://github.com/bellussi1/bellussi1). Employer work is self-reported. The bilingual PDFs use the same compiled ATLAS counts.
