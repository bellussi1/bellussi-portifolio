import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { test } from "node:test";

const origin = "https://bellussi.dev";
const dist = new URL("../dist/", import.meta.url);
const read = (file) => readFile(new URL(file, dist), "utf8");
const pages = { "pt-BR": "/", en: "/en/" };
const alternates = { "pt-BR": origin + "/", en: origin + "/en/", "x-default": origin + "/" };

function languageLinks(markup) {
  return Object.fromEntries(
    [...markup.matchAll(/<[^>]+hreflang="([^"]+)" href="([^"]+)"[^>]*>/g)]
      .map(([, lang, href]) => [lang, href]),
  );
}

function plainText(markup) {
  return markup
    .replace(/<[^>]+>/g, "")
    .replace(/&#(x[\da-f]+|\d+);/gi, (_, code) =>
      String.fromCodePoint(code.startsWith("x") ? Number.parseInt(code.slice(1), 16) : Number(code)),
    )
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&")
    .replace(/\s+/g, " ")
    .trim();
}

for (const [lang, path] of Object.entries(pages)) {
  for (const edition of ["", "archive/"]) test(`${path}${edition} canonical and pre-rendered FAQ`, async () => {
    const html = await read(path.slice(1) + edition + "index.html");
    const canonical = origin + path;
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], canonical);
    assert.deepEqual(languageLinks(html), alternates);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*\bnoindex\b/i);

    for (const key of ["og:image", "twitter:image"]) {
      const image = html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]+)"`))?.[1];
      const url = new URL(image);
      assert.equal(url.origin, origin);
      assert.equal(url.pathname.endsWith("-en.png"), lang === "en");
      await access(new URL(url.pathname.slice(1), dist));
    }

    const { "@graph": graph } = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const faq = graph.find(({ "@type": type }) => type === "FAQPage");
    assert.equal(faq["@id"], `${canonical}#atlas-faq`);
    assert.equal(faq.inLanguage, lang);
    const questions = [...html.matchAll(/<details\b[^>]*data-atlas-chapter[^>]*>([\s\S]*?)<\/details>/g)]
      .map(([, chapter]) => ({
        name: plainText(chapter.match(/<summary\b[^>]*>\s*<span\b[^>]*>([\s\S]*?)<\/span>/)[1]),
        answer: [...chapter.matchAll(/<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)]
          .map(([, , text]) => plainText(text)).join("\n"),
      }));
    assert.ok(questions.length > 0);
    assert.deepEqual(questions, faq.mainEntity.map(({ name, acceptedAnswer }) => ({
      name, answer: acceptedAnswer.text,
    })));
  });
}

test("sitemap, crawler policy and Cloudflare Pages fallback", async () => {
  const [sitemap, robots, notFound] = await Promise.all(["sitemap.xml", "robots.txt", "404.html"].map(read));
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => entry);
  assert.deepEqual(entries.map((entry) => entry.match(/<loc>(.*?)<\/loc>/)[1]), Object.values(pages).map((path) => origin + path));
  for (const entry of entries) assert.deepEqual(languageLinks(entry), alternates);
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/mi);
  assert.match(notFound, /<meta name="robots" content="noindex, follow">/);
});
