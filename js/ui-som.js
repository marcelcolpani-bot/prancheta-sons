/* sketch 76: som por liga, canto da torcida pro ídolo e pacotes de som.
   Trilha da central: na Carreira toca o tema do país do seu clube (snd/liga/XX.mp3); pacote de som da loja troca menu, central e gol.
   Canto: jogador que vira ídolo ou lenda ganha um canto. A base (snd/canto/XX.mp3) é a torcida cantando a melodia do tema da liga,
   e o sobrenome entra gritado nos instantes marcados em CANTO[XX].t, recortado da folha de gritos (snd/grito/gN.mp3).
   Sobrenome fora da folha (nome editado, por exemplo): a base toca sem grito e o nome aparece na letra.
   Toca: no gol do ídolo (no lugar da música do gol), no botão da ficha e no aviso de canto novo. A letra sempre aparece na tela,
   então quem joga no mudo também vê. Áudio que ainda não está no link não toca e nada quebra. */
/* sketch 77: som extra é opcional e baixado à parte (Loja, aba Pacote de som), pra não pesar o jogo de quem não quer.
   Grupos: "ligas" (temas das ligas, cantos e gritos) e cada pacote da loja. Baixado fica no aparelho (Cache Storage);
   SNDBASE é de onde baixar (no link é o próprio link; no app, o endereço do link). Sem baixar, toca o som de sempre e o canto mostra só a letra. */
const SXK="prancheta-somx",SNDBASE=(typeof window!=="undefined"&&window.SNDBASE)||"",SXC="prancheta-som-v1";let SX=null,sxJob=null;const SXB={};
function sxLoad(){if(SX)return SX;let d=null;try{d=JSON.parse(localStorage.getItem(SXK)||"null")}catch(e){logE(e)}SX=Object.assign({v:1,ligas:false,pk:{}},d||{});SX.pk=SX.pk||{};return SX}
function sxSave(){try{localStorage.setItem(SXK,JSON.stringify(SX))}catch(e){logE(e)}}
const sxOn=g=>g==="ligas"?!!sxLoad().ligas:!!sxLoad().pk[g];
const sndSrc=p=>SXB[p]||((/^(liga|canto|grito|pack)\//.test(p)?SNDBASE:"")+"snd/"+p);
const sxFiles=g=>g==="ligas"?[...LIGSND].map(k=>"liga/"+k+".mp3").concat(Object.keys(CANTO).map(k=>"canto/"+k+".mp3"),[...new Set(Object.values(GRITO).map(x=>x[0]))].map(n=>"grito/g"+n+".mp3")):/^nar-/.test(g)?Array.from({length:6},(_,i)=>"nar/"+g+"-"+i+".mp3"):["menu","central","gol"].map(x=>"pack/"+g+"-"+x+".mp3");
const sxMB=g=>{const z=typeof SOMSZ!=="undefined"?SOMSZ[g]:0;return z?(z/1048576).toFixed(z<1048576*10?1:0).replace(".",",")+" MB":""};
const sxCache=async()=>{try{return typeof caches!=="undefined"?await caches.open(SXC):null}catch(e){return null}};
async function sxGet(g){if(sxJob)return;const F=sxFiles(g);sxJob={g,n:0,tot:F.length,err:0};render();const C=await sxCache();
  for(const f of F){try{if(C){const u=sndSrc(f).startsWith("blob:")?SNDBASE+"snd/"+f:sndSrc(f);let r=await C.match(u);if(!r){const q=await fetch(u);if(!q.ok)throw 0;await C.put(u,q.clone());r=q}SXB[f]=URL.createObjectURL(await r.blob())}}catch(e){sxJob.err++}sxJob.n++;if(sxJob.n%4===0||sxJob.n===sxJob.tot)render()}
  const ok=!sxJob.err,L=sxLoad();if(ok){if(g==="ligas")L.ligas=true;else L.pk[g]=1;sxSave()}
  if(typeof lj!=="undefined")lj.msg=ok?(g==="ligas"?"Som das ligas baixado: temas, cantos e gritos da torcida.":(/^nar-/.test(g)?"Narrador baixado. Ele grita no próximo gol seu.":"Pacote de som baixado.")):"Não deu pra baixar tudo. Confira a internet e tente de novo.";
  sxJob=null;musK="";musSync();render()}
async function sxDel(g){const C=await sxCache(),L=sxLoad();for(const f of sxFiles(g)){try{if(SXB[f]){URL.revokeObjectURL(SXB[f]);delete SXB[f]}if(C)await C.delete(SNDBASE+"snd/"+f)}catch(e){logE(e)}}
  if(g==="ligas")L.ligas=false;else delete L.pk[g];sxSave();musK="";musSync();if(typeof lj!=="undefined")lj.msg="Som removido do aparelho.";render()}
(async()=>{const L=sxLoad(),gs=(L.ligas?["ligas"]:[]).concat(Object.keys(L.pk));if(!gs.length)return;const C=await sxCache();if(!C)return;
  for(const g of gs)for(const f of sxFiles(g)){try{const r=await C.match(SNDBASE+"snd/"+f);if(r)SXB[f]=URL.createObjectURL(await r.blob())}catch(e){logE(e)}}})();
const somPk=()=>{const it=typeof ljEq==="function"?ljEq("som"):null;return it&&PKSND.has(it.id)&&sxOn(it.id)?it.id:null};
const cantoPais=()=>{const X=CS||S;return X&&X.mode==="carr"&&X.car?(X.car.pais||"BR"):"BR"};
function golSrc(){const pk=somPk();return pk?sndSrc("pack/"+pk+"-gol.mp3"):"snd/gol.mp3"}
let cantoOn=false,cantoEl=null;
{const _mp=musPick;musPick=function(){const k=_mp.apply(this,arguments);if(cantoOn)return "";
  if(k==="menu"||k==="central"){const pk=somPk();if(pk){const kk="pk-"+pk+"-"+k;TRK[kk]="pack/"+pk+"-"+k;return kk}
    if(k==="central"){const c=cantoPais();if(LIGSND.has(c)&&sxOn("ligas")){TRK["liga-"+c]="liga/"+c;return "liga-"+c}}}
  return k}}
/* nome que a torcida grita: o maior pedaço do fim do nome completo que está na folha de gritos */
function cantoNome(p){const full=String(p.full||p.name||"").trim(),w=full.split(/\s+/);
  const sh=String(p.short||"").trim();if(sh&&GRITO[sh])return {k:sh,d:sh};const s1=sh.split(" ")[0];if(s1&&GRITO[s1])return {k:s1,d:sh};
  for(let n=Math.min(3,w.length);n>=1;n--){const k=w.slice(-n).join(" ");if(GRITO[k])return {k,d:k}}
  return {k:"",d:p.name||full}}
const CANTOL=[
 ["Ô, ô, ô, {N}!","Ô, ô, ô, {N}!","A arquibancada inteira é do {N}!"],
 ["É {N}! É {N}!","Lá vem gol, lá vem o {N}!"],
 ["Olê, olê, olê, olá","{N}, {N}, vai nos levar!"],
 ["Dá-lhe, dá-lhe, dá-lhe, {N}!","Dá-lhe, {N}, a torcida tá contigo!"],
 ["Ninguém para o {N}!","Ninguém para o {N}!","Ele é {AP}!"],
 ["{N}, {N}, ô-ô-ô","Orgulho do {C}!"],
 ["Pula, pula, arquibancada!","Quem não pula não é do {C}!","{N}! {N}!"],
 ["Lá do alto da arquibancada","A gente canta o nome dele: {N}!"],
 ["Ele veio pra ficar","{AP}! {AP}!","Toca no {N} que é gol!"],
 ["Ô, {N}! Ô, {N}!","Faz mais um pra torcida do {C}!"],
 ["Bate palma, bate o pé","O {N} joga o que quer!"],
 ["É o {N}! É o {N}!","{AP} do nosso coração!"]];
function cantoLetra(p,nm){const X=CS||S,car=X&&X.car,ap=p.ap&&p.ap.n?p.ap.n:"o nosso craque",cl=car&&car.me?car.me:"nosso time";
  const i=((p.id||0)*31+(cantoPais().charCodeAt(0)||0))%CANTOL.length;
  return CANTOL[i].map(l=>l.replace(/\{N\}/g,nm).replace(/\{AP\}/g,ap).replace(/\{C\}/g,cl))}
function cantoBanOff(){if(cantoEl&&cantoEl.parentNode)try{cantoEl.parentNode.removeChild(cantoEl)}catch(e){logE(e)}cantoEl=null}
function cantoBan(p,nm,tit){if(typeof document==="undefined"||!document.body||!document.createElement)return;cantoBanOff();
  const el=document.createElement("div");el.className="cantoB";el.setAttribute("role","status");
  el.innerHTML=`<b>${esc(tit)}</b>${cantoLetra(p,nm).map((x,i)=>`<span style="animation-delay:${(0.6+i*1.4).toFixed(1)}s">${esc(x)}</span>`).join("")}`;
  document.body.appendChild(el);cantoEl=el;setTimeout(()=>{if(cantoEl===el)cantoBanOff()},11000)}
const GRB={};
function grBuf(f){if(GRB[f])return GRB[f];if(typeof fetch==="undefined"||!ac())return Promise.resolve(null);
  GRB[f]=fetch(sndSrc("grito/g"+f+".mp3")).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).catch(()=>{delete GRB[f];return null});return GRB[f]}
/* devolve true quando o áudio do canto começou (aí a música do gol não toca) */
function cantoPlay(p,tit){const nm=cantoNome(p);cantoBan(p,nm.d,tit||"A torcida canta pro "+nm.d);
  const c=cantoPais(),cb=!sxOn("ligas")?null:CANTO[c]?c:(CANTO.BR?"BR":null);if(!sndOn||!cb||typeof Audio==="undefined")return false;
  let a;try{a=new Audio(sndSrc("canto/"+cb+".mp3"))}catch(e){return false}
  const info=CANTO[cb];a.volume=.85;cantoOn=true;golA=a;
  const end=()=>{if(golA===a)golA=null;cantoOn=false;musSync()};a.onended=end;a.onerror=end;
  const g=GRITO[nm.k];
  if(g)grBuf(g[0]).then(buf=>{if(!buf||golA!==a)return;const t0=a.currentTime||0;
    info.t.forEach(t=>{const dt=t-t0;if(dt<-.05)return;try{const s=AC.createBufferSource(),gn=AC.createGain();s.buffer=buf;gn.gain.value=1.15;s.connect(gn);gn.connect(AC.destination);s.start(AC.currentTime+Math.max(0,dt),g[1],g[2]);
      setTimeout(()=>{if(golA!==a)return;musFade(a,.35,120);setTimeout(()=>{if(golA===a)musFade(a,.85,300)},g[2]*1000+80)},Math.max(0,dt*1000-80))}catch(e){logE(e)}})});
  musSync();try{const pr=a.play();if(pr&&pr.catch)pr.catch(end)}catch(e){end()}return true}
const isIdol=p=>!!(p&&p.ap&&p.ap.t>=2);
function cantoGol(e){if(!e||!e.us||e.pid==null||!S||S.mode!=="carr")return false;const p=squad(S).find(x=>x.id===e.pid);if(!isIdol(p))return false;
  return cantoPlay(p,"Gol do "+cantoNome(p).d+"! A torcida canta")}
/* ídolo ou lenda novo: aviso na central com o canto */
{const _ag=apGive;apGive=function(S2,p,t){const r=_ag.apply(this,arguments);if(t>=2&&p&&p.ap&&S2&&S2.car){const L=S2.car.cnov=S2.car.cnov||[];if(!L.includes(p.id))L.push(p.id)}return r}}
function cantoNovH(){if(!S||S.mode!=="carr"||!S.car||!(S.car.cnov||[]).length)return "";const L=S.car.cnov.map(id=>squad(S).find(p=>p.id===id)).filter(Boolean);
  if(!L.length)return "";
  return `<div class="card main cantoN"><h3>A torcida fez ${L.length>1?"cantos novos":"um canto novo"}</h3>${L.map(p=>`<div class="kv"><b>${esc(p.name)}</b> <span class="fita t-${p.ap.t>=3?"lenda":"idolo"} sm">${esc(p.ap.n)}</span><button class="chip" data-act="canto" data-id="${p.id}" style="margin-left:6px">Ouvir</button></div>`).join("")}
  <button class="btn alt" data-act="cantoOk" style="margin-top:8px">Fechar</button></div>`}
{const _h=V.hub;V.hub=function(){const h=_h.apply(this,arguments),c=cantoNovH();if(!c)return h;const k=h.indexOf('<div class="card');return k>=0?h.slice(0,k)+c+h.slice(k):c+h}}
{const _ae=apEdH;apEdH=function(p){const h=_ae.apply(this,arguments);if(!h||!isIdol(p))return h;return h+`<button class="btn alt cantoBt" data-act="canto" data-id="${p.id}">Ouvir o canto da torcida</button>`}}
/* card de download na aba de som da loja */
function sxCardH(){const on=sxOn("ligas"),j=sxJob;
  return `<div class="card sxC"><h3>Som das ligas e cantos da torcida</h3><p class="small muted" style="margin:-4px 0 8px">Tema de cada país na central do clube e o canto com o nome dos seus ídolos. É opcional: baixa uma vez${sxMB("ligas")?" ("+sxMB("ligas")+")":""} e fica no aparelho.</p>
  ${j?`<p class="small" style="margin:0"><b>Baixando ${j.g==="ligas"?"o som das ligas":"o pacote"}:</b> ${j.n} de ${j.tot}</p>`:on?`<p class="small" style="margin:0 0 8px"><b>Baixado.</b></p><button class="chip" data-act="sxDel" data-v="ligas">Remover do aparelho</button>`:`<button class="btn" data-act="sxGet" data-v="ligas">Baixar${sxMB("ligas")?" ("+sxMB("ligas")+")":""}</button>`}</div>`}
{const _vl=V.loja;V.loja=function(){const h=_vl.apply(this,arguments);if(typeof lj==="undefined"||lj.tab!=="som")return h;const k=h.indexOf('<div class="card"><h3>Itens</h3>');return k>=0?h.slice(0,k)+sxCardH()+h.slice(k):h+sxCardH()}}
/* prévia do pacote de som na loja */
let somPv=null;
function somOuvir(id){if(somPv){try{somPv.pause()}catch(e){logE(e)}somPv=null}if(!PKSND.has(id)||typeof Audio==="undefined"){lj.msg="A prévia desse pacote ainda não está disponível.";render();return}
  try{const a=new Audio(sndSrc("pack/"+id+"-central.mp3"));a.volume=.6;somPv=a;cantoOn=true;musSync();const stop=()=>{if(somPv===a){try{a.pause()}catch(e){logE(e)}somPv=null;cantoOn=false;musSync()}};a.onended=stop;setTimeout(stop,15000);const fail=()=>{stop();lj.msg="Não deu pra tocar a prévia. Confira se o som do jogo e do celular estão ligados, ou baixe o pacote e tente de novo.";render()};a.onerror=fail;const pr=a.play();if(pr&&pr.catch)pr.catch(fail);lj.msg="Tocando 15 segundos da música da central desse pacote.";render()}catch(e){lj.msg="Não deu pra tocar a prévia neste aparelho.";render()}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="canto"){const id=+(b&&b.dataset?b.dataset.id:v),X=CS||S,p=X&&X.car?squad(X).find(x=>x.id===id):null;if(p)cantoPlay(p);return true}
  if(a==="cantoOk"){if(S&&S.car){S.car.cnov=[];save()}render();return true}
  if(a==="somOuvir"){somOuvir(v);return true}
  if(a==="sxGet"){sxGet(v);return true}
  if(a==="sxDel"){sxDel(v);return true}
  if((a==="ljBuy"||a==="ljEq")&&v&&/^som-/.test(v)){const r=_ca(a,v,b);const it=ljEq("som");if(it&&it.id===v&&!sxOn(v)&&PKSND.has(v))sxGet(v);return r}
  return _ca(a,v,b)}}
