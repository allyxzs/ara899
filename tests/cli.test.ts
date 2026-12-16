import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const raiz = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const rodar = (...args: string[]): string =>
  execFileSync(path.join(raiz, "bin", "ara899"), args, { encoding: "utf8" });

test("CLI: versão, demo, buscar e catálogo", () => {
  assert.match(rodar("--version"), /ara899 1\.0\.0/);
  assert.match(rodar("demo"), /Central Suprema Criativa/);
  assert.match(rodar("buscar", "curadoria"), /898 Curadoria de Exposições/);
  assert.match(rodar("catalogo", "--linguagem", "Rust"), /Total: \d+ de 99/);
});
