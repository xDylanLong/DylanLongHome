import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("declares a complete site identity in metadata and JSON-LD", async () => {
  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");

  assert.match(layout, /metadataBase:\s*new URL\(siteUrl\)/);
  assert.match(layout, /pageMetadata\(siteTitle, siteDescription, "\/"\)/);
  assert.match(layout, /manifest:\s*"\/manifest\.webmanifest"/);
  assert.match(layout, /url:\s*"\/dylan-ip\/icon\.png"/);
  assert.match(layout, /application\/ld\+json/);
  assert.match(layout, /"@graph"/);
  assert.match(layout, /sameAs:/);
});

test("ships crawlable robots, sitemap, and install metadata routes", async () => {
  const [robots, sitemap, manifest] = await Promise.all([
    readFile(new URL("app/robots.ts", root), "utf8"),
    readFile(new URL("app/sitemap.ts", root), "utf8"),
    readFile(new URL("app/manifest.ts", root), "utf8"),
  ]);

  assert.match(robots, /sitemap\.xml/);
  assert.match(robots, /allow:\s*"\/"/);
  assert.match(sitemap, /siteUrl/);
  assert.match(sitemap, /\/projects/);
  assert.match(sitemap, /\/contact/);
  assert.match(manifest, /short_name/);
  assert.match(manifest, /dylan-ip\/icon\.png/);
  await assert.doesNotReject(access(new URL("public/dylan-ip/icon.png", root)));
});

test("keeps the shared shell semantically complete without adding visible UI", async () => {
  const chrome = await readFile(new URL("app/components/site-chrome.tsx", root), "utf8");

  assert.match(chrome, /<main id="main-content" className="site-content" tabIndex=\{-1\}>\{children\}<\/main>/);
  assert.match(chrome, /aria-current=\{pathname === href \? "page" : undefined\}/);
});
