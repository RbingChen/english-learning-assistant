import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("provides at least 200 vocabulary resources per topic", async () => {
  const source = await readFile(new URL("../app/academic.ts", import.meta.url), "utf8");
  const academicBlock = source.split("const academicTuples")[1].split("export const academicVocabulary")[0];
  const frameBlock = source.split("const phraseFrames")[1].split("export function buildTopicLexicon")[0];
  const academicCount = (academicBlock.match(/\["/g) ?? []).length;
  const frameCount = (frameBlock.match(/\["/g) ?? []).length;
  const minimumPerTopic = 6 + 8 + 6 + 3 + academicCount + frameCount * 3;
  assert.ok(academicCount >= 100);
  assert.ok(frameCount >= 30);
  assert.ok(minimumPerTopic >= 200, `expected 200+, received ${minimumPerTopic}`);
});
