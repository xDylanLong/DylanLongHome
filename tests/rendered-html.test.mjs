import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the English-first personal homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Dylan Long — Founder of SnapSnap<\/title>/i);
  assert.match(html, /class="site-frame"/);
  assert.match(html, /Founder of SnapSnap/);
  assert.match(html, /Explore projects/);
  assert.match(html, /中文/);
  assert.match(html, /dylanlong-character-surf\.png/);
  assert.match(html, /dylanlong-mac-surf\.png/);
  assert.match(html, /dylanlong-pet-badge\.png/);
  assert.match(html, /social\/douyin\.svg/);
  assert.match(html, /social\/xiaohongshu\.svg/);
  assert.doesNotMatch(html, /href="\/about"/);
  assert.doesNotMatch(html, />\s*About\s*<|>\s*关于我\s*</);
  assert.doesNotMatch(html, /statement-section|approach-section|关于我的工作方式|我做产品，也做内容/);
  assert.doesNotMatch(html, /yourname\.com|your-handle|codex-preview/i);
});

test("server-renders all site routes and the dense project grid", async () => {
  for (const pathname of ["/projects", "/contact"]) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, /class="site-header"/);
    assert.match(html, /class="site-footer"/);
  }
  const aboutResponse = await render("/about");
  assert.equal(aboutResponse.status, 404, "/about should no longer exist");
  const projectsHtml = await (await render("/projects")).text();
  assert.equal((projectsHtml.match(/class="project-card"/g) ?? []).length, 16);
  assert.match(projectsHtml, /dsh-snapmarketing/);
  assert.match(projectsHtml, /Open source/);
  assert.doesNotMatch(projectsHtml, /Private|私有/);
  assert.doesNotMatch(projectsHtml, /safeclaw-private|surfing-os|hyperframe-lab|social-media-lab/);
});

test("contact data and starter infrastructure are correct", async () => {
  const contactHtml = await (await render("/contact")).text();
  assert.match(contactHtml, /xdylanlong@gmail\.com/);
  assert.match(contactHtml, /Copy email/);
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);
  assert.match(page, /export default function Home/);
  assert.doesNotMatch(page, /SkeletonPreview|_sites-preview|codex-preview/);
  assert.match(layout, /Founder of SnapSnap/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview|_sites-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("app/_sites-preview", templateRoot)));
  await assert.rejects(access(new URL("app/about/page.tsx", templateRoot)));
});
