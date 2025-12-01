import assert from "node:assert";
import { test } from "node:test";
import mermaid from "../src/main.ts";

test("render returns the svg from mermaid", async () => {
  mermaid.initialize({ startOnLoad: false });
  const { svg } = await mermaid.render("mermaid", "graph TD; A-->B;");
  assert.match(svg, /<svg/);
  assert.match(svg, /<\/svg/);
  assert.match(svg, /mermaid-[0-9a-fA-F-]+/);
});
