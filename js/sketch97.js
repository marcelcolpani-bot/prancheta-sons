/* sketch 97 (27/nov): boas-vindas de 5 telas antes da Taça (adendo do Silvinho, D18). Textos exatamente como no adendo.
   - Só no primeiro acesso de verdade (nenhum jogo salvo e a Taça nunca feita). Quem já tem save é tratado como "já viu".
   - Pular ou Começar a Taça marcam "boas-vindas vistas" e seguem o fluxo de antes (entrada direta na Taça).
   - "Rever as dicas do tutorial" abre a sequência na tela 1 e, no fim, mostra as dicas como antes.
   - Sem imagem nova: capa, cartas, retrato do técnico, camisa e troféu que já existem. Sem som.
   - BV_ON=false desliga tudo de uma vez. */
const BV_ON=true,BVK="prancheta.boasvindas.v1";
const BVT=[["Prancheta","Bem-vindo, técnico. Monte seu álbum de craques, comande o clube dentro e fora de campo e escreva a sua história.","Vamos lá"],
 ["Você é o técnico","Escolha quem joga, desenhe a tática e mexa no time quando o jogo apertar.","Próximo"],
 ["Seu álbum de craques","Cada jogador é uma carta. Abra pacotes, junte craques e monte o seu time.","Próximo"],
 ["Suas decisões mudam o jogo","Trocar um jogador cansado, mudar a tática ou conversar no vestiário pode virar uma partida. O jogo mostra o que funcionou.","Próximo"],
 ["Comece pela Taça de Pré-Temporada","São 4 partidas rápidas para aprender na prática. Aqui você aprende sem pressão.","Começar a Taça"]];
let BV=null; /* {i: tela, rev: veio do "Rever as dicas"} */
const bvVista=()=>!!lsGet(BVK,false),bvMarca=()=>lsSet(BVK,true);
let BVXI=null;
function bvXI(){if(BVXI)return BVXI;try{const O=oppOfTeam(teamRead(teamCode(botTeam(["Prancheta FC",80,"equil","4-3-3","Prancheta FC"]))).o);BVXI=O.slots.map(z=>z.p).filter(Boolean).sort((a,b)=>b.ovr-a.ovr)}catch(e){logE(e);BVXI=[]}return BVXI}
function bvArte(i){const X=bvXI();
  if(i===0)return `<div class="bvCapa" aria-hidden="true"></div>`;
  if(i===1){let t="";try{t=tecSp(3,1,"bvTec",1)}catch(e){}return `<div class="bvTecW">${t}<div class="bvCampo" aria-hidden="true">${[[50,88],[18,66],[40,70],[60,70],[82,66],[30,46],[50,52],[70,46],[22,22],[50,16],[78,22]].map(([x,y])=>`<i style="left:${x}%;top:${y}%"></i>`).join("")}</div></div>`}
  if(i===2)return `<div class="bvLeque">${X.slice(0,3).map((p,k)=>`<span class="bvL${k}">${fig(p,{tag:"span"})}</span>`).join("")}</div>`;
  if(i===3){const k=(typeof LJC!=="undefined"?LJC:[]).find(x=>x.k==="kit"&&x.s&&(x.r||0)>=2);let c="";try{c=k?itImg(k,"lg"):""}catch(e){}
    return `<div class="bvTroca"><span class="bvCam">${c}</span><svg class="bvSeta" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 22h34l-8-8M54 42H20l8 8" fill="none" stroke="#F2C230" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`}
  return `<div class="bvTaca"><img src="img/i10/abas-1-7.webp" alt=""></div>`}
V.bv=function(){const i=BV?BV.i:0,t=BVT[i],last=i===BVT.length-1,q=rmOn()?" bvQ":"";
  return `<div class="bvW${q}" data-i="${i}"><div class="bvTop"><span class="bvDots" aria-label="Tela ${i+1} de ${BVT.length}">${BVT.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join("")}</span><button class="bvPular" data-act="bvPular">Pular</button></div>
   <div class="bvArte">${bvArte(i)}</div>
   <h2 class="bvH">${esc(t[0])}</h2><p class="bvP">${esc(t[1])}</p>
   <div class="bvB">${i?`<button class="btn alt" data-act="bvVoltar">Voltar</button>`:""}<button class="btn" data-act="${last?"bvFim":"bvProx"}">${esc(last&&BV&&BV.rev?"Ver as dicas":t[2])}</button></div></div>`};
function bvAbrir(rev){BV={i:0,rev:!!rev};go("bv")}
function bvSegue(){const rev=BV&&BV.rev;BV=null;bvMarca();if(rev){go("tut2rev");return}if(typeof tcNovo==="function"&&tcNovo())go("tut2");else go("home")}
{const _c=clubAct;clubAct=function(a,v,b){
  if(a==="bvProx"&&BV){BV.i=Math.min(BVT.length-1,BV.i+1);render();return true}
  if(a==="bvVoltar"&&BV){BV.i=Math.max(0,BV.i-1);render();return true}
  if(a==="bvFim"||a==="bvPular"){bvSegue();return true}
  if(a==="tu2Rev"&&BV_ON&&!(b&&b.dataset&&b.dataset.bv==="0")){bvAbrir(true);return true}
  return _c(a,v,b)}}
/* primeiro acesso: troca a entrada direta na Taça (sketch 94) pela sequência; quem já tem save nunca vê */
try{const novo=!SMODES.some(m=>loadSave(m))&&!tu2Load().st;
  if(!novo&&!bvVista())bvMarca();
  else if(BV_ON&&novo&&!bvVista()&&typeof scr!=="undefined"&&(scr==="tut2"||scr==="home")&&!(typeof navigator!=="undefined"&&navigator.webdriver)){if(typeof tcEnd==="function"&&TC){fast=TC.fast0;TC=null;S=null}bvAbrir(false)}}catch(e){logE(e)}
/* playtest 28-29/11: tocar primeiro no titular e depois no reserva não fazia nada (a tela até pedia isso).
   Agora as duas ordens fazem a substituição: o reserva escolhido entra no lugar do titular marcado. */
{const _c3=clubAct;clubAct=function(a,v,b){
  const bi=b&&b.dataset?+b.dataset.i:NaN;
  if(a==="subIn"&&typeof swp!=="undefined"&&swp!==null&&S&&S.bench&&S.bench[bi]&&typeof document!=="undefined"){const j=swp;swp=null;sub=bi;
    const el=document.querySelector(`[data-act="subOut"][data-i="${j}"]`);if(el){el.click();return true}sub=null}
  return _c3(a,v,b)}}
