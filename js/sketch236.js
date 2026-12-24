/* sketch 236 (18/dez): cinemáticas realistas (vídeos curtos do Drive do Marcel) nos grandes momentos:
   pacote aberto na loja, craque lenda saindo no sorteio, jogadores subindo de nível e título/acesso no fim da temporada.
   Cada uma toca uma vez, tem "Pular" e fecha sozinha no fim do vídeo. */
(function(){if(typeof document==="undefined"||typeof document.createElement!=="function")return;
const Q=[];let on=false;
function css(){if(document.getElementById("cine236"))return;const s=document.createElement("style");s.id="cine236";s.textContent=`
.cine{position:fixed;inset:0;z-index:200;background:#05070A;display:flex;align-items:center;justify-content:center;animation:cineIn .25s ease-out}
.cine video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:cineZ 4s ease-out both}
.cine .cnTx{position:absolute;left:0;right:0;bottom:9%;text-align:center;padding:0 18px;z-index:2}
.cine .cnTx b{display:block;font:800 clamp(2.2rem,11vw,3.6rem)/1 "Space Grotesk",system-ui;color:#fff;letter-spacing:.01em;text-shadow:0 4px 18px rgba(0,0,0,.7);animation:cineT .6s .35s cubic-bezier(.2,1.4,.4,1) both}
.cine .cnTx i{display:block;width:96px;height:4px;margin:12px auto 10px;border-radius:2px;background:#2EE6C4;box-shadow:0 0 14px rgba(46,230,196,.8);animation:cineL .5s .6s ease-out both}
.cine .cnTx span{display:block;font:600 1rem/1.35 "Space Grotesk",system-ui;color:#E9EEF3;text-shadow:0 2px 10px rgba(0,0,0,.8);animation:cineT .5s .75s ease-out both}
.cine .cnSk{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;z-index:3;padding:7px 14px;border-radius:999px;border:1px solid rgba(46,230,196,.6);background:rgba(11,14,19,.6);color:#E9EEF3;font:700 .8rem "JetBrains Mono",monospace;letter-spacing:.08em}
.cine::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(5,7,10,.85));pointer-events:none;z-index:1}
.cine .cnImg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:cineK 4.2s ease-out both}
.cine .cnSw{position:absolute;inset:-20%;background:linear-gradient(115deg,transparent 40%,rgba(159,216,255,.22) 48%,rgba(46,230,196,.12) 52%,transparent 60%);animation:cineSw 2.2s .3s ease-in-out both;pointer-events:none;z-index:1}
.cine .cnPt{position:absolute;inset:0;background-image:radial-gradient(2px 2px at 20% 30%,rgba(46,230,196,.9),transparent),radial-gradient(1.5px 1.5px at 70% 60%,rgba(255,255,255,.8),transparent),radial-gradient(2px 2px at 40% 80%,rgba(46,230,196,.7),transparent),radial-gradient(1.5px 1.5px at 85% 20%,rgba(255,255,255,.7),transparent),radial-gradient(2px 2px at 10% 70%,rgba(159,216,255,.8),transparent);background-size:220px 260px;animation:cinePt 4s linear both;pointer-events:none;z-index:1}
.cine .cnIn{position:absolute;z-index:2;display:flex;align-items:center;justify-content:center;pointer-events:none;animation:cineInr .7s .4s cubic-bezier(.2,1.3,.4,1) both}
.cine .cnIn.it{left:30%;right:30%;top:22%;height:34%}
.cine .cnIn .itI{width:100%!important;height:100%!important;filter:drop-shadow(0 0 18px rgba(46,230,196,.6))}
.cine .cnIn.br{left:20%;right:20%;top:31%;height:30%;flex-direction:column;gap:2px}
.cine .cnIn.br::before{content:"";position:absolute;inset:-18% -8%;background:radial-gradient(closest-side,rgba(4,8,12,.78),rgba(4,8,12,.45) 55%,transparent);z-index:-1;filter:blur(6px)}
.cine .cnIn.br .lgW{font:800 clamp(2.6rem,14vw,3.9rem)/.9 "Space Grotesk",system-ui;letter-spacing:-.01em;background:linear-gradient(180deg,#FFFFFF 0%,#EAF8FF 45%,#9FD8FF 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 0 rgba(0,0,0,.55)) drop-shadow(0 0 14px rgba(46,230,196,.55)) drop-shadow(0 0 2px rgba(46,230,196,.9))}
.cine .cnIn.br .lgF{display:flex;align-items:center;gap:10px;font:700 clamp(1rem,4.6vw,1.3rem) "JetBrains Mono",monospace;letter-spacing:.5em;padding-left:.5em;color:#2EE6C4;text-shadow:0 0 10px rgba(46,230,196,.8),0 1px 0 #000;margin-top:6px}
.cine .cnIn.br .lgF::before,.cine .cnIn.br .lgF::after{content:"";width:28px;height:2px;background:linear-gradient(90deg,transparent,#2EE6C4);box-shadow:0 0 8px #2EE6C4}
.cine .cnIn.br .lgF::after{transform:scaleX(-1)}
@keyframes cineInr{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:none}}
@keyframes cineK{from{transform:scale(1.14) translateY(2%)}to{transform:scale(1.02) translateY(0)}}@keyframes cineSw{from{transform:translateX(-60%)}to{transform:translateX(60%)}}@keyframes cinePt{from{background-position:0 0;opacity:0}20%{opacity:1}to{background-position:0 -260px;opacity:.6}}
@keyframes cineZ{from{transform:scale(1.08)}to{transform:scale(1)}}@keyframes cineIn{from{opacity:0}to{opacity:1}}@keyframes cineT{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}@keyframes cineL{from{width:0}to{width:96px}}
`;document.head.appendChild(s)}
function next(){if(on||!Q.length)return;on=true;css();const c=Q.shift(),el=document.createElement("div");el.className="cine";el.setAttribute("role","dialog");el.setAttribute("aria-label",c.t);
  const isImg=/\.webp$/.test(c.v);el.innerHTML=(isImg?`<img class="cnImg" src="img/cine/${c.v}" alt=""><i class="cnSw"></i><i class="cnPt"></i>`:`<video src="img/cine/${c.v}.mp4" poster="img/cine/${c.v}.jpg" autoplay muted playsinline loop preload="auto"></video>`)+`${c.inner?`<div class="cnIn ${c.v==="compra.webp"?"it":"br"}">${c.inner}</div>`:""}<button class="cnSk" type="button">PULAR</button>${c.t?`<div class="cnTx"><b>${c.t}</b><i></i><span>${c.s||""}</span></div>`:""}`;
  let done=false;const close=()=>{if(done)return;done=true;el.style.transition="opacity .3s";el.style.opacity="0";setTimeout(()=>{el.remove();on=false;next()},300)};
  const v=el.querySelector("video");v&&v.addEventListener("error",()=>setTimeout(close,2500));setTimeout(close,3800);
  el.querySelector(".cnSk").addEventListener("click",e=>{e.stopPropagation();close()});
  document.body.appendChild(el);try{if(v){const p=v.play();p&&p.catch&&p.catch(()=>{})}}catch(e){}
  try{if(typeof sfxInaug==="function"&&c.snd)sfxInaug()}catch(e){}}
window.pbCine=function(v,t,s,opt){try{if(typeof rmOn==="function"&&rmOn())return;if(typeof navigator!=="undefined"&&navigator.webdriver)return;try{if(s&&typeof ARTIGOS!=="undefined")s=ARTIGOS.corrige(s,typeof M!=="undefined"&&M&&M.opp&&M.opp.name)}catch(e){}Q.push({v,t,s,snd:opt&&opt.snd,inner:opt&&opt.inner});next()}catch(e){}};
const seen=k=>{try{const K="pbCine1",o=JSON.parse(localStorage.getItem(K)||"{}");if(o[k])return true;o[k]=1;const ks=Object.keys(o);if(ks.length>300)delete o[ks[0]];localStorage.setItem(K,JSON.stringify(o));return false}catch(e){return false}};
/* abertura: escudo de vidro com a marca, uma vez por sessão */
try{if(!sessionStorage.getItem("pbAb")){sessionStorage.setItem("pbAb","1");setTimeout(()=>pbCine("abertura.webp","","",{inner:'<img src="img/ui/letreiro.webp" alt="Elástico FC" style="width:min(90vw,560px);height:auto;filter:drop-shadow(0 10px 24px rgba(0,0,0,.5))">'}),400)}}catch(e){}
/* 1) pacote do dia na loja */
if(typeof clubAct==="function"){const _ca=clubAct;clubAct=function(a,v){let had=null;try{if(a==="ljBuy"&&v&&typeof ljOwn==="function")had=ljOwn(v)}catch(e){}const r=_ca.apply(this,arguments);try{if(a==="ljBuy"&&v&&had===false&&ljOwn(v)){let n="";try{n=ljItem(v).n}catch(e){}let inner="";try{inner=`<div class="cnIn it">${itImg(ljItem(v),"lg")}</div>`.replace(/^<div class="cnIn it">|<\/div>$/g,"")}catch(e){}pbCine("compra.webp","NOVO NA COLEÇÃO",n?esc(n)+" é seu":"item adicionado à sua coleção",{inner})}}catch(e){}try{if((a==="ljPack"||a==="ljPack2")&&typeof lj!=="undefined"&&lj&&lj.msg&&!/já foi aberto/.test(lj.msg))pbCine("pacote","PACOTE ABERTO",lj.msg.replace(/!.*$/,"!"))}catch(e){}return r}}
/* 2,3,4) olhando a tela depois de cada render */
const _r=render;render=function(){const r=_r.apply(this,arguments);try{
  if(typeof scr!=="undefined"&&scr==="draft"&&typeof S!=="undefined"&&S&&S.offer&&S.offer.players&&typeof cardTier==="function"){
    const L=S.offer.players.find(p=>cardTier(p)==="lenda");if(L&&!seen("rv"+L.id+"|"+(S.car?S.car.year:0)))pbCine("reveal","LENDA",esc(L.name)+" apareceu no sorteio")}
  if(typeof scr!=="undefined"&&scr==="janela"&&S&&S.car&&S.car.win){const w=S.car.win,pk=w.packs&&w.packs[w.i];if(pk&&pk.k==="base"&&pk.pl&&pk.pl.length&&!seen("jb"+(S.car.me||"")+"|"+S.car.year)){const b=pk.pl.slice().sort((x,y)=>(y.pot||y.ovr)-(x.pot||x.ovr))[0];pbCine("joia.webp","JOIA DA BASE",esc(b.name)+", "+b.age+" anos, pode chegar a "+(b.pot||b.ovr))}}
  if(typeof scr!=="undefined"&&scr==="pre"&&typeof M!=="undefined"&&M&&typeof koFinal==="function"){let f=false;try{f=koFinal()}catch(e){}if(f&&!seen("en"+(M.opp&&M.opp.name)+"|"+(S.car?S.car.year:Date.now()%1e6)))pbCine("entrada.webp","É FINAL","contra "+esc(M.opp.name))}
  if(typeof scr!=="undefined"&&scr==="sumula"&&typeof M!=="undefined"&&M&&M.win===true&&typeof koFinal==="function"){let f=false;try{f=koFinal()}catch(e){}if(!f&&!seen("vi"+(M.opp&&M.opp.name)+"|"+(S.car?S.car.year+"|"+(S.season&&S.season.step):"")+"|"+M.gf+M.ga)&&(S.mode==="copa"||M.gf-M.ga>=3))pbCine(M.gf-M.ga>=3?"classico.webp":"vitoria.webp",M.gf-M.ga>=3?"GOLEADA":"VITÓRIA","venceu o "+esc(M.opp.name)+" por "+M.gf+" x "+M.ga)}
  if(typeof scr!=="undefined"&&scr==="cfim"&&S&&S.car&&S.car.end){const e=S.car.end,k=(S.car.me||"")+"|"+e.y;
    const champ=e.pos===1||e.cup||e.kc||e.km;
    if(e.km&&!seen("mu"+k))pbCine("mundial.webp","CAMPEÃO DO MUNDO","o mundo é seu");
    else if(e.kc&&!seen("co"+k))pbCine("continental.webp","CAMPEÃO CONTINENTAL","a taça do continente é sua");
    if(e.fired&&!seen("fi"+k))pbCine("demitido.webp","DEMITIDO","o "+esc(S.car.me||"clube")+" decidiu seguir sem você");
    else if(e.down&&!seen("dn"+k))pbCine("rebaixamento.webp","REBAIXADO","o time cai de divisão. Hora de reconstruir");
    if((S.car._apo||[]).length&&!seen("ap"+k)){const a=S.car._apo;pbCine("aposentadoria.webp","ADEUS, ÍDOLO",esc(a[0])+(a.length>1?" e mais "+(a.length-1):"")+" pendurou as chuteiras");S.car._apo=[]}
    if((champ||e.up)&&!seen("tt"+k))pbCine("titulo",champ?"CAMPEÃO!":"ACESSO!",champ&&e.up?"título e acesso conquistados":champ?(e.pos===1?"campeão da liga":"taça conquistada"):"subiu de divisão",{snd:1});
    const tu=e.tup||[];if(tu.length&&!seen("ev"+k)){const top=tu.find(x=>x.to==="lenda")||tu[tu.length-1],sq=squad(S),p=sq.find(q=>q.id===top.id);
      pbCine("evolucao",top.to==="lenda"?"LENDA":"EVOLUÇÃO",(p?esc(p.name):"Seu jogador")+" subiu pra "+(TIERN[top.to]||top.to).toLowerCase()+(tu.length>1?" e mais "+(tu.length-1):""))}}
 }catch(e){}return r};

/* contratação, obra concluída, ídolo aposentado (avisado no fim da temporada) */
if(typeof carBuy==="function"){const _cb=carBuy;carBuy=function(S2,src,id){let p=null;try{const it=mkList(S2,src).find(x=>x.p.id===id);p=it&&it.p}catch(e){}const r=_cb.apply(this,arguments);try{if(!r&&p)pbCine("contratacao.webp","CONTRATADO",esc(p.name)+" assinou com o "+esc(S2.car.me||"clube"))}catch(e){}return r}}
if(typeof cpxUp==="function"){const _cu=cpxUp;cpxUp=function(car,k0,before){const r=_cu.apply(this,arguments);try{if(CPXA&&CPXA.up){const b=CPX.find(x=>x[0]===CPXA.k);setTimeout(()=>pbCine("obra.webp","OBRA CONCLUÍDA",(b?b[1]:"Prédio")+" na fase "+CPXA.to),1500)}}catch(e){}return r}}
if(typeof hallAdd==="function"){const _ha=hallAdd;hallAdd=function(car,p,why){const r=_ha.apply(this,arguments);try{if(why==="aposentou"&&car&&car.hall&&car.hall.length&&car.hall[car.hall.length-1].n===p.name)(car._apo=car._apo||[]).push(p.name)}catch(e){}return r}}
/* cena de gol na partida: foto realista no lugar das camadas 3D (gol nosso, gol deles, defesa do goleiro) */
if(typeof gScene==="function"){const _gs=gScene;gScene=function(e){let h=_gs(e);try{h=h.replace('<div class="gsc ','<div class="gsc gPhoto ').replace('<img class="gBg"','<img class="gPh" src="img/cine/'+(e.us?"gol":"sofrido")+'.webp" alt=""><img class="gBg"')}catch(x){}return h}}
if(typeof saveScene==="function"){const _ss=saveScene;saveScene=function(e){let h=_ss(e);try{h=h.replace('<div class="gsc sv"','<div class="gsc sv gPhoto"').replace('<img class="gBg"','<img class="gPh" src="img/cine/defesa.webp" alt=""><img class="gBg"')}catch(x){}return h}}
try{const s2=document.createElement("style");s2.textContent=`.gsc.gPhoto{height:260px}.gsc.gPhoto .gBg,.gsc.gPhoto .gA,.gsc.gPhoto .gF,.gsc.gPhoto .gNet{display:none!important}
.gsc.gPhoto .gPh{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 38%;animation:gPhK 3.4s ease-out both}
.gsc.gPhoto.sv .gPh{object-position:60% 30%}.gsc.gPhoto.gt .gPh{object-position:50% 60%}
@keyframes gPhK{from{transform:scale(1.18)}to{transform:scale(1.02)}}`;document.head.appendChild(s2)}catch(e){}
})();
