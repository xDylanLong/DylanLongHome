import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("introduces Dylan and SnapSnap and preserves the home artwork", async () => {
  const [page, data, styles] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/site-data.ts", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.match(page, /story-section/);
  assert.match(page, /story-panel-personal/);
  assert.match(page, /story-panel-company/);
  assert.match(page, /aria-label=\{copy.storyLabel\}/);
  assert.doesNotMatch(page, /story-brand-lockup/);
  assert.match(page, /personal-name/);
  assert.doesNotMatch(page, /company-heading/);
  assert.doesNotMatch(page, /story-brand-mission/);
  assert.match(page, /experience-grid/);
  assert.match(page, /company-path/);
  assert.match(page, /\/dylan-ip\/prototype-wall\.webp/);
  assert.match(page, /\/dylan-ip\/camera-bench\.webp/);
  assert.match(page, /\/dylan-ip\/creator-desk\.webp/);
  assert.match(data, /7 years in AI/);
  assert.match(page, /Dylan Long/);
  assert.doesNotMatch(styles, /\.story-brand-lockup/);
  assert.match(styles, /\.personal-name/);
  assert.match(styles, /\.story-section[^}]*grid-template-columns/);
  assert.match(styles, /\.company-path/);
});
