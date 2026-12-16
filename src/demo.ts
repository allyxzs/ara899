import { CATALOGO, buscar, resumo, validar, linhaAgente } from "./catalogo.ts";

/** Varredura determinística do catálogo inteiro (offline, dados fixos). */
export function demoTexto(): string {
  const r = resumo();
  const problemas = validar();
  const linhas: string[] = [
    "Central Suprema Criativa — varredura do catálogo 8xx (referência 2026-12-16)",
    `Agentes: ${r.total} (${r.faixa}) · portas ${r.portas} · categorias: ${r.categorias.length}`,
    "Por linguagem: " +
      Object.entries(r.porLinguagem).map(([l, n]) => `${l} ${n}`).join(" · "),
    "Por categoria:",
    ...Object.entries(r.porCategoria).map(([c, n]) => ` - ${c}: ${n}`),
    "",
    "Primeira e última luz do painel:",
    " " + linhaAgente(CATALOGO[0]),
    " " + linhaAgente(CATALOGO[CATALOGO.length - 1]),
    "",
    `Busca de exemplo "foto" (nome ou categoria): ${buscar("foto").length} agentes (${buscar("foto").map((a) => a.numero).join(", ")})`,
    `Busca de exemplo "musica generativa" (sem acento): ${buscar("musica generativa").length} agente (${buscar("musica generativa").map((a) => a.numero).join(", ")})`,
    problemas.length === 0
      ? "Catálogo íntegro: sem buracos, sem duplicados, portas e comandos conferidos."
      : "Problemas: " + problemas.join("; "),
  ];
  return linhas.join("\n") + "\n";
}
