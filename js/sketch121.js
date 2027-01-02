/* sketch 121: segunda e terceira camisa, e o editor do mundo.
   Camisas: a principal continua como era. A segunda e a terceira têm 3 sugestões cada e podem ser montadas.
   No jogo: em casa vai a principal; fora vai a segunda; se a cor bater com a do adversário, entra a próxima que não bate.
   Editor do mundo: renomear qualquer clube (o seu ou de outro), o nome de cada campeonato e copa nacional, e o estádio.
   Hoje é grátis (ED_PAGO=false). Quando virar pago, cada troca custa ED_PRECO moedas. Nome de clube muda na virada do ano;
   campeonato e estádio mudam na hora. O histórico guarda os nomes antigos. */
const ED_PAGO=false,ED_PRECO=50;

/* ---------- camisas 2 e 3 ---------- */
const KITOF0=kitOf,KOPT0=kitOpts;let K3ON=false;
function kitsOf(car){const k1=KITOF0(car);car.kits=car.kits||[];const o=KOPT0(car);
  const dflt=[[k1[1],k1[0],0],[o[2][2]&&colDist(o[2][0],k1[0])>90?o[2][0]:"#E9EEF3",k1[0],(k1[2]+2)%5]];
  for(let j=0;j<2;j++)if(!car.kits[j]||!car.kits[j].c)car.kits[j]={c:[dflt[j][0],dflt[j][1]],p:dflt[j][2]};
  return [k1,[car.kits[0].c[0],car.kits[0].c[1],car.kits[0].p],[car.kits[1].c[0],car.kits[1].c[1],car.kits[1].p]]}
function kitAlts(car,j){const k=kitsOf(car),a=k[0][0],b=k[0][1],h=hsh(car.me+"|"+car.year+"|"+j);
  const acc=["#E9EEF3","#16181A","#2EE6C4","#2B4C9B","#C8382B","#1F8A4C","#7DB7E8"].filter(x=>colDist(x,a)>90);
  return j===1?[[b,a,0],[acc[0]||"#E9EEF3",a,1+h%4],[acc[1]||"#16181A",b,0]]:[[acc[2]||"#2EE6C4",a,0],[acc[3]||"#2B4C9B",acc[0]||"#E9EEF3",1+(h>>>3)%4],["#16181A",acc[2]||"#2EE6C4",3]]}
let K2E=null,K2T=1;
function kit2CardH(car){if(!car||car.ol)return "";const K=kitsOf(car),open=kitOpen(S),sw=c=>`<span class="kitS">${shirtSvg(c)}</span>`;
  const tab=`<div class="tabs sm">${[[1,"Segunda"],[2,"Terceira"]].map(([j,t])=>`<button data-act="k2T" data-v="${j}" aria-selected="${K2T===j}">${t}</button>`).join("")}</div>`;
  const row=`<div class="k2R">${K.map((k,j)=>`<div class="k2I${j===K2T?" on":""}">${sw(k)}<small>${["Principal","Segunda","Terceira"][j]}</small></div>`).join("")}</div>`;
  if(!open)return `<div class="card kitC"><h3>Uniformes</h3>${row}<p class="small muted" style="margin:6px 0 0">Em casa vai a principal, fora a segunda. Se a cor bater com a do adversário, entra a próxima. As camisas mudam na virada do ano, antes do primeiro jogo.</p></div>`;
  const e=K2E&&K2E.j===K2T?K2E:(K2E={j:K2T,c:[K[K2T][0],K[K2T][1]],p:K[K2T][2]});
  return `<div class="card kitC main"><h3>Uniformes</h3>${row}<p class="small muted" style="margin:6px 0 10px">Em casa vai a principal, fora a segunda. Se a cor bater com a do adversário, entra a próxima.</p>${tab}
   <div class="kitO">${kitAlts(car,K2T).map((o,i)=>`<button class="kitB${K[K2T].join()===o.join()?" on":""}" data-act="k2Pick" data-v="${i}">${sw(o)}<small>${KITP[o[2]]}</small></button>`).join("")}</div>
   <details class="fold"${K2E&&K2E.open?" open":""}><summary><b>Montar a ${K2T===1?"segunda":"terceira"}</b></summary><div class="kitE"><div class="kitP">${sw([e.c[0],e.c[1],e.p])}</div><div>
   <div class="lb">Padrão</div><div class="row">${KITP.map((n,j)=>`<button class="chip" data-act="k2E" data-k="p" data-v="${j}" aria-pressed="${e.p===j}">${n}</button>`).join("")}</div>
   <div class="lb">Cor principal</div><div class="pal">${KPAL.map(x=>`<button class="pc${e.c[0]===x?" on":""}" style="background:${x}" data-act="k2E" data-k="c0" data-v="${x}" aria-label="cor"></button>`).join("")}</div>
   <div class="lb">Segunda cor</div><div class="pal">${KPAL.map(x=>`<button class="pc${e.c[1]===x?" on":""}" style="background:${x}" data-act="k2E" data-k="c1" data-v="${x}" aria-label="cor"></button>`).join("")}</div>
   <button class="btn alt" data-act="k2Save" style="margin-top:10px">Usar esta camisa</button></div></div></details></div>`}
{const _pk=pitchKits;pitchKits=function(){const r=_pk.apply(this,arguments);try{if(!S||!S.car||S.car.ol||typeof M==="undefined"||!M||!M.opp||M.done)return r;const car=S.car,K=kitsOf(car),opp=teamCol(M&&M.opp?(M.opp.key||M.opp.name):"",["#E9EEF3","#181E26"]);
    let home=true;try{home=isHome(S,seasonEvent(S.season,S))}catch(e){}
    const order=home?[0,1,2]:[1,0,2],pickK=order.map(j=>K[j]).find(k=>colDist(k[0],opp[0])>=90);if(!pickK)return r;
    return [pickK,colDist(pickK[0],opp[0])>=90?opp:r[1]]}catch(e){logE(e)}return r}}

/* as 3 camisas no mesmo card da camisa da temporada, com a mesma arte */
let KSLOT=0;
{const _ko=kitOpts;kitOpts=function(car){if(KSLOT>0)try{return kitAlts(car,KSLOT)}catch(e){}return _ko.apply(this,arguments)}}
{const _kc=kitCardH;kitCardH=function(car){if(!car)return _kc.apply(this,arguments);let h;
  if(KSLOT>0){const k3=K3ON;K3ON=true;try{h=_kc.apply(this,arguments)}finally{K3ON=k3}
    const nm=KSLOT===1?"Segunda camisa":"Terceira camisa";h=h.replace(/Camisa oficial/i,nm).replace("Montar a minha","Montar a "+(KSLOT===1?"segunda":"terceira")).replace("Usar esta camisa","Usar como "+nm.toLowerCase())}
  else h=_kc.apply(this,arguments);
  return h}}
const k3TabsH=()=>`<div class="tabs sm k3T">${["Principal","Segunda","Terceira"].map((t,j)=>`<button data-act="k3T" data-v="${j}" aria-selected="${KSLOT===j}">${t}</button>`).join("")}</div><p class="small muted" style="margin:6px 0 10px">Em casa vai a principal, fora a segunda. Se a cor bater com a do adversário, entra a próxima.</p>`;

if(typeof kitHeroH==="function"){const _kh=kitHeroH;kitHeroH=function(car){if(!car||!(KSLOT>0))return _kh.apply(this,arguments);const k3=K3ON;K3ON=true;
  let h;try{h=_kh.apply(this,arguments)}finally{K3ON=k3}return h.replace(/Camisa oficial/i,KSLOT===1?"Segunda camisa":"Terceira camisa")}}

kitOf=function(car){if(K3ON&&KSLOT>0&&car&&S&&car===S.car){const K=kitsOf(car);return K[KSLOT]}return KITOF0.apply(this,arguments)};

/* ---------- editor do mundo ---------- */
let EDT="club",EDK=null,EDMSG="";
const EDDN={};Object.keys(CT).forEach(k=>{EDDN[k]=(CT[k].dn||DN3.slice(0,CT[k].T.length)).slice()});
const EDNAC=Object.assign({},NACN),EDKN=KN.nac[0];
function edApply(car){Object.keys(CT).forEach(k=>{CT[k].dn=EDDN[k].slice()});Object.assign(NACN,EDNAC);KN.nac[0]=NACN[(car&&car.pais)||"BR"]||EDKN;if(!car||!car.lgN)return;
  Object.keys(car.lgN).forEach(key=>{const [k,d]=key.split(":"),v=car.lgN[key];if(!CT[k]||!v)return;if(d==="nac"){if(k===(car.pais||"BR"))KN.nac[0]=v;NACN[k]=v}else CT[k].dn[+d]=v});
  try{setCtry(car)}catch(e){}}
function edCost(car){if(!ED_PAGO)return 0;return ED_PRECO}
function edPay(car){const c=edCost(car);if(!c)return true;try{if(typeof ljCoins==="function"&&ljCoins()<c)return false;if(typeof ljSpend==="function")return ljSpend(c)!==false}catch(e){}return false}
function edAllClubs(car,k){const me=car.pais||"BR",W=k===me?car.world:(getExt(car)[k]||{}).w;return (W||[]).map((D,d)=>({d,L:D.map(c=>c.n).sort((a,b)=>a.localeCompare(b))}))}
function edValid(car,t){t=String(t||"").replace(/\s+/g," ").trim();if(t.length<3)return [null,"Nome curto demais."];if(t.length>34)return [null,"Nome longo demais."];
  const all=new Set();bibWorlds(car).forEach(([,W])=>W.forEach(D=>D.forEach(c=>all.add(c.n.toLowerCase()))));Object.values(car.edQ||{}).forEach(n=>all.add(n.toLowerCase()));
  if(all.has(t.toLowerCase()))return [null,"Já existe um clube com esse nome."];return [t,""]}
/* troca de nome de clube, aplicada na virada (antes das tabelas serem montadas) */
function edRen(S,old,nw){const car=S.car,x=bibClub(car,old);if(!x)return false;const c=x.c;c.n=nw;try{c.sg=sgOf(nw)}catch(e){}
  if(typeof COL!=="undefined"&&COL[old])COL[nw]=COL[old];if(typeof CLX!=="undefined")CLX[nw]=Object.assign({},CLX[old]||{},{sg:c.sg});if(typeof ESCX!=="undefined"&&ESCX[old])ESCX[nw]=ESCX[old];
  const fixP=p=>{if(p&&p.country===old)p.country=nw};if(c.sq)(c.sq.slots||[]).concat(c.sq.bench||[]).forEach(fixP);
  if(car.me===old){car.me=nw;if(car.own&&car.own.n===old)car.own.n=nw;[].concat(S.slots.map(z=>z.p),S.bench,S.res||[]).forEach(fixP);if(car.s17&&car.s17.club===old)car.s17.club=nw}
  try{(car.grp&&car.grp.clubs||[]).forEach(G=>{if(G.n===old)G.n=nw})}catch(e){}
  Object.values(car.bibInv||{}).forEach(G=>{G.cl=(G.cl||[]).map(n=>n===old?nw:n)});
  car.edOld=(car.edOld||[]).concat([[old,nw,car.year]]);return true}
{const _cs=carSeason;carSeason=function(S){try{const car=S&&S.car;if(car&&car.edQ){Object.keys(car.edQ).forEach(o=>edRen(S,o,car.edQ[o]));car.edQ={}}}catch(e){logE(e)}return _cs.apply(this,arguments)}}
function edCardH(car){if(!car||car.ol)return "";edApply(car);const me=car.pais||"BR",K=EDK||me,ks=[me].concat(Object.keys(CT).filter(k=>k!==me)),q=car.edQ||{};
  const tabs=`<div class="tabs sm">${[["club","Clubes"],["lig","Campeonatos"],["est","Estádio"]].map(([k,t])=>`<button data-act="edT" data-v="${k}" aria-selected="${EDT===k}">${t}</button>`).join("")}</div>`;
  const ctry=`<div class="edK">${ks.map(k=>`<button class="chip" data-act="edK" data-v="${k}" aria-pressed="${K===k}">${esc(CT[k].n)}</button>`).join("")}</div>`;
  const price=ED_PAGO?`Cada troca custa ${ED_PRECO} moedas.`:"Grátis nesta versão de teste.";
  let body="";
  if(EDT==="club"){const G=edAllClubs(car,K);body=ctry+`<label class="lb" for="edC">Clube</label><select id="edC" class="edS">${G.map(g=>`<optgroup label="${esc(divNm(K,g.d))}">${g.L.map(n=>`<option value="${esc(n)}"${n===car.me?" selected":""}>${esc(n)}${q[n]?" → "+esc(q[n]):""}</option>`).join("")}</optgroup>`).join("")}</select>
     <label class="lb" for="edN">Nome novo</label><input id="edN" maxlength="34" placeholder="Ex.: Real Pedreira" aria-label="Nome novo do clube"><button class="btn alt" data-act="edClub" style="margin-top:10px">Trocar na virada do ano</button>
     ${Object.keys(q).length?`<div class="lb" style="margin-top:12px">Trocas marcadas pra virada</div>${Object.keys(q).map(o=>`<div class="vidaR"><span><b>${esc(o)}</b><small>vira ${esc(q[o])}</small></span><button class="chip" data-act="edUndo" data-v="${esc(o)}">Desfazer</button></div>`).join("")}`:""}`}
  if(EDT==="lig"){const kt=CT[K],me2=K===me;body=ctry+kt.dn.map((n,d)=>`<label class="lb" for="edL${d}">${d+1}ª divisão</label><input id="edL${d}" maxlength="34" value="${esc(n)}">`).join("")+
     `<label class="lb" for="edLn">Copa nacional</label><input id="edLn" maxlength="34" value="${esc(me2?KN.nac[0]:(NACN[K]||"Copa"))}"><div class="row" style="gap:8px;margin-top:10px"><button class="btn alt" data-act="edLig">Salvar nomes</button><button class="chip" data-act="edLigR">Voltar ao original</button></div>`}
  if(EDT==="est")body=`<label class="lb" for="edE">Nome do estádio do ${esc(car.me)}</label><input id="edE" maxlength="40" value="${esc(car.estN||"")}" placeholder="Ex.: Estádio da Pedreira"><button class="btn alt" data-act="edEst" style="margin-top:10px">Salvar nome do estádio</button>`;
  return `<details class="card fold edC"${EDMSG||EDT!=="club"||EDK?" open":""}><summary><b>Editor do mundo</b> <span class="muted small">clubes, campeonatos e estádio</span></summary>
   <p class="small muted" style="margin:6px 0 8px">Deixe o mundo do seu jeito. ${price} Nome de clube muda na virada do ano; o histórico guarda o nome antigo.</p>${EDMSG?`<p class="small planst fb">${esc(EDMSG)}</p>`:""}${tabs}${body}</details>`}

/* ---------- ações ---------- */
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;const val=id=>{const el=typeof document!=="undefined"&&document.getElementById(id);return el?el.value:""};
  if(a==="k3T"){KSLOT=+v||0;KE=null;render();return true}
  if(KSLOT>0&&car&&(a==="kitPick"||a==="kitE"||a==="kitSave")){kitsOf(car);const j=KSLOT-1,cur=car.kits[j];
    if(a==="kitPick"){if(!kitOpen(S))return true;const o=kitAlts(car,KSLOT)[+v];if(o)car.kits[j]={c:[o[0],o[1]],p:o[2]};KE=null;save();render();return true}
    if(a==="kitE"){const k=b.dataset.k;KE=KE||{c:cur.c.slice(),p:cur.p};KE.open=true;if(k==="p")KE.p=+v;else KE.c[k==="c0"?0:1]=v;render();return true}
    if(a==="kitSave"){if(kitOpen(S)&&KE){car.kits[j]={c:KE.c.slice(),p:KE.p};KE=null;save()}render();return true}}
  if(a==="k2T"){K2T=+v||1;K2E=null;render();return true}
  if(a==="k2Pick"&&car&&kitOpen(S)){const o=kitAlts(car,K2T)[+v];if(o){kitsOf(car);car.kits[K2T-1]={c:[o[0],o[1]],p:o[2]};K2E=null;fmsg="";save()}render();return true}
  if(a==="k2E"&&car){const K=kitsOf(car);K2E=K2E&&K2E.j===K2T?K2E:{j:K2T,c:[K[K2T][0],K[K2T][1]],p:K[K2T][2]};K2E.open=true;const k=b.dataset.k;if(k==="p")K2E.p=+v;else K2E.c[k==="c0"?0:1]=v;render();return true}
  if(a==="k2Save"&&car&&K2E&&kitOpen(S)){kitsOf(car);car.kits[K2T-1]={c:K2E.c.slice(),p:K2E.p};K2E=null;save();render();return true}
  if(a==="edT"){EDT=v;EDMSG="";render();return true}
  if(a==="edK"){EDK=v;EDMSG="";render();return true}
  if(a==="edClub"&&car){const old=val("edC");const [t,er]=edValid(car,val("edN"));if(!old){EDMSG="Escolha um clube.";render();return true}if(!t){EDMSG=er;render();return true}
    if(!edPay(car)){EDMSG="Faltam moedas pra essa troca.";render();return true}car.edQ=car.edQ||{};car.edQ[old]=t;EDMSG="Combinado: o "+old+" vira "+t+" na virada do ano.";save();render();return true}
  if(a==="edUndo"&&car){if(car.edQ)delete car.edQ[v];EDMSG="Troca desfeita.";save();render();return true}
  if(a==="edLig"&&car){const K=EDK||car.pais||"BR",kt=CT[K];if(!edPay(car)){EDMSG="Faltam moedas pra essa troca.";render();return true}car.lgN=car.lgN||{};
    EDDN[K].forEach((n0,d)=>{const t=val("edL"+d).replace(/\s+/g," ").trim();if(t&&t!==n0)car.lgN[K+":"+d]=t.slice(0,34);else delete car.lgN[K+":"+d]});
    const tn=val("edLn").replace(/\s+/g," ").trim(),n0=K===(car.pais||"BR")?EDKN:(EDNAC[K]||"Copa");if(tn&&tn!==n0)car.lgN[K+":nac"]=tn.slice(0,34);else delete car.lgN[K+":nac"];
    edApply(car);EDMSG="Nomes de "+kt.n+" salvos.";save();render();return true}
  if(a==="edLigR"&&car){const K=EDK||car.pais||"BR";Object.keys(car.lgN||{}).forEach(k=>{if(k.startsWith(K+":"))delete car.lgN[k]});edApply(car);EDMSG="Nomes originais de volta.";save();render();return true}
  if(a==="edEst"&&car){const t=val("edE").replace(/\s+/g," ").trim().slice(0,40);if(!edPay(car)){EDMSG="Faltam moedas pra essa troca.";render();return true}car.estN=t;EDMSG=t?"Estádio agora se chama "+t+".":"Nome do estádio apagado.";save();render();return true}
  return _c.apply(this,arguments)}}
{const _vh=V.hub;V.hub=function(){try{if(S&&S.car)edApply(S.car)}catch(e){}let h;K3ON=htab==="car";try{h=_vh.apply(this,arguments)}finally{K3ON=false}try{if(!S||!S.car||S.mode!=="carr"||htab!=="car")return h;const car=S.car,add=car.ol?"":edCardH(car);{const a0=h.indexOf('class="card kitC');const i=a0>=0?h.indexOf("</h3>",a0):-1;if(i>0)h=h.slice(0,i+5)+k3TabsH()+h.slice(i+5)}if(car.ol)return h;
  const m=h.match(/<details class="card fold( cust)?"/);if(m){const i=h.indexOf(m[0]);h=h.slice(0,i)+add+h.slice(i)}else{const j=h.lastIndexOf('<div class="dock">');h=j>0?h.slice(0,j)+add+h.slice(j):h+add}}catch(e){logE(e)}return h}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=`
.k2R{display:flex;gap:10px;justify-content:space-around;margin:4px 0 6px}.k2I{display:flex;flex-direction:column;align-items:center;gap:2px;opacity:.75}.k2I.on{opacity:1}.k2I small{font-size:11px}.k2I .kitS svg{width:58px;height:58px}
.edK{display:flex;gap:6px;overflow-x:auto;padding:6px 0 8px}.edK .chip{flex:0 0 auto}.edC select,.edC input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;background:rgba(0,0,0,.3);color:inherit;border:1px solid rgba(255,255,255,.15);font:inherit;margin-top:4px}.edC .btn{width:100%;box-sizing:border-box}.edC .row .btn{flex:1}.edC .lb{display:block;margin-top:10px}.edS{padding:10px;border-radius:10px;background:rgba(0,0,0,.3);color:inherit;border:1px solid rgba(255,255,255,.15);font:inherit}`;document.head.appendChild(st)}}catch(e){}
