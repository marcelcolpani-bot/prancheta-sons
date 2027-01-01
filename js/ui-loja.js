/* sketch 69: telas de dinheiro e desafios. Lógica no js/loja.js.
   V.loja (loja, Premium, pacote, evento), V.ad (anúncio: tela de espera no link), V.dia (desafio diário),
   embrulhos de go (anúncio obrigatório e evento), fig/pitchKits/escH/confete (cosméticos), dlyH/draft/pre (anúncios premiados). */
let ADQ=null,ADLOG=[],DIARS=null,lj={msg:"",tab:"kit"};
const myPl=p=>!!(S&&p&&(S.slots.some(z=>z.p===p)||S.bench.includes(p)||(S.res||[]).includes(p)));
const myClub=()=>S&&S.car?S.car.me:S&&S.dlName?S.dlName:"";
/* ---- anúncio ---- */
function adGo(k,next,o){ADLOG.push(k);ADQ=Object.assign({k,next,t0:Date.now(),ok:false,back:scr},o||{});if(!ADQ.rw)adShown(k,ADQ.key);GO0("ad");adTick()}
function adTick(){if(!ADQ)return;ADQ.left=(ADQ.left==null?ADSKIP:ADQ.left-1);if(ADQ.left<=0){ADQ.ok=true;if(scr==="ad")render();return}if(scr==="ad")render();setTimeout(adTick,1000)}
/* premiado: Premium recebe direto; os outros veem o anúncio inteiro (ou desistem sem prêmio) */
function rwAd(k,give){if(ljLoad().prem){give();return}const back=scr;adGo(k,()=>{GO0(back);give();render()},{rw:1,quit:()=>GO0(back)})}
V.ad=function(){const q=ADQ||{},s=Math.max(0,q.left==null?ADSKIP:q.left),why={fim:"Fim de temporada",["4p"]:"Intervalo entre partidas",jan:"Janela de transferências aberta",rw:"Anúncio premiado"}[q.rw?"rw":q.k]||"Anúncio";
  return `<div class="top"><h2>${esc(why)}</h2><span class="pill">Anúncio</span></div>
 <div class="card adBox"><div class="adFake"><b>Espaço do anúncio</b><span>No app, aqui passa um vídeo de até 30 segundos.</span><span class="small">Este é o link de teste: nada é exibido de verdade.</span></div>
 <p class="small muted" style="margin:10px 0 0">${q.rw?"Assista até o fim pra receber o prêmio.":"Anúncio obrigatório só em pausa natural: no máximo 1 a cada 7 minutos e 8 por sessão. O Premium tira todos."}</p></div>
 <div class="dock">${q.ok?`<button class="btn" data-act="adSkip">${q.rw?"Pegar o prêmio":"Continuar"}</button>`:`<button class="btn" disabled>${q.rw?"Prêmio em":"Pular em"} ${s} s</button>`}${q.rw?`<button class="btn alt" data-act="adQuit" style="margin-top:8px">Desistir</button>`:""}</div>`};
/* ---- loja ---- */
function swH(it){if(it.k==="som"){const ci=SOMIX[it.id],bg=ci!=null&&typeof ART!=="undefined"?` style="background-image:url(${ci>7?ART.som2:ART.som});background-position:${artPos(ci%8,4,2)}"`:"";return `<span class="sw swS${bg?" swCapa":""}"${bg}><button class="chip" data-act="somOuvir" data-v="${it.id}">Ouvir</button></span>`}if(it.k==="kit")return `<span class="sw">${shirtSvgSafe(it.c)}</span>`;if(it.k==="com")return `<span class="sw">${it.c.map(c=>`<i style="background:${c}"></i>`).join("")}</span>`;
  if(it.k==="mold")return `<span class="sw swM cz-${it.id}"></span>`;return `<span class="sw"><span class="ezR ez-${it.id}" style="--ezs:30px">${escH("Seu Clube",30)}</span></span>`}
const shirtSvgSafe=c=>typeof shirtSvg==="function"?shirtSvg([c[0],c[1]]):`<i style="background:${c[0]}"></i><i style="background:${c[1]}"></i>`;
V.loja=function(){const L=ljLoad(),ev=evtCur(),E=evtState(),it=ljItem(ev.it),items=LJC.filter(x=>x.k===lj.tab);
  return `<div class="top"><h2>Loja</h2><button class="back" data-act="ljBack">Voltar</button></div>
 <div class="card ljTop"><div><small>Suas moedas</small><b class="ljMo">${L.mo}</b></div><p class="small muted" style="margin:0">Moedas só compram visual: camisa, moldura, escudo e comemoração. Nada aqui faz o time render mais.</p></div>
 ${lj.msg?`<p class="small planst fb">${esc(lj.msg)}</p>`:""}
 <div class="card${L.prem?"":" main"}"><h3>Premium${L.prem?": ativo":""}</h3><ul class="small" style="margin:0 0 10px;padding-left:18px"><li>Sem nenhum anúncio obrigatório.</li><li>Prêmios de anúncio na hora, sem assistir: dobro no prêmio do dia, pacote em dobro, troca extra no sorteio, plano do adversário.</li><li>Trilha Premium do Passe liberada em toda temporada.</li><li>Moldura exclusiva Elástico Premium.</li><li>Compra única: quem pagou nunca perde.</li></ul>
  ${L.prem?`<button class="btn alt" data-act="payUndo">Desligar o Premium (só no teste)</button>`:`<button class="btn" data-act="pay" data-v="prem">Comprar o Premium · ${typeof LJBRL!=="undefined"?LJBRL.prem:""} (teste, sem cobrança)</button>`}</div>
 <div class="card"><h3>Pacote diário grátis</h3>${ljPackOk()?`<p class="small" style="margin:0 0 8px">Moedas ou, às vezes, um item que você ainda não tem. Grátis, todo dia.</p><div class="row"><button class="btn" data-act="ljPack">Abrir o pacote</button>${L.prem?"":`<button class="btn alt" data-act="ljPack2">Abrir em dobro (anúncio)</button>`}</div>`:`<p class="small muted" style="margin:0">Já aberto hoje. Volte amanhã.</p>`}</div>
 <div class="card ljEv"><h3>${esc(ev.n)}</h3><p class="small" style="margin:0 0 6px">${esc(ev.d)}</p><div class="prog"><i style="width:${Math.min(100,E.n/ev.g*100)}%"></i></div>
  <p class="small muted" style="margin:6px 0 0">${E.done?"Completo! Prêmio na sua coleção.":E.n+" de "+ev.g+". Faltam "+pl(evtLeft(),"dia","dias")+"."} Prêmio: <b>${esc(it.n)}</b> (${esc(LJK[it.k].toLowerCase())}, só neste evento) e ${EVMO} moedas.</p><div style="margin-top:8px">${swH(it)}</div></div>
 <div class="card"><h3>Itens</h3><div class="grid2">${Object.keys(LJK).map(k=>`<button class="chip" data-act="ljTab" data-v="${k}" aria-pressed="${lj.tab===k}">${LJK[k]}</button>`).join("")}</div>
  ${items.map(x=>{const own=ljOwn(x.id),on=L.eq[x.k]===x.id;return `<div class="ljIt${on?" on":""}">${swH(x)}<div><b>${esc(x.n)}</b><small>${x.ev?"Só em evento":x.prem?"Premium":own?"Na coleção":x.p+" moedas"}</small></div>${own?`<button class="chip" data-act="ljEq" data-v="${x.id}" aria-pressed="${on}">${on?"Usando":"Usar"}</button>`:x.ev||x.prem?"":`<button class="chip" data-act="ljBuy" data-v="${x.id}" ${L.mo<x.p?"disabled":""}>Comprar</button>`}</div>`}).join("")}
  ${L.eq[lj.tab]?`<button class="chip" data-act="ljOff" data-v="${lj.tab}" style="margin-top:8px">Voltar ao padrão</button>`:""}</div>
 <div class="card"><h3>Moedas</h3><p class="small muted" style="margin:-4px 0 8px">Compra direta, quantidade fixa. Nada sorteado à venda.</p>${LJPK.map(x=>`<button class="pkr" data-act="pay" data-v="mo${x[0]}"><b class="pkn">${x[0]}</b><span class="eln"><b>Pacote ${x[1]}</b><small>Teste, sem cobrança. No app, preço da loja.</small></span></button>`).join("")}
  <p class="small muted" style="margin:8px 0 0">Também dá moeda: desafio diário (${DIAMO[0]}, mais ${DIAMO[1]} na vitória), evento da semana (${EVMO}), vitória em duelo (5, até 3 por dia) e o pacote diário.</p></div>
 <details class="card"><summary><b>Anúncios no teste</b></summary><p class="small" style="margin:8px 0">Obrigatórios: fim de temporada, a cada ${ADEVERY} partidas e ao abrir a janela de transferências. Nunca nas ${ADFIRST} primeiras partidas, no meio do jogo ou em tela de decisão. Teto de 1 a cada 7 minutos e ${ADMAX} por sessão, pular depois de ${ADSKIP} s.</p>
  <button class="chip" data-act="adOn" aria-pressed="${L.ads.on}">Anúncios de teste ${L.ads.on?"ligados":"desligados"}</button><p class="small muted" style="margin:8px 0 0">No app não tem esse botão: é só pra testar sem esperar.</p></details>
 <details class="card"><summary><b>Extrato de moedas</b></summary>${L.log.slice(0,15).map(x=>`<div class="kv small"><span>${esc(x[2])}</span><b>${x[1]>0?"+":""}${x[1]}</b></div>`).join("")||`<p class="small muted">Nada ainda.</p>`}</details>`};
/* ---- desafio diário ---- */
let DIAC={};function diaT(day){return DIAC[day]||(DIAC[day]=diaTeams(day))}
V.dia=function(){const day=ljDay(),T=diaT(day),me=diaOf(day),L=ljLoad(),d=dlLoad(),rk=me?diaRankC(day):[];
  return `<div class="top"><h2>Desafio diário</h2><button class="back" data-act="ljBack">Voltar</button></div>
 ${lj.msg?`<p class="small planst fb">${esc(lj.msg)}</p>`:""}
 <div class="card"><p class="small muted" style="margin:0">A mesma partida pra todo mundo hoje: mesmo time seu, mesmo adversário e a sorte saindo do mesmo ponto. O que muda é o seu plano, a escalação e as mexidas. Só a primeira tentativa do dia vale pro ranking; depois é treino.</p>
 <p class="small" style="margin:8px 0 0">Sequência: <b>${pl(diaStreak(),"dia","dias")}</b>. ${me?"":`Vale ${DIAMO[0]} moedas, mais ${DIAMO[1]} se vencer.`}</p></div>
 <div class="card">${dlTeamCard(T.meu,"Seu time hoje")}${dlTeamCard(T.op,"Adversário de hoje")}<button class="btn" data-act="diaGo">${me?"Jogar de novo (treino)":"Jogar o desafio de hoje"}</button></div>
 ${me?`<div class="card main"><h3>Seu resultado oficial</h3><p style="margin:0 0 8px"><b>${me.gf} x ${me.ga}</b>${me.pens?" ("+esc(me.pens)+" nos pênaltis)":""}, ${diaPts(me)} pontos.</p>${dlBox("diaOut",diaCode(day,me,d.nome),true)}<button class="btn alt" data-act="dlCopy" data-v="diaOut">Copiar pra comparar</button></div>
  <div class="card"><h3>Ranking de hoje</h3>${rk.map((x,i)=>`<div class="kv ljRk${x.me?" me":""}"><span>${i+1}º ${esc(x.n)}${x.bot?' <small class="muted">teste</small>':""}</span><b>${x.gf} x ${x.ga} · ${x.p}</b></div>`).join("")}
  <p class="small muted" style="margin:10px 0 6px">Cole o código de um amigo pra entrar no ranking:</p>${dlBox("diaIn","",false)}<button class="btn alt" data-act="diaF">Comparar</button></div>`:""}
 ${evtCard()}`};
let DIARK={};function diaRankC(day){const L=ljLoad(),k=day+"|"+JSON.stringify(L.dia[day])+"|"+JSON.stringify((L.diaF||{})[day]||[]);if(DIARK.k!==k)DIARK={k,v:diaRank(day)};return DIARK.v}
function evtCard(){const ev=evtCur(),E=evtState(),it=ljItem(ev.it);if(globalThis.R353&&R353.sem&&R353.sem()){const q=R353.semH(E,ev);return `<div class="card ljEv"><h3>${esc(ev.n)}</h3><p class="small" style="margin:0 0 6px">${esc(q.d)}</p><div class="prog"><i style="width:${q.b}%"></i></div><p class="small muted" style="margin:6px 0 0">${q.t} · faltam ${pl(evtLeft(),"dia","dias")}</p></div>`}return `<div class="card ljEv"><h3>${esc(ev.n)}</h3><p class="small" style="margin:0 0 6px">${esc(ev.d)}</p><div class="prog"><i style="width:${Math.min(100,E.n/ev.g*100)}%"></i></div><p class="small muted" style="margin:6px 0 0">${E.done?"Completo!":E.n+" de "+ev.g+", faltam "+pl(evtLeft(),"dia","dias")+"."} Prêmio: ${esc(it.n)} e ${EVMO} moedas.</p></div>`}
function diaGo(){const day=ljDay(),T=diaT(day);if(DIARS){rngPop(DIARS);DIARS=null}
  S=sOfTeam(T.meu);S.dlDif=1;S.dlDia=day;S.dlOff=!diaOf(day);S.dlOpp={n:T.op.n,h:"dia",bot:1};M=startMatch(S,oppOfTeam(T.op));M.label="Desafio de "+day.split("-").reverse().slice(0,2).join("/")+(S.dlOff?"":" (treino)");
  DIARS=rngPush("jogo:"+day);lj.msg="";go("pre")}
function diaEnd(){const day=S.dlDia,off=S.dlOff,pw=M.pens?(M.win?1:0):null,r={gf:M.gf,ga:M.ga,pw,pens:M.pens||""};
  if(DIARS){rngPop(DIARS);DIARS=null}
  let msg=(M.win?"Vitória":"Derrota")+" no desafio: "+M.gf+" x "+M.ga+(M.pens?", "+M.pens+" nos pênaltis":"")+".";
  if(off&&diaSet(day,r)){net("diaEnviar",day,diaCode(day,r,dlLoad().nome));const n=DIAMO[0]+(M.win?DIAMO[1]:0);ljAdd(n,"desafio diário");msg+=" +"+n+" moedas. "+diaPts(r)+" pontos no ranking."}else msg+=" Treino: não muda o ranking.";
  if(!M.ljD){M.ljD=1;const e=ljMatch(S,M,"dia",{first:!!off});if(e)msg+=" "+e}lj.msg=msg;S=null;M=null;go("dia")}
/* ---- cliques ---- */
function ljAct(a,v,b){
  if(a==="ljOpen"){lj.msg="";lj.back=scr;lj.S=S;go("loja");return true}
  if(a==="diaOpen"){lj.msg="";lj.back=scr;lj.S=S;go("dia");return true}
  if(a==="ljBack"){const bk=lj.back&&lj.back!=="loja"&&lj.back!=="dia"&&lj.back!=="ad"?lj.back:"home";if(lj.S&&bk!=="home")S=lj.S;lj.S=null;lj.back=null;go(bk);return true}
  if(a==="ljTab"){lj.tab=v;render();return true}
  if(a==="ljBuy"){const e=ljBuy(v);lj.msg=e||ljItem(v).n+" é seu e já está em uso.";render();return true}
  if(a==="ljEq"){const it=ljItem(v),on=ljLoad().eq[it.k]===v;ljEquip(on?null:v,it.k);lj.msg=on?"Voltou ao padrão.":"Usando: "+it.n+".";render();return true}
  if(a==="ljOff"){ljEquip(null,v);lj.msg="Voltou ao padrão.";render();return true}
  if(a==="ljPack"||a==="ljPack2"){const open=dbl=>{const r=ljPack(dbl);lj.msg=!r?"Pacote de hoje já foi aberto.":r.item?"Saiu um item: "+ljItem(r.item).n+"! Está na sua coleção.":"Saíram "+r.mo+" moedas"+(dbl?" (em dobro)":"")+".";render()};
    if(a==="ljPack2")rwAd("pack",()=>open(true));else open(false);return true}
  if(a==="pay"){lj.msg=payBuy(v);render();return true}
  if(a==="payUndo"){lj.msg=payUndo();render();return true}
  if(a==="adOn"){const L=ljLoad();L.ads.on=!L.ads.on;ljSave();render();return true}
  if(a==="adSkip"){if(!ADQ||!ADQ.ok)return true;const n=ADQ.next;ADQ=null;n();return true}
  if(a==="adQuit"){if(!ADQ)return true;const q=ADQ.quit;ADQ=null;if(q)q();render();return true}
  if(a==="diaGo"){diaGo();return true}
  if(a==="diaEnd"){diaEnd();return true}
  if(a==="diaF"){const t=dlVal(b,"diaIn"),r=diaRead(t);if(r.err){lj.msg=r.err;render();return true}const o=r.o,L=ljLoad();L.diaF=L.diaF||{};const A=L.diaF[o.d]=L.diaF[o.d]||[];
    if(A.some(x=>x.n===o.n&&x.p===o.p)){lj.msg="Esse já está no ranking.";render();return true}A.push({n:o.n,gf:o.gf,ga:o.ga,p:o.p});ljSave();lj.msg=(o.d===ljDay()?"":"Esse código é de "+o.d+". ")+(o.n||"Amigo")+" entrou no ranking com "+o.p+" pontos.";render();return true}
  if(a==="dDbl"){const car=S&&S.car;if(!car)return true;const D=dlyOf(car);if(D.last!==dlyDay()||D.dbl===dlyDay())return true;const k=(D.n+6)%7,val=dlyVal(S,k);
    rwAd("dly",()=>{car.cash+=val;D.dbl=dlyDay();if(car.fin)car.fin.o=(car.fin.o||0)+val;fmsg="Prêmio do dia em dobro: mais "+money(val)+" no caixa.";save()});return true}
  if(a==="rwRr"){if(!S||S.adRr)return true;rwAd("rr",()=>{S.coins++;S.adRr=1});return true}
  if(a==="rwOlh"){if(!M)return true;rwAd("olh",()=>{M.olh=1;ptab="plano"});return true}
  return false}
/* ---- embrulhos ---- */
const GO0=go;
{const _go=go;go=function(s){const from=scr;
  if(from==="sumula"&&M&&!M.ljD&&S&&S.mode!=="duel"){M.ljD=1;const e=ljMatch(S,M,S.mode);if(e)ljToast(e)}
  if(DIARS&&!["pre","match","pens","sumula","report","ad"].includes(s)){rngPop(DIARS);DIARS=null}
  if(!ADQ&&s!=="ad"&&adCan()){const A=ljLoad().ads;let k=null,key=null;
    if((s==="cfim"||s==="fim")&&from!=="cfim"&&from!=="fim")k="fim";
    else if((from==="sumula"||from==="report")&&s==="hub"&&A.c4>=ADEVERY)k="4p";
    else if(s==="hub"&&S&&S.car&&S.season&&S.car.phase==="season"){const w=winInfo(S);key=S.car.year+":"+w.txt;if(w.open&&!A.jan.includes(key))k="jan"}
    if(k){adGo(k,()=>_go(s),{key});return}}
  return _go(s)}}
{const _ca=clubAct;clubAct=function(a,v,b){if(ljAct(a,v,b))return true;return _ca(a,v,b)}}
{const _cta=cta;cta=function(){if(S&&S.mode==="duel"&&S.dlDia)return `<button class="btn" data-act="diaEnd">Fechar o desafio</button>`;return _cta()}}
{const _f=fig;fig=function(p,o){o=o||{};const m=ljEq("mold");if(m&&myPl(p))o=Object.assign({},o,{cls:((o.cls||"")+" cz-"+m.id).trim()});return _f(p,o)}}
{const _pk=pitchKits;pitchKits=function(){const r=_pk(),k=ljEq("kit");if(k&&!(S&&S.mode==="nat")){r[0]=k.c.slice();if(typeof colDist==="function"&&colDist(r[0][0],r[1][0])<90)r[1]=colDist(r[0][0],"#E9EEF3")>=90?["#E9EEF3",r[1][0]]:["#181E26",r[1][0]]}return r}}
{const _e=escH;escH=function(nm,px,cls){const h=_e(nm,px,cls),e=ljEq("esc");return e&&nm&&nm===myClub()?`<span class="ezR ez-${e.id}" style="--ezs:${px||28}px">${h}</span>`:h}}
{const _c=confete;confete=function(n,cols){const c=ljEq("com");if(c&&n===70&&c.txt&&!rmOn())comBanner(c.txt);/* 352: cada festa tem o próprio desenho; o papel picado comum só se ela não abrir */if(c&&n===70&&globalThis.FESTA&&FESTA.solta(c))return;return _c(n,c?c.c:cols)}}
function ljToast(t){try{if(!document.createElement||!document.body)return;const d=document.createElement("div");d.className="ljToast";d.textContent=t;document.body.appendChild(d);setTimeout(()=>{d.remove()},3200)}catch(e){logE(e)}}
function comBanner(t){try{if(!document.createElement||!document.body)return;const d=document.createElement("div");d.className="comB";d.textContent=t;document.body.appendChild(d);setTimeout(()=>{d.remove()},1700)}catch(e){logE(e)}}
{const _d=dlyH;dlyH=function(){const h=_d();if(!h||!S||!S.car)return h;const D=dlyOf(S.car),pr=ljLoad().prem;
  if(D.last===dlyDay()&&D.dbl!==dlyDay())return h.replace(/<\/div>$/,`<button class="btn alt" data-act="dDbl" style="margin-top:8px">${pr?"Dobrar o prêmio de hoje (Premium)":"Dobrar o prêmio de hoje (anúncio)"}</button></div>`);return h}}
{const _dr=V.draft;V.draft=function(){const h=_dr();return S&&!S.coins&&!S.adRr?h+`<button class="chip" data-act="rwRr" style="margin-top:8px">Mais uma troca${ljLoad().prem?" (Premium)":" (anúncio)"}</button>`:h}}
{const _pr=V.pre;V.pre=function(){let h=_pr();if(ptab==="plano"&&M&&M.opp&&M.opp.hist&&S.mode!=="duel"){h+=M.olh?`<div class="card aux"><p style="margin:0"><b>Olheiro:</b> hoje eles vêm no ${esc(PLANS[M.opp.plan]?PLANS[M.opp.plan][0]:"plano deles")}, no ${esc(M.opp.form)}.</p></div>`:`<button class="btn alt" data-act="rwOlh" style="margin-top:8px">Ver o plano de hoje deles${ljLoad().prem?" (Premium)":" (anúncio)"}</button>`}return h}}
{const _o=onlineH;onlineH=function(){const L=ljLoad(),ev=evtCur(),E=evtState(),me=diaOf(ljDay());
  return _o()+`<div class="card"><button class="btn" data-act="diaOpen">Desafio diário</button><p class="small muted" style="margin:8px 0 0">${me?"Hoje: "+me.gf+" x "+me.ga+", "+diaPts(me)+" pontos.":"A mesma partida pra todo mundo hoje."} Sequência: ${pl(diaStreak(),"dia","dias")}.</p></div>
  <div class="card"><button class="btn alt" data-act="ljOpen">Loja · ${L.mo} moedas${L.prem?" · Premium":""}</button><p class="small muted" style="margin:8px 0 0">${esc(ev.n)}: ${E.done?"completo":E.n+" de "+ev.g}.${ljPackOk()?" Pacote diário esperando.":""}</p></div>`}}
if(scr==="home")render();
