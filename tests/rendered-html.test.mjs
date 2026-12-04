import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const { default: worker } = await import("../.vercel/output/functions/__server.func/index.mjs");
  return worker.fetch(new Request(`https://www.whoisdylanlong.com${pathname}`, { headers: { accept: "text/html" } }), { waitUntil() {} });
}

const projectNames = ["SEO Super Agent", "GEO Super Agent", "Launchry", "Loretry", "Scenry"];

test("server-renders the English homepage with an in-page project link", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Dylan Long - Founder of SnapSnap<\/title>/i);
  assert.match(html, /href="#main-content"/);
  assert.match(html, /href="#featured-projects">Explore projects/);
  assert.match(html, /id="featured-projects"/);
  assert.match(html, /<img[^>]*src="\/dylan-ip\/workbench-cover\.webp"/);
  assert.match(html, /<img[^>]*src="\/dylan-ip\/launch-by-sea\.webp"/);
  assert.match(html, /<img[^>]*src="\/dylan-ip\/avatar\.webp"/);
  assert.match(html, /24\/7 autonomous AI agent/);
  assert.equal((html.match(/href="mailto:support@snapsnaplabs\.com"/g) ?? []).length, 1);
  for (const name of projectNames) assert.ok(html.includes(`>${name}`), name);
  assert.doesNotMatch(html, /href="\/about"|href="https:\/\/www\.(?:douyin|xiaohongshu)\.com\//);
});

test("each public route has its own canonical URL and title", async () => {
  for (const [pathname, title] of [["/", "Dylan Long - Founder of SnapSnap"], ["/projects", "Projects | Dylan Long"], ["/contact", "Contact | Dylan Long"]]) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.ok(html.includes(`<title>${title}</title>`), pathname);
    assert.ok(html.includes(`rel="canonical" href="https://www.whoisdylanlong.com${pathname}"`), pathname);
    assert.ok(html.includes(`property="og:url" content="https://www.whoisdylanlong.com${pathname}"`), pathname);
  }
  assert.equal((await render("/about")).status, 404);
});

test("project catalog preserves prior work and exposes the five new projects", async () => {
  const html = await (await render("/projects")).text();
  assert.equal((html.match(/class="project-card"/g) ?? []).length, 19);
  assert.equal((html.match(/<article[^>]+class="project-card project-card-agent /g) ?? []).length, 2);
  assert.equal((html.match(/href="mailto:support@snapsnaplabs\.com"/g) ?? []).length, 1);
  for (const id of ["agents", "video", "products", "open-source"]) {
    assert.ok(html.includes(`href="#${id}"`) && html.includes(`id="${id}"`), id);
  }
  assert.match(html, /dsh-snapmarketing/);
  assert.match(html, /Open source/);
  assert.doesNotMatch(html, /safeclaw-private|surfing-os|hyperframe-lab|social-media-lab/);
});

test("contact exposes the email and accessible copy status", async () => {
  const html = await (await render("/contact")).text();
  assert.match(html, /href="mailto:xdylanlong@gmail\.com"/);
  assert.match(html, /Copy email/);
  assert.match(html, /<p class="copy-status" role="status">/);
});
