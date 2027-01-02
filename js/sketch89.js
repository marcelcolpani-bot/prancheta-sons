/* sketch 89 (24/nov): Campeonato online com clube fundado por você (todo mundo nasce igual), conquistas ampliadas e duelos mais fundos. */

/* ================= 1. Campeonato online: funde o seu clube =================
   Todo clube online nasce igual: força OLR na 4ª divisão, estrutura nível 1, sem começo turbinado.
   Você escolhe nome, apelido, estádio, escudo e cores. Você é o fundador (dono): ninguém te demite. */
const OLR=68;
function olZ(){return setup.olz||(setup.olz={n:"",a:"",e:"",f:1,sy:"1-1",pt:0,c:["#F2C230","#16261D"]})}
function olRead(){const z=olZ(),g=id=>{const el=typeof document!=="undefined"&&document.getElementById(id);return el?String(el.value):null};
  const n=g("olN"),a=g("olA"),e=g("olE");if(n!=null)z.n=n;if(a!=null)z.a=a;if(e!=null)z.e=e;return z}
const olClean=(s,n)=>String(s==null?"":s).replace(/[<>&"'`\\]/g,"").replace(/\s+/g," ").trim().slice(0,n);
olNew=function(){setup.mode="carr";setup.ins=Z();setup.cpais="BR";setup.cworld=mkWorld("BR");
  setup.cworld[3].forEach(c=>{c.r=OLR});carCols({world:setup.cworld});
  setup.olc=1;setup.len="curta";setup.cdif=0;setup.turbo=0;setup.cdiv=3;setup.cclub=null;setup.olz=null;setup.olMsg="";olZ();go("olnew")};
function olEscPv(z,w){ESC3=z.c[2]||null;try{return escDraw(z.f,z.pt,+z.sy.split("-")[0],+z.sy.split("-")[1],z.c[0],z.c[1],w||72)}finally{ESC3=null}}
V.olnew=function(){const z=olZ(),t=(k,v)=>escTile(z,k,v);
  return `<div class="top"><h2>Campeonato online</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>
 <div class="card main" style="margin-top:0"><p style="margin:0 0 8px"><b>Uma rodada por dia, às 20h de Brasília.</b> Deixe o time, a tática e as ordens prontos: o jogo roda sozinho na hora e você vê o resultado quando abrir.</p>
 <p class="muted small" style="margin:0">Temporada de um mês, com liga, Copa Nacional, Continental e Mundial. <b>Todo clube nasce igual</b>: força ${OLR} na 4ª divisão, estrutura no nível 1, sem atalho pago. Sobem 3, caem 3. Por enquanto os outros clubes são do jogo; com o servidor, viram pessoas de verdade.</p></div>
 <div class="card olF"><h3>Funde o seu clube</h3>
  <div class="czH">${olEscPv(z)}<div><b>${esc(olClean(z.n,34)||"Seu clube")}</b>${z.a?`<i class="cAp" style="display:block">${esc(olClean(z.a,30))}</i>`:""}<small class="muted">${esc(olClean(z.e,40)||"Estádio sem nome")}</small></div></div>
  <label class="small olL">Nome do clube<input id="olN" class="dlIn" maxlength="34" value="${esc(z.n)}" placeholder="Ex.: Unidos da Serra FC"></label>
  <label class="small olL">Apelido (opcional)<input id="olA" class="dlIn" maxlength="30" value="${esc(z.a)}" placeholder="Ex.: o Leão da Serra"></label>
  <label class="small olL">Nome do estádio<input id="olE" class="dlIn" maxlength="40" value="${esc(z.e)}" placeholder="Ex.: Estádio da Pedreira"></label>
  <div class="lb">Cor principal</div><div class="pal">${KPAL.map(x=>`<button class="pc${z.c[0]===x?" on":""}" style="background:${x}" data-act="olSet" data-k="c0" data-v="${x}" aria-label="cor principal"></button>`).join("")}</div>
  <div class="lb">Segunda cor</div><div class="pal">${KPAL.map(x=>`<button class="pc${z.c[1]===x?" on":""}" style="background:${x}" data-act="olSet" data-k="c1" data-v="${x}" aria-label="segunda cor"></button>`).join("")}</div>
  <div class="lb">Terceira cor (opcional, pra clube tricolor)</div><div class="pal"><button class="pc pcN${z.c[2]?"":" on"}" data-act="olSet" data-k="c2" data-v="" aria-label="sem terceira cor">×</button>${KPAL.map(x=>`<button class="pc${z.c[2]===x?" on":""}" style="background:${x}" data-act="olSet" data-k="c2" data-v="${x}" aria-label="terceira cor"></button>`).join("")}</div>
  <div class="lb">Forma do escudo</div><div class="czF czG">${[1,2,3,4,5,6,7,8].map(f=>`<button class="czB${z.f===f?" on":""}" data-act="olSet" data-k="f" data-v="${f}" aria-label="forma ${f}">${t("f",f)}</button>`).join("")}</div>
  <div class="lb">Símbolo</div><div class="czS czG">${[1,2].flatMap(s=>Array.from({length:16},(_,j)=>s+"-"+(j+1))).map(q=>`<button class="czB${z.sy===q?" on":""}" data-act="olSet" data-k="sy" data-v="${q}" aria-label="símbolo">${t("sy",q)}</button>`).join("")}</div>
  <div class="lb">Desenho</div><div class="czF czG">${[0,1,2,3].map(j=>`<button class="czB${z.pt===j?" on":""}" data-act="olSet" data-k="pt" data-v="${j}" aria-label="${ESCPN[j]}">${t("pt",j)}</button>`).join("")}</div>
  <p class="small muted" style="margin:10px 0 0">Formas, símbolos e desenhos extras da loja entram depois, em Personalizar o clube. Nome e estádio também dá pra trocar lá.</p>
  ${setup.olMsg?`<p class="small planst" style="margin:8px 0 0">${esc(setup.olMsg)}</p>`:""}</div>
 <div class="dock"><button class="btn" data-act="olGo">Fundar e escolher a formação</button></div>`};
function olFound(){const z=olRead(),n=olClean(z.n,34),W=setup.cworld;
  if(n.length<3)return "Dê um nome ao clube, com pelo menos 3 letras.";
  const all=[].concat(...W).map(c=>c.n.toLowerCase());if(all.includes(n.toLowerCase()))return "Já existe um clube com esse nome. Escolha outro.";
  if(colDist(z.c[0],z.c[1])<40)return "Escolha duas cores diferentes, pra o escudo e a camisa aparecerem.";
  const c=W[3][0];c.n=n;c.sg=sgOf(n);c.ap=olClean(z.a,30)||undefined;c.sy=z.sy;c.r=OLR;c.fund=1;
  COL[n]=z.c.slice();ESCX[n]={f:z.f,sy:z.sy,pt:z.pt};carCols({world:W});COL[n]=z.c.slice();ESCX[n]={f:z.f,sy:z.sy,pt:z.pt};
  setup.cclub=n;setup.olFund={n,e:olClean(z.e,40)||"Estádio "+(c.sg||n),cz:{f:z.f,sy:z.sy,pt:z.pt,c:z.c.slice()}};return ""}
{const _cw=carNew;carNew=function(){const F=setup.olc?setup.olFund:null;const car=_cw.apply(this,arguments);
  if(F&&car&&car.ol&&car.me===F.n){car.own={n:F.n,y:car.year,paid:0,warn:0,fund:1};car.cz=F.cz;car.estN=F.e;car.fund=1;custApply(car);setup.olFund=null;
    try{if(typeof cqGive==="function")cqGive("olFund")}catch(e){logE(e)}}
  return car}}
/* nome do estádio: aparece na central e dá pra trocar em Personalizar o clube (dono) */
const estNm=car=>car&&car.estN?car.estN:"";
{const _hub=V.hub;V.hub=function(){let h=_hub.apply(this,arguments);const car=S&&S.car;
  if(estNm(car))h=h.replace("Jogo em casa: bilheteria","Jogo em casa, no "+esc(estNm(car))+": bilheteria");return h}}
{const _cc=custCardH;custCardH=function(car){let h=_cc.apply(this,arguments);if(!isOwner(car)||CZT!=="nome")return h;
  const box=`<div class="lb" style="margin-top:14px">Nome do estádio</div><input id="czE" maxlength="40" value="${esc(estNm(car))}" aria-label="Nome do estádio" placeholder="Ex.: Estádio da Pedreira"><button class="btn alt" data-act="czEst" style="margin-top:10px">Salvar nome do estádio</button>`;
  return h.replace(/<\/details>$/,box+"</details>")}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="olcNew"){if(v!=="novo"&&loadSave("ol"))return handleResume("ol");/* já tem clube: abre ele, nunca começa outro por cima */olNew();return true}
  if(a==="olSet"){const z=olRead(),k=b&&b.dataset?b.dataset.k:"";if(k==="f")z.f=+v;else if(k==="sy")z.sy=v;else if(k==="pt")z.pt=+v;else if(k==="c0")z.c=[v].concat(z.c.slice(1));else if(k==="c1")z.c=[z.c[0],v].concat(z.c.slice(2));else if(k==="c2")z.c=v?[z.c[0],z.c[1],v]:[z.c[0],z.c[1]];setup.olMsg="";render();return true}
  if(a==="olGo"){const er=olFound();if(er){setup.olMsg=er;render();return true}go("setup");return true}
  if(a==="czEst"&&S&&S.car&&isOwner(S.car)){const el=document.getElementById("czE"),t=olClean(el?el.value:"",40);if(t.length<3){fmsg="Clube: nome de estádio curto demais.";render();return true}
    S.car.estN=t;fmsg="Clube: o estádio agora se chama "+t+".";save();render();return true}
  return _ca(a,v,b)}}
{const _su=V.setup;V.setup=function(){let h=_su.apply(this,arguments);if(setup.mode==="carr"&&setup.olc)h=h.replace('data-to="cnew"','data-to="olnew"').replace("<h2>Carreira</h2>","<h2>Campeonato online</h2>");return h}}

/* ================= 2. Conquistas: contadores de partida ================= */
{const _st=stepTick;stepTick=function(S,M){const r=_st.apply(this,arguments);if(M&&M.gf<M.ga)M._bh=1;return r}}
{const _cr=carRec;carRec=function(S,M){const r=_cr.apply(this,arguments);try{cqMatch(S,M);cqCheck(S)}catch(e){logE(e)}return r}}

/* ================= 3. Duelos: perfil, Escada, Desafio da semana, rivalidades ================= */
/* Escada: 10 degraus contra times da casa, cada um mais forte. Do 7º em diante o técnico rival mexe mais. Sem prêmio em dinheiro: vale a conquista e a faixa. */
const ESC=[["Várzea do Seu Zé",72,"equil","4-4-2","Várzea do Seu Zé"],["Pelada de Domingo",74,"pressao","4-3-3","Pelada de Domingo FC"],["Escolinha do Tio Beto",76,"posse","4-3-3","Escolinha Tio Beto"],
 ["Operários da Fábrica",78,"retranca","5-3-2","Operários FC"],["Juventude da Praia",80,"pressao","4-2-3-1","Juventude da Praia"],["Ferroviários do Sul",82,"area","4-4-2","Ferroviários do Sul"],
 ["Academia Paulistana",84,"posse","4-2-3-1","Academia Paulistana"],["Estrela do Norte",86,"equil","4-3-3","Estrela do Norte"],["Seleção dos Craques",88,"pressao","4-3-3","Seleção dos Craques"],["Os Imortais",90,"posse","4-2-3-1","Os Imortais"]];
const SEMN=[["Expresso do Cerrado","Cerrado EC"],["Tubarões do Litoral","Tubarões FC"],["Leões da Serra","Leões da Serra"],["Furacão do Vale","Furacão do Vale"],["Águias do Planalto","Águias do Planalto"],["Corsários do Porto","Corsários do Porto"]];
const SEMP=["pressao","posse","retranca","area","equil"],SEMF=["4-3-3","4-4-2","4-2-3-1","5-3-2","3-5-2"];
function semKey(){return typeof vitWeek==="function"?vitWeek():String(Math.floor(Date.now()/6048e5))}
function semBot(){const k=semKey(),h=hsh("sem"+k),n=SEMN[h%SEMN.length];return [n[0],85+(h>>>4)%4,SEMP[(h>>>8)%SEMP.length],FORMS[SEMF[(h>>>12)%SEMF.length]]?SEMF[(h>>>12)%SEMF.length]:"4-3-3",n[1]]}
function dlStats(d){const H=d.hist||[],won=e=>e.gf>e.ga||(e.gf===e.ga&&e.pw===1),lost=e=>e.gf<e.ga||(e.gf===e.ga&&e.pw===0);
  const w=H.filter(won).length,l=H.filter(lost).length,e=H.length-w-l;let sq=0;for(const x of H){if(won(x))sq++;else break}
  const T=dlTab(d),riv=T[0]||null,freg=T.filter(t=>t.w>=3&&!t.l).sort((a,b)=>b.w-a.w)[0]||null,carr=T.filter(t=>t.l>=3&&!t.w).sort((a,b)=>b.l-a.l)[0]||null;
  const big=H.filter(won).sort((a,b)=>(b.gf-b.ga)-(a.gf-a.ga))[0]||null;return {n:H.length,w,e,l,sq,ap:H.length?Math.round((w*3+e)/(H.length*3)*100):0,riv,freg,carr,big}}
function dlPerfH(d){const s=dlStats(d),f=dlFaixa(),fi=FX.findIndex(x=>x[1]===f.n),fn=FX[fi+1],fp=fn?Math.round((f.w-FX[fi][0])/(fn[0]-FX[fi][0])*100):100;
  return `<div class="card dlP"><div class="row" style="gap:12px;align-items:center">${ic19("conq2",4+Math.min(fi,3),56)}<div style="flex:1"><b>Faixa ${esc(f.n)}</b><small class="muted" style="display:block">${fn?"Faltam "+pl(f.next,"vitória","vitórias")+" pra faixa "+esc(f.nn)+".":"Faixa máxima."}</small><i class="pvB"><i style="width:${fp}%"></i></i></div></div>
  <div class="dlN"><span><b>${s.n}</b>jogos</span><span><b>${s.w}</b>vitórias</span><span><b>${s.e}</b>empates</span><span><b>${s.l}</b>derrotas</span><span><b>${s.ap}%</b>aproveit.</span><span><b>${s.sq}</b>seguidas</span></div>
  ${s.riv?`<p class="small" style="margin:8px 0 0"><b>Maior rival:</b> ${esc(s.riv.vs)}, ${s.riv.w}V ${s.riv.e}E ${s.riv.l}D.${s.freg&&s.freg.vs!==s.riv.vs?` <b>Freguês:</b> ${esc(s.freg.vs)} (${s.freg.w} a 0).`:s.freg?" Ele é seu freguês.":""}${s.carr?` <b>Carrasco:</b> ${esc(s.carr.vs)}.`:""}</p>`:""}
  ${s.big?`<p class="small muted" style="margin:4px 0 0">Maior vitória: ${s.big.gf} x ${s.big.ga} contra ${esc(s.big.vs)}.</p>`:""}</div>`}
function dlEscH(d,me){const e=d.esc||{top:0},i=Math.min(e.top,ESC.length-1),done=e.top>=ESC.length,b=ESC[i];
  return `<div class="card"><h3>Escada de duelos</h3><p class="small muted" style="margin:-4px 0 8px">10 degraus, cada time mais forte que o anterior. Venceu, sobe. Perdeu, tenta de novo quando quiser.</p>
  <div class="escD">${ESC.map((x,k)=>`<i class="${k<e.top?"ok":k===e.top?"now":""}" title="${esc(x[0])}">${k+1}</i>`).join("")}</div>
  ${done?`<p class="small" style="margin:8px 0 0;font-weight:600">Você venceu os 10 degraus. Pode jogar de novo contra ${esc(ESC[ESC.length-1][4])} quando quiser.</p><button class="btn alt" data-act="escGo" data-v="${ESC.length-1}" ${me?"":"disabled"}>Jogar contra ${esc(ESC[ESC.length-1][4])}</button>`
   :`<p class="small" style="margin:8px 0"><b>Degrau ${i+1}:</b> ${esc(b[4])}, nota média ${b[1]}, ${esc(PLANS[b[2]][0].toLowerCase())}, ${b[3]}.${i>=6?" O técnico deles mexe mais no jogo.":""}</p><button class="btn" data-act="escGo" data-v="${i}" ${me?"":"disabled"}>${me?"Subir o degrau "+(i+1):"Escolha o seu time antes"}</button>`}</div>`}
function dlSemH(d,me){const b=semBot(),k=semKey(),won=(d.sem&&d.sem.won||[]).includes(k),n=(d.sem&&d.sem.won||[]).length;
  return `<div class="card"><h3>Rival da semana</h3><p class="small muted" style="margin:-4px 0 8px">Um time forte novo toda semana. Vencer uma vez vale o selo da semana. ${n?"Você já venceu "+pl(n,"desafio","desafios")+".":""}</p>
  <p class="small" style="margin:0 0 8px"><b>${esc(b[4])}</b>, nota média ${b[1]}, ${esc(PLANS[b[2]][0].toLowerCase())}, ${b[3]}. O técnico deles mexe bastante.${won?" <b>Selo desta semana: conquistado.</b>":""}</p>
  <button class="btn ${won?"alt":""}" data-act="semGo" ${me?"":"disabled"}>${me?(won?"Jogar de novo":"Encarar o desafio"):"Escolha o seu time antes"}</button></div>`}
{const _vd=V.duel;V.duel=function(){let h=_vd.apply(this,arguments);const d=dlLoad(),me=dlMe();
  const cardAt=t=>{const k=h.indexOf(t);return k<0?-1:h.lastIndexOf('<div class="card"',k)};
  /* perfil antes do seu time; Escada e Desafio antes de jogar contra amigo */
  let j=cardAt("Jogar contra o time de um amigo");if(j>=0)h=h.slice(0,j)+dlEscH(d,me)+dlSemH(d,me)+h.slice(j);else h+=dlEscH(d,me)+dlSemH(d,me);
  const i=cardAt("Seu time de duelo");return i>=0?h.slice(0,i)+dlPerfH(d)+h.slice(i):dlPerfH(d)+h}}
function dlBotStart(b,tag,dif){const r=teamRead(teamCode(botTeam(b)));if(r.err)return;dlStart(r.o,tag,1);if(S)S.dlDif=dif}
{const _de=dlEnd;dlEnd=function(){const op=S&&S.dlOpp?S.dlOpp:{},win=!!(M&&(M.win===true));const tag=String(op.h||"");const r=_de.apply(this,arguments);
  try{const d=dlLoad();if(tag.startsWith("esc:")){const i=+tag.slice(4);d.esc=d.esc||{top:0};if(win&&i===d.esc.top){d.esc.top++;dl.msg+=d.esc.top>=ESC.length?" Você chegou ao topo da Escada!":" Subiu pro degrau "+(d.esc.top+1)+" da Escada."}else if(!win)dl.msg+=" Na Escada, tente o degrau de novo quando quiser."}
    if(tag.startsWith("sem:")&&win){d.sem=d.sem||{won:[]};const k=tag.slice(4);if(!d.sem.won.includes(k)){d.sem.won.push(k);dl.msg+=" Selo do Desafio da semana conquistado."}}
    dlSave(d);cqCheck({});if(scr==="duel")render()}catch(e){logE(e)}return r}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="escGo"){const i=+v,d=dlLoad(),top=(d.esc&&d.esc.top)||0;if(i>top||!ESC[i])return true;dlBotStart(ESC[i],"esc:"+i,i>=6?2:1);return true}
  if(a==="semGo"){dlBotStart(semBot(),"sem:"+semKey(),2);return true}
  return _ca(a,v,b)}}

/* ================= 4. Partida interrompida: volta do intervalo ================= */
const liveOk=S=>!!S&&!(typeof CS!=="undefined"&&CS)&&((S.mode==="carr"&&S.car)||S.mode==="temp")&&!isOL(S);
const liveKey=S=>S?[slotOf(S),S.car?S.car.year:0,S.season?S.season.step:(S.round||0)].join("|"):"";
{const _st=stepTick;stepTick=function(S,M){const r=_st.apply(this,arguments);
  try{if(M&&M.paused==="ht"&&!M._htS&&liveOk(S)){M._htS=1;
    M._htv={t:Date.now(),l:M.label||"",s:slotOf(S),k:liveKey(S),o:M.opp&&M.opp.name,
      ht:{gf:M.gf,ga:M.ga,xgf:M.xgf,xga:M.xga,min:M.min,tick:M.tick,log:M.log,stats:M.stats,goals:M.goals,domSum:M.domSum}};SAVEIO.set(LIVEK,JSON.stringify(M._htv))}}catch(e){logE(e)}return r}}
{const _go=go;go=function(t){const r=_go.apply(this,arguments);try{if(t==="match"&&M&&M._htv)SAVEIO.set(LIVEK,JSON.stringify(M._htv))}catch(e){logE(e)}return r}}
{const _sm=startMatch;startMatch=function(S,opp){const M=_sm.apply(this,arguments);
  try{const v=LIVEHT;if(v&&liveOk(S)&&v.k===liveKey(S)&&opp&&v.o===opp.name){Object.assign(M,JSON.parse(JSON.stringify(v.ht)));M.paused="ht";M._htS=1;M._resumed=1;LIVEHT=null;
    (M.log=M.log||[]).unshift({m:M.min,t:"A partida continua do intervalo: "+M.gf+" x "+M.ga+"."});M._htv=v}}catch(e){logE(e)}return M}}

/* ================= 5. Escalar o melhor time (pré-jogo) ================= */
function bestXI(S){const sc=(p,pos)=>(p.unav>0?-999:0)-(typeof LES356!=="undefined"&&LES356.risco(p,S).n===2?5:0)+ovrAt(p,pos)*(0.72+0.28*(p.sta==null?100:p.sta)/100)+(canPlay(p,pos)?8:0);
  const pool=S.slots.map(z=>z.p).concat(S.bench).filter(Boolean),idx=S.slots.map((z,i)=>i).sort((a,b)=>(S.slots[a].pos==="GOL"?0:1)-(S.slots[b].pos==="GOL"?0:1));
  const before=S.slots.map(z=>z.p&&z.p.id).join();
  idx.forEach(i=>{const pos=S.slots[i].pos;let bi=-1,bs=-1e9;pool.forEach((p,k)=>{const v=sc(p,pos);if(v>bs){bs=v;bi=k}});S.slots[i].p=bi>=0?pool.splice(bi,1)[0]:null});
  pool.sort((a,b)=>(a.unav>0)-(b.unav>0)||b.ovr-a.ovr);S.bench=pool.concat(Array(Math.max(0,S.bench.length-pool.length)).fill(null)).slice(0,Math.max(S.bench.length,pool.length));
  S.slots.forEach(z=>{z.out=false;z.abs=false});return S.slots.map(z=>z.p&&z.p.id).join()!==before}
{const _vp=V.pre;V.pre=function(){let h=_vp.apply(this,arguments);if(!S||!M||M.tick)return h;
  const box=`<div class="card"><button class="btn alt" data-act="autoXI">Escalar o melhor time</button><p class="small muted" style="margin:6px 0 0">Põe em campo quem rende mais em cada posição, contando o fôlego. Fica de fora quem está suspenso ou machucado.</p></div>`;
  const i=h.lastIndexOf('<div class="dock">');return i>=0?h.slice(0,i)+box+h.slice(i):h+box}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="autoXI"&&S&&scr==="pre"){const ch=bestXI(S);if(M){M.p0=prof(S)}try{S.ent=entros(S)}catch(e){logE(e)}fmsg=ch?"Time escalado com o melhor de cada posição.":"O time já estava com o melhor de cada posição.";if(S.base)saveBase(S);render();return true}
  return _ca(a,v,b)}}

/* ================= 6. Clubes à venda: não passar batido no fim do ano ================= */
{const _vc=V.cfim;V.cfim=function(){let h=_vc.apply(this,arguments);const car=S&&S.car,e=car&&car.end;if(!e)return h;const L=e.sale||[];
  const can=typeof buyOk==="function"&&buyOk(car)&&L.some(x=>(car.wal||0)>=x.price-1e-9);if(!can)return h;
  const box=`<div class="card main"><p style="margin:0"><b>Você tem dinheiro pra comprar um clube.</b> Olhe "Clubes à venda" aqui em cima antes de seguir.</p></div>`;
  const i=h.lastIndexOf('<div class="dock">');return i>=0?h.slice(0,i)+box+h.slice(i):h+box}}

/* ================= 7. Acessibilidade: botão só com ícone ganha nome pro leitor de tela ================= */
const A11Y={go:"Voltar",back:"Voltar",exitSave:"Salvar e sair",tutOff:"Desligar dicas",sfx:"Som",mus:"Música",czSet:"Escolher",olSet:"Escolher",kitE:"Escolher cor"};
function a11yFix(){try{if(typeof document==="undefined"||!document.querySelectorAll)return;
  document.querySelectorAll("img:not([alt])").forEach(i=>i.setAttribute("alt",""));
  document.querySelectorAll("button:not([aria-label])").forEach(b=>{if((b.textContent||"").trim())return;const im=b.querySelector("img[alt]:not([alt=''])");
    const t=b.getAttribute("title")||(im&&im.getAttribute("alt"))||A11Y[b.dataset.act]||(b.dataset.v?String(b.dataset.v):"")||"Botão";b.setAttribute("aria-label",t)})}catch(e){logE(e)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);a11yFix();return r}}
if(typeof scr!=="undefined"&&scr==="home")render();
