import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOGO, buscar, filtrar, resumo, validar } from "../src/catalogo.ts";

test("catálogo tem 99 agentes, 800–898 sem buracos", () => {
  assert.equal(CATALOGO.length, 99);
  assert.equal(CATALOGO[0].numero, 800);
  assert.equal(CATALOGO[0].nome, "Estúdio de Imagens");
  assert.equal(CATALOGO[98].numero, 898);
  assert.equal(CATALOGO[98].nome, "Curadoria de Exposições");
  assert.deepEqual(validar(), []);
});

test("portas, comandos e linguagens conferidas", () => {
  for (const a of CATALOGO) {
    assert.equal(a.porta, a.numero * 10);
    assert.equal(a.comando, `./bin/ara${a.numero} demo`);
  }
  assert.equal(CATALOGO.find((a) => a.numero === 898)?.linguagem, "Go");
  assert.equal(CATALOGO.find((a) => a.numero === 829)?.nome, "Central Criativa");
});

test("busca ignora acento e caixa", () => {
  assert.ok(buscar("musica").some((a) => a.numero === 803));
  assert.ok(buscar("FOTO").length >= 3);
  assert.deepEqual(buscar("898").map((a) => a.numero), [898]);
  assert.equal(buscar("").length, 99);
  assert.equal(buscar("xyzzy-inexistente").length, 0);
});

test("filtros e resumo fecham a conta", () => {
  const r = resumo();
  assert.equal(r.total, 99);
  assert.equal(Object.values(r.porCategoria).reduce((s, n) => s + n, 0), 99);
  assert.equal(Object.values(r.porLinguagem).reduce((s, n) => s + n, 0), 99);
  assert.equal(filtrar(undefined, "Go").length, r.porLinguagem["Go"]);
  assert.ok(filtrar("Papel, cidade e galeria").every((a) => a.numero >= 890));
});
