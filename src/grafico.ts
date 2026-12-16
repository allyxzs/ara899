import { CATALOGO, resumo } from "./catalogo.ts";

const COR: Record<string, string> = {
  Go: "#e8b34b",
  TypeScript: "#5aa9c9",
  Python: "#8fbf6f",
  Rust: "#d97b5f",
};

const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Painel sinóptico em SVG: grade de 99 luzes, uma por agente 800–898.
 *  Determinístico byte a byte. */
export function graficoSVG(): string {
  const r = resumo();
  const colunas = 11;
  const celula = 76;
  const x0 = 48;
  const y0 = 150;
  const largura = x0 * 2 + colunas * celula;
  const linhas = Math.ceil(CATALOGO.length / colunas);
  const altura = y0 + linhas * celula + 96;
  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">`,
    `<rect width="${largura}" height="${altura}" fill="#23201d"/>`,
    `<text x="${x0}" y="58" font-family="Georgia,serif" font-size="34" fill="#f3e9d2">Central Suprema Criativa</text>`,
    `<text x="${x0}" y="90" font-family="monospace" font-size="15" fill="#b8ab8d">painel sinóptico da família 8xx · ${r.total} agentes (${r.faixa}) · portas ${r.portas}</text>`,
  ];
  CATALOGO.forEach((a, i) => {
    const cx = x0 + (i % colunas) * celula + celula / 2;
    const cy = y0 + Math.floor(i / colunas) * celula + celula / 2;
    partes.push(
      `<circle cx="${cx}" cy="${cy}" r="27" fill="${COR[a.linguagem]}" fill-opacity="0.22" stroke="${COR[a.linguagem]}" stroke-width="2"/>`,
      `<circle cx="${cx}" cy="${cy - 8}" r="7" fill="${COR[a.linguagem]}"/>`,
      `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="monospace" font-size="15" fill="#f3e9d2">${a.numero}</text>`,
      `<title>${a.numero} ${esc(a.nome)} · ${esc(a.categoria)} · ${a.linguagem} · porta ${a.porta}</title>`,
    );
  });
  const yLegenda = y0 + linhas * celula + 44;
  Object.entries(r.porLinguagem).forEach(([linguagem, n], i) => {
    const x = x0 + i * 220;
    partes.push(
      `<circle cx="${x + 8}" cy="${yLegenda - 5}" r="8" fill="${COR[linguagem]}"/>`,
      `<text x="${x + 26}" y="${yLegenda}" font-family="monospace" font-size="15" fill="#f3e9d2">${linguagem}: ${n}</text>`,
    );
  });
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
