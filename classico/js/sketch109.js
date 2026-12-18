/* sketch 109 (06/dez): mundo vivo, craques raros e o técnico como pessoa.
   1) Campeões de tudo, ano a ano: ligas de todos os países (todas as divisões), copas nacionais, Copa Elite e Prata de cada continente,
      Mundial, Supermundial e torneios de seleção. Tela "Campeões" em Copas.
   2) Futuros craques: no fim de cada ano, as 20 maiores promessas do mundo. Notícias de fora no Mundo da bola
      (ex.: promessa brasileira arrebentando no Brasil quando você está na Europa).
   3) 94 ou mais é raro pra todo mundo: no máximo 14 jogadores no mundo; promessas com teto acima de 93 só as melhores.
   4) Vida do técnico: patrimônio, investimentos que rendem por ano e compras pessoais. */

/* ---------- jogadores do mundo inteiro ---------- */
function allPl(S){const car=S.car,out=[],seen=new Set(),add=(p,club,pais,mine)=>{if(!p||seen.has(p))return;seen.add(p);out.push({p,club,pais,mine:!!mine})};
  try{squad(S).forEach(p=>add(p,car.me,ctOf(car).n,true))}catch(e){}
  try{if(S.season)S.season.tab.forEach(r=>{if(r.team&&r.team.roster)r.team.roster.slots.concat(r.team.roster.bench).forEach(p=>add(p,r.name,ctOf(car).n))})}catch(e){}
  const sqOf=(c,pais)=>{const q=c&&c.sq;if(q&&q.slots)q.slots.concat(q.bench||[]).forEach(p=>add(p,c.n,pais))};
  (car.world||[]).forEach(D=>D.forEach(c=>sqOf(c,ctOf(car).n)));
  Object.keys(car.ext||{}).forEach(k=>(car.ext[k].w||[]).forEach(D=>D.forEach(c=>sqOf(c,CT[k]?CT[k].n:k))));
  try{getSA(car).forEach(k=>k.clubs.forEach(c=>sqOf(c,k.pais)))}catch(e){}
  return out}

/* ---------- 3. craques raros ---------- */
const ELMAX=14,ELPOT=30,ELCAP=93;
function dropTo(p,cap){const d=p.ovr-cap;if(d<=0)return;(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(k=>{p.a[k]=clamp(p.a[k]-d,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]));if(p.ovr>cap)dropTo(p,cap)}
function capElite(S){const L=allPl(S).filter(x=>x.p&&x.p.pos&&!x.p.leg);
  const top=L.filter(x=>x.p.ovr>ELCAP).sort((a,b)=>b.p.ovr-a.p.ovr||(b.p.pot||0)-(a.p.pot||0));
  top.slice(ELMAX).forEach(x=>{dropTo(x.p,ELCAP);if((x.p.pot||0)>ELCAP)x.p.pot=ELCAP});
  const hp=L.filter(x=>(x.p.pot||0)>ELCAP&&x.p.ovr<=ELCAP).sort((a,b)=>(b.p.pot||0)-(a.p.pot||0));
  hp.slice(ELPOT).forEach(x=>{x.p.pot=ELCAP-R(0,2)});
  return {elite:top.slice(0,ELMAX).length,cut:Math.max(0,top.length-ELMAX)}}

/* ---------- 1. campeões ---------- */
const coOf=k=>(CT[k]||{}).co||"SA";
function simChamp(list){if(!list.length)return null;return list.map(c=>[c,c.r+(Math.random()+Math.random()+Math.random()-1.5)*6]).sort((a,b)=>b[1]-a[1])[0][0].n}
function champYear(S){const car=S.car,T=S.season,y=car.year||1,me=car.pais||"BR",C={y,liga:{},nac:{},el:{},pr:{},mund:null,smund:null,nat:null};
  /* ligas */
  C.liga[me]=(car.lgCh||[]).slice();
  Object.keys(car.ext||{}).forEach(k=>{const e=car.ext[k];C.liga[k]=(e.chs||[e.champ]).slice()});
  /* copas nacionais */
  C.nac[me]=T&&T.ko&&T.ko.nac&&T.ko.nac.champ||null;
  Object.keys(car.ext||{}).forEach(k=>{const W=car.ext[k].w;C.nac[k]=simChamp([].concat(...W.slice(0,2)).sort((a,b)=>b.r-a.r).slice(0,12))});
  /* continentais */
  ["SA","EU","AA"].forEach(co=>{const ks=[me].concat(Object.keys(car.ext||{})).filter(k=>coOf(k)===co);const pool=ks.flatMap(k=>(k===me?car.world:car.ext[k].w)[0].slice().sort((a,b)=>b.r-a.r).slice(0,co==="EU"?4:3));
    let sa=[];if(co==="SA")try{sa=getSA(car).flatMap(k=>k.clubs.slice().sort((a,b)=>b.r-a.r).slice(0,2))}catch(e){}
    const P=pool.concat(sa);C.el[co]=simChamp(P);C.pr[co]=simChamp(P.slice().sort((a,b)=>a.r-b.r).slice(0,Math.ceil(P.length/2)))});
  const myCo=coOf(me);if(T&&T.ko){if(T.ko.cont&&T.ko.cont.champ)C.el[myCo]=T.ko.cont.champ;else if(T.ko.cont&&T.ko.cont.won)C.el[myCo]=car.me;if(T.ko.pra&&T.ko.pra.champ)C.pr[myCo]=T.ko.pra.champ}
  C.mund=T&&T.ko&&T.ko.mund&&T.ko.mund.champ||simChamp(Object.values(C.el).filter(Boolean).map(n=>({n,r:80})));
  if(y%4===0)C.smund=T&&T.ko&&T.ko.smund&&T.ko.smund.champ||simChamp(Object.values(C.el).filter(Boolean).map(n=>({n,r:80})).concat(WCX.slice(0,4).map(([n,,r])=>({n,r}))));
  /* seleções */
  const nm=natName(y);let nc=null;if(car.natEnd&&car.natEnd.y===y)nc=car.natEnd.won?"Brasil":null;
  if(!nc){const L=(natKind(y)==="cont"?NATC.concat([["Brasil","CR",0.5]]):NATW.concat([["Brasil","CR",0.5]])).map(x=>({n:x[0],r:80+x[2]*2}));nc=simChamp(L);if(car.natEnd&&car.natEnd.y===y&&!car.natEnd.won&&nc==="Brasil")nc=simChamp(L.filter(x=>x.n!=="Brasil"))}
  C.nat={t:nm,c:nc};
  car.champs=car.champs||{};car.champs[y]=C;return C}

/* ---------- 2. futuros craques ---------- */
function futList(S){const L=allPl(S).filter(x=>x.p&&(x.p.age||30)<=21&&!x.p.leg).sort((a,b)=>((b.p.pot||b.p.ovr)*2+b.p.ovr)-((a.p.pot||a.p.ovr)*2+a.p.ovr)).slice(0,20);
  return L.map(x=>({n:x.p.name,id:x.p.id,age:x.p.age,pos:x.p.pos[0],ovr:x.p.ovr,pot:x.p.pot||x.p.ovr,club:x.club,pais:x.pais,nat:typeof natOf==="function"?natOf(x.p):"",mine:x.mine}))}
/* notícia de fora: uma promessa de outro lugar indo muito bem */
function farNews(S){const car=S.car;try{const here=ctOf(car).n,L=allPl(S).filter(x=>!x.mine&&x.pais!==here&&(x.p.age||30)<=21&&(x.p.pot||0)>=84);if(!L.length)return null;
  const br=L.filter(x=>typeof natOf==="function"&&natOf(x.p)==="Brasil"),x=pick(br.length&&Math.random()<0.6?br:L),p=x.p,nat=typeof natOf==="function"?natOf(p):"";
  const adj=nat==="Brasil"?"brasileira":nat==="Argentina"?"argentina":nat?"de "+nat:"";
  return `Promessa ${adj}, ${p.name} (${p.age} anos, ${p.pos[0]}) está jogando muito pelo ${x.club}, ${x.pais==="Brasil"?"no Brasil":"em "+x.pais}. Olheiros de fora já perguntam o preço.`}catch(e){return null}}
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(car&&M&&ev&&ev.type==="liga"&&ev.r%5===2&&!car.ol){const t=farNews(S);if(t){car.far=(car.far||[]).concat([{y:car.year,t}]).slice(-6)}}}catch(e){logE(e)}return r}}
{const _nf=nvFeed;nvFeed=function(S){const out=_nf.apply(this,arguments);try{const f=(S.car.far||[]).filter(x=>x.y===S.car.year).slice(-1);f.forEach(x=>out.unshift({tag:"Mundo",t:x.t}))}catch(e){}return out.slice(0,5)}}

/* ---------- virada de ano ---------- */
{const _ce=carEnd;carEnd=function(S){const car=S.car;let C=null,F=null;try{F=futList(S)}catch(e){logE(e)}
  const r=_ce.apply(this,arguments);try{C=champYear(S);car.fut=car.fut||{};if(F)car.fut[car.year]=F;const ky=Object.keys(car.fut).map(Number).sort((a,b)=>a-b);while(ky.length>6)delete car.fut[ky.shift()];if(car.end){car.end.champs=C;car.end.fut=F}}catch(e){logE(e)}return r}}
{const _cs=carSeason;carSeason=function(S){try{if(S&&S.car&&!S.car.ol)S.car.elite=capElite(S)}catch(e){logE(e)}const r=_cs.apply(this,arguments);try{if(S&&S.car&&!S.car.ol)S.car.elite=capElite(S)}catch(e){logE(e)}return r}}

/* ---------- tela Campeões ---------- */
const CMPN=()=>({el:{SA:"Copa Elite Sul-Americana",EU:"Copa Elite Europa",AA:"Copa Elite Afro-Asiática"},pr:{SA:"Prata Sul-Americana",EU:"Prata Europa",AA:"Prata Afro-Asiática"}});
function champScrH(S){const car=S.car,ys=Object.keys(car.champs||{}).map(Number).sort((a,b)=>b-a),me=car.pais||"BR",N=CMPN();
  const fy=Object.keys(car.fut||{}).map(Number).sort((a,b)=>b-a)[0],F=fy?car.fut[fy]:null;
  const futH=F?`<div class="card futC"><h3>Futuros craques ${CALY0+fy}</h3><p class="small muted" style="margin:-4px 0 8px">As 20 maiores promessas do mundo, até 21 anos.</p>${F.map((x,i)=>`<div class="futR${x.mine?" me":""}"><b>${i+1}</b><span><b>${esc(x.n)}</b><small>${esc(x.pos)} · ${x.age} anos · ${esc(x.club)}${x.pais?", "+esc(x.pais):""}</small></span><i>${x.ovr}<small>agora</small></i>${x.mine?"":`<button class="chip futGo" data-act="futGo" data-v="${esc(x.n)}">Ver</button>`}</div>`).join("")}</div>`:"";
  const row=(l,v)=>v?`<div class="kv"><b>${esc(l)}:</b> ${esc(v)}${v===car.me?" ★":""}</div>`:"";
  const yH=ys.map((y,j)=>{const C=car.champs[y];const ctry=[me].concat(Object.keys(C.liga).filter(k=>k!==me));
    return `<details class="card fold"${j===0?" open":""}><summary><b>${CALY0+y}</b><span class="muted small">${C.liga[me]&&C.liga[me][0]?"Campeão "+esc(divNm(me,0))+": "+esc(C.liga[me][0]):""}</span></summary>
     <div class="chG"><div class="chT">Mundo</div>${row("Mundial de Clubes",C.mund)}${row("Supermundial de Clubes",C.smund)}${C.nat?row(C.nat.t,C.nat.c):""}</div>
     <div class="chG"><div class="chT">Continentes</div>${["SA","EU","AA"].map(co=>row(N.el[co],C.el[co])+row(N.pr[co],C.pr[co])).join("")}</div>
     ${ctry.map(k=>{const kt=CT[k];if(!kt)return "";return `<div class="chG"><div class="chT">${esc(kt.n)}</div>${(C.liga[k]||[]).map((n,d)=>row(divNm(k,d),n)).join("")}${row(k===me?KN.nac[0]:(NACN[k]||"Copa"),C.nac[k])}</div>`}).join("")}</details>`}).join("");
  return futH+(ys.length?yH:`<div class="card"><h3>Campeões</h3><p class="small muted" style="margin:0">Os campeões de todos os campeonatos do mundo aparecem aqui a partir do fim desta temporada, ano a ano.</p></div>`)}
{const _vh=V.hub;V.hub=function(){const ch=htab==="champ";if(ch)htab="tab";let h=_vh.apply(this,arguments);if(ch)htab="champ";try{if(S&&S.car&&S.season){
  if(/class="nvSub"/.test(h)&&(htab==="tab"||htab==="copa"||htab==="cal"||ch)){h=h.replace(/(<div class="nvSub" role="tablist">[\s\S]*?)(<\/div>)/,`$1<button role="tab" data-act="htab" data-v="champ" aria-selected="${ch}">Campeões</button>$2`);
    if(ch)h=h.replace(/(<button role="tab" data-act="htab" data-v="tab" aria-selected=")true/,"$1false")}
  if(ch){const a=h.indexOf('<div class="nvSub"'),z=a>=0?h.indexOf("</div>",a)+6:-1,nav=h.lastIndexOf('<nav class="nvNav"');
    if(z>0&&nav>z){const dock=h.lastIndexOf('<div class="dock">',nav);const end=dock>z?dock:nav;h=h.slice(0,z)+champScrH(S)+h.slice(end)}else h+=champScrH(S)}}}catch(e){logE(e)}return h}}

/* ---------- 4. vida do técnico ---------- */
const VIDA=[["ap","Apartamento na capital",0.6,"Mais tranquilidade: +0,2 de reputação."],["car","Carro esportivo",0.35,"Chegada de estrela no CT: +0,1 de reputação."],["praia","Casa na praia",1.5,"Férias de verdade: +0,3 de reputação."],["faz","Fazenda no interior",4,"Patrimônio que dá status: +0,5 de reputação."],["jat","Jatinho",10,"Técnico de outro patamar: +0,8 de reputação."]];
const vidaVal=(car,k)=>{const x=VIDA.find(v=>v[0]===k);let sal=0.05;try{sal=Math.max(0.03,salOf(car))}catch(e){}return x?x[2]*sal:0};
const VIDAREP={ap:0.2,car:0.1,praia:0.3,faz:0.5,jat:0.8},INVR=0.06;
function vidaH(car){const has=car.vida||{},inv=car.inv||0,pat=(car.wal||0)+inv+Object.keys(has).reduce((a,k)=>a+vidaVal(car,k)*0.7,0);
  return `<div class="card vidaC"><h3>Vida do técnico</h3>
  <div class="vidaT"><div><small>Patrimônio</small><b>${money(pat)}</b></div><div><small>No bolso</small><b>${money(car.wal||0)}</b></div><div><small>Investido</small><b>${money(inv)}</b></div></div>
  <p class="small muted" style="margin:8px 0 0">Os preços acompanham o seu salário. O dinheiro investido rende ${Math.round(INVR*100)}% por ano, na virada. É com o patrimônio que um dia você compra um clube.</p>
  <div class="row" style="gap:6px;margin-top:8px"><button class="chip" data-act="invPut" data-v="q" ${(car.wal||0)<0.01?"disabled":""}>Investir 25% do bolso</button><button class="chip" data-act="invPut" data-v="all" ${(car.wal||0)<0.01?"disabled":""}>Investir tudo</button><button class="chip" data-act="invOut" ${inv<0.01?"disabled":""}>Resgatar</button></div>
  <div class="lb" style="margin-top:12px">Compras</div>${VIDA.map(([k,n,,t])=>{const v=vidaVal(car,k),own=!!has[k];return `<div class="vidaR"><span><b>${n}</b><small>${t}</small></span>${own?`<i class="pill">Seu</i>`:`<button class="chip" data-act="vidaBuy" data-v="${k}" ${(car.wal||0)<v?"disabled":""}>${money(v)}</button>`}</div>`}).join("")}</div>`}
{const _ce=carEnd;carEnd=function(S){const car=S.car;try{if(car.inv>0){const g=car.inv*INVR;car.inv+=g;car.invG=g}}catch(e){}return _ce.apply(this,arguments)}}
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;
  if(a==="invPut"&&car){const x=v==="all"?(car.wal||0):(car.wal||0)*0.25;car.wal-=x;car.inv=(car.inv||0)+x;fmsg="Investiu "+money(x)+". Rende "+Math.round(INVR*100)+"% por ano.";save();render();return true}
  if(a==="invOut"&&car){const x=car.inv||0;car.inv=0;car.wal=(car.wal||0)+x;fmsg="Resgatou "+money(x)+" pro bolso.";save();render();return true}
  if(a==="vidaBuy"&&car){const val=vidaVal(car,v);if((car.wal||0)<val){fmsg="Falta dinheiro no bolso.";render();return true}car.wal-=val;car.vida=car.vida||{};car.vida[v]=car.year;try{repAdd(car,VIDAREP[v]||0)}catch(e){car.rep=(car.rep||0)+(VIDAREP[v]||0)}
    fmsg=(VIDA.find(x=>x[0]===v)||[])[1]+" comprado.";save();render();return true}
  return _c.apply(this,arguments)}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&htab==="car"&&!S.car.ol){const i=h.indexOf('<div class="card"><h3>Seu bolso</h3>');if(i>=0){let k=i,d=0;const re=/<\/?div\b/g;re.lastIndex=i;let m;while((m=re.exec(h))){if(m[0]==="<div")d++;else{d--;if(!d){k=h.indexOf(">",m.index)+1;break}}}h=h.slice(0,k)+vidaH(S.car)+h.slice(k)}}}catch(e){logE(e)}return h}}

/* promessas no mercado: atalho "Só promessas" e "Ver" a partir dos futuros craques */
{const _c=clubAct;clubAct=function(a,v,b){
  if(a==="futGo"&&S&&S.car){mk.src="all";mk.q=v;mk.age="";mk.club="";mk.pais="";mk.nat="";mk.pos="";mk.ovr="";mk.aff=false;mk.sel=null;htab="merc";render();return true}
  if(a==="mkProm"&&S&&S.car){const on=mk.age==="j"&&mk.sort==="pot";mk.age=on?"":"j";mk.sort=on?"ovr":"pot";if(!on)mk.src="all";render();return true}
  return _c.apply(this,arguments)}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&htab==="merc"&&(typeof mk==="undefined"||mk.sel==null)){const on=mk.age==="j"&&mk.sort==="pot";
  const chip=`<div class="card prmC"><div><b>Promessas</b><small>Até 21 anos, ordenadas pelo potencial que o olheiro enxerga. Joga, evolui e vale ouro na revenda.</small></div><button class="chip" data-act="mkProm" aria-pressed="${on}">${on?"Mostrando promessas":"Só promessas"}</button></div>`;
  const i=h.indexOf('<div class="card"><div class="lb">Buscar pelo nome');h=i>=0?h.slice(0,i)+chip+h.slice(i):h}}catch(e){logE(e)}return h}}
