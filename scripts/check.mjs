import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, resolve, sep } from "node:path";
import { links, site } from "../src/site.mjs";

const root = resolve("_site");
let documents = 0;
async function inspect(folder) {
  for (const item of await readdir(folder, { withFileTypes: true })) {
    const path = resolve(folder, item.name);
    if (item.isDirectory()) {
      await inspect(path);
      continue;
    }
    if (!item.name.endsWith(".html")) continue;
    const html = await readFile(path, "utf8");
    documents++;
    assert.match(html, /<html lang="(?:fr|en)">/);
    assert.equal(
      (html.match(/<h1(?:\s|>)/g) ?? []).length,
      1,
      `${path}: one main heading`,
    );
    assert.match(html, /name="viewport"/);
    assert.match(html, /href="#main"/);
    assert.ok(html.includes(site.publisher.name));
    assert.ok(html.includes(`href="mailto:${site.publisher.email}"`), path);
    for (const [email] of html.matchAll(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/gi)) {
      assert.equal(email, site.publisher.email, `${path}: unexpected email`);
    }
    assert.doesNotMatch(html, /Louis Fournier|Robespierre|94200|Ivry-sur-Seine|undefined/);
    assert.doesNotMatch(
      html,
      /TODO|placeholder|à renseigner/i,
    );
    assert.doesNotMatch(
      html,
      /<script\b|<iframe\b|<form\b|https?:\/\/fonts\./i,
    );
    const ids = new Set(
      [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]),
    );
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const link = match[1];
      if (link.startsWith("mailto:")) {
        assert.equal(link, `mailto:${site.publisher.email}`, path);
        continue;
      }
      if (/^https:\/\//.test(link)) {
        new URL(link);
        continue;
      }
      assert.ok(
        !/^(?:http:|javascript:|data:)/i.test(link),
        `${path}: unsafe link`,
      );
      const [location, hash] = link.split("#");
      if (!location) {
        assert.ok(ids.has(hash), `${path}: missing anchor ${hash}`);
        continue;
      }
      const local = location.startsWith("/kezumi-legal/")
        ? location.slice("/kezumi-legal/".length)
        : null;
      let target =
        local !== null
          ? resolve(root, local)
          : resolve(dirname(path), location);
      assert.ok(
        target === root || target.startsWith(root + sep),
        `${path}: link leaves site`,
      );
      if ((await stat(target)).isDirectory())
        target = resolve(target, "index.html");
      assert.ok((await stat(target)).isFile(), `${path}: missing ${link}`);
      if (hash) {
        const destination = await readFile(target, "utf8");
        assert.ok(destination.includes(`id="${hash}"`), `${path}: missing ${link}`);
      }
    }
  }
}
await inspect(root);
assert.equal(documents, 9, "Eight FR/EN pages and a 404 page");
for (const language of ["fr", "en"]) {
  const fr = language === "fr";
  for (const page of ["privacy", "terms", "support"]) {
    const path = resolve(root, fr ? "." : "en", page, "index.html");
    const html = await readFile(path, "utf8");
    const required = [
      `<html lang="${language}">`,
      "Supabase", "RevenueCat", "Screen Time", "Anthropic", "PDF", "notes", "photos",
      fr ? "« Envoyer »" : "“Send”",
      links.appleSubscriptions,
      fr ? "Reprendre la suppression" : "Resume deletion",
      fr ? "ne résilie pas l’abonnement Apple" : "does not cancel your Apple subscription",
    ];
    if (page === "privacy") {
      required.push(
        "CNIL", links.anthropicDeletion, links.anthropicRetention, links.anthropicDpa,
        ...(fr
          ? ["effacement", "consentement", "24 heures", "30 jours"]
          : ["erasure", "consent", "24 hours", "30 days"]),
      );
    } else {
      required.push(
        links.appleRefund,
        ...(fr
          ? ["7 jours", "éligibles", "Restaurer mes achats", "compte précédent perd"]
          : ["7 days", "eligible", "Restore my purchases", "previous account"]),
      );
    }
    if (page === "terms") {
      required.push(
        ...(fr
          ? ["3,99", "19,99", "Réglages", "cinq sujets par mois civil"]
          : ["3.99", "19.99", "Settings", "five subjects per calendar month"]),
      );
    }
    for (const word of required) assert.ok(html.includes(word), `${path}: missing ${word}`);
    assert.doesNotMatch(
      html,
      /26 octobre 2026|October 26, 2026|trois jours|3 jours|(?:three|3)[ -]day|aucune fonction de génération IA|no AI generation|Autoriser et envoyer|Allow and send/i,
      `${path}: outdated disclosure`,
    );
  }
}
assert.match(site.publisher.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
console.log(
  `Verified ${documents} HTML documents: local links, languages, headings, publisher privacy, key disclosures and no third-party scripts.`,
);
