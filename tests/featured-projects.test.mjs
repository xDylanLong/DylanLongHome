import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("home featured projects use the home project order and Projects heading", async () => {
  const [page, data] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/site-data.ts", root), "utf8"),
  ]);

  assert.match(page, /featuredProjects/);
  assert.doesNotMatch(page, /slice\(0, 6\)/);
  assert.match(data, /featuredProjectIds/);
  assert.match(data, /featuredTitle: "Projects"/);

  const requestedOrder = ["safeclaw-top", "dsh-snapmarketing", "dsh-northstar", "x-pilot", "snapseeker", "producthot", "prompttweets"];
  const orderText = data.match(/featuredProjectIds = \[([\s\S]*?)\] as const/)?.[1] ?? "";
  const positions = requestedOrder.map((id) => orderText.indexOf(`"${id}"`));

  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
});

test("home projects point to their main public pages and media", async () => {
  const [data, card] = await Promise.all([
    readFile(new URL("app/site-data.ts", root), "utf8"),
    readFile(new URL("app/components/project-card.tsx", root), "utf8"),
  ]);
  assert.match(card, /startsWith\("https:\/\/github\.com\/"\)/);
  assert.match(card, /Live product/);
  const homeProjects = [
    ["safeclaw-top", "https://www.safeclaw.top/", "/project-media/safeclaw-dashboard.jpg"],
    ["dsh-snapmarketing", "https://www.dsh-snapmarketing.com/", "/project-media/snapmarketing-product.jpg"],
    ["dsh-northstar", "https://github.com/xDylanLong/dsh-northstar", "/project-media/northstar-score.png"],
    ["x-pilot", "https://landing.x-pilot.social/", "/project-media/x-pilot-logo.jpg"],
    ["snapseeker", "https://seeker.x-pilot.social/", "/project-media/snapseeker-home.png"],
    ["producthot", "https://www.producthot.top/", "/project-media/producthot-logo.svg"],
    ["prompttweets", "https://prompt-tweets.x-pilot.social/", "/project-media/prompt-tweets-logo.png"],
  ];

  for (const [id, href, image] of homeProjects) {
    const project = data.split("\n").find((line) => line.includes(`id: "${id}"`)) ?? "";
    assert.ok(project.includes(`href: "${href}"`), `${id} should use its main public page`);
    assert.ok(project.includes(`image: "${image}"`), `${id} should use its official media`);
    await assert.doesNotReject(access(new URL(`public${image}`, root)), `${id} media should exist`);
  }
});

test("project catalog includes covers, excludes landing-only cards, and keeps active repos", async () => {
  const data = await readFile(new URL("app/site-data.ts", root), "utf8");
  const projectLines = data.split("\n").filter((line) => line.trim().startsWith("{ id:"));
  const cutoff = Date.parse("2026-07-01T00:00:00Z");

  assert.equal(projectLines.length, 16);
  assert.doesNotMatch(data, /id: "dsh-snapmarketing-landing"/);
  for (const project of projectLines) {
    assert.match(project, /href: "https:\/\/(?:github\.com\/xDylanLong\/[^" ]+|[^" ]+)"/);
    assert.doesNotMatch(project, /visibility: "private"|href: "\/contact"/);
    assert.match(project, /image: "\/[^"]+"/);
    if (project.includes("github.com/xDylanLong/")) {
      const lastUpdated = project.match(/lastUpdated: "([^"]+)"/)?.[1];
      assert.ok(lastUpdated, `missing lastUpdated: ${project}`);
      assert.ok(Date.parse(lastUpdated) >= cutoff, `stale project: ${project}`);
    }
  }
});
