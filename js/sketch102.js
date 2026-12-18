/* sketch 102 (06/dez): Carreira com visual novo, "Noite de jogo" (mockup A aprovado pelo Marcel).
   - Tema escuro só no hub da Carreira (classe nv no body), letra de placar ("Space Grotesk" condensada).
   - Menu de baixo com 5 seções: Início, Time, Mercado, Clube, Competições. As abas antigas viram sub-abas dentro delas.
   - Início = painel do técnico: "Precisa de você" (o que pede ação), próximo jogo, 4 blocos (Tabela, Caixa, Elenco, Torcida),
     Manchete da rodada e o feed Mundo da bola.
   - Apoio da torcida (0 a 100): sobe com vitória, sequência e título; cai com derrota. Mexe no empurrão em casa,
     na bilheteria e nos sócios. Nada de dificuldade nova: em 50 fica tudo como antes. */
const NVG=[["ini","Início",["jogo"]],["time","Time",["elenco","time"]],["merc","Mercado",["merc"]],["clube","Clube",["car","grp","tro"]],["comp","Copas",["tab","copa"]]];
const NVSUB={elenco:"Elenco",time:"Raio-X",car:"Clube",grp:"Grupo",tro:"Troféus",tab:"Tabela",copa:"Copa"};
const NVIC={ini:'<path d="M3 11 L12 4 L21 11 V20 H14 V14 H10 V20 H3 Z"/>',time:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4 V20 M3 12 H7 M17 12 H21"/><circle cx="12" cy="12" r="3"/>',merc:'<path d="M4 8 H18 L15 5 M20 16 H6 L9 19"/>',clube:'<path d="M3 20 H21 M5 20 V10 L12 5 L19 10 V20 M10 20 V14 H14 V20"/>',comp:'<path d="M7 4 H17 V9 C17 12 15 14 12 14 C9 14 7 12 7 9 Z M7 6 H4 C4 9 5 10 7 10 M17 6 H20 C20 9 19 10 17 10 M12 14 V18 M8 20 H16"/>'};
const nvOn=()=>!!(typeof S!=="undefined"&&S&&S.car&&scr==="hub"&&S.season);
const nvGrp=k=>NVG.find(g=>g[2].includes(k))||NVG[0];
const fanOf=car=>car.fan==null?(car.fan=50):car.fan;
const fanTxt=f=>f>=85?"Em êxtase":f>=68?"Empolgada":f>=45?"Do seu lado":f>=28?"Desconfiada":"Na bronca";

/* ---- torcida ---- */
{const _cr=carRound;carRound=function(S,T,M,ev){const car=S&&S.car;const r=_cr.apply(this,arguments);try{if(car&&M&&ev&&(ev.type==="liga"||T.ko&&T.ko[ev.type])){const f=fanOf(car),s=car.fxS||0;
  let d=M.win===true?3+(s>=3?1:0):M.win===false?-3-(s<=-3?1:0):0;if(M.win===true&&M.gf-M.ga>=3)d+=1;if(T.ko&&T.ko[ev.type]&&M.win===true)d+=1;
  d+=(50-f)*0.04;car.fan=clamp(Math.round((f+d)*10)/10,0,100)}}catch(e){logE(e)}return r}}
{const _ce=carEnd;carEnd=function(S){const car=S.car,pos=S.season?standing(S.season).findIndex(c=>c.me)+1:0;const r=_ce.apply(this,arguments);try{const f=fanOf(car);let d=0;
  if(car.end){if(pos===1)d+=15;else if(car.end.up||car.end.promo)d+=10;if(car.end.down||car.end.rel)d-=12;(car.end.titles||[]).length&&(d+=5)}car.fan=clamp(f+d,0,100)}catch(e){logE(e)}return r}}
{const _ch=carHome;carHome=function(S,O,ev){const r=_ch.apply(this,arguments);try{if(S.car&&S.hb>0)S.hb=S.hb*(0.8+fanOf(S.car)/250)}catch(e){logE(e)}return r}}
{const _fw=fxWhy;fxWhy=function(S,T,M,ev){const W=_fw.apply(this,arguments);try{const f=fanOf(S.car),k=(f-50)/50;if(Math.abs(k)>=0.2){if(isHome(S,ev))W.bi.push([0.08*k,"torcida "+fanTxt(f).toLowerCase()]);W.so.push([0.05*k,"torcida "+fanTxt(f).toLowerCase()])}}catch(e){logE(e)}return W}}

/* ---- o que precisa de você ---- */
function nvNeeds(S){const car=S.car,y=car.year,sq=squad(S),L=[],wi=winInfo(S);
  const add=(t,sub,v,tone)=>L.push({t,sub,v,tone});
  if((car.bids||[]).length)add(pl(car.bids.length,"proposta","propostas")+" por jogador seu","Aceitar ou recusar","merc","y");
  if((car.lof||[]).length)add(pl(car.lof.length,"proposta de empréstimo","propostas de empréstimo"),"Clubes querem jogadores da sua lista","merc","y");
  const out=sq.filter(p=>p.unav>0);if(out.length)add(pl(out.length,"desfalque","desfalques")+" no próximo jogo",out.slice(0,3).map(p=>p.name+" ("+(p.why||"fora")+")").join(", "),"elenco","r");
  const qs=sq.filter(p=>p.qs===y);if(qs.length)add(qs.map(p=>p.name).join(", ")+(qs.length>1?" querem":" quer")+" sair","Jogando pouco","elenco","r");
  const ct=sq.filter(p=>p.ct!=null&&p.ct<=1&&!p.lin);if(ct.length&&ct.some(p=>p.ovr>=DIVT[car.div]))add(pl(ct.length,"contrato acaba","contratos acabam")+" no fim do ano",ct.slice(0,3).map(p=>p.name).join(", "),"elenco","");
  if(car.freeUp>0)add("Nível grátis da diretoria","Escolha uma área da estrutura","car","g");
  if(car.cash<0)add("Caixa no vermelho","Sem contratar até voltar ao azul","car","r");
  if(wi.open&&/até a rodada (\d+)/.test(wi.txt)){const lr=+RegExp.$1,ev=S.season.cal.slice(S.season.step).find(e=>e.type==="liga");if(ev&&lr-(ev.r+1)<=0)add("Último dia da janela","Depois só na próxima janela","merc","y")}
  const sad=sq.filter(p=>(p.moral||0)<=-3);if(sad.length)add(pl(sad.length,"jogador com moral baixa","jogadores com moral baixa"),sad.slice(0,3).map(p=>p.name).join(", "),"time","");
  return L.slice(0,4)}
function nvNeedsH(S,kit){const L=nvNeeds(S);if(kit)L.unshift({t:"Camisa nova da temporada",sub:"3 modelos da diretoria, troca grátis até o 1º jogo",v:"car",tone:"g"});
  return `<section class="nvSec"><h2 class="nvH">Precisa de você</h2>${L.length?`<div class="nvNeeds">${L.map(x=>`<button class="nvNd ${x.tone}" data-act="htab" data-v="${x.v}"><span><b>${esc(x.t)}</b><small>${esc(x.sub)}</small></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"/></svg></button>`).join("")}</div>`:`<p class="nvOk">Tudo em ordem. Bom jogo.</p>`}</section>`}

/* ---- blocos ---- */
function nvTilesH(S){const car=S.car,T=S.season,st=standing(T),pos=st.findIndex(c=>c.me)+1,me=st[pos-1],s=car.fxS||0,f=fanOf(car),sq=squad(S);
  const L=car.lastFin,sal=L?(L.sp||0)+(L.bi||0)+(L.mk||0)+(L.so||0)+(L.tv||0)-(L.o||0):null,W=car.lastWhy||{},why=Object.values(W).flat().filter(x=>x&&Math.abs(x[0])>=0.05).sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]))[0];
  const mo=sq.length?sq.reduce((a,p)=>a+(p.moral||0),0)/sq.length:0,out=sq.filter(p=>p.unav>0).length;
  const seq=s>=2?pl(s,"vitória seguida","vitórias seguidas"):s<=-2?pl(-s,"derrota seguida","derrotas seguidas"):"";
  return `<section class="nvTiles">
   <button class="nvT" data-act="htab" data-v="tab"><small>Tabela</small><b class="nvBig">${pos}º</b><span>${me?pl(me.pts,"ponto","pontos"):""}${seq?" · "+seq:""}</span></button>
   <button class="nvT" data-act="htab" data-v="car"><small>Caixa da rodada</small><b class="nvBig ${sal==null?"":sal<0?"neg":"pos"}">${sal==null?"—":(sal<0?"−":"+")+money(Math.abs(sal))}</b><span>${why?esc((why[0]>0?"+":"−")+Math.round(Math.abs(why[0])*100)+"%: "+why[1]):"Caixa: "+(car.cash<0?"−":"")+money(Math.abs(car.cash))}</span></button>
   <button class="nvT" data-act="htab" data-v="elenco"><small>Elenco</small><b class="nvMid">${mo>=1.5?"Moral alta":mo<=-1.5?"Moral baixa":"Moral normal"}</b><span>${out?pl(out,"desfalque","desfalques"):"Todos à disposição"} · ${sq.length} jogadores</span></button>
   <div class="nvT nvFan"><small>Torcida</small><b class="nvMid">${fanTxt(f)}</b><span class="nvBar"><i style="width:${Math.round(f)}%"></i></span><span>${f>=60?"Empurra mais em casa e enche o estádio":f<=40?"Empurra menos e o estádio esvazia":"Apoio normal"}</span></div>
  </section>`}

/* ---- manchete e feed ---- */
function nvHead(S){const car=S.car,T=S.season,st=standing(T),pos=st.findIndex(c=>c.me)+1,s=car.fxS||0,nm=(car.me||"").split(" ").slice(0,2).join(" ");
  const art=squad(S).slice().sort((a,b)=>(b.sg||0)-(a.sg||0))[0],ag=art&&(art.sg||0);
  if(!T.last.length)return {h:nm+" começa a temporada",s:"A torcida quer saber até onde esse time vai."};
  if(s>=3&&pos===1)return {h:nm+" dispara na ponta",s:pl(s,"vitória seguida","vitórias seguidas")+(ag>=3?" e "+art.name+" com "+pl(ag,"gol","gols")+".":".")};
  if(s>=3)return {h:nm+" engata a "+s+"ª vitória seguida",s:"Já é o "+pos+"º. A torcida "+fanTxt(fanOf(car)).toLowerCase()+"."};
  if(s<=-3)return {h:"Crise: "+pl(-s,"derrota seguida","derrotas seguidas"),s:"A pressão sobe. "+pos+"º na tabela."};
  if(pos===1)return {h:nm+" segue líder",s:ag>=3?art.name+" já tem "+pl(ag,"gol","gols")+" na temporada.":"Ninguém alcança."};
  if(pos>st.length-4&&car.div<LD)return {h:"Alerta na zona de baixo",s:nm+" é o "+pos+"º e precisa reagir."};
  return {h:nm+" é o "+pos+"º",s:T.last[0]}}
function nvFeed(S){const car=S.car,out=[];
  String(car.note||"").split(/(?<=\.)\s+/).map(t=>t.trim()).filter(t=>t.length>12).slice(0,3).forEach(t=>out.push({tag:"Clube",t}));
  (car.mnews||[]).slice(0,3).forEach(t=>out.push({tag:/Disputa/.test(t)?"Disputa":"Mercado",t:t.replace(/^Rodada \d+: /,"")}));
  (car.lnLog||[]).slice(-1).forEach(t=>out.push({tag:"Empréstimo",t}));
  return out.slice(0,5)}
function nvFeedH(S){const H=nvHead(S),F=nvFeed(S);
  return `<section class="nvSec"><h2 class="nvH">Jornal da rodada</h2><article class="nvMan"><small>Manchete</small><b>${esc(H.h)}</b><p>${esc(H.s)}</p></article>
   ${F.length?`<h2 class="nvH" style="margin-top:16px">Mundo da bola</h2>${F.map(x=>`<article class="nvFd"><small class="t-${x.tag==="Disputa"?"r":x.tag==="Clube"?"y":"g"}">${esc(x.tag)}</small><p>${esc(x.t)}</p></article>`).join("")}`:""}</section>`}

/* ---- menu de baixo e sub-abas ---- */
function nvNavH(av){const g=nvGrp(htab)[0],badge=((S.car.bids||[]).length+(S.car.lof||[]).length);
  return `<nav class="nvNav" aria-label="Seções da Carreira">${NVG.map(([k,n,tabs])=>{const v=tabs.find(t=>av.includes(t))||tabs[0];return `<button data-act="htab" data-v="${v}" class="${g===k?"on":""}" aria-current="${g===k?"page":"false"}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NVIC[k]}</svg><span>${n}</span>${k==="merc"&&badge?`<i class="nvBd">${badge}</i>`:""}</button>`}).join("")}</nav>`}
function nvSubH(av){const g=nvGrp(htab),L=g[2].filter(t=>av.includes(t));if(L.length<2)return "";
  return `<div class="nvSub" role="tablist">${L.map(t=>`<button role="tab" data-act="htab" data-v="${t}" aria-selected="${htab===t}">${NVSUB[t]}</button>`).join("")}</div>`}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);if(!nvOn())return h;try{
  let av=["jogo","tab","elenco"];const i=h.indexOf('<div class="tabs ic" role="tablist"><button role="tab" data-act="htab"');
  if(i<0)return h;{const j=h.indexOf("</div>",i)+6;av=[...h.slice(i,j).matchAll(/data-v="([a-z0-9]+)"/g)].map(m=>m[1]);h=h.slice(0,i)+nvSubH(av)+'<div class="nvOld">'+h.slice(i,j)+"</div>"+h.slice(j)}
  if(htab!=="jogo"){const c=h.indexOf('<div class="clubH hd"');if(c>=0){let k=c,dep=0;const re=/<\/?div\b/g;re.lastIndex=c;let m;while((m=re.exec(h))){if(m[0]==="<div")dep++;else{dep--;if(!dep){k=h.indexOf(">",m.index)+1;break}}}h=h.slice(0,c)+h.slice(k)}}
  if(htab==="jogo"){
    h=h.replace(/<button class="btn alt" data-act="htab" data-v="merc" style="margin:12px 0 10px">[^<]*<\/button>/,"");
    let pre="";const c0=h.indexOf('<div class="clubH hd"');if(c0>0){pre=h.slice(0,c0);h=h.slice(c0)}
    const kit=/class="card w kitHint"/.test(pre);if(kit){const a0=pre.indexOf('<div class="card w kitHint"');let k=a0,dep=0;const re=/<\/?div\b/g;re.lastIndex=a0;let mm;while((mm=re.exec(pre))){if(mm[0]==="<div")dep++;else{dep--;if(!dep){k=pre.indexOf(">",mm.index)+1;break}}}pre=pre.slice(0,a0)+pre.slice(k)}
    h=h.replace(/<p class="small" style="margin:12px 0 0;font-weight:600">Jogo (em casa|fora de casa)[^<]*<\/p>/,"");
    const m=h.indexOf('<div class="mup"');if(m>=0)h=h.slice(0,m)+nvNeedsH(S,kit)+pre+h.slice(m);
    const a=h.indexOf('<div class="card"><div class="rol">');const ins=nvTilesH(S)+nvFeedH(S);
    if(a>=0)h=h.slice(0,a)+ins+h.slice(a);else{const d=h.lastIndexOf('<div class="dock">');h=d>=0?h.slice(0,d)+ins+h.slice(d):h+ins}}
  h+=nvNavH(av)}catch(e){logE(e)}return h}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"&&document.body)document.body.classList.toggle("nv",nvOn()&&!!document.querySelector(".nvNav"))}catch(e){}return r}}
