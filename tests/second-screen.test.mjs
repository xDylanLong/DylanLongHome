import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("second screen presents Dylan and SnapSnap as two side-by-side introductions", async () => {
  const [page, data, styles] = await Promise.all([
    readFile(new URL("app/page.tsx", root), "utf8"),
    readFile(new URL("app/site-data.ts", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.match(page, /story-section/);
  assert.match(page, /story-panel-personal/);
  assert.match(page, /story-panel-company/);
  assert.match(page, /aria-label=\{language === "zh" \? "Dylan Long 与 SnapSnap" : "Dylan Long and SnapSnap"\}/);
  assert.doesNotMatch(page, /story-brand-lockup/);
  assert.match(page, /personal-name/);
  assert.doesNotMatch(page, /company-heading/);
  assert.doesNotMatch(page, /story-brand-mission/);
  assert.match(page, /experience-grid/);
  assert.match(page, /company-path/);
  assert.match(page, /dylanlong-standing-board\.png/);
  assert.match(page, /dylanlong-standing-beach\.png/);
  assert.match(page, /dylanlong-standing-workspace\.png/);
  assert.match(data, /7 years of AI experience/);
  assert.match(page, /DylanLong/);
  assert.match(data, /from 0 to 1/);
  assert.match(data, /从 0 到 1/);
  assert.doesNotMatch(styles, /\.story-brand-lockup/);
  assert.match(styles, /\.personal-name/);
  assert.match(data, /让 AI 真正提效/);
  assert.match(styles, /\.story-section[^}]*grid-template-columns/);
  assert.match(styles, /\.company-path/);
});
