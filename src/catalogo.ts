// Catálogo supremo da família 8xx Criação & Mídia: 800–898.
// Nomes 800–829 conferidos nos README de cada agente; 830–898 nas
// definições da Edith (nome e linguagem). Porta NNN0.

export interface Agente {
  numero: number;
  nome: string;
  categoria: string;
  linguagem: string;
  porta: number;
  comando: string;
}

export const CATALOGO: Agente[] = [
  {"numero": 800, "nome": "Estúdio de Imagens", "categoria": "Primeiros estúdios", "linguagem": "Go", "porta": 8000, "comando": "./bin/ara800 demo"},
  {"numero": 801, "nome": "Estúdio de Vídeo", "categoria": "Primeiros estúdios", "linguagem": "TypeScript", "porta": 8010, "comando": "./bin/ara801 demo"},
  {"numero": 802, "nome": "Áudio & Voz", "categoria": "Primeiros estúdios", "linguagem": "Python", "porta": 8020, "comando": "./bin/ara802 demo"},
  {"numero": 803, "nome": "Música Generativa", "categoria": "Primeiros estúdios", "linguagem": "Rust", "porta": 8030, "comando": "./bin/ara803 demo"},
  {"numero": 804, "nome": "Design de Marcas", "categoria": "Primeiros estúdios", "linguagem": "Go", "porta": 8040, "comando": "./bin/ara804 demo"},
  {"numero": 805, "nome": "Pixel Art", "categoria": "Primeiros estúdios", "linguagem": "TypeScript", "porta": 8050, "comando": "./bin/ara805 demo"},
  {"numero": 806, "nome": "Animação", "categoria": "Primeiros estúdios", "linguagem": "Python", "porta": 8060, "comando": "./bin/ara806 demo"},
  {"numero": 807, "nome": "Roteiros", "categoria": "Primeiros estúdios", "linguagem": "Rust", "porta": 8070, "comando": "./bin/ara807 demo"},
  {"numero": 808, "nome": "Podcasts", "categoria": "Primeiros estúdios", "linguagem": "Go", "porta": 8080, "comando": "./bin/ara808 demo"},
  {"numero": 809, "nome": "Fotografia", "categoria": "Primeiros estúdios", "linguagem": "TypeScript", "porta": 8090, "comando": "./bin/ara809 demo"},
  {"numero": 810, "nome": "Edição de Vídeo", "categoria": "Tela, página e persona", "linguagem": "Python", "porta": 8100, "comando": "./bin/ara810 demo"},
  {"numero": 811, "nome": "Modelagem 3D", "categoria": "Tela, página e persona", "linguagem": "Rust", "porta": 8110, "comando": "./bin/ara811 demo"},
  {"numero": 812, "nome": "Game Design", "categoria": "Tela, página e persona", "linguagem": "Go", "porta": 8120, "comando": "./bin/ara812 demo"},
  {"numero": 813, "nome": "Quadrinhos", "categoria": "Tela, página e persona", "linguagem": "TypeScript", "porta": 8130, "comando": "./bin/ara813 demo"},
  {"numero": 814, "nome": "Tipografia Criativa", "categoria": "Tela, página e persona", "linguagem": "Python", "porta": 8140, "comando": "./bin/ara814 demo"},
  {"numero": 815, "nome": "Apresentações", "categoria": "Tela, página e persona", "linguagem": "Rust", "porta": 8150, "comando": "./bin/ara815 demo"},
  {"numero": 816, "nome": "Social Criativo", "categoria": "Tela, página e persona", "linguagem": "Go", "porta": 8160, "comando": "./bin/ara816 demo"},
  {"numero": 817, "nome": "Avatares", "categoria": "Tela, página e persona", "linguagem": "TypeScript", "porta": 8170, "comando": "./bin/ara817 demo"},
  {"numero": 818, "nome": "Mundos Virtuais", "categoria": "Tela, página e persona", "linguagem": "Python", "porta": 8180, "comando": "./bin/ara818 demo"},
  {"numero": 819, "nome": "Moda", "categoria": "Tela, página e persona", "linguagem": "Rust", "porta": 8190, "comando": "./bin/ara819 demo"},
  {"numero": 820, "nome": "Arquitetura Conceitual", "categoria": "Espaço, cena e central", "linguagem": "Go", "porta": 8200, "comando": "./bin/ara820 demo"},
  {"numero": 821, "nome": "Storyboards", "categoria": "Espaço, cena e central", "linguagem": "TypeScript", "porta": 8210, "comando": "./bin/ara821 demo"},
  {"numero": 822, "nome": "Dublagem", "categoria": "Espaço, cena e central", "linguagem": "Python", "porta": 8220, "comando": "./bin/ara822 demo"},
  {"numero": 823, "nome": "Trilha Sonora", "categoria": "Espaço, cena e central", "linguagem": "Rust", "porta": 8230, "comando": "./bin/ara823 demo"},
  {"numero": 824, "nome": "Humor & Memes", "categoria": "Espaço, cena e central", "linguagem": "Go", "porta": 8240, "comando": "./bin/ara824 demo"},
  {"numero": 825, "nome": "Poesia", "categoria": "Espaço, cena e central", "linguagem": "TypeScript", "porta": 8250, "comando": "./bin/ara825 demo"},
  {"numero": 826, "nome": "Teatro", "categoria": "Espaço, cena e central", "linguagem": "Python", "porta": 8260, "comando": "./bin/ara826 demo"},
  {"numero": 827, "nome": "Coreografia", "categoria": "Espaço, cena e central", "linguagem": "Rust", "porta": 8270, "comando": "./bin/ara827 demo"},
  {"numero": 828, "nome": "Arte Generativa", "categoria": "Espaço, cena e central", "linguagem": "Go", "porta": 8280, "comando": "./bin/ara828 demo"},
  {"numero": 829, "nome": "Central Criativa", "categoria": "Espaço, cena e central", "linguagem": "TypeScript", "porta": 8290, "comando": "./bin/ara829 demo"},
  {"numero": 830, "nome": "Ilustração Editorial", "categoria": "Imagem impressa e movimento curto", "linguagem": "Python", "porta": 8300, "comando": "./bin/ara830 demo"},
  {"numero": 831, "nome": "Capas de Livros", "categoria": "Imagem impressa e movimento curto", "linguagem": "Rust", "porta": 8310, "comando": "./bin/ara831 demo"},
  {"numero": 832, "nome": "Capas de Álbuns", "categoria": "Imagem impressa e movimento curto", "linguagem": "Go", "porta": 8320, "comando": "./bin/ara832 demo"},
  {"numero": 833, "nome": "Cartazes & Lambe-lambes", "categoria": "Imagem impressa e movimento curto", "linguagem": "TypeScript", "porta": 8330, "comando": "./bin/ara833 demo"},
  {"numero": 834, "nome": "Infográficos", "categoria": "Imagem impressa e movimento curto", "linguagem": "Python", "porta": 8340, "comando": "./bin/ara834 demo"},
  {"numero": 835, "nome": "Mapas Ilustrados", "categoria": "Imagem impressa e movimento curto", "linguagem": "Rust", "porta": 8350, "comando": "./bin/ara835 demo"},
  {"numero": 836, "nome": "Ícones & Pictogramas", "categoria": "Imagem impressa e movimento curto", "linguagem": "Go", "porta": 8360, "comando": "./bin/ara836 demo"},
  {"numero": 837, "nome": "Emojis & Stickers", "categoria": "Imagem impressa e movimento curto", "linguagem": "TypeScript", "porta": 8370, "comando": "./bin/ara837 demo"},
  {"numero": 838, "nome": "GIFs Animados", "categoria": "Imagem impressa e movimento curto", "linguagem": "Python", "porta": 8380, "comando": "./bin/ara838 demo"},
  {"numero": 839, "nome": "Cinemagraphs", "categoria": "Imagem impressa e movimento curto", "linguagem": "Rust", "porta": 8390, "comando": "./bin/ara839 demo"},
  {"numero": 840, "nome": "Stop Motion", "categoria": "Animação, vídeo e foto", "linguagem": "Go", "porta": 8400, "comando": "./bin/ara840 demo"},
  {"numero": 841, "nome": "Marionetes Digitais", "categoria": "Animação, vídeo e foto", "linguagem": "TypeScript", "porta": 8410, "comando": "./bin/ara841 demo"},
  {"numero": 842, "nome": "VTuber Studio", "categoria": "Animação, vídeo e foto", "linguagem": "Python", "porta": 8420, "comando": "./bin/ara842 demo"},
  {"numero": 843, "nome": "Motion Graphics", "categoria": "Animação, vídeo e foto", "linguagem": "Rust", "porta": 8430, "comando": "./bin/ara843 demo"},
  {"numero": 844, "nome": "Vinhetas & Aberturas", "categoria": "Animação, vídeo e foto", "linguagem": "Go", "porta": 8440, "comando": "./bin/ara844 demo"},
  {"numero": 845, "nome": "Letreiros de Vídeo", "categoria": "Animação, vídeo e foto", "linguagem": "TypeScript", "porta": 8450, "comando": "./bin/ara845 demo"},
  {"numero": 846, "nome": "Legendas Criativas", "categoria": "Animação, vídeo e foto", "linguagem": "Python", "porta": 8460, "comando": "./bin/ara846 demo"},
  {"numero": 847, "nome": "Color Grading", "categoria": "Animação, vídeo e foto", "linguagem": "Rust", "porta": 8470, "comando": "./bin/ara847 demo"},
  {"numero": 848, "nome": "Restauração de Fotos", "categoria": "Animação, vídeo e foto", "linguagem": "Go", "porta": 8480, "comando": "./bin/ara848 demo"},
  {"numero": 849, "nome": "Colorização Histórica", "categoria": "Animação, vídeo e foto", "linguagem": "TypeScript", "porta": 8490, "comando": "./bin/ara849 demo"},
  {"numero": 850, "nome": "Fotojornalismo Assistido", "categoria": "Retrato, cena e corpo", "linguagem": "Go", "porta": 8500, "comando": "./bin/ara850 demo"},
  {"numero": 851, "nome": "Retrato Artístico", "categoria": "Retrato, cena e corpo", "linguagem": "TypeScript", "porta": 8510, "comando": "./bin/ara851 demo"},
  {"numero": 852, "nome": "Paisagem Generativa", "categoria": "Retrato, cena e corpo", "linguagem": "Python", "porta": 8520, "comando": "./bin/ara852 demo"},
  {"numero": 853, "nome": "Cenografia", "categoria": "Retrato, cena e corpo", "linguagem": "Rust", "porta": 8530, "comando": "./bin/ara853 demo"},
  {"numero": 854, "nome": "Figurino", "categoria": "Retrato, cena e corpo", "linguagem": "Go", "porta": 8540, "comando": "./bin/ara854 demo"},
  {"numero": 855, "nome": "Maquiagem & Caracterização", "categoria": "Retrato, cena e corpo", "linguagem": "TypeScript", "porta": 8550, "comando": "./bin/ara855 demo"},
  {"numero": 856, "nome": "Tatuagem Design", "categoria": "Retrato, cena e corpo", "linguagem": "Python", "porta": 8560, "comando": "./bin/ara856 demo"},
  {"numero": 857, "nome": "Joalheria Design", "categoria": "Retrato, cena e corpo", "linguagem": "Rust", "porta": 8570, "comando": "./bin/ara857 demo"},
  {"numero": 858, "nome": "Mobiliário Design", "categoria": "Retrato, cena e corpo", "linguagem": "Go", "porta": 8580, "comando": "./bin/ara858 demo"},
  {"numero": 859, "nome": "Embalagens", "categoria": "Retrato, cena e corpo", "linguagem": "TypeScript", "porta": 8590, "comando": "./bin/ara859 demo"},
  {"numero": 860, "nome": "Rótulos & Etiquetas", "categoria": "Identidade, som e objetos", "linguagem": "Python", "porta": 8600, "comando": "./bin/ara860 demo"},
  {"numero": 861, "nome": "Papelaria Criativa", "categoria": "Identidade, som e objetos", "linguagem": "Rust", "porta": 8610, "comando": "./bin/ara861 demo"},
  {"numero": 862, "nome": "Identidade de Eventos", "categoria": "Identidade, som e objetos", "linguagem": "Go", "porta": 8620, "comando": "./bin/ara862 demo"},
  {"numero": 863, "nome": "Branding Sonoro", "categoria": "Identidade, som e objetos", "linguagem": "TypeScript", "porta": 8630, "comando": "./bin/ara863 demo"},
  {"numero": 864, "nome": "Jingles", "categoria": "Identidade, som e objetos", "linguagem": "Python", "porta": 8640, "comando": "./bin/ara864 demo"},
  {"numero": 865, "nome": "Sound Design", "categoria": "Identidade, som e objetos", "linguagem": "Rust", "porta": 8650, "comando": "./bin/ara865 demo"},
  {"numero": 866, "nome": "Foley Studio", "categoria": "Identidade, som e objetos", "linguagem": "Go", "porta": 8660, "comando": "./bin/ara866 demo"},
  {"numero": 867, "nome": "Mixagem & Masterização", "categoria": "Identidade, som e objetos", "linguagem": "TypeScript", "porta": 8670, "comando": "./bin/ara867 demo"},
  {"numero": 868, "nome": "Karaokê Studio", "categoria": "Identidade, som e objetos", "linguagem": "Python", "porta": 8680, "comando": "./bin/ara868 demo"},
  {"numero": 869, "nome": "Samples & Loops", "categoria": "Identidade, som e objetos", "linguagem": "Rust", "porta": 8690, "comando": "./bin/ara869 demo"},
  {"numero": 870, "nome": "Beatmaking", "categoria": "Música, palco e histórias", "linguagem": "Go", "porta": 8700, "comando": "./bin/ara870 demo"},
  {"numero": 871, "nome": "DJ Assistente", "categoria": "Música, palco e histórias", "linguagem": "TypeScript", "porta": 8710, "comando": "./bin/ara871 demo"},
  {"numero": 872, "nome": "Partituras Vivas", "categoria": "Música, palco e histórias", "linguagem": "Python", "porta": 8720, "comando": "./bin/ara872 demo"},
  {"numero": 873, "nome": "Ópera & Musical", "categoria": "Música, palco e histórias", "linguagem": "Rust", "porta": 8730, "comando": "./bin/ara873 demo"},
  {"numero": 874, "nome": "Stand-up Comedy", "categoria": "Música, palco e histórias", "linguagem": "Go", "porta": 8740, "comando": "./bin/ara874 demo"},
  {"numero": 875, "nome": "Narrativa Interativa", "categoria": "Música, palco e histórias", "linguagem": "TypeScript", "porta": 8750, "comando": "./bin/ara875 demo"},
  {"numero": 876, "nome": "Visual Novels", "categoria": "Música, palco e histórias", "linguagem": "Python", "porta": 8760, "comando": "./bin/ara876 demo"},
  {"numero": 877, "nome": "RPG de Mesa", "categoria": "Música, palco e histórias", "linguagem": "Rust", "porta": 8770, "comando": "./bin/ara877 demo"},
  {"numero": 878, "nome": "Cartas Colecionáveis", "categoria": "Música, palco e histórias", "linguagem": "Go", "porta": 8780, "comando": "./bin/ara878 demo"},
  {"numero": 879, "nome": "Board Games Design", "categoria": "Música, palco e histórias", "linguagem": "TypeScript", "porta": 8790, "comando": "./bin/ara879 demo"},
  {"numero": 880, "nome": "Escape Rooms", "categoria": "Jogos, imersão e matéria", "linguagem": "Python", "porta": 8800, "comando": "./bin/ara880 demo"},
  {"numero": 881, "nome": "Caça ao Tesouro", "categoria": "Jogos, imersão e matéria", "linguagem": "Rust", "porta": 8810, "comando": "./bin/ara881 demo"},
  {"numero": 882, "nome": "Realidade Aumentada Criativa", "categoria": "Jogos, imersão e matéria", "linguagem": "Go", "porta": 8820, "comando": "./bin/ara882 demo"},
  {"numero": 883, "nome": "Realidade Virtual Criativa", "categoria": "Jogos, imersão e matéria", "linguagem": "TypeScript", "porta": 8830, "comando": "./bin/ara883 demo"},
  {"numero": 884, "nome": "Hologramas", "categoria": "Jogos, imersão e matéria", "linguagem": "Python", "porta": 8840, "comando": "./bin/ara884 demo"},
  {"numero": 885, "nome": "Projeção Mapeada", "categoria": "Jogos, imersão e matéria", "linguagem": "Rust", "porta": 8850, "comando": "./bin/ara885 demo"},
  {"numero": 886, "nome": "Iluminação Cênica", "categoria": "Jogos, imersão e matéria", "linguagem": "Go", "porta": 8860, "comando": "./bin/ara886 demo"},
  {"numero": 887, "nome": "Escultura Digital", "categoria": "Jogos, imersão e matéria", "linguagem": "TypeScript", "porta": 8870, "comando": "./bin/ara887 demo"},
  {"numero": 888, "nome": "Cerâmica & Artesanato", "categoria": "Jogos, imersão e matéria", "linguagem": "Python", "porta": 8880, "comando": "./bin/ara888 demo"},
  {"numero": 889, "nome": "Bordado & Têxtil", "categoria": "Jogos, imersão e matéria", "linguagem": "Rust", "porta": 8890, "comando": "./bin/ara889 demo"},
  {"numero": 890, "nome": "Origami & Papercraft", "categoria": "Papel, cidade e galeria", "linguagem": "Go", "porta": 8900, "comando": "./bin/ara890 demo"},
  {"numero": 891, "nome": "Caligrafia", "categoria": "Papel, cidade e galeria", "linguagem": "TypeScript", "porta": 8910, "comando": "./bin/ara891 demo"},
  {"numero": 892, "nome": "Graffiti & Muralismo", "categoria": "Papel, cidade e galeria", "linguagem": "Python", "porta": 8920, "comando": "./bin/ara892 demo"},
  {"numero": 893, "nome": "Arte Urbana", "categoria": "Papel, cidade e galeria", "linguagem": "Rust", "porta": 8930, "comando": "./bin/ara893 demo"},
  {"numero": 894, "nome": "Land Art", "categoria": "Papel, cidade e galeria", "linguagem": "Go", "porta": 8940, "comando": "./bin/ara894 demo"},
  {"numero": 895, "nome": "Bioarte", "categoria": "Papel, cidade e galeria", "linguagem": "TypeScript", "porta": 8950, "comando": "./bin/ara895 demo"},
  {"numero": 896, "nome": "Arte Sonora", "categoria": "Papel, cidade e galeria", "linguagem": "Python", "porta": 8960, "comando": "./bin/ara896 demo"},
  {"numero": 897, "nome": "Performance Art", "categoria": "Papel, cidade e galeria", "linguagem": "Rust", "porta": 8970, "comando": "./bin/ara897 demo"},
  {"numero": 898, "nome": "Curadoria de Exposições", "categoria": "Papel, cidade e galeria", "linguagem": "Go", "porta": 8980, "comando": "./bin/ara898 demo"}
];

const semAcento = (s: string): string =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Busca por número, nome, categoria ou linguagem (sem acento/caixa). */
export function buscar(termo: string): Agente[] {
  const t = semAcento(termo.trim());
  if (!t) return [...CATALOGO];
  return CATALOGO.filter((a) =>
    semAcento(`${a.numero} ${a.nome} ${a.categoria} ${a.linguagem}`).includes(t),
  );
}

export function filtrar(categoria?: string, linguagem?: string): Agente[] {
  return CATALOGO.filter(
    (a) =>
      (!categoria || a.categoria === categoria) &&
      (!linguagem || a.linguagem === linguagem),
  );
}

export interface Resumo {
  total: number;
  faixa: string;
  portas: string;
  porCategoria: Record<string, number>;
  porLinguagem: Record<string, number>;
  categorias: string[];
  linguagens: string[];
}

export function resumo(): Resumo {
  const porCategoria: Record<string, number> = {};
  const porLinguagem: Record<string, number> = {};
  for (const a of CATALOGO) {
    porCategoria[a.categoria] = (porCategoria[a.categoria] ?? 0) + 1;
    porLinguagem[a.linguagem] = (porLinguagem[a.linguagem] ?? 0) + 1;
  }
  return {
    total: CATALOGO.length,
    faixa: "800–898",
    portas: "8000–8980",
    porCategoria,
    porLinguagem,
    categorias: Object.keys(porCategoria),
    linguagens: Object.keys(porLinguagem),
  };
}

/** Confere buracos, duplicados, portas e comandos do catálogo. */
export function validar(): string[] {
  const problemas: string[] = [];
  const vistos = new Set<number>();
  for (const a of CATALOGO) {
    if (vistos.has(a.numero)) problemas.push(`número repetido: ${a.numero}`);
    vistos.add(a.numero);
    if (a.porta !== a.numero * 10) problemas.push(`porta errada no ${a.numero}`);
    if (a.comando !== `./bin/ara${a.numero} demo`)
      problemas.push(`comando errado no ${a.numero}`);
    if (!a.nome.trim()) problemas.push(`agente ${a.numero} sem nome`);
  }
  for (let n = 800; n <= 898; n++)
    if (!vistos.has(n)) problemas.push(`buraco no catálogo: ${n}`);
  return problemas;
}

export function linhaAgente(a: Agente): string {
  return `${a.numero} ${a.nome} · ${a.categoria} · ${a.linguagem} · 127.0.0.1:${a.porta} · ${a.comando}`;
}
