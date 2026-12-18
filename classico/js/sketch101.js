/* sketch 101 (06/dez, pedido do Marcel): mercado menos automático.
   Empréstimo pros dois lados e listas:
   - Lista de empréstimo: você põe o jogador na lista e, com a janela aberta, os clubes mandam propostas com condições
     (quanto do salário pagam, se garantem que ele é titular, opção de compra). Você aceita ou recusa.
   - Lista de venda: você anuncia o jogador e espera as ofertas chegarem (entram nas propostas do Mercado).
   - Pedir empréstimo: no Mercado, além de negociar a compra, dá pra pedir um jogador emprestado até o fim do ano,
     escolhendo quanto do salário você paga, se quer opção de compra e o papel dele. O olheiro dá a chance. 2 tentativas.
   - Opção de compra: a sua (comprar em definitivo durante o ano, na ficha) e a deles (no fim do ano, se ele jogou bem). */
const LSTMAX=3,LINMAX=3;
const rd2=v=>Math.round(v*100)/100;
function lnClubRos(S,src,club){const car=S.car;try{if(src==="liga"){const row=S.season&&S.season.tab.find(r=>r.name===club&&r.team);return row?row.team.roster:null}
  if(src==="free")return null;const L=src==="sa"?forClubs(car).map(x=>x.c):car.world[+src],c=L&&L.find(x=>x.n===club);return c?getSq(car,c):null}catch(e){logE(e);return null}}
function lnFindRos(S,club){const car=S.car;const r=lnClubRos(S,"liga",club);if(r)return r;for(let d=0;d<car.world.length;d++){const c=car.world[d].find(x=>x.n===club);if(c)return getSq(car,c)}
  try{const f=forClubs(car).find(x=>x.c.n===club);if(f)return getSq(car,f.c)}catch(e){}return null}

/* ---------- listas ---------- */
function lstOf(p,y){return p.lst&&p.lst.y===y?p.lst.t:null}
function lstSet(S,id,t){const car=S.car,p=squad(S).find(x=>x.id===id);if(!p)return "Jogador não encontrado.";
  if(!t){delete p.lst;car.lof=(car.lof||[]).filter(o=>o.id!==id);car.bids=(car.bids||[]).filter(b=>!(b.id===id&&b.kind==="lista"));return p.name+" saiu da lista."}
  if(t==="emp"){if((p.age||25)>LOANAGE)return "Só dá para emprestar jogador de até "+LOANAGE+" anos.";if(p.lin)return p.name+" já está aqui emprestado."}
  if(t==="venda"&&p.lin)return p.name+" é emprestado, não é seu pra vender.";
  p.lst={t,y:car.year,pr:t==="venda"?rd2(cval(p)):0};car.lof=(car.lof||[]).filter(o=>o.id!==id);
  return t==="emp"?p.name+" está na lista de empréstimo. Com a janela aberta, os clubes mandam propostas.":p.name+" foi anunciado à venda por "+money(p.lst.pr)+". As ofertas chegam nas propostas do Mercado."}
function lofMake(S,p){const car=S.car,d=Math.min(LD,car.div+(Math.random()<0.6?1:0)),L=car.world[d].filter(c=>c.n!==car.me&&!(car.lof||[]).some(o=>o.id===p.id&&o.club===c.n));if(!L.length)return null;
  const c=pick(L),lv=DIVT[d],gap=p.ovr-lv,pay=gap>=4?1:gap>=0?(Math.random()<0.5?1:0.7):Math.random()<0.5?0.7:0.5,tit=gap>=-2&&Math.random()<0.75,opt=(p.age||25)<=23&&Math.random()<0.35?rd2(cval(p)*(1.1+Math.random()*0.3)):0;
  return {id:p.id,club:c.n,div:d,pay,tit,opt,y:car.year}}
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(!car)return r;const y=car.year,nr=(S.season&&S.season.nr)||15;
  /* quem você emprestou com parte do salário: você paga o resto */
  let cost=0;(car.loans||[]).forEach(L=>{if(L.pay!=null&&L.pay<1)cost+=wage(L.p)*(1-L.pay)/nr});if(cost>0){car.cash-=cost;if(car.lastFin)car.lastFin.o=(car.lastFin.o||0)+cost;if(car.fin)car.fin.o=(car.fin.o||0)+cost}
  if(!winInfo(S).open)return r;const news=[];
  squad(S).forEach(p=>{const t=lstOf(p,y);if(t==="emp"){const n=(car.lof||[]).filter(o=>o.id===p.id).length;if(n<LSTMAX&&Math.random()<(n?0.3:0.5)){const o=lofMake(S,p);if(o){car.lof=(car.lof||[]).concat([o]);news.push("O "+o.club+" quer "+p.name+" emprestado")}}}
    else if(t==="venda"&&!(car.bids||[]).some(b=>b.id===p.id)&&Math.random()<0.4){const pr=rd2(p.lst.pr*(0.78+Math.random()*0.3));car.bids=(car.bids||[]).concat([{id:p.id,club:Math.random()<0.7?pick(car.world[Math.max(0,Math.min(LD,car.div+R(-1,1)))].filter(c=>c.n!==car.me)).n:forBid(car),price:pr,kind:"lista"}]).slice(-6);news.push("Chegou oferta por "+p.name+": "+money(pr))}});
  if(news.length)car.note=(car.note||"")+" "+news.join(". ")+"."}catch(e){logE(e)}return r}}
function lofAns(S,i,ok){const car=S.car,o=(car.lof||[])[i];if(!o)return "";const p=squad(S).find(x=>x.id===o.id);car.lof.splice(i,1);if(!p)return "";
  if(!ok)return "Proposta do "+o.club+" recusada.";
  const er=loanOk(S,p);if(er){car.lof.splice(i,0,o);return er}
  txPrep(S);dropP(S,p.id);if(S.base)saveBase(S);car.loans=car.loans||[];car.loans.push({p,club:o.club,y:car.year,pay:o.pay,tit:o.tit,opt:o.opt});
  car.lof=car.lof.filter(x=>x.id!==p.id);car.bids=(car.bids||[]).filter(b=>b.id!==p.id);delete p.lst;car.lastLoan=o.club;
  return p.name+" foi emprestado ao "+o.club+" até o fim do ano."+(o.pay<1?" Você paga "+Math.round((1-o.pay)*100)+"% do salário.":" Eles pagam o salário inteiro.")+(o.tit?" Vai jogar como titular.":"")+(o.opt?" Eles têm opção de compra por "+money(o.opt)+".":"")}
const lofTxt=o=>(o.pay>=1?"paga 100% do salário":"paga "+Math.round(o.pay*100)+"% do salário")+(o.tit?" · garante que ele é titular":" · sem garantia de jogar")+(o.opt?" · opção de compra por "+money(o.opt):"");

/* ---------- pedir empréstimo ---------- */
let LN=null;
const LNPAY=[[0.5,"50%"],[0.7,"70%"],[1,"100%"]];
function lnStart(S,src,id){const car=S.car,it=mkList(S,src).find(x=>x.p.id===id);if(!it)return "Esse jogador não está mais disponível.";const p=it.p;
  if(src==="free")return "Jogador sem clube não vem emprestado: contrate direto.";
  if(!winInfo(S).open)return "A janela está fechada. Empréstimo só com a janela aberta.";
  if(squad(S).length>=SQN)return "Elenco cheio. Libere uma vaga antes.";
  if(squad(S).filter(x=>x.lin).length>=LINMAX)return "Você já tem "+LINMAX+" jogadores emprestados de outros clubes.";
  if((p.age||26)>30)return "Clube nenhum empresta jogador de mais de 30 anos.";
  if(p.lno===car.year)return "O "+it.club+" já disse não pro empréstimo de "+p.name+" este ano.";
  const cx=ngCtx(S,src,it),hd=src==="liga"?car.div:src==="sa"?null:+src;
  LN={src,id,club:it.club,tit:cx.tit,best:cx.best,hd,pay:0.7,opt:false,role:"tit",tc:0,hist:[],msg:"",fim:false,ok:false,optV:rd2(Math.max(cval(p),it.price)*1.15),riv:Math.random()<0.3};
  return ""}
function lnChance(S){const car=S.car,why=[];let c=LN.best?0.08:LN.tit?0.2:0.55;
  why.push(LN.best?"é o melhor do time deles":LN.tit?"é titular lá":"é reserva lá e precisa jogar");
  if(LN.role==="tit"){if(!LN.tit){c+=0.18;why.push("você garante que ele joga")}}else if(LN.role==="comp"){c-=0.25;why.push("pra compor elenco ninguém empresta")}
  c+=LN.pay===1?0.18:LN.pay===0.5?-0.2:0;why.push(LN.pay===1?"você paga o salário inteiro":LN.pay===0.5?"você só paga metade do salário":"vocês dividem o salário");
  if(LN.opt){c-=0.08;why.push("a opção de compra assusta um pouco")}
  if(LN.hd!=null&&car.div>LN.hd){c-=0.12*(car.div-LN.hd);why.push("seu time está "+pl(car.div-LN.hd,"divisão","divisões")+" abaixo")}
  if(LN.riv){c-=0.1;why.push("outro clube também pediu")}
  return {c:clamp(c,0.03,0.92),why}}
function lnSend(S){const car=S.car,it=mkList(S,LN.src).find(x=>x.p.id===LN.id);if(!it){LN.fim=true;LN.msg="Esse jogador não está mais disponível.";return}const p=it.p,ch=lnChance(S);LN.tc++;
  LN.hist.push("Pedido "+LN.tc+": "+Math.round(LN.pay*100)+"% do salário, "+(LN.opt?"com opção de compra":"sem opção de compra")+", "+{tit:"titular",res:"reserva",comp:"composição"}[LN.role]+".");
  if(Math.random()<ch.c){const er=lnTake(S,it);if(er){LN.msg=er;LN.fim=true;return}LN.ok=true;LN.fim=true;LN.msg=p.name+" chegou emprestado do "+LN.club+" até o fim do ano."+(LN.opt?" Você pode comprar em definitivo por "+money(LN.optV)+" na ficha dele.":"");return}
  if(LN.tc>=2){LN.fim=true;p.lno=car.year;LN.msg="O "+LN.club+" não liberou "+p.name+". Fim de papo este ano.";return}
  LN.msg="O "+LN.club+" disse não"+(ch.why.length?": "+ch.why.slice(0,2).join(" e ")+".":".")+" Você tem mais 1 tentativa."}
function lnTake(S,it){const car=S.car,p=it.p,wf0=wage(p),cash0=car.cash,ap=acceptP,auc=p.auc,ct0=p.ct,rb=car.rec&&car.rec.buy?Object.assign({},car.rec.buy):null;
  car.cash+=it.price;p.auc=car.year;acceptP=()=>1;let err="";try{err=carBuy(S,LN.src,LN.id)}finally{acceptP=ap}
  if(err){car.cash=cash0;p.auc=auc;return err}
  car.cash=cash0;p.ct=ct0;p.wf=wf0*LN.pay;p.lin={club:LN.club,src:LN.src,y:car.year,wf:wf0,pay:LN.pay,opt:LN.opt?LN.optV:0};delete p.dir;delete p.lst;
  if(LN.role==="tit")p.prom={r:"tit",y:car.year,b:0};else delete p.prom;
  try{if(car.rec){if(rb)car.rec.buy=rb;else if(car.rec.buy&&car.rec.buy.n===p.name)delete car.rec.buy}}catch(e){}
  return ""}
function linBuy(S,id){const car=S.car,p=squad(S).find(x=>x.id===id);if(!p||!p.lin||!p.lin.opt)return "";if(car.cash<p.lin.opt)return "Falta dinheiro: a opção custa "+money(p.lin.opt)+".";
  car.cash-=p.lin.opt;const v=p.lin.opt,c=p.lin.club;p.wf=p.lin.wf;p.ct=Math.max(p.ct||0,3);delete p.lin;recTx(car,"buy",p,v);return p.name+" agora é seu em definitivo. Pagou "+money(v)+" ao "+c+"."}
function lnH(S){if(!LN)return "";const car=S.car,it=mkList(S,LN.src).find(x=>x.p.id===LN.id),p=it?it.p:squad(S).find(x=>x.id===LN.id);if(!p){LN=null;return ""}
  const ch=LN.fim?null:lnChance(S),chip=(act,v,lab,on)=>`<button class="chip" data-act="${act}" data-v="${v}" aria-pressed="${on}">${lab}</button>`;
  return `<div class="ngW" role="dialog" aria-label="Pedido de empréstimo"><div class="ngBg"></div><div class="card ngC"><div class="ngT"><b>Empréstimo: ${esc(p.name)}</b><button class="chip" data-act="lnX">${LN.fim?"Fechar":"Desistir"}</button></div>
<p class="muted small" style="margin:0 0 8px">${p.pos[0]} · ${p.age} anos · ${p.ovr} · ${LN.tit?"titular":"reserva"} no ${esc(LN.club)}. Até o fim do ano.</p>
   ${LN.fim?`<p class="ngM">${esc(LN.msg)}</p>`:`
   <div class="lb">Quanto do salário você paga</div><div class="row">${LNPAY.map(([v,l])=>chip("lnPay",v,l+" <small>"+money(wage(p)*v)+"/ano</small>",LN.pay===v)).join("")}</div>
   <div class="lb">Papel no seu time</div><div class="row">${chip("lnRole","tit","Titular",LN.role==="tit")}${chip("lnRole","res","Reserva",LN.role==="res")}${chip("lnRole","comp","Composição",LN.role==="comp")}</div>
   <div class="lb">Opção de compra</div><div class="row">${chip("lnOpt","0","Sem opção",!LN.opt)}${chip("lnOpt","1","Com opção por "+money(LN.optV),LN.opt)}</div>
   <div class="ngOl"><b>Olheiro:</b> ${Math.round(ch.c*100)}% de chance de o ${esc(LN.club)} liberar, porque ${esc(ch.why.join(", "))}.</div>
   ${LN.msg?`<p class="ngM">${esc(LN.msg)}</p>`:""}
   <button class="btn" data-act="lnGo" style="margin-top:10px;width:100%">Enviar pedido (${LN.tc+1} de 2)</button>`}
   ${LN.hist.length?`<details style="margin-top:8px"><summary class="small">Histórico</summary>${LN.hist.map(t=>`<div class="kv small">${esc(t)}</div>`).join("")}</details>`:""}
   ${LN.fim?`<button class="btn alt" data-act="lnX" style="margin-top:10px;width:100%">Fechar</button>`:""}</div></div>`}

/* ---------- fim do ano: deles voltam, opção deles, os seus voltam ---------- */
{const _cg=carGrow;carGrow=function(S,n){const car=S.car;let L0=null;if(car)L0=(car.loans||[]).map(L=>({p:L.p,tit:L.tit,opt:L.opt,club:L.club}));
  const r=_cg.apply(this,arguments);if(!car)return r;
  try{const nb=[];
    L0.forEach(L=>{const p=L.p;if(L.tit&&p.dv<2&&(p.pot||p.ovr)>p.ovr&&Math.random()<0.6){(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(k=>{p.a[k]=clamp(p.a[k]+1,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]));p.dv=(p.dv||0)+1;const b=r.back.find(x=>x.n===p.name);if(b){b.ovr=p.ovr;b.dv=p.dv}}
      if(L.opt&&Math.random()<0.3+(p.dv>=2?0.3:0)){S.res=(S.res||[]).filter(x=>x!==p);car.cash+=L.opt;recTx(car,"sell",p,L.opt);const b=r.back.find(x=>x.n===p.name);if(b)b.sold=L.opt;nb.push(p.name+" ficou no "+L.club+": eles usaram a opção de compra e pagaram "+money(L.opt));
        const R0=lnFindRos(S,L.club);if(R0){R0.bench.push(p)}}});
    const gone=[];squad(S).filter(p=>p.lin).forEach(p=>{const l=p.lin;dropP(S,p.id);p.wf=l.wf;delete p.lin;delete p.prom;const R0=lnFindRos(S,l.club);if(R0)R0.bench.push(p);gone.push(p.name+" voltou pro "+l.club)});
    if(S.base)try{saveBase(S)}catch(e){}
    car.lnEnd={y:car.year,t:nb.concat(gone)};if(nb.length||gone.length)car.lnLog=(car.lnLog||[]).concat(nb,gone).slice(-12)}catch(e){logE(e)}return r}}

/* ---------- telas ---------- */
{const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{if(!S||!S.car||!squad(S).includes(p))return h;const car=S.car,y=car.year,t=lstOf(p,y);
  h=h.replace(/<button class="btn alt" data-act="loan"[^>]*>Emprestar até o fim do ano<\/button><p class="muted small"[^>]*>[^<]*<\/p>/,"");
  let add="";
  if(p.lin)add=`<div class="kv"><b>Emprestado</b> pelo ${esc(p.lin.club)} até o fim do ano. Você paga ${Math.round(p.lin.pay*100)}% do salário.</div>${p.lin.opt?`<button class="btn" data-act="linBuy" data-id="${p.id}" style="margin-top:8px" ${car.cash<p.lin.opt?"disabled":""}>Comprar em definitivo por ${money(p.lin.opt)}</button>`:""}`;
  else{const ag=(p.age||25)<=LOANAGE;
    add=`<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">${ag?`<button class="chip" data-act="lstEmp" data-id="${p.id}" aria-pressed="${t==="emp"}">${t==="emp"?"Na lista de empréstimo":"Pôr na lista de empréstimo"}</button>`:""}<button class="chip" data-act="lstVen" data-id="${p.id}" aria-pressed="${t==="venda"}">${t==="venda"?"Anunciado por "+money(p.lst.pr):"Anunciar à venda"}</button></div>
     <p class="muted small" style="margin:6px 0 0;font-weight:400">${t==="emp"?"Com a janela aberta, os clubes mandam propostas. Elas aparecem no Mercado. Toque de novo pra tirar da lista.":t==="venda"?"As ofertas chegam nas propostas do Mercado. Toque de novo pra tirar o anúncio.":"Na lista, os clubes fazem as propostas e você escolhe. Nada sai sem você aceitar."}</p>`}
  const k=h.lastIndexOf("</div>");h=k>=0?h.slice(0,k)+add+h.slice(k):h+add}catch(e){logE(e)}return h}}
function lofCardH(S){const car=S.car,L=(car.lof||[]).map((o,i)=>({o,i,p:squad(S).find(x=>x.id===o.id)})).filter(x=>x.p);
  const lst=squad(S).filter(p=>lstOf(p,car.year));if(!L.length&&!lst.length)return "";
  return `<div class="card lofC"><h3>Suas listas${L.length?` · ${pl(L.length,"proposta de empréstimo","propostas de empréstimo")}`:""}</h3>
   ${L.map(({o,i,p})=>`<div class="lofR"><div><b>${esc(p.name)}</b> <span class="muted small">pro ${esc(o.club)} (${esc(DIVN[o.div]||"")})</span><div class="small">${esc(lofTxt(o))}</div></div>
     <div class="row" style="gap:6px;margin-top:6px"><button class="chip" data-act="lofA" data-i="${i}">Aceitar</button><button class="chip" data-act="lofR" data-i="${i}">Recusar</button></div></div>`).join("")}
   ${lst.length?`<p class="muted small" style="margin:8px 0 0">Na lista: ${lst.map(p=>esc(p.name)+" ("+(p.lst.t==="emp"?"empréstimo":"venda por "+money(p.lst.pr))+")").join(", ")}.${winInfo(S).open?"":" Janela fechada: as propostas voltam quando ela abrir."}</p>`:""}</div>`}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car)return h;
  if(htab==="merc"){const c=lofCardH(S);if(c){const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}
    if(typeof mk!=="undefined"&&mk.sel!=null){const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);if(it&&it.s!=="free")h=h.replace(/(<button class="btn alt" data-act="mFast"[^>]*>Negociação rápida<\/button>)/,`$1<button class="btn alt" data-act="mLoan" style="margin-top:6px">Pedir empréstimo até o fim do ano</button>`)}}
  if(htab==="jogo"&&(S.car.lof||[]).length)h=h.replace('<div class="card','<div class="card small lofN"><b>'+pl(S.car.lof.length,"proposta de empréstimo","propostas de empréstimo")+'</b> por jogador seu. Ver no Mercado.</div><div class="card');
  if(LN)h+=lnH(S)}catch(e){logE(e)}return h}}
{const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);try{const e=S&&S.car&&S.car.lnEnd;if(e&&e.y===S.car.year&&e.t.length&&S.car.end){const c=`<div class="card"><h3>Empréstimos</h3>${e.t.map(t=>`<div class="kv">${esc(t)}.</div>`).join("")}</div>`;const k=h.lastIndexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(er){logE(er)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){const id=b&&b.dataset?+b.dataset.id:NaN,bi=b&&b.dataset?+b.dataset.i:NaN;
  if(a==="loan"){fmsg=lstSet(S,id,"emp");render();return true}
  if(a==="lstEmp"||a==="lstVen"){const p=squad(S).find(x=>x.id===id),t=a==="lstEmp"?"emp":"venda";fmsg=lstSet(S,id,p&&lstOf(p,S.car.year)===t?null:t);render();return true}
  if(a==="lofA"||a==="lofR"){fmsg=lofAns(S,bi,a==="lofA");render();return true}
  if(a==="linBuy"){fmsg=linBuy(S,id);render();return true}
  if(a==="mLoan"){const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);const e=it?lnStart(S,it.s||mk.src,mk.sel):"Escolha um jogador.";if(e)fmsg=e;render();return true}
  if(a==="lnPay"&&LN){LN.pay=+v;render();return true}
  if(a==="lnRole"&&LN){LN.role=v;render();return true}
  if(a==="lnOpt"&&LN){LN.opt=v==="1";render();return true}
  if(a==="lnGo"&&LN){lnSend(S);render();return true}
  if(a==="lnX"){const ok=LN&&LN.ok;LN=null;if(ok)mk.sel=null;render();return true}
  return _c(a,v,b)}}
