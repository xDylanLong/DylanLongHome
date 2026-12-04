import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("new product links and local brand marks match their sites", async () => {
  const source = await readFile(new URL("app/site-data.ts", root), "utf8");
  for (const id of ["launchry", "loretry", "scenry"]) {
    const project = source.split("\n").find(line => line.includes(`id: "${id}"`));
    assert.ok(project?.includes(`href: "https://${id}.dev/"`), id);
    assert.ok(project?.includes(`image: "/project-media/${id}-logo.svg"`), id);
    await access(new URL(`public/project-media/${id}-logo.svg`, root));
  }
});

test("every linked project has local media and a unique identifier", async () => {
  const source = await readFile(new URL("app/site-data.ts", root), "utf8");
  const ids = [...source.matchAll(/\{ id: "([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, image] of source.matchAll(/image: "(\/[^"]+)"/g)) {
    await access(new URL(`public${image}`, root));
  }
});
