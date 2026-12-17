/* ---- sketch 51: escudos, efeitos de tela e cena de gol ----
   Tudo que mexe respeita quem pede menos movimento: o ajuste do aparelho (prefers-reduced-motion) ou o botão "Menos movimento" da tela inicial (RMU). */
let RMU=false;try{RMU=localStorage.getItem("prancheta-rm")==="1"}catch(e){logE(e)}
const rmOn=()=>RMU||!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function rmApply(){try{document.documentElement.dataset.rm=RMU?"1":""}catch(e){logE(e)}}
rmApply();
const hsh=s=>{let h=2166136261;s=String(s||"");for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};

/* escudo montado por código: forma (8) + símbolo (32) + cores do clube + padrão. Seleção usa a bandeira dentro do escudo. */
const ESCPAL=[["#1F5A3A","#F2C230"],["#C8382B","#F2EFE4"],["#2B4C9B","#F2EFE4"],["#16261D","#F2C230"],["#7A1F2B","#F2C230"],["#E8772E","#16261D"],["#F2EFE4","#1F5A3A"],["#5B3A8C","#F2EFE4"]];
/* desenho do escudo: 0 a 3 grátis, 4 a 11 vendidos na loja (sketch 81) */
/* escBg: versão única em ui-escudo.js (sketch 89) */
/* escH: versão única em ui-escudo.js (sketch 89) */

/* depois de desenhar a tela: transição, números contando, confete */
let lastScr="",CNT={};
function fxAfter(){const nw=scr!==lastScr;lastScr=scr;if(!$.classList)return;
  /* sketch 56: a entrada anima só quando a tela muda; redesenhar a mesma tela (um clique, um contador) não pisca mais */
  clearTimeout(fxAfter.t);$.classList.remove("enter");
  if(nw&&!rmOn()){void $.offsetWidth;$.classList.add("enter");fxAfter.t=setTimeout(()=>$.classList.remove("enter"),450)}
  cntRun();if(document.querySelectorAll){const cur=new Set();document.querySelectorAll(".fb").forEach(el=>{const t=el.textContent;cur.add(t);if(FBS.has(t))el.style.animation="none"});FBS=cur}}
let FBS=new Set();
function cntRun(){if(!document.querySelectorAll)return;document.querySelectorAll("[data-cnt]").forEach(el=>{const k=el.dataset.cnt,to=+el.dataset.to,f=el.dataset.fmt,from=CNT[k];CNT[k]=to;
  if(from==null||from===to||rmOn()||!window.requestAnimationFrame)return;
  const fmt=v=>f==="money"?(v<0?"-":"")+money(Math.abs(v)):f==="f1"?f1(v):String(Math.round(v)),t0=performance.now(),d=Math.min(1100,350+Math.abs(to-from)*30);
  const st=t=>{const q=Math.min(1,(t-t0)/d),e=1-Math.pow(1-q,3);el.textContent=fmt(from+(to-from)*e);if(q<1)requestAnimationFrame(st);else el.textContent=fmt(to)};el.textContent=fmt(from);requestAnimationFrame(st)})}
const cntA=(k,v,f)=>`data-cnt="${k}" data-to="${v}"${f?` data-fmt="${f}"`:""}`;
/* tremida de tela no gol */
function fxShake(us){if(rmOn()||!$.classList)return;$.classList.remove("shake","shake2");void $.offsetWidth;$.classList.add(us?"shake":"shake2");setTimeout(()=>$.classList.remove("shake","shake2"),520)}
/* confete: canvas por cima, some sozinho */
function confete(n,cols){if(rmOn()||!document.createElement||!document.body)return;const cv=document.createElement("canvas"),W=innerWidth,H=innerHeight,dpr=Math.min(2,devicePixelRatio||1);
  cv.className="confete";cv.width=W*dpr;cv.height=H*dpr;document.body.appendChild(cv);const g=cv.getContext("2d");g.scale(dpr,dpr);
  const C=cols||["#F2C230","#F2EFE4","#C8382B","#1F5A3A","#2E8B57"],P=Array.from({length:n||90},()=>({x:W*(.2+Math.random()*.6),y:H*.35+Math.random()*40,vx:(Math.random()-.5)*9,vy:-6-Math.random()*9,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,w:5+Math.random()*6,h:8+Math.random()*8,c:C[(Math.random()*C.length)|0]}));
  const t0=performance.now();const st=t=>{const k=(t-t0)/1900;g.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.32;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=Math.max(0,1-k*k);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.r*2)));g.restore()});if(k<1)requestAnimationFrame(st);else cv.remove()};requestAnimationFrame(st)}
/* card grande: inclina com o dedo (ou o mouse) */
if($.addEventListener){$.addEventListener("pointermove",e=>{if(rmOn())return;const el=e.target.closest&&e.target.closest(".fig.img");if(!el)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.setProperty("--rx",(-y*14).toFixed(1)+"deg");el.style.setProperty("--ry",(x*16).toFixed(1)+"deg");el.style.setProperty("--sx",(50+x*90).toFixed(0)+"%");el.classList.add("tilt")});
  $.addEventListener("pointerout",e=>{const el=e.target.closest&&e.target.closest(".fig.img");if(el&&!el.contains(e.relatedTarget)){el.classList.remove("tilt");el.style.removeProperty("--rx");el.style.removeProperty("--ry")}})}

/* ---- cena de gol em camadas: fundo + ação (ou quadros de movimento) + comemoração + rede; e replay em giz ---- */
const FSKIN={b:[1,2,3,19,23,34,44,48,49,50,51,52,61,66,71,75,85,86,87,88,89,91,92,97,119,124,130,132,146,149],c:[63,65,67,68,69,72,73,74,76,78,79,80,81,84,90,93,94,95,98,105,106,107,109,110,111,112,113,114,116,117,118,120,121,123,125,127,128,129,131,133,135,136,137,138,140,142,145,148,151,153,154,155,156,4,5,6,7,14,17,18,20,24,29,30,35,36,39,40,42,43,45,46,47,53,54,55]};
const skinOf=p=>{if(!p)return "";const n=faceNum(p);return FSKIN.b.includes(n)?"-b":FSKIN.c.includes(n)?"-c":""};
function koFinal(){if(S.mode==="copa")return S.stage===3&&!M.league;const T=S.season;if(!T||!T.cal)return false;const ev=T.cal[T.step];const K=ev&&KN[ev.type];return !!(K&&ev.stage===K[1].length-1)}
function gBg(){if(koFinal())return "final";const car=S.car,h=hsh((M.opp&&M.opp.name)+"|"+M.min);if(car&&car.div>=LD-1&&h%3)return "tarde";return ["noite","chuva","fora","noite","tarde"][h%5]}
function gAct(how,h){if(/pênalti/.test(how))return "penalti";if(/falta/.test(how))return "falta";if(/escanteio/.test(how))return "cabecada";
  const L=/lados/.test(how)?["cabecada","voleio","carrinho","cabecada","bicicleta"]:/dentro/.test(how)?["chute","driblando","chapeu","chute"]:/contra/.test(how)?["arrancada","chute","chapeu"]:/longa/.test(how)?["voleio","chute","cabecada"]:["chute","driblando"];return L[h%L.length]}
const SEQOK={chute:1,cabecada:1,falta:1};
function gScene(e){const us=e.us,p=us?squad(S).find(q=>q.id===e.pid):null,sk=skinOf(p),h=hsh(e.name+M.min),bg=gBg(),act=gAct(e.how||"",h);
  const seq=us&&!sk&&SEQOK[act]&&!rmOn(),fest=["bracos","joelhos","abraco","soco","ceu","bandeirinha","cambalhota","ouvido"][(h>>>4)%8];
  const actH=!us?`<img class="gA" src="img/gol/sofrido-${h%2?"goleiro":"zagueiros"}.webp" alt="">`:seq?`<span class="gA seq">${[1,2,3].map(i=>`<img src="img/seq/seq-${act}-${i}.webp" alt="">`).join("")}</span>`:`<img class="gA" src="img/gol/acao-${act}${sk}.webp" alt="">`;
  const fsH=us?`<img class="gF" src="img/gol/festa-${fest}${sk}.webp" alt="">`:`<img class="gF" src="img/gol/rival-festa.webp" alt="">`;
  return `<div class="gsc ${us?"gu":"gt"}"><img class="gBg" src="img/gol/fundo-${bg}.webp" alt=""><img class="gNet" src="img/gol/rede.webp" alt="">${actH}${fsH}<div class="gTx"><b>${us?"GOL!":"Gol deles"}</b><span>${esc(e.name)}, ${esc(e.how||"")}</span></div></div>${replayH(e,h)}`}
function saveScene(e){return `<div class="gsc sv"><img class="gBg" src="img/gol/fundo-${gBg()}.webp" alt=""><span class="gA seq gk">${[1,2,3].map(i=>`<img src="img/seq/seq-goleiro-${i}.webp" alt="">`).join("")}</span><div class="gTx"><b>Salvou!</b><span>${esc(e.name)} parou ${e.gk?"em "+esc(e.gk):"na defesa"}</span></div></div>`}
/* replay do lance em giz, na lousa: caminho pelo tipo de jogada que o motor calculou */
function replayH(e,h){const how=e.how||"",j=k=>((h>>>k)%17)-8,G=[194,65];let P;
  if(/pênalti/.test(how))P=[[170,65]];else if(/escanteio/.test(how))P=[[197,126],[176,60+j(2)/2]];else if(/falta/.test(how))P=[[138+j(3),82+j(5)]];
  else if(/lados/.test(how))P=[[64+j(1),104],[150+j(4),117],[178,60+j(6)/2]];else if(/dentro/.test(how))P=[[72,70+j(2)],[112,56+j(3)],[146,74+j(5)],[172,63]];
  else if(/contra/.test(how))P=[[28,60+j(2)],[96,50+j(4)],[152,82],[176,66]];else if(/longa/.test(how))P=[[24,38+j(2)],[150,48+j(3)],[173,60]];else P=[[148,30+j(2)],[166,50],[176,60]];
  const pts=e.us?P.concat([G]):P.map(([x,y])=>[200-x,y]).concat([[6,65]]),seg=[];for(let i=0;i<pts.length-1;i++)seg.push([pts[i],pts[i+1]]);
  const dur=0.45;
  return `<div class="replay"><small>Replay do lance</small><svg viewBox="0 0 200 130" aria-hidden="true"><defs><filter id="giz"><feTurbulence baseFrequency=".9" numOctaves="2" seed="${h%50}"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter><marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#F2EFE4"/></marker></defs>
 <g fill="none" stroke="rgba(242,239,228,.45)" stroke-width="1"><rect x="3" y="3" width="194" height="124"/><line x1="100" y1="3" x2="100" y2="127"/><circle cx="100" cy="65" r="16"/><rect x="3" y="35" width="26" height="60"/><rect x="171" y="35" width="26" height="60"/><rect x="197" y="55" width="3" height="20"/><rect x="0" y="55" width="3" height="20"/></g>
 <g filter="url(#giz)" stroke="#F2EFE4" fill="none" stroke-linecap="round" stroke-width="2.2">${seg.map((s,i)=>`<path pathLength="1" d="M${s[0][0]} ${s[0][1]}L${s[1][0]} ${s[1][1]}" class="rl${i===seg.length-1?" sh":""}" style="animation-delay:${(i*dur).toFixed(2)}s;animation-duration:${dur}s"${i===seg.length-1?' marker-end="url(#ar)"':""}/>`).join("")}</g>
 ${pts.slice(0,-1).map(([x,y],i)=>`<text x="${x}" y="${y+4}" class="rx" style="animation-delay:${(i*dur).toFixed(2)}s">${e.us?"O":"X"}</text>`).join("")}</svg></div>`}
/* ícones das abas, desenhados em código no traço do jogo (contorno tinta, miolo giz, um acento amarelo). Troca pela Leva 10 quando chegar. */
const IK='stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',IA="var(--yellow)";
const TABIC={
 jogo:`<circle cx="12" cy="12" r="8.5" fill="none" ${IK}/><path d="M12 8.2l3.4 2.5-1.3 4H9.9l-1.3-4z" fill="${IA}" ${IK}/>`,
 tab:`<path d="M3 20h18M5 20v-6h4v6M10 20V8h4v12M15 20v-9h4v9" fill="none" ${IK}/><path d="M10 8h4v4h-4z" fill="${IA}"/>`,
 elenco:`<path d="M3 5.5c3-1.2 6-1.2 9 .6 3-1.8 6-1.8 9-.6V19c-3-1.2-6-1.2-9 .6-3-1.8-6-1.8-9-.6z" fill="none" ${IK}/><path d="M12 6.1v13.5" ${IK}/><rect x="14.5" y="8.5" width="4" height="5" rx="1" fill="${IA}"/>`,
 copa:`<path d="M3 5h4v4H3zM3 15h4v4H3zM7 7h3v10H7M10 12h4" fill="none" ${IK}/><path d="M14 9h6v6h-6z" fill="${IA}" ${IK}/>`,
 time:`<rect x="3" y="4" width="18" height="16" rx="2" fill="none" ${IK}/><path d="M12 4v16" ${IK}/><circle cx="16.5" cy="10.5" r="3.4" fill="${IA}" ${IK}/><path d="M19 13l2.5 2.5" ${IK}/>`,
 car:`<path d="M3 20h18M4.5 20V10L12 4.5 19.5 10V20M9 20v-5h6v5" fill="none" ${IK}/><path d="M12 4.5V2M12 2h3l-1 1 1 1h-3" fill="${IA}" ${IK}/>`,
 merc:`<path d="M4 8h13l-3-3M20 16H7l3 3" fill="none" ${IK}/><rect x="9" y="10" width="6" height="4" rx="1" fill="${IA}" ${IK}/>`,
 tro:`<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7l-1-3h-5z" fill="none" ${IK}/><path d="M9.5 5.5h5v3a2.5 2.5 0 0 1-5 0z" fill="${IA}"/>`,
 grp:`<path d="M6 4l3 1v3.5c0 1.8-1.3 3-3 3.6-1.7-.6-3-1.8-3-3.6V5zM18 4l3 1v3.5c0 1.8-1.3 3-3 3.6-1.7-.6-3-1.8-3-3.6V5z" fill="none" ${IK}/><path d="M12 13l3 1v3.5c0 1.8-1.3 3-3 3.6-1.7-.6-3-1.8-3-3.6V14z" fill="${IA}" ${IK}/><path d="M8 12l2.5 2M16 12l-2.5 2" ${IK}/>`,
 adv:`<path d="M12 3l7 2.5v5.5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V5.5z" fill="none" ${IK}/><path d="M12 7l1.5 3 3.2.4-2.4 2.2.7 3.2L12 14.2l-3 1.6.7-3.2-2.4-2.2 3.2-.4z" fill="${IA}"/>`,
 plano:`<rect x="3" y="4" width="18" height="16" rx="2" fill="none" ${IK}/><path d="M7 15c3-1 4-5 8-6" fill="none" ${IK} stroke-dasharray="2 2.2"/><path d="M15 6.5l2.5 2.3-3 1" fill="none" ${IK}/><circle cx="7" cy="15" r="1.8" fill="${IA}"/>`,
 aux:`<rect x="5" y="4" width="14" height="17" rx="2" fill="none" ${IK}/><path d="M9 3h6v3H9z" fill="${IA}" ${IK}/><path d="M8.5 11l2 2 4-4M8.5 17h7" fill="none" ${IK}/>`,
 tat:`<rect x="3" y="4" width="18" height="16" rx="2" fill="none" ${IK}/><circle cx="8" cy="9" r="1.6" fill="currentColor"/><circle cx="8" cy="15" r="1.6" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="${IA}" ${IK}/><path d="M10 9.5l4 2M10 14.5l4-2" ${IK}/>`,
 res:`<rect x="4" y="3" width="16" height="18" rx="2" fill="none" ${IK}/><path d="M8 8h8M8 12h8M8 16h5" ${IK}/><circle cx="16.5" cy="16.5" r="2" fill="${IA}"/>`,
 est:`<path d="M4 20V10M10 20V5M16 20v-7M21 20H3" fill="none" ${IK}/><path d="M14.5 13h3v7h-3z" fill="${IA}"/>`,
 jog:`<circle cx="12" cy="8" r="4" fill="none" ${IK}/><path d="M4.5 21c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" fill="none" ${IK}/><path d="M10.5 15.2L12 18l1.5-2.8" fill="${IA}" ${IK}/>`};
TABIC.time2=TABIC.time;
/* sketch 65: Vestiário (camisa no cabide + balão de conversa) */
TABIC.vest=`<path d="M12 2.8v1.6M9.2 5.6L12 4.4l2.8 1.2" fill="none" ${IK}/><path d="M7.5 6.5l2-1 1 1.4h3l1-1.4 2 1 2.5 3-2 1.6-1-1V19H8V10.1l-1 1-2-1.6z" fill="none" ${IK}/><path d="M13.5 13.5h7v4.6h-3.6l-2 1.9v-1.9h-1.4z" fill="${IA}" ${IK}/>`;
const tabIc=k=>TABIC[k]?`<svg class="tIc" viewBox="0 0 24 24" aria-hidden="true">${TABIC[k]}</svg>`:"";

/* sketch 52: ícones desenhados da Leva 10 nas abas da central (os outros seguem com o desenho em código) */
const TABIMG={jogo:"abas-1-1",tab:"abas-1-2",elenco:"abas-2-2",time:"abas-1-4",car:"abas-1-5",merc:"abas-1-6",tro:"abas-1-7",grp:"abas-1-8",copa:"abas-2-1",res:"abas-2-4",jog:"abas-2-2"};
const tabIc2=(act,k)=>act==="htab"&&TABIMG[k]?`<img class="tIc img" src="img/i10/${TABIMG[k]}.webp" alt="">`:tabIc(k);
const banH=(img,t,s)=>`<div class="banr" style="background-image:linear-gradient(90deg,rgba(18,33,26,.92),rgba(18,33,26,.35) 70%,transparent),url(img/i10/${img}.webp)"><b>${t}</b>${s?`<small>${s}</small>`:""}</div>`;

/* ---- trilha (Suno, sketch 52): uma faixa por momento, troca com fade. A torcida da partida segue no ui-base. ---- */
const TRK={menu:"menu",central:"central",mercado:"mercado",prejogo:"prejogo",titulo:"titulo",derrota:"derrota"};
let musA=null,musK="",musOne="";
function musPick(){if(scr==="match"||scr==="pens")return "";if(["home","setup","cnew","draft"].includes(scr))return "menu";if(scr==="pre")return "prejogo";
  if(scr==="cfim"&&S&&S.car&&S.car.end){const e=S.car.end;if(musOne!=="cf"+e.y){if(e.pos===1||e.cup||e.kc||e.km||e.up)return "titulo";if(e.down||e.fired)return "derrota"}}
  if(scr==="janela"||(scr==="hub"&&htab==="merc"))return "mercado";return "central"}
function musFade(a,to,ms,done){if(!a)return;const from=a.volume,t0=Date.now();const st=()=>{const q=Math.min(1,(Date.now()-t0)/ms);try{a.volume=Math.max(0,Math.min(1,from+(to-from)*q))}catch(e){logE(e)}if(q<1)setTimeout(st,40);else if(done)done()};st()}
/* sketch 64: nada toca por cima da música do gol. Gol seguido com a música ainda tocando: ela continua (não reinicia). Trilha de tela espera a do gol acabar. */
let golA=null;const golOn=()=>!!(golA&&!golA.paused&&!golA.ended);
function musSync(){if(typeof Audio==="undefined")return;if(!sndOn&&golA){try{golA.pause()}catch(e){logE(e)}golA=null}const k=sndOn?musPick():"";if(k===musK)return;if(k&&golOn())return;const old=musA;musK=k;musA=null;
  if(old)musFade(old,0,600,()=>{try{old.pause()}catch(e){logE(e)}});if(!k)return;
  const one=k==="titulo"||k==="derrota";if(one&&S&&S.car&&S.car.end)musOne="cf"+S.car.end.y;
  try{const a=new Audio(typeof sndSrc==="function"?sndSrc(TRK[k]+".mp3"):"snd/"+TRK[k]+".mp3");a.loop=!one;a.volume=0;a.preload="auto";if(one)a.onended=()=>{if(musA===a){musK="";musSync()}};const p=a.play();if(p&&p.catch)p.catch(()=>{musK=""});musA=a;musFade(a,/^(central|liga|pk)/.test(k)?.35:.5,900)}catch(e){logE(e)}}
function sfxGolMus(e){if(!sndOn||typeof Audio==="undefined")return;if(golOn())return;if(e&&typeof cantoGol==="function"&&cantoGol(e))return;try{const a=new Audio(typeof golSrc==="function"?golSrc():"snd/gol.mp3");a.volume=.7;a.onended=()=>{if(golA===a){golA=null;musSync()}};golA=a;const p=a.play();if(p&&p.catch)p.catch(()=>{if(golA===a)golA=null})}catch(e){golA=null}}

/* sketch 53: apelido e sigla do clube (só mundo novo) */
const clAp=n=>{const x=CLX[n];return x&&x.ap?x.ap:""},clSg=n=>{const x=CLX[n];return x&&x.sg?x.sg:""};
const nmShort=n=>String(n).replace(/ (Futebol Clube|Esporte Clube|Atlético Clube|Football Club|Calcio)$/,"").replace(/^(Sociedade Esportiva|Associação Atlética|Clube Atlético|Sport Club|Esporte Clube|Club Atlético|Club Deportivo|Clube Desportivo|Grupo Desportivo|Social y Deportivo|Polisportiva) /,"").replace(/ do Sul$| do Norte$| do Leste$| do Oeste$/,"")||n;
