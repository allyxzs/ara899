import { test } from "node:test";
import assert from "node:assert/strict";
import { demoTexto } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo é determinística e varre o catálogo", () => {
  assert.equal(demoTexto(), demoTexto());
  assert.match(demoTexto(), /Agentes: 99 \(800–898\)/);
  assert.match(demoTexto(), /Catálogo íntegro/);
});

test("gráfico é determinístico com as 99 luzes", () => {
  const svg = graficoSVG();
  assert.equal(svg, graficoSVG());
  assert.match(svg, /Central Suprema Criativa/);
  assert.equal((svg.match(/<title>/g) ?? []).length, 99);
  assert.match(svg, />800</);
  assert.match(svg, />898</);
});
