import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  if (typeof endereco === "object" && endereco) base = `http://127.0.0.1:${endereco.port}`;
});
after(() => servidor.close());

test("health e demo", async () => {
  const health = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(health, { ok: true, agente: "ara899", porta: 8990 });
  const demo = await (await fetch(base + "/api/demo")).json();
  assert.equal(demo.total, 99);
});

test("página, catálogo filtrado e busca POST", async () => {
  const pagina = await (await fetch(base + "/")).text();
  assert.match(pagina, /Central Suprema Criativa/);
  const catalogo = await (await fetch(base + "/api/catalogo?linguagem=Go")).json();
  assert.ok(catalogo.total > 0);
  assert.ok(catalogo.agentes.every((a: { linguagem: string }) => a.linguagem === "Go"));
  const busca = await (
    await fetch(base + "/api/buscar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ termo: "curadoria" }),
    })
  ).json();
  assert.deepEqual(busca.agentes.map((a: { numero: number }) => a.numero), [898]);
  const quebrada = await fetch(base + "/api/buscar", { method: "POST", body: "{quebrado" });
  assert.equal(quebrada.status, 400);
});
