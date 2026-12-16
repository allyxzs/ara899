import { writeFileSync } from "node:fs";
import { CATALOGO, buscar, filtrar, linhaAgente } from "./catalogo.ts";
import { demoTexto } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

const VERSAO = "1.0.0";
const args = process.argv.slice(2);
const comando = args[0] ?? "ajuda";

function uso(): void {
  console.log(`ARA 899 — Central Suprema Criativa (local e privado)

Uso:
  ara899 demo                        varredura do catálogo 800–898
  ara899 catalogo [--categoria X] [--linguagem Y]
  ara899 buscar <termo>              busca por nome, número, categoria…
  ara899 grafico [saida.svg]         painel de luzes em SVG (padrão: stdout)
  ara899 serve                       ateliê central em 127.0.0.1:8990
  ara899 --version                   versão`);
}

switch (comando) {
  case "--version":
  case "version":
    console.log("ara899 " + VERSAO);
    break;
  case "demo":
    process.stdout.write(demoTexto());
    break;
  case "catalogo": {
    const valor = (flag: string): string | undefined => {
      const i = args.indexOf(flag);
      return i >= 0 ? args[i + 1] : undefined;
    };
    const agentes = filtrar(valor("--categoria"), valor("--linguagem"));
    for (const a of agentes) console.log(linhaAgente(a));
    console.log(`Total: ${agentes.length} de ${CATALOGO.length} agentes`);
    break;
  }
  case "buscar": {
    const termo = args.slice(1).join(" ");
    if (!termo) {
      console.error("uso: ara899 buscar <termo>");
      process.exit(1);
    }
    const agentes = buscar(termo);
    for (const a of agentes) console.log(linhaAgente(a));
    console.log(`Total: ${agentes.length} agentes para "${termo}"`);
    break;
  }
  case "grafico":
    if (args[1]) writeFileSync(args[1], graficoSVG());
    else process.stdout.write(graficoSVG());
    break;
  case "serve":
    servir();
    break;
  default:
    uso();
    if (comando !== "ajuda" && comando !== "--help") process.exit(1);
}
