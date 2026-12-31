/* sketch 88: consertos da auditoria do Silvinho (aprovados pelo Marcel em 23/nov).
   Lote A: partida e telas. Lote B (olheiro/Scouting, adversário, jogadores) e lote C (save, app) ficam mais abaixo. */

/* ---- 12. botão "Trocar pro plano sugerido" no que o auxiliar está vendo ---- */
function sugPlans(S,M){const O=M&&M.opp;if(!O||!O.plan||!COUNTER[O.plan])return [];const mine=planOf(S.ins,S,true);if(mine&&COUNTER[O.plan].includes(mine))return [];
  return COUNTER[O.plan].filter(k=>PLANS[k])}
{const _m=V.match;V.match=function(){const h=_m.apply(this,arguments);try{if(!M||!M.paused||M.tick<3||S.mode==="duel"&&!S.olM)return h;const L=sugPlans(S,M);if(!L.length)return h;
  const bt=`<div class="card aux sugP"><p class="small" style="margin:0 0 8px">O auxiliar sugere trocar o plano:</p><div class="row" style="gap:6px;flex-wrap:wrap">${L.map(k=>`<button class="chip" data-act="plan" data-v="${k}">Trocar pra ${PLANS[k][0].toLowerCase()}</button>`).join("")}</div><p class="muted small" style="margin:8px 0 0">Vale só neste jogo. O plano do time continua o mesmo em Time, Tática.</p></div>`;
  const k=h.indexOf('<div class="card aux">');return k>=0?h.slice(0,k)+bt+h.slice(k):h.replace(/(<div class="dock">)/,bt+"$1")}catch(e){return h}}}

/* ---- 13. dicas do tutorial fora da partida: as de pré-jogo, parada e súmula aparecem no hub ---- */
{const mv={pre:1,match:1,sumula:1};TUT.forEach(x=>{if(mv[x[0]])x[3]="hub"});
  tutCur=function(){const t=tutSt();if(t.off)return null;const i=TUT.findIndex(x=>(x[3]||x[0])===scr&&!t.d[x[0]]&&(x[3]?scr==="hub"&&S&&S.car&&(S.car.played||0)>0:x[1]()));return i<0?null:i}}

/* ---- 14. vaga do expulso: o toque do reserva não some em silêncio ---- */
/* ---- 20. venda com confirmação ---- */
let bidConf=null;
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="subOut"&&scr==="match"&&M&&S.slots){const i=+(b&&b.dataset?b.dataset.i:v),s=S.slots[i];
    if(s&&!s.p&&!s.abs){if(sub!==null){sub=null;fmsg="Com um expulso o time joga com 10: o reserva não entra na vaga dele. Pra mexer, toque num titular e depois na vaga aberta (ele é deslocado), ou faça uma substituição normal.";render();return true}
      if(swp===null){fmsg="Pra ocupar essa vaga, toque antes num titular: ele é deslocado pra cá.";render();return true}}}
  if(a==="bidOk"){const i=+(b&&b.dataset?b.dataset.i:v),bd=S&&S.car&&(S.car.bids||[])[i];if(bd&&bidConf!==i){const p=squad(S).find(x=>x.id===bd.id);bidConf=i;fmsg="Confirma a venda de "+(p?p.name:"jogador")+" por "+money(bd.price)+"? Toque em Aceitar de novo. A venda não tem volta.";render();return true}bidConf=null}
  if(a==="bidNo")bidConf=null;
  return _ca(a,v,b)}}
{const _go=go;go=function(t){bidConf=null;if(typeof fmsg!=="undefined"&&t!==scr&&/^(Confirma a venda|Com um expulso|Pra ocupar)/.test(fmsg||""))fmsg="";return _go.apply(this,arguments)}}

/* ---- 17. desfalques e 21. risco de demissão: aviso no hub ---- */
function hubAvisos(S){if(!S||S.mode!=="carr"||!S.car||!S.season)return "";const car=S.car,L=[];
  const fora=squad(S).filter(p=>p.unav>0);if(fora.length)L.push("<b>Fora do próximo jogo:</b> "+fora.map(p=>esc(p.name)+(p.why?" ("+esc(p.why)+")":"")).join(", ")+".");
  try{if(!isOwner(car)&&car.goal&&(car.played||0)>=4){const st=standing(S.season),pos=st.findIndex(c=>c.me)+1;
    if(pos>=car.goal+3)L.push(`<b>A diretoria está pressionando.</b> Você está em ${pos}º e a meta é terminar até o ${car.goal}º. Terminar 4 posições abaixo da meta, ou cair, custa o cargo.`)
    else if(pos>=car.goal+2)L.push(`<b>Atenção à meta:</b> ${pos}º agora, meta até o ${car.goal}º.`)}}catch(e){logE(e)}
  return L.length?`<div class="card main l avH">${L.map(x=>`<p class="small" style="margin:0 0 6px">${x}</p>`).join("")}</div>`:""}
{const _h=V.hub;V.hub=function(){const h=_h.apply(this,arguments);try{if(typeof htab!=="undefined"&&htab!=="jogo")return h;const a=hubAvisos(S);if(!a)return h;
  const m=h.match(/<div class="tabs[^"]*"[\s\S]*?<\/div>/);if(m){const i=h.indexOf(m[0])+m[0].length;return h.slice(0,i)+a+h.slice(i)}return a+h}catch(e){return h}}}

/* ---- 23. cantos novos: aparece uma vez e some, sem atrapalhar o hub ---- */
{const _g=go;go=function(t){try{if(S&&S.car&&S.car.cnov&&S.car.cnov.length&&S.car.cnovSeen)S.car.cnov=[];}catch(e){logE(e)}return _g.apply(this,arguments)}}
{const _h=V.hub;V.hub=function(){const h=_h.apply(this,arguments);try{if(S&&S.car&&(S.car.cnov||[]).length&&h.includes("cantoN"))S.car.cnovSeen=1;else if(S&&S.car)S.car.cnovSeen=0}catch(e){logE(e)}return h}}

/* ---- 25. textos: Passe no máximo, título ---- */
try{if(typeof document!=="undefined"&&document.title)document.title="Elástico FC"}catch(e){logE(e)}

/* ---- 27. uma linha explicando cada modo social ---- */
{const _oh=onlineH;onlineH=function(){let h=_oh.apply(this,arguments);try{
  h=h.replace(/(<h3 class="sec">Online e desafios<\/h3>)/,`$1<p class="muted small sec" style="margin:-6px 0 10px">Campeonato online: uma rodada por dia às 20h. Duelo: o seu time contra o de um amigo, por código. Liga de amigos: um clube com elenco e caixa próprios contra clubes do jogo. Desafio diário: a mesma partida pra todo mundo.</p>`)}catch(e){logE(e)}return h}}

/* ---- 28. sem anúncio na primeira volta depois de travar ---- */
let NOADBOOT=Date.now(),NOADONE=0;
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="resumeSave"&&Date.now()-NOADBOOT<90000)NOADONE=1;return _ca(a,v,b)}}
{const _ag=adGo;adGo=function(k,next,o){if(NOADONE&&!(o&&o.rw)&&typeof next==="function"){NOADONE=0;try{next()}catch(e){logE(e)}return}return _ag.apply(this,arguments)}}

/* ---- 26. apelido de ídolo não se repete no clube ---- */
{const _ac=apCands;apCands=function(car,p,t){const L=_ac.apply(this,arguments);try{const X=CS||S,used=new Set((X&&X.slots?squad(X):[]).concat(car&&car.hall||[]).filter(q=>q&&q.id!==p.id&&q.ap&&q.ap.n).map(q=>q.ap.n));const f=L.filter(x=>!used.has(x));return f.length?f:L}catch(e){return L}}}

/* ===================== lote B: Scouting, adversário, jogadores ===================== */
/* precisão da leitura do adversário: cresce com o nível do Scouting, nunca chega a 100%; no Difícil o rival esconde mais o jogo */
function scLvl(X){return X&&X.car?stOf(X.car).olh:null}
function scAcc(X,extra){const l=scLvl(X),dif=X&&X.car?X.car.dif||0:0;const a=l==null?0.7:0.42+0.036*(l-1)-0.06*dif;return clamp(a+(extra||0),0.3,0.94)}
function scRead(X,Mm,extra){const O=Mm&&Mm.opp;if(!O||!O.plan)return null;const key=(extra?"x":"b");Mm.sc=Mm.sc||{};if(Mm.sc[key])return Mm.sc[key];
  const acc=scAcc(X,extra),real=O.bluff?O.bluff.real:O.plan,ok=Math.random()<acc;let pred=real;
  if(!ok){const L=Object.keys(O.hist||{}).filter(k=>k!==real&&PLANS[k]);pred=L.length?pick(L):pick(Object.keys(PLANS).filter(k=>k!==real))}
  return Mm.sc[key]={pred,conf:Math.round(acc*100)}}
{const _pr=V.pre;V.pre=function(){let h=_pr.apply(this,arguments);try{if(typeof ptab==="undefined"||ptab!=="plano"||!M||!M.opp||S.mode==="duel")return h;
  const r=scRead(S,M),nm=k=>PLANS[k][0].toLowerCase(),o=M.opp,top=Object.keys(o.hist||{}).sort((a,b)=>o.hist[b]-o.hist[a])[0],l=scLvl(S);
  const na=k=>(k==="equil"?"no ":"na ")+nm(k);const txt=`<b>Scouting${l!=null?" (nível "+l+")":""}:</b> hoje eles devem vir ${na(r.pred)}. Confiança: ${r.conf}%. Contra isso, o que mais rende é ${COUNTER[r.pred].map(nm).join(" ou ")}.${top?" No histórico, eles jogam "+o.hist[top]+"% das vezes "+na(top)+".":""} O plano deles só se confirma aos 15 minutos, e o técnico deles pode mudar.`;
  h=h.replace(/<p style="margin:0">O olheiro diz que eles jogam mais no [\s\S]*?<\/p>/,`<p style="margin:0">${txt}</p>`);
  if(M.olh){const r2=scRead(S,M,0.2);h=h.replace(/<b>Olheiro:<\/b> hoje eles vêm no [^<]*<\/p>/,`<b>Relatório extra do Scouting:</b> hoje eles devem vir ${(r2.pred==="equil"?"no ":"na ")+esc(PLANS[r2.pred][0].toLowerCase())}, no ${esc(o.form)}. Confiança: ${r2.conf}%.</p>`)}
  }catch(e){logE(e)}return h}}
/* blefe: no Médio e no Difícil o rival às vezes começa num plano pra esconder o de verdade, e troca cedo */
{const _sm=startMatch;startMatch=function(X,O){const m=_sm.apply(this,arguments);try{const dif=X&&X.car?X.car.dif||0:0;const O2=m&&m.opp;
  if(O2&&X.mode==="carr"&&dif>0&&Math.random()<[0,0.12,0.22][dif]){const real=O2.plan,L=Object.keys(PLANS).filter(k=>k!==real&&planFits(k,O2.form));if(L.length){O2.bluff={real};O2.plan=pick(L);O2.ins=planIns(O2.plan);setRoles(O2)}}}catch(e){logE(e)}return m}}
{const _st=stepTick;stepTick=function(X,Mm){const O=Mm&&Mm.opp;if(O&&O.bluff&&Mm.tick+1>=3){const b=O.bluff;O.bluff=null;if(!O.cp){const m0=O.ins.ment;O.plan=b.real;O.ins=planIns(O.plan);O.ins.ment=m0;setRoles(O);Mm.log.unshift({m:(Mm.tick+1)*5,c:"opp",t:"O técnico do "+O.name+" escondeu o jogo: agora vêm "+(O.plan==="equil"?"no ":"na ")+PLANS[O.plan][0].toLowerCase()})}}return _st.apply(this,arguments)}}
/* reação do rival menos previsível: nem sempre ele vai no pior encaixe do seu plano */
{const _op=oppPick;oppPick=function(X,Mm){const c=_op.apply(this,arguments);try{if(c&&c.k==="plan"&&Math.random()<0.3){const O=Mm.opp,L=Object.keys(PLANS).filter(k=>k!==O.plan&&k!==c.v&&planFits(k,O.form));if(L.length)c.v=pick(L)}}catch(e){logE(e)}return c}}
/* auxiliar com cautela quando o Scouting é fraco */
{const _pt=planTip;planTip=function(X,O){const t=_pt.apply(this,arguments);const l=scLvl(X);return l!=null&&l<5?"Pelo que deu pra ver até agora: "+t.charAt(0).toLowerCase()+t.slice(1):t}}
/* Leal ao clube: proposta de fora quase nunca é "quero ir"; vender contra a vontade dói no elenco e na torcida */
{const _mb=mkBids;mkBids=function(X){const out=_mb.apply(this,arguments);try{out.forEach(o=>{const p=squad(X).find(q=>q.id===o.id);if(p&&pfOf(p)==="L"&&o.wants&&Math.random()<0.85)o.wants=false})}catch(e){logE(e)}return out}}
{const _ba=bidAns;bidAns=function(X,i,ok){const car=X.car,b=(car.bids||[])[i],p=b&&squad(X).find(x=>x.id===b.id),leal=p&&pfOf(p)==="L"&&!b.wants;const r=_ba.apply(this,arguments);
  if(ok&&leal&&p){squad(X).forEach(q=>{q.moral=clamp((q.moral||0)-1,-5,5)});try{const mc=carClub(car);if(mc)mc.fans=clamp((mc.fans||1)-0.02,.5,2.5)}catch(e){logE(e)}return r+" "+p.name+" é leal ao clube e não queria sair: o elenco sentiu (moral -1) e a torcida também."}return r}}
/* marcos no caminho da lenda */
function lendaH(p){if(!p||p.id==null||typeof idolOf!=="function"||!S||!S.car)return "";const t=idolOf(p);if(t>=3)return "";
  const mk=[[(p.gp||0)>=100,"100 jogos"],[((p.cg||0)+(p.sg||0))>=50,"50 gols"],[(p.tit||0)>=1,"campeão pelo clube"],[(p.yrs||0)>=5,"5 anos de casa"]];
  return `<div class="kv"><b>Caminho da lenda:</b> ${mk.map(x=>(x[0]?"✓ ":"○ ")+x[1]).join(" · ")}. ${idPts(p)} de ${IDT[2]} pontos e ${p.yrs||0} de ${IDY[2]} anos.${pfOf(p)==="L"?" Leal ao clube: os pontos rendem 30% a mais.":""}</div>`}
/* veterano e jogador médio topam descer conforme a reputação do técnico (mercado continua travado pra quem não tem nome) */
{const _ap=acceptP;acceptP=function(X,src,it){const c=_ap.apply(this,arguments);try{if(src==="free"||src==="sa"||!it||!it.p)return c;const car=X.car,hd=src==="liga"?car.div:+src,dd=car.div-hd;if(dd<1)return c;
  const p=it.p,vet=(p.age||26)>=31,med=p.ovr<=(DIVT[car.div]||70)+6;if(!vet&&!med)return c;const rep=car.rep||0;if(rep<4)return c;
  const alt=clamp(0.1+(rep-4)*0.035+(vet?0.1:0)-0.15*(dd-1),0,0.75);return Math.max(c,alt)}catch(e){return c}}}
/* Scouting sugere no hub onde gastar o caixa (mais e melhores dicas conforme o nível) */
function scoutSug(X){if(!X||X.mode!=="carr"||!X.car||!X.season)return "";const car=X.car,l=stOf(car).olh,cash=car.cash||0,L=[];
  try{/* 1. posição mais fraca do time titular */
    const sec={GOL:"goleiro",ZAG:"zagueiro",LAT:"lateral",VOL:"volante",MEI:"meia",PON:"ponta",ATA:"atacante"};
    const st=X.slots.filter(z=>z.p).map(z=>({pos:z.pos,o:z.p.ovr})).sort((a,b)=>a.o-b.o)[0];
    if(st){let t=`<b>Reforço:</b> o ponto mais fraco do time é ${sec[st.pos]||st.pos} (titular ${st.o}).`;
      if(l>=4){const f=(carShop(car).free||[]).filter(p=>p.pos[0]===st.pos&&p.ovr>st.o+1).sort((a,b)=>b.ovr-a.ovr)[0];if(f)t+=` Sem clube e disponível agora: ${esc(f.name)}, ${f.ovr}${l>=8?", "+PFN[pfOf(f)].toLowerCase():""}.`}
      t+=" Olhe na aba Mercado quando a janela abrir.";L.push(t)}
    /* 2. obra que se paga (receita) */
    const rev=["soc","mkt","est","com"].map(k=>({k,c:stCost(car,k)})).filter(x=>x.c!=null&&x.c<=cash*0.6).sort((a,b)=>a.c-b.c)[0];
    if(rev)L.push(`<b>Obra que se paga:</b> ${STN[rev.k]} pro nível ${stOf(car)[rev.k]+1}, por ${money(rev.c)}. Aumenta a receita de toda rodada.`);
    /* 3. com nível alto: alerta de lesões e base */
    if(l>=7){const inj=squad(X).filter(p=>p.unav>0&&/les/i.test(p.why||"")).length;const mc=stCost(car,"med");if(inj>=2&&mc!=null&&mc<=cash*0.6)L.push(`<b>Departamento médico:</b> ${inj} lesionados agora. Subir o médico (${money(mc)}) diminui as lesões.`)}
  }catch(e){logE(e)}
  if(!L.length)return "";const sh=L.slice(0,1+Math.floor(l/5));
  return `<details class="card scS"><summary><b>Scouting sugere</b> <span class="muted small" style="margin-left:auto;padding:0 10px;font-weight:400">nível ${l}</span></summary>${sh.map(x=>`<p class="small" style="margin:8px 0 0">${x}</p>`).join("")}${l<5?`<p class="muted small" style="margin:8px 0 0">Com mais nível, o Scouting mostra nomes, perfil e mais sugestões.</p>`:""}</details>`}
{const _h=V.hub;V.hub=function(){const h=_h.apply(this,arguments);try{if(typeof htab!=="undefined"&&htab!=="jogo")return h;const c=scoutSug(S);if(!c)return h;const k=h.lastIndexOf('<div class="dock">');return k>=0?h.slice(0,k)+c+h.slice(k):h+c}catch(e){return h}}}
/* posse de bola que conversa com o plano: quem joga no plano de posse fica mais com a bola, quem se fecha fica menos */
const PPOS={posse:8,equil:0,pressao:2,area:-3,retranca:-8};
function possAdj(X,Mm){try{const mine=planOf(X.ins,X,true)||"equil",th=Mm&&Mm.opp&&Mm.opp.plan||"equil";return (PPOS[mine]||0)-(PPOS[th]||0)}catch(e){return 0}}
/* prévia do risco da fala, antes de tocar */
function vRisk(X,Mm,L,k,kind){try{if(!k||k==="nada")return "";const res=kind==="int"?Math.sign(Mm.gf-Mm.ga):Mm.league?Math.sign(Mm.gf-Mm.ga):(Mm.win?1:-1),t=[];
  if(vRep(X,kind,k)<1)t.push("repetida");if(k==="elogiar"&&res<0)t.push("irrita depois de derrota");if((k==="cobrar"||k==="pe")&&res>0&&k==="cobrar")t.push("irrita depois de vitória");
  if(k==="cobrar"&&L.some(p=>pKnown(p)&&perfOf(p)==="Sensível"))t.push("sensível no grupo");
  return t.length?`<small class="vRk">${t.join(", ")}</small>`:""}catch(e){return ""}}
/* Raio-X: a saída da crise */
function crisisH(X){try{if(!X||!X.car)return "";const nw=(X.vs&&X.vs.nw)||0,mor=squad(X).reduce((a,p)=>a+(p.moral||0),0)/Math.max(1,squad(X).length);if(nw<3&&mor>-1)return "";
  const sen=squad(X).filter(p=>pKnown(p)&&perfOf(p)==="Sensível").length;
  return `<div class="card main l"><h3>Como sair da crise</h3><p class="small" style="margin:0 0 6px">${pl(nw,"jogo","jogos")} sem vencer, moral média ${mor.toFixed(1).replace(".",",")}.</p>
  <p class="small" style="margin:0 0 4px">• Apoiar e Acalmar seguram a moral depois de derrota; Elogiar irrita.${sen?" Cobrar o grupo derruba "+(sen>1?"os "+sen+" sensíveis":"o jogador sensível")+": cobre a sós quem merece.":""}</p>
  <p class="small" style="margin:0 0 4px">• Uma vitória quebra a espiral: escolha o plano pelo encaixe contra o adversário, não pelo hábito.</p>
  <p class="small" style="margin:0 0 4px">• Poupe quem está cansado e use o banco: titular abaixo de 70% de fôlego rende menos.</p>
  ${nw>=5?`<p class="small" style="margin:0">• Com 5 jogos sem vencer, o Fato novo fica disponível na aba Jogo.</p>`:""}</div>`}catch(e){return ""}}
{const _h=V.hub;V.hub=function(){const h=_h.apply(this,arguments);try{if(typeof htab==="undefined"||htab!=="time")return h;const c=crisisH(S);if(!c)return h;const m=h.match(/<div class="tabs[^"]*"[\s\S]*?<\/div>/);if(m){const i=h.indexOf(m[0])+m[0].length;return h.slice(0,i)+c+h.slice(i)}return c+h}catch(e){return h}}}

/* ===================== lote C: save, app ===================== */
/* backup como arquivo de verdade quando o navegador deixa; confere que não saiu vazio */
function bkFile(fn,txt){try{if(typeof document==="undefined"||!document.createElement||typeof Blob==="undefined"||!txt||txt.length<40)return false;
  const bl=new Blob([txt],{type:"text/plain"});if(!bl.size)return false;const u=URL.createObjectURL(bl),a=document.createElement("a");a.href=u;a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{try{URL.revokeObjectURL(u);a.remove()}catch(e){logE(e)}},1500);return true}catch(e){return false}}
/* sair no meio da partida: aviso do navegador; se mesmo assim fechar, o jogo avisa na volta que aquela partida não contou */
const LIVEK="prancheta.ao-vivo.v1";
try{if(typeof window!=="undefined"&&window.addEventListener)window.addEventListener("beforeunload",e=>{if(scr==="match"&&M&&!M.done){e.preventDefault();e.returnValue="A partida está rolando. Se sair agora, ela não conta e começa de novo."}})}catch(e){logE(e)}
{const _go=go;go=function(t){try{if(t==="match"&&M&&S&&(S.mode==="carr"||S.mode==="temp"))SAVEIO.set(LIVEK,JSON.stringify({t:Date.now(),l:M.label||"",s:slotOf(S)}));else if(t!=="match"&&t!=="pens")SAVEIO.del(LIVEK)}catch(e){logE(e)}return _go.apply(this,arguments)}}
let LIVEMSG="",LIVEHT=null;try{const v=JSON.parse(SAVEIO.get(LIVEK)||"null");if(v&&v.l){if(v.ht){LIVEHT=v;LIVEMSG="A partida "+v.l+" foi interrompida depois do intervalo. Quando você entrar em campo de novo, ela recomeça do intervalo, com o placar de "+v.ht.gf+" x "+v.ht.ga+"."}else LIVEMSG="A partida "+v.l+" foi interrompida antes do intervalo e não contou. Ela começa de novo do zero.";SAVEIO.del(LIVEK)}}catch(e){logE(e)}
{const _h=V.hub;V.hub=function(){const h=_h.apply(this,arguments);if(!LIVEMSG)return h;const m=LIVEMSG;LIVEMSG="";return `<div class="card main l"><p class="small" style="margin:0">${esc(m)}</p></div>`+h}}
/* aviso antes do save ficar grande demais pro aparelho */
let SVBIG=0;{const _s=save;save=function(){const r=_s.apply(this,arguments);try{const X=CS||S,str=mem[slotOf(X)]||"";if(str.length>3e6&&!SVBIG){SVBIG=1;if(typeof ljToast==="function")ljToast("O save está ficando grande. Baixe um backup na tela inicial.")}}catch(e){logE(e)}return r}}
/* app: service worker e armazenamento persistente só quando o jogo roda na casa dele (app ou site próprio), não dentro do link do Claude */
try{if(typeof window!=="undefined"&&window.top===window&&location.protocol==="https:"&&navigator.serviceWorker&&!/claude/.test(location.hostname)&&!window.Capacitor){navigator.serviceWorker.register("sw.js").catch(()=>{});if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}}catch(e){logE(e)}
/* compra e anúncio passam por pontos únicos: no app, LOJA.buy chama o Google Play e AD.show chama o AdMob. LOJA.teste some na versão de loja. */
const BUILD={loja:false};/* vira true no build do app (Capacitor) */
const PAYIO={buy:(sku,ok,err)=>{try{if(typeof window!=="undefined"&&window.PlayBilling&&BUILD.loja)return window.PlayBilling.buy(sku).then(ok,err);ok&&ok({teste:true})}catch(e){err&&err(e)}}};
const ADIO={show:(kind,done)=>{try{if(typeof window!=="undefined"&&window.AdMobIO&&BUILD.loja)return window.AdMobIO.show(kind).then(done,done)}catch(e){logE(e)}return null}};
if(BUILD.loja){const _r=render;render=function(){_r.apply(this,arguments);try{document.querySelectorAll(".small,.muted,.btn,span,small").forEach(el=>{if(/teste, sem cobrança|\(teste\)/.test(el.textContent))el.innerHTML=el.innerHTML.replace(/ ?\(?teste, sem cobrança\)?| ?\(teste\)/g,"")})}catch(e){logE(e)}}}
/* acessibilidade: o foco volta pro mesmo botão depois de redesenhar a tela */
{const _r=render;render=function(){let k=null;try{const a=document.activeElement;if(a&&a.dataset&&a.dataset.act)k=[a.dataset.act,a.dataset.v,a.dataset.i]}catch(e){logE(e)}_r.apply(this,arguments);
  try{if(k){const sel='[data-act="'+k[0]+'"]'+(k[1]!=null?'[data-v="'+String(k[1]).replace(/"/g,"")+'"]':"")+(k[2]!=null?'[data-i="'+k[2]+'"]':"");const el=document.querySelector(sel);if(el&&el.focus)el.focus({preventScroll:true})}}catch(e){logE(e)}}}
