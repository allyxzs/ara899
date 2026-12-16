import { createServer, type Server } from "node:http";
import { buscar, filtrar, resumo } from "./catalogo.ts";
import { PAGINA } from "./pagina.ts";

function json(res: import("node:http").ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1:8990");
    if (url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else if (url.pathname === "/api/health") {
      json(res, 200, { ok: true, agente: "ara899", porta: 8990 });
    } else if (url.pathname === "/api/demo") {
      json(res, 200, { resumo: resumo(), total: resumo().total });
    } else if (url.pathname === "/api/catalogo" && req.method === "GET") {
      const termo = url.searchParams.get("termo") ?? "";
      const categoria = url.searchParams.get("categoria") ?? undefined;
      const linguagem = url.searchParams.get("linguagem") ?? undefined;
      let agentes = termo ? buscar(termo) : filtrar(categoria, linguagem);
      if (termo && (categoria || linguagem)) {
        const ids = new Set(filtrar(categoria, linguagem).map((a) => a.numero));
        agentes = agentes.filter((a) => ids.has(a.numero));
      }
      json(res, 200, { total: agentes.length, agentes });
    } else if (url.pathname === "/api/buscar" && req.method === "POST") {
      let corpo = "";
      req.on("data", (parte) => {
        corpo += parte;
        if (corpo.length > 1_000_000) req.destroy();
      });
      req.on("end", () => {
        try {
          const { termo } = JSON.parse(corpo || "{}") as { termo?: string };
          const agentes = buscar(String(termo ?? ""));
          json(res, 200, { total: agentes.length, agentes });
        } catch {
          json(res, 400, { erro: "JSON inválido" });
        }
      });
    } else {
      json(res, 404, { erro: "rota não encontrada" });
    }
  });
}

export function servir(): void {
  criarServidor().listen(8990, "127.0.0.1", () => {
    console.log("ARA 899 — Central Suprema Criativa em http://127.0.0.1:8990 (Ctrl+C para sair)");
  });
}
