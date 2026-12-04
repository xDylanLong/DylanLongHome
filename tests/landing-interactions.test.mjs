import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("loads ocean audio only after an explicit action", async () => {
  await access(new URL("public/ocean-bgm.mp3", root));
  const source = await readFile(new URL("app/components/ocean-audio.tsx", root), "utf8");
  assert.match(source, /loop preload="none"/);
  assert.match(source, /onClick=\{toggleAudio\}/);
  assert.match(source, /aria-pressed=\{playing\}/);
  assert.doesNotMatch(source, /autoplay|pointerdown|keydown/i);
});

test("limits the optional surf cursor to the artwork and honors reduced motion", async () => {
  const [source, styles] = await Promise.all([
    readFile(new URL("app/components/surf-cursor.tsx", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);
  assert.match(source, /SURFBOARD_HOTSPOT/);
  assert.match(source, /closest\("\.hero-image-frame"\)/);
  assert.match(styles, /@media \(pointer: fine\) and \(prefers-reduced-motion: no-preference\)/);
  assert.match(styles, /\.hero-image-frame:hover \{ cursor: none; \}/);
  assert.doesNotMatch(styles, /body[^{}]*\{\s*cursor: none/);
});
