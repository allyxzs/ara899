<p align="center">
  <img src="assets/logo.svg" width="170" alt="Grade de luzes coloridas do painel sinóptico, com a luz 899 acesa no centro">
</p>

<h1 align="center">ARA 899 — Central Suprema Criativa</h1>

<p align="center"><em>Noventa e nove luzes acesas — e nenhuma sai da sua máquina.</em></p>

<p align="center">
  <img src="assets/demo.gif" width="820" alt="Painel sinóptico acendendo as luzes dos agentes 800 a 898 em sequência">
</p>

<p align="center">
  <img src="assets/print.png" width="820" alt="Ateliê central com a grade de 99 luzes numeradas, coloridas por linguagem">
</p>

A **Central Suprema Criativa** é o hub final da família **8xx Criação &
Mídia**: o catálogo completo dos agentes **800–898** (99 agentes) com
nome, categoria, linguagem, porta e comando de cada um — buscável sem
acento, filtrável por categoria e linguagem, e conferido contra buracos
e duplicados. Tudo local e privado, só com a biblioteca padrão do
Node/TypeScript, sem dependência, sem nuvem, sem conta, sem telemetria.

Os nomes 800–829 foram conferidos nos README de cada agente; os de
830–898 seguem as definições da Edith. A Central Criativa (829) foi o
saguão da primeira leva; esta é a central suprema que fecha a família.

## A varredura de demonstração

`./bin/ara899 demo` varre o catálogo inteiro (referência fixa
2026-12-16, offline e determinística). Saída real, sempre a mesma:

```text
Central Suprema Criativa — varredura do catálogo 8xx (referência 2026-12-16)
Agentes: 99 (800–898) · portas 8000–8980 · categorias: 10
Por linguagem: Go 26 · TypeScript 25 · Python 24 · Rust 24
Por categoria:
 - Primeiros estúdios: 10
 - Tela, página e persona: 10
 - Espaço, cena e central: 10
 - Imagem impressa e movimento curto: 10
 - Animação, vídeo e foto: 10
 - Retrato, cena e corpo: 10
 - Identidade, som e objetos: 10
 - Música, palco e histórias: 10
 - Jogos, imersão e matéria: 10
 - Papel, cidade e galeria: 9

Primeira e última luz do painel:
 800 Estúdio de Imagens · Primeiros estúdios · Go · 127.0.0.1:8000 · ./bin/ara800 demo
 898 Curadoria de Exposições · Papel, cidade e galeria · Go · 127.0.0.1:8980 · ./bin/ara898 demo

Busca de exemplo "foto" (nome ou categoria): 12 agentes (809, 840, 841, 842, 843, 844, 845, 846, 847, 848, 849, 850)
Busca de exemplo "musica generativa" (sem acento): 1 agente (803)
Catálogo íntegro: sem buracos, sem duplicados, portas e comandos conferidos.
```

<p align="center">
  <img src="assets/grafico.svg" width="820" alt="Painel sinóptico SVG gerado pelo próprio código: 99 luzes numeradas por linguagem">
</p>

## Como rodar

Requer Node 22+ (type stripping nativo, sem build):

```sh
./bin/ara899 demo                          # varredura do catálogo
./bin/ara899 catalogo                      # os 99 agentes, um por linha
./bin/ara899 catalogo --linguagem Go       # filtra por linguagem
./bin/ara899 catalogo --categoria "Papel, cidade e galeria"
./bin/ara899 buscar curadoria              # busca sem acento/caixa
./bin/ara899 grafico assets/grafico.svg    # painel de luzes em SVG
./bin/ara899 serve                         # ateliê central interativo
```

O ateliê central abre em <http://127.0.0.1:8990>: parede escura com a
grade de 99 luzes coloridas por linguagem (Go âmbar, TypeScript azul,
Python verde, Rust terracota), busca e filtros ao vivo e a ficha do
agente ao clicar numa luz — nome, categoria, endereço e comando prontos
para copiar.

## API local (JSON)

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara899","porta":8990}` |
| `GET /api/demo` | resumo do catálogo (totais, categorias, linguagens) |
| `GET /api/catalogo?termo=&categoria=&linguagem=` | agentes filtrados |
| `POST /api/buscar` | busca por `{"termo":"..."}` |

## O catálogo 800–898

### Primeiros estúdios (800–809)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 800 | Estúdio de Imagens | Go | `127.0.0.1:8000` |
| 801 | Estúdio de Vídeo | TypeScript | `127.0.0.1:8010` |
| 802 | Áudio & Voz | Python | `127.0.0.1:8020` |
| 803 | Música Generativa | Rust | `127.0.0.1:8030` |
| 804 | Design de Marcas | Go | `127.0.0.1:8040` |
| 805 | Pixel Art | TypeScript | `127.0.0.1:8050` |
| 806 | Animação | Python | `127.0.0.1:8060` |
| 807 | Roteiros | Rust | `127.0.0.1:8070` |
| 808 | Podcasts | Go | `127.0.0.1:8080` |
| 809 | Fotografia | TypeScript | `127.0.0.1:8090` |

### Tela, página e persona (810–819)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 810 | Edição de Vídeo | Python | `127.0.0.1:8100` |
| 811 | Modelagem 3D | Rust | `127.0.0.1:8110` |
| 812 | Game Design | Go | `127.0.0.1:8120` |
| 813 | Quadrinhos | TypeScript | `127.0.0.1:8130` |
| 814 | Tipografia Criativa | Python | `127.0.0.1:8140` |
| 815 | Apresentações | Rust | `127.0.0.1:8150` |
| 816 | Social Criativo | Go | `127.0.0.1:8160` |
| 817 | Avatares | TypeScript | `127.0.0.1:8170` |
| 818 | Mundos Virtuais | Python | `127.0.0.1:8180` |
| 819 | Moda | Rust | `127.0.0.1:8190` |

### Espaço, cena e central (820–829)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 820 | Arquitetura Conceitual | Go | `127.0.0.1:8200` |
| 821 | Storyboards | TypeScript | `127.0.0.1:8210` |
| 822 | Dublagem | Python | `127.0.0.1:8220` |
| 823 | Trilha Sonora | Rust | `127.0.0.1:8230` |
| 824 | Humor & Memes | Go | `127.0.0.1:8240` |
| 825 | Poesia | TypeScript | `127.0.0.1:8250` |
| 826 | Teatro | Python | `127.0.0.1:8260` |
| 827 | Coreografia | Rust | `127.0.0.1:8270` |
| 828 | Arte Generativa | Go | `127.0.0.1:8280` |
| 829 | Central Criativa | TypeScript | `127.0.0.1:8290` |

### Imagem impressa e movimento curto (830–839)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 830 | Ilustração Editorial | Python | `127.0.0.1:8300` |
| 831 | Capas de Livros | Rust | `127.0.0.1:8310` |
| 832 | Capas de Álbuns | Go | `127.0.0.1:8320` |
| 833 | Cartazes & Lambe-lambes | TypeScript | `127.0.0.1:8330` |
| 834 | Infográficos | Python | `127.0.0.1:8340` |
| 835 | Mapas Ilustrados | Rust | `127.0.0.1:8350` |
| 836 | Ícones & Pictogramas | Go | `127.0.0.1:8360` |
| 837 | Emojis & Stickers | TypeScript | `127.0.0.1:8370` |
| 838 | GIFs Animados | Python | `127.0.0.1:8380` |
| 839 | Cinemagraphs | Rust | `127.0.0.1:8390` |

### Animação, vídeo e foto (840–849)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 840 | Stop Motion | Go | `127.0.0.1:8400` |
| 841 | Marionetes Digitais | TypeScript | `127.0.0.1:8410` |
| 842 | VTuber Studio | Python | `127.0.0.1:8420` |
| 843 | Motion Graphics | Rust | `127.0.0.1:8430` |
| 844 | Vinhetas & Aberturas | Go | `127.0.0.1:8440` |
| 845 | Letreiros de Vídeo | TypeScript | `127.0.0.1:8450` |
| 846 | Legendas Criativas | Python | `127.0.0.1:8460` |
| 847 | Color Grading | Rust | `127.0.0.1:8470` |
| 848 | Restauração de Fotos | Go | `127.0.0.1:8480` |
| 849 | Colorização Histórica | TypeScript | `127.0.0.1:8490` |

### Retrato, cena e corpo (850–859)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 850 | Fotojornalismo Assistido | Go | `127.0.0.1:8500` |
| 851 | Retrato Artístico | TypeScript | `127.0.0.1:8510` |
| 852 | Paisagem Generativa | Python | `127.0.0.1:8520` |
| 853 | Cenografia | Rust | `127.0.0.1:8530` |
| 854 | Figurino | Go | `127.0.0.1:8540` |
| 855 | Maquiagem & Caracterização | TypeScript | `127.0.0.1:8550` |
| 856 | Tatuagem Design | Python | `127.0.0.1:8560` |
| 857 | Joalheria Design | Rust | `127.0.0.1:8570` |
| 858 | Mobiliário Design | Go | `127.0.0.1:8580` |
| 859 | Embalagens | TypeScript | `127.0.0.1:8590` |

### Identidade, som e objetos (860–869)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 860 | Rótulos & Etiquetas | Python | `127.0.0.1:8600` |
| 861 | Papelaria Criativa | Rust | `127.0.0.1:8610` |
| 862 | Identidade de Eventos | Go | `127.0.0.1:8620` |
| 863 | Branding Sonoro | TypeScript | `127.0.0.1:8630` |
| 864 | Jingles | Python | `127.0.0.1:8640` |
| 865 | Sound Design | Rust | `127.0.0.1:8650` |
| 866 | Foley Studio | Go | `127.0.0.1:8660` |
| 867 | Mixagem & Masterização | TypeScript | `127.0.0.1:8670` |
| 868 | Karaokê Studio | Python | `127.0.0.1:8680` |
| 869 | Samples & Loops | Rust | `127.0.0.1:8690` |

### Música, palco e histórias (870–879)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 870 | Beatmaking | Go | `127.0.0.1:8700` |
| 871 | DJ Assistente | TypeScript | `127.0.0.1:8710` |
| 872 | Partituras Vivas | Python | `127.0.0.1:8720` |
| 873 | Ópera & Musical | Rust | `127.0.0.1:8730` |
| 874 | Stand-up Comedy | Go | `127.0.0.1:8740` |
| 875 | Narrativa Interativa | TypeScript | `127.0.0.1:8750` |
| 876 | Visual Novels | Python | `127.0.0.1:8760` |
| 877 | RPG de Mesa | Rust | `127.0.0.1:8770` |
| 878 | Cartas Colecionáveis | Go | `127.0.0.1:8780` |
| 879 | Board Games Design | TypeScript | `127.0.0.1:8790` |

### Jogos, imersão e matéria (880–889)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 880 | Escape Rooms | Python | `127.0.0.1:8800` |
| 881 | Caça ao Tesouro | Rust | `127.0.0.1:8810` |
| 882 | Realidade Aumentada Criativa | Go | `127.0.0.1:8820` |
| 883 | Realidade Virtual Criativa | TypeScript | `127.0.0.1:8830` |
| 884 | Hologramas | Python | `127.0.0.1:8840` |
| 885 | Projeção Mapeada | Rust | `127.0.0.1:8850` |
| 886 | Iluminação Cênica | Go | `127.0.0.1:8860` |
| 887 | Escultura Digital | TypeScript | `127.0.0.1:8870` |
| 888 | Cerâmica & Artesanato | Python | `127.0.0.1:8880` |
| 889 | Bordado & Têxtil | Rust | `127.0.0.1:8890` |

### Papel, cidade e galeria (890–898)

| Nº | Agente | Linguagem | Endereço |
|---|---|---|---|
| 890 | Origami & Papercraft | Go | `127.0.0.1:8900` |
| 891 | Caligrafia | TypeScript | `127.0.0.1:8910` |
| 892 | Graffiti & Muralismo | Python | `127.0.0.1:8920` |
| 893 | Arte Urbana | Rust | `127.0.0.1:8930` |
| 894 | Land Art | Go | `127.0.0.1:8940` |
| 895 | Bioarte | TypeScript | `127.0.0.1:8950` |
| 896 | Arte Sonora | Python | `127.0.0.1:8960` |
| 897 | Performance Art | Rust | `127.0.0.1:8970` |
| 898 | Curadoria de Exposições | Go | `127.0.0.1:8980` |

## Testes

```sh
make check   # testes + gráfico com diff + demo + busca
```

9 testes cobrem o catálogo (99 agentes sem buracos, portas, comandos e
linguagens conferidas), busca sem acento, filtros e resumo, demo e
gráfico determinísticos, servidor (health, demo, página, catálogo
filtrado, busca POST) e a CLI.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:8990`,
nada sai da máquina, sem CDN, sem telemetria, sem conta. O catálogo é
uma lista fixa dentro do código — a central só acende as luzes.

## Licença

MIT © 2026 allyxzs. Veja `LICENSE`.
