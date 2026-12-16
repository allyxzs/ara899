// Ateliê central: parede escura com a grade de 99 luzes 800–898.
// Clicar numa luz acende a ficha do agente (categoria, porta, comando).
export const PAGINA = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 899 — Central Suprema Criativa</title>
<style>
 body{margin:0;background:#1b1917;color:#f3e9d2;font-family:Georgia,serif}
 header{padding:24px 32px 4px;display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px}
 h1{margin:0;font-size:36px}.sub{font-family:monospace;color:#b8ab8d;font-size:13px}
 .controles{display:flex;gap:10px;flex-wrap:wrap;padding:14px 32px}
 input,select{font-family:monospace;font-size:15px;background:#2c2824;color:#f3e9d2;border:1px solid #574e3f;padding:9px 12px}
 main{display:grid;grid-template-columns:1fr 330px;gap:20px;padding:6px 32px 32px}
 @media(max-width:940px){main{grid-template-columns:1fr}}
 .painel{background:#23201d;border:2px solid #574e3f;box-shadow:inset 0 0 60px #000;padding:20px}
 .grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px}
 .luz{aspect-ratio:1;border-radius:50%;border:2px solid;background:transparent;color:#f3e9d2;
   font-family:monospace;font-size:15px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px}
 .luz i{width:11px;height:11px;border-radius:50%;display:block}
 .luz:hover,.luz.ativa{background:#f3e9d2;color:#23201d}
 .ficha{background:#f6efdd;color:#2c2824;padding:22px;height:fit-content;box-shadow:6px 6px 0 #000}
 .ficha h2{margin:0 0 6px;font-size:27px}.ficha code{background:#e9dfc6;padding:2px 6px}
 .meta{font-family:monospace;font-size:13px;color:#6b6250;line-height:1.9}
 .legenda{display:flex;gap:18px;flex-wrap:wrap;padding:0 32px 26px;font-family:monospace;font-size:13px}
 .legenda i{width:11px;height:11px;border-radius:50%;display:inline-block;margin-right:6px}
</style></head><body>
<header><div><h1>Central Suprema Criativa</h1>
<div class="sub" id="resumo">acendendo o painel…</div></div>
<div class="sub">ARA 899 · 127.0.0.1:8990 · local e privado</div></header>
<div class="controles">
 <input id="busca" type="search" placeholder="buscar: foto, musica, 898, Go…" aria-label="Buscar agente">
 <select id="categoria" aria-label="Categoria"><option value="">todas as categorias</option></select>
 <select id="linguagem" aria-label="Linguagem"><option value="">todas as linguagens</option></select>
</div>
<main>
 <section class="painel"><div class="grade" id="grade"></div></section>
 <aside class="ficha" id="ficha"><h2>Ateliê central</h2>
  <p>Cada luz é um agente da família 8xx Criação &amp; Mídia. Clique numa
  luz para ver nome, categoria, linguagem, porta e comando.</p>
  <div class="meta" id="detalhe"></div></aside>
</main>
<div class="legenda" id="legenda"></div>
<script>
const COR={Go:'#e8b34b',TypeScript:'#5aa9c9',Python:'#8fbf6f',Rust:'#d97b5f'};
let agentes=[];
async function carrega(){
 const q=new URLSearchParams();
 const termo=document.getElementById('busca').value.trim();
 if(termo) q.set('termo',termo);
 const cat=document.getElementById('categoria').value;
 if(cat) q.set('categoria',cat);
 const ling=document.getElementById('linguagem').value;
 if(ling) q.set('linguagem',ling);
 const r=await fetch('/api/catalogo?'+q); const dados=await r.json();
 agentes=dados.agentes; desenha();
 document.getElementById('resumo').textContent=dados.agentes.length+' de 99 luzes acesas · família 8xx (800–898)';
}
function desenha(){
 const grade=document.getElementById('grade'); grade.innerHTML='';
 for(const a of agentes){
   const b=document.createElement('button'); b.className='luz';
   b.style.borderColor=COR[a.linguagem];
   b.innerHTML='<i style="background:'+COR[a.linguagem]+'"></i>'+a.numero;
   b.title=a.numero+' '+a.nome; b.onclick=()=>mostra(a,b);
   grade.appendChild(b);
 }
}
function mostra(a,botao){
 document.querySelectorAll('.luz').forEach(x=>x.classList.remove('ativa'));
 if(botao) botao.classList.add('ativa');
 document.querySelector('#ficha h2').textContent=a.numero+' · '+a.nome;
 document.querySelector('#ficha p').textContent=a.categoria+' — agente local e privado da família 8xx.';
 document.getElementById('detalhe').innerHTML=
   'linguagem: '+a.linguagem+'<br>endereço: 127.0.0.1:'+a.porta+
   '<br>comando: <code>'+a.comando+'</code><br>servidor: <code>./bin/ara'+a.numero+' serve</code>';
}
fetch('/api/demo').then(r=>r.json()).then(d=>{
 const cat=document.getElementById('categoria');
 for(const c of d.resumo.categorias){const o=document.createElement('option');o.value=c;o.textContent=c+' ('+d.resumo.porCategoria[c]+')';cat.appendChild(o);}
 const ling=document.getElementById('linguagem');
 for(const l of d.resumo.linguagens){const o=document.createElement('option');o.value=l;o.textContent=l+' ('+d.resumo.porLinguagem[l]+')';ling.appendChild(o);}
 document.getElementById('legenda').innerHTML=Object.entries(d.resumo.porLinguagem)
   .map(([l,n])=>'<span><i style="background:'+COR[l]+'"></i>'+l+': '+n+'</span>').join('');
 carrega().then(()=>{const ultima=document.querySelector('.luz:last-child'); if(ultima) ultima.click();});
});
for(const id of ['busca','categoria','linguagem'])
 document.getElementById(id).addEventListener('input',carrega);
</script></body></html>`;
