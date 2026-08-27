import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("ships a local looping BGM asset and starts it from the landing audio control", async () => {
  await assert.doesNotReject(access(new URL("public/ocean-bgm.mp3", root)));
  const source = await readFile(new URL("app/components/ocean-audio.tsx", root), "utf8");
  assert.match(source, /audioRef/);
  assert.match(source, /autoplay/i);
  assert.match(source, /ocean-bgm\.mp3/);
  assert.doesNotMatch(source, /copy\.label/);
  assert.match(source, /className="audio-state"/);
});

test("anchors the surfboard cursor at its pointed nose", async () => {
  const [source, styles] = await Promise.all([
    readFile(new URL("app/components/surf-cursor.tsx", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);
  assert.match(source, /SURFBOARD_HOTSPOT/);
  assert.match(source, /translate3d\(\$\{event\.clientX - SURFBOARD_HOTSPOT\.x\}/);
  assert.match(styles, /\.surf-cursor img[^{]*\{[^}]*height: 16px/);
  assert.match(styles, /\.surf-cursor img[^{]*\{[^}]*width: 48px/);
  assert.match(styles, /transform: rotate\(60deg\)/);
});

test("uses a square audio control with a non-animated hover state", async () => {
  const styles = await readFile(new URL("app/globals.css", root), "utf8");
  assert.match(styles, /\.audio-control[^{]*\{[^}]*height: 34px/);
  assert.match(styles, /\.audio-control[^{]*\{[^}]*width: 34px/);
  assert.match(styles, /\.audio-control:hover \.audio-wave[^}]*opacity: 0/);
  assert.match(styles, /\.audio-control:hover \.audio-state[^}]*opacity: 1/);
  assert.match(styles, /\.audio-control:hover \.audio-wave i[^}]*animation-play-state: paused/);
});

test("keeps the surfboard cursor over the audio button", async () => {
  const styles = await readFile(new URL("app/globals.css", root), "utf8");
  assert.doesNotMatch(styles, /\.site-frame:has\(\.audio-control:hover\) \.surf-cursor[^}]*opacity: 0/);
  assert.doesNotMatch(styles, /\.site-frame:has\(\.audio-control:hover\) \.audio-control[^}]*cursor: pointer/);
});

test("keeps the surfboard cursor in reduced-motion and disabled states", async () => {
  const styles = await readFile(new URL("app/globals.css", root), "utf8");
  assert.match(styles, /@media \(pointer: fine\) \{ body, body \* \{ cursor: none; \} button:disabled \{ cursor: none; \} \.surf-cursor \{ display: block; \} \}/);
  assert.doesNotMatch(styles, /@media \(prefers-reduced-motion: reduce\)[^}]*body \{ cursor: auto;/);
  assert.match(styles, /@media \(pointer: coarse\)[^}]*body \{ cursor: auto;/);
  assert.match(styles, /button:disabled[^}]*cursor: none/);
});

test("anchors the surf cursor click feedback at the pointer hotspot", async () => {
  const styles = await readFile(new URL("app/globals.css", root), "utf8");
  assert.match(styles, /\.surf-cursor::after[^{]*\{[^}]*left: 2px/);
  assert.match(styles, /\.surf-cursor::after[^{]*\{[^}]*top: 8px/);
  assert.match(styles, /\.surf-cursor\.is-clicking::after[^}]*animation: surf-cursor-click/);
  assert.match(styles, /\.surf-cursor-board[^\{]*\{[^}]*transform-origin: 24\.5px 48px/);
  assert.match(styles, /\.surf-cursor\.is-clicking \.surf-cursor-board[^}]*animation: surf-cursor-wiggle/);
  assert.doesNotMatch(styles, /surf-cursor-head/);
});

test("prevents native image dragging from interrupting the surfboard cursor", async () => {
  const styles = await readFile(new URL("app/globals.css", root), "utf8");
  assert.match(styles, /img \{[^}]*-webkit-user-drag: none;[^}]*user-select: none;/);
});
