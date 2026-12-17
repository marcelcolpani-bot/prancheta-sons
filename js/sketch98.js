/* sketch 98 (30/nov): mercado da Carreira com negociação de verdade (pedido do Marcel).
   Mesa 1, com o clube: preço pedido + mínimo escondido (titular, craque, potencial, momento do clube, idade). 2 ofertas.
     O olheiro dá a faixa. Rival pode entrar na disputa no meio. Oferta muito baixa ofende e gasta a chance.
   Mesa 2, com o jogador: papel (titular, reserva, composição) + salário. 2 ofertas. O olheiro mostra a chance e o motivo.
     Sem acerto com o jogador, nada é pago ao clube (pré-acordo).
   Promessa de titular vira cobrança se não cumprir. Rivais disputam os melhores entre si. Bola de Ouro no fim do ano.
   "Negociação rápida": paga o pedido e oferece o que ele pede, com a chance do olheiro. */
let NG=null;
const NGOF=[0.85,1,1.15,1.3],NGSAL=[[0.85,"85%"],[1,"o que ele pede"],[1.15,"+15%"],[1.3,"+30%"]],NGROLE=[["tit","Titular"],["res","Reserva"],["comp","Composição de elenco"]];
const ngR1=v=>v<1?Math.ceil(v*100-1e-6)/100:Math.ceil(v*10-1e-6)/10; /* arredonda pra cima em R$ 0,1 mi */
/* contexto do clube vendedor */
function ngCtx(S,src,it){const car=S.car,p=it.p;let tit=false,best=false,pos=null,n=16;
  try{if(src==="liga"){const T=S.season,row=T.tab.find(r=>r.team&&(r.team.roster.slots.includes(p)||r.team.roster.bench.includes(p)));
      if(row){tit=row.team.roster.slots.includes(p);best=row.team.roster.slots.every(x=>!x||x===p||x.ovr<=p.ovr);const st=standing(T);pos=st.findIndex(c=>c.name===row.name)+1;n=st.length}}
    else if(src!=="free"){const d=src==="sa"?null:+src,L=src==="sa"?forClubs(car).map(x=>x.c):car.world[d],c=L.find(x=>x.n===it.club);
      if(c){const q=getSq(car,c);tit=q.slots.includes(p);best=q.slots.every(x=>!x||x===p||x.ovr<=p.ovr);if(src!=="sa"){const o=car.world[d].slice().sort((a,b)=>b.r-a.r);pos=o.indexOf(c)+1;n=o.length}}}}catch(e){logE(e)}
  return {tit,best,pos,n}}
/* o quanto o clube segura o jogador: fator sobre o pedido */
function ngFator(S,src,it,cx){const p=it.p,a=p.age||26,room=(p.pot||p.ovr)-p.ovr,why=[];let f=0.92;
  if(cx.tit){f+=0.08;why.push("é titular")}
  if(cx.best){f+=0.15;why.push("é o melhor do time")}
  if(typeof isProm==="function"&&isProm(p)){f+=0.18;why.push("é uma das promessas do clube")}else if(a<=23&&room>=4){f+=0.08;why.push("ainda tem muito a crescer")}
  if(cx.pos&&cx.pos<=4){f+=0.08;why.push("o clube briga lá em cima")}else if(cx.pos&&cx.pos>cx.n-4){f-=0.12;why.push("o clube está mal e precisa de dinheiro")}
  if(a>=31){f-=0.1;why.push("tem "+a+" anos")}
  return {f:clamp(f,0.75,1.5),why}}
function ngAsk(S,src,it){if(src==='free')return it.price;const cx=ngCtx(S,src,it),fv=ngFator(S,src,it,cx),min0=ngR1(it.price*fv.f);return ngR1(Math.max(it.price,min0*1.05))}
function ngStart(S,src,id){const car=S.car,it=mkList(S,src).find(x=>x.p.id===id);if(!it)return "Esse jogador não está mais disponível.";
  const p=it.p,wi=winInfo(S);if(src!=="free"&&!wi.open)return "A janela está fechada. Fora dela só dá para contratar jogador sem clube.";
  if(squad(S).length>=SQN)return "Elenco cheio. Venda alguém antes de contratar.";if(car.cash<0)return "O caixa está no vermelho. Sem contratação até voltar ao azul.";
  if(p.no===car.year)return p.name+" já recusou sua proposta este ano.";
  const cx=ngCtx(S,src,it),fv=ngFator(S,src,it,cx),min0=src==="free"?0:ngR1(it.price*fv.f),ask=ngR1(Math.max(it.price,min0*1.05)),min=Math.min(min0,ask);
  const hd=src==="liga"?car.div:src==="sa"||src==="free"?null:+src;
  const disputa=src!=="free"&&(p.ovr>=DIVT[hd==null?car.div:hd]+2||(typeof isProm==="function"&&isProm(p)))&&p.auc!==car.year&&Math.random()<0.45;
  NG={id,src,club:it.club,ask,min,tab:ngR1(it.price),cx,why:fv.why,stage:src==="free"?"jog":"clube",tc:0,tj:0,msg:"",deal:src==="free"?ask:null,disputa,rival:null,role:"tit",sal:1,hist:[],pct:100,inc:null,incOpen:false};
  return ""}
const NGPCT={100:1,70:0.74,50:0.56},ngFac=()=>(NGPCT[(NG&&NG.pct)||100]||1)*(1-((NG&&NG.so)||0)*0.006),ngIncV=()=>NG&&NG.inc?NG.inc.v:0;
function ngRos(S){const car=S.car;try{if(NG.src==="liga"){const row=S.season.tab.find(r=>r.name===NG.club&&r.team);return row?row.team.roster:null}
  if(NG.src==="free")return null;const L=NG.src==="sa"?forClubs(car).map(x=>x.c):car.world[+NG.src],c=L&&L.find(x=>x.n===NG.club);return c?getSq(car,c):null}catch(e){logE(e);return null}}
/* troca: quanto o clube vendedor acha que o seu jogador vale pra ele, e por quê */
function ngTroca(S,q){const R0=ngRos(S),why=[];let f=1;if(!q)return {v:0,why:["jogador não encontrado"],no:true};
  const all=R0?R0.slots.concat(R0.bench).filter(Boolean):[],pos=q.pos[0],same=all.filter(x=>x.pos[0]===pos),avg=all.length?all.reduce((a,x)=>a+x.ovr,0)/all.length:q.ovr;
  if(q.ovr<avg-5)return {v:0,why:["não serve pro nosso time"],no:true};
  const worst=same.length?Math.min(...same.map(x=>x.ovr)):0;if(q.ovr>worst){f*=1.05;why.push("preenche uma carência de "+POSN[pos].toLowerCase())}else{f*=0.6;why.push("já temos gente melhor nessa posição")}
  const a=q.age||26;if(a>=31){f*=0.7;why.push("tem "+a+" anos")}else if(a<=23&&(q.pot||q.ovr)-q.ovr>=4){f*=1.08;why.push("é jovem e pode crescer")}
  if(q.ct!=null&&q.ct<=1){f*=0.75;why.push("o contrato acaba no fim do ano")}
  if(wage(q)>cval(q)*0.3){f*=0.85;why.push("o salário é alto")}
  return {v:ngR1(cval(q)*f),why,no:false}}
function ngRival(S){const car=S.car,hd=NG.src==="liga"?car.div:NG.src==="sa"?0:+NG.src,L=(car.world[hd]||car.world[0]).filter(c=>c.n!==NG.club&&c.n!==car.me);
  const c=L.length?L.slice().sort((a,b)=>b.r-a.r)[R(0,Math.min(4,L.length-1))]:{n:"um clube de fora",r:DIVT[0]};return {n:c.n,r:c.r,div:hd,v:ngR1(Math.max(NG.min,NG.ask*0.95)*(1+R(3,15)/100))}}
/* mesa 1 */
function ngOfertaClube(S,v){const car=S.car,p=ngP(S);if(!p)return;if(v>car.cash+1e-9){NG.msg="Falta dinheiro: você tem "+money(car.cash)+".";return}
  const fac=ngFac(),iv=ngIncV(),tot=v+iv;
  NG.tc++;NG.hist.push("Você ofereceu "+money(v)+(iv?" mais "+ngIncN(S):"")+(NG.pct<100?" por "+NG.pct+"% dos direitos":"")+".");
  if(NG.disputa&&!NG.rival){NG.rival=ngRival(S);p.auc=car.year;NG.hist.push("O "+NG.rival.n+" entrou na disputa e ofereceu "+money(NG.rival.v)+".")}
  const need=Math.max(NG.min,NG.rival?NG.rival.v*1.02:0)*fac;
  if(tot>=need-1e-9){NG.deal=v;NG.stage="jog";NG.msg="O "+NG.club+" aceitou "+money(v)+(iv?" mais "+ngIncN(S):"")+". Agora é com o jogador. Se ele não topar, você não paga nada.";NG.hist.push("O clube aceitou.");return}
  if(tot<NG.ask*fac*0.7){NG.msg="O "+NG.club+" se sentiu desrespeitado com "+money(v)+" e nem respondeu.";NG.hist.push("Recusa seca.")}
  else{if(NG.rival&&NG.tc===1&&!NG.leil&&p.ovr>=DIVT[NG.rival.div]+4&&Math.random()<0.45){const o=ngRival(S);if(o.n!==NG.rival.n){NG.leil=o.n;NG.rival.v=ngR1(NG.rival.v*1.07);NG.hist.push("O "+o.n+" também entrou: virou leilão. A maior proposta agora é "+money(NG.rival.v)+".")}}
    const need2=Math.max(NG.min,NG.rival?NG.rival.v*1.02:0)*fac;NG.counter=ngR1(Math.max(0,need2-iv));NG.msg=(NG.leil?"Virou leilão: o "+NG.leil+" também quer. ":NG.rival?"O "+NG.club+" tem a proposta do "+NG.rival.n+" na mesa. ":"")+"Recusou "+money(v)+". Pra fechar, pedem "+money(NG.counter)+".";NG.hist.push("Pediram "+money(NG.counter)+".")}
  if(NG.tc>=2){p.no=car.year;NG.stage="fim";NG.ok=false;NG.msg+=" Foram suas 2 ofertas: "+p.name+" fica fora do seu alcance este ano."+(NG.rival?" Ele deve ir pro "+NG.rival.n+".":"")}}
/* mesa 2 */
function ngTitNeed(S,p){const pos=p.pos[0],L=S.slots.filter(z=>z.p&&z.pos===pos).map(z=>z.p);if(!L.length)return true;return p.ovr>=Math.min(...L.map(x=>x.ovr))}
function ngChance(S){const car=S.car,p=ngP(S),it=mkList(S,NG.src).find(x=>x.p.id===NG.id)||{p,price:NG.ask,club:NG.club};const pf=typeof pfOf==="function"?pfOf(p):"E",seria=ngTitNeed(S,p),a=p.age||26;
  let base=NG.src==="free"?0.88:acceptP(S,NG.src,it);const f=[];if(NG.src!=="free"&&NG.src!=="sa"){const hd=NG.src==="liga"?car.div:+NG.src;if(hd<car.div&&pf==="A"){base*=0.6;f.push([-0.2,"é ambicioso e você está numa divisão abaixo da dele"])}else if(hd<car.div)f.push([-0.15,"teria que descer de divisão"])}
  if(pf==="L"&&NG.src!=="free"){base-=0.15;f.push([-0.15,"é apegado ao "+NG.club])}
  const r=NG.role;let rv=0;
  if(r==="tit"){rv=0.2;f.push([0.2,seria?"teria vaga de titular de verdade":"a promessa de titular pesa, mas hoje ele não seria titular"])}
  else if(r==="res"){rv=seria?-0.18:-0.03;if(seria)f.push([-0.18,"seria titular em qualquer lugar e não quer banco"])}
  else{rv=a>=32?-0.02:-0.3;if(a<32)f.push([-0.3,"não aceita vir só pra compor elenco"])}
  const sm=NG.sal,sw=pf==="M"||pf==="V"?1.8:1,sv=(sm<0.995?Math.max(-0.6,(sm-1)*1.6):sm>1.005?Math.min(0.22,(sm-1)*0.65):0)*sw;if(Math.abs(sv)>=0.01)f.push([sv,sv>0?(sw>1?"gosta de ganhar bem e o salário agrada":"o salário acima do pedido ajuda"):(sw>1?"quer ganhar bem e o salário ficou baixo":"o salário ficou abaixo do que ele pede")]);
  if(pf==="A"&&r==="tit")f.push([0.05,"quer ser protagonista"]);
  let rr=0;if(NG.rival){const better=NG.rival.div<car.div||(NG.rival.div===car.div&&NG.rival.r>((car.world[car.div].find(c=>c.n===car.me)||{}).r||0));rr=better?-0.15:-0.05;f.push([rr,"o "+NG.rival.n+" também quer ele"+(better?" e tem um projeto maior":"")])}
  const c=clamp(base+rv+sv+(pf==="A"&&r==="tit"?0.05:0)+rr,0.02,0.97);f.sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]));return {c,f,seria,pf}}
const ngSalPed=(S,p)=>wage(p)*(NG&&NG.src!=="free"&&NG.src!=="sa"&&((NG.src==="liga"?S.car.div:+NG.src)<S.car.div)?1.25:1);
function ngOfertaJog(S){const car=S.car,p=ngP(S);if(!p)return;if(NG.deal>car.cash+1e-9){NG.msg="Falta dinheiro pra pagar o clube: você tem "+money(car.cash)+".";return}
  const ch=ngChance(S);NG.tj++;const sal=ngSalPed(S,p)*NG.sal;NG.hist.push("Você ofereceu "+money(sal)+" por ano, papel: "+NGROLE.find(x=>x[0]===NG.role)[1].toLowerCase()+".");
  if(Math.random()<ch.c){const err=ngFecha(S,sal);if(err){NG.msg=err;return}NG.stage="fim";NG.ok=true;NG.msg=p.name+" assinou! Chegou por "+money(NG.deal)+(NG.inc?" mais "+ngIncN(S):"")+(NG.pct<100?" ("+NG.pct+"% dos direitos)":"")+" e ganha "+money(sal)+" por ano."+(NG.role==="tit"?" Você prometeu que ele seria titular: ele vai cobrar.":"");return}
  const neg=ch.f.filter(x=>x[0]<0)[0];
  if(NG.tj>=2){p.no=car.year;NG.stage="fim";NG.ok=false;NG.msg=p.name+" recusou de novo"+(neg?": "+neg[1]:"")+". O negócio com o "+NG.club+" caiu e você não pagou nada.";return}
  NG.msg=p.name+" recusou"+(neg?": "+neg[1]:"")+". Você tem mais uma chance: melhore o salário ou o papel."}
/* fecha usando a compra que já existe (tira do clube, entra no elenco, registra), acertando o preço e o salário combinados */
function ngFecha(S,sal){const car=S.car,it=mkList(S,NG.src).find(x=>x.p.id===NG.id);if(!it)return "Esse jogador não está mais disponível.";const p=it.p;
  const d=it.price-NG.deal,ap=acceptP,auc=p.auc;car.cash+=d;p.auc=car.year;acceptP=()=>1;let err="";
  try{err=carBuy(S,NG.src,NG.id)}finally{acceptP=ap}
  if(err){car.cash-=d;p.auc=auc;return err}
  p.wf=sal;p.ct=p.ct||3;if(NG.pct<100){p.dir=NG.pct;p.dirC=NG.club}else{delete p.dir;delete p.dirC}if(NG.so){p.sellOn={pct:NG.so,c:NG.club}}else delete p.sellOn;
  if(NG.inc){try{const q=squad(S).find(x=>x.id===NG.inc.id),R0=ngRos(S);if(q){txPrep(S);dropP(S,q.id);if(S.base)saveBase(S);if(R0){const b=R0.bench.filter(Boolean).sort((x,y)=>x.ovr-y.ovr)[0],i=b?R0.bench.indexOf(b):-1;if(i>=0)R0.bench[i]=q;else R0.bench.push(q)}recTx(car,"sell",q,NG.inc.v);car.bids=(car.bids||[]).filter(x=>x.id!==q.id)}}catch(e){logE(e)}}
  if(NG.role==="tit")p.prom={r:"tit",y:car.year,b:0};else delete p.prom;
  try{if(car.rec&&car.rec.tx&&car.rec.tx.length){const t=car.rec.tx[car.rec.tx.length-1];if(t&&t.v!=null)t.v=NG.deal}}catch(e){}
  return ""}
const ngIncN=S=>NG&&NG.inc?NG.inc.n:"";
const ngP=S=>{const it=NG&&mkList(S,NG.src).find(x=>x.p.id===NG.id);return it?it.p:(NG&&squad(S).find(x=>x.id===NG.id))};
/* tela da negociação (sobre o Mercado) */
function ngH(S){if(!NG||!S||!S.car)return "";const car=S.car,p=ngP(S);if(!p){NG=null;return ""}
  const head=`<div class="ngT"><b>Negociação: ${esc(p.name)}</b><button class="chip" data-act="ngX">${NG.stage==="fim"?"Fechar":"Desistir"}</button></div>
   <div class="ngSt"><span class="${NG.stage==="clube"?"on":NG.src==="free"?"off":"ok"}">1. Clube</span><span class="${NG.stage==="jog"?"on":NG.stage==="fim"&&NG.ok?"ok":""}">2. Jogador</span></div>`;
  const msg=NG.msg?`<p class="ngM">${esc(NG.msg)}</p>`:"";
  let body="";
  if(NG.stage==="clube"){const fac=ngFac(),iv=ngIncV(),lo=ngR1(NG.min*fac*0.92),hi=ngR1(NG.min*fac*1.08),askF=ngR1(NG.ask*fac);
    const pctH=`<div class="lb">Quanto dos direitos</div><div class="row">${[100,70,50].map(k=>`<button class="chip" data-act="ngPct" data-v="${k}" aria-pressed="${(NG.pct||100)===k}">${k}%${k<100?" <small>"+money(ngR1(NG.ask*NGPCT[k]))+"</small>":""}</button>`).join("")}</div>${NG.pct<100?`<p class="muted small" style="margin:4px 0 0">O ${esc(NG.club)} fica com ${100-NG.pct}%: quando você vender, ${100-NG.pct}% da venda vai pra eles.</p>`:""}`;
    const sq=squad(S).filter(q=>q.id!==NG.id).sort((a,b)=>b.ovr-a.ovr),incH=NG.inc?`<div class="ngOl"><b>Na troca:</b> ${esc(NG.inc.n)} (${NG.inc.ovr}). O ${esc(NG.club)} avalia em <b>${money(NG.inc.v)}</b>${NG.inc.why.length?": "+esc(NG.inc.why.join(", ")):""}. <button class="chip" data-act="ngIncP" data-v="0">Tirar</button></div>`
      :`<button class="chip" data-act="ngInc" style="margin-top:8px">${NG.incOpen?"Fechar lista":"Incluir jogador seu na troca"}</button>${NG.incOpen?`<div class="row ngIL">${sq.slice(0,14).map(q=>`<button class="chip" data-act="ngIncP" data-v="${q.id}">${esc(q.name)} <small>${q.pos[0]} ${q.ovr}</small></button>`).join("")}</div>`:""}`;
    body=`<p class="small">O ${esc(NG.club)} pede <b>${money(askF)}</b>${NG.pct<100?" por "+NG.pct+"%":""}${NG.ask>NG.tab+0.05?" (o valor de mercado é "+money(ngR1(NG.tab*fac))+": eles seguram o jogador)":""}. Oferta ${NG.tc+1} de 2.</p>
     ${pctH}<div class="lb">Cláusula de venda futura</div><div class="row">${[0,10,20].map(k=>`<button class="chip" data-act="ngSo" data-v="${k}" aria-pressed="${(NG.so||0)===k}">${k?k+"% da venda":"Sem cláusula"}</button>`).join("")}</div>${NG.so?`<p class="muted small" style="margin:4px 0 0">O pedido cai ${Math.round(NG.so*0.6)}%. Quando você vender ${esc(p.name.split(" ")[0])}, ${NG.so}% do valor vai pro ${esc(NG.club)}.</p>`:""}${incH}
     <div class="ngOl"><b>Olheiro:</b> o clube deve aceitar entre ${money(lo)} e ${money(hi)}${iv?" no total, contando a troca":""}${NG.why.length?", porque "+esc(NG.why.join(", ")):""}.${NG.rival?` <b>Cuidado:</b> ${NG.leil?"virou leilão com o "+esc(NG.leil)+", e a maior proposta é ":"o "+esc(NG.rival.n)+" ofereceu "}${money(NG.rival.v)}.`:""}</div>
     ${iv?`<div class="lb">Dinheiro, além do ${esc(NG.inc.n)}</div>`:""}<div class="ngB">${NGOF.map(k=>{const v=ngR1(Math.max(0,NG.ask*fac*k-iv));return `<button class="btn${k===1?"":" alt"}" data-act="ngC" data-v="${v}" ${v>car.cash+1e-9?"disabled":""}>${money(v)}<small>${k===1?"o pedido":k<1?"abaixo":"acima"}</small></button>`}).join("")}
      ${NG.counter!=null&&NGOF.every(k=>Math.abs(ngR1(Math.max(0,NG.ask*fac*k-iv))-NG.counter)>0.05)?`<button class="btn" data-act="ngC" data-v="${NG.counter}" ${NG.counter>car.cash+1e-9?"disabled":""}>${money(NG.counter)}<small>o que pediram</small></button>`:""}</div>
     <p class="muted small" style="margin:8px 0 0">Caixa: ${money(car.cash)}. Oferta abaixo de 70% do pedido ofende e gasta uma chance.</p>`}
  if(NG.stage==="jog"){const ch=ngChance(S),pc=Math.round(ch.c*100),sp=ngSalPed(S,p);
    body=`<p class="small">${NG.src==="free"?"Jogador sem clube: é só acertar com ele.":"Acerto com o "+esc(NG.club)+": "+money(NG.deal)+", pago só se ele assinar."} Oferta ${NG.tj+1} de 2.</p>
     <div class="lb">Papel no seu time</div><div class="row">${NGROLE.map(([k,n])=>`<button class="chip" data-act="ngRole" data-v="${k}" aria-pressed="${NG.role===k}">${n}</button>`).join("")}</div>
     <div class="lb" style="margin-top:8px">Salário (ele pede ${money(sp)} por ano)</div><div class="row">${NGSAL.map(([k,n])=>`<button class="chip" data-act="ngSal" data-v="${k}" aria-pressed="${NG.sal===k}">${n}</button>`).join("")}</div>
     <div class="ngOl"><b>Olheiro:</b> chance de aceitar ${pc}% (${pc>=70?"alta":pc>=35?"média":"baixa"}). ${ch.seria?"No seu time ele seria titular.":"Hoje ele não seria titular no seu time."}
      ${ch.f.slice(0,3).map(x=>`<span class="${x[0]>0?"up":"dn"}">${x[0]>0?"+":"−"} ${esc(x[1])}</span>`).join("")}</div>
     <button class="btn" data-act="ngJ" style="margin-top:10px">Oferecer ${money(sp*NG.sal)} por ano</button>`}
  if(NG.stage==="fim")body=`<button class="btn" data-act="ngX">${NG.ok?"Ver o elenco":"Voltar ao mercado"}</button>`;
  const hist=NG.hist.length?`<details class="ngHi"><summary>Histórico</summary>${NG.hist.map(t=>`<div class="small">${esc(t)}</div>`).join("")}</details>`:"";
  return `<div class="ngW" role="dialog" aria-label="Negociação"><div class="ngBg"></div><div class="card ngC">${head}${msg}${body}${hist}</div></div>`}
/* overlay entra no fim da tela do hub (V.hub, mais abaixo) */
{const _c=clubAct;clubAct=function(a,v,b){
  if(a==="mBuy"&&S&&S.car&&typeof mk!=="undefined"&&mk.sel!=null){const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);if(!it)return _c(a,v,b);const err=ngStart(S,it.s||mk.src,it.p.id);if(err){fmsg=err;render();return true}render();return true}
  if(a==="mFast"&&S&&S.car&&mk.sel!=null){const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);if(!it)return true;const err=ngStart(S,it.s||mk.src,it.p.id);if(err){fmsg=err;render();return true}
    /* rápida: paga o pedido do clube, oferece o que o jogador pede como titular, uma tentativa só */
    if(NG.ask>S.car.cash+1e-9){fmsg="Falta dinheiro: pedem "+money(NG.ask)+" e você tem "+money(S.car.cash)+".";NG=null;render();return true}
    NG.disputa=false;NG.deal=NG.ask;NG.stage="jog";NG.role="tit";NG.sal=1;NG.tj=1;NG.hist.push("Negociação rápida: você pagou o pedido de "+money(NG.ask)+".");ngOfertaJog(S);save();render();return true}
  if(!NG)return _c(a,v,b);
  if(a==="ngPct"&&NG){if(NG.tc&&NG.stage==="clube"){fmsg="";}NG.pct=+v||100;NG.counter=null;render();return true}
  if(a==="ngSo"&&NG){NG.so=+v||0;NG.counter=null;render();return true}
  if(a==="ngInc"&&NG){NG.incOpen=!NG.incOpen;render();return true}
  if(a==="ngIncP"&&NG){const id=+v;if(!id){NG.inc=null;NG.counter=null;render();return true}const q=squad(S).find(x=>x.id===id);if(!q)return true;
    if(squad(S).length<=MINSQ){NG.msg="O elenco não pode ficar com menos de "+MINSQ+" jogadores.";render();return true}
    if(q.pos[0]==="GOL"&&squad(S).filter(x=>x.pos[0]==="GOL").length<2){NG.msg=q.name+" é o único goleiro do elenco.";render();return true}
    const pf=typeof pfOf==="function"?pfOf(q):"E";if(pf==="L"&&(q.gp||0)>=15){NG.msg=q.name+" não quer sair: é leal ao seu clube.";NG.incOpen=false;render();return true}
    const t=ngTroca(S,q);if(t.no){NG.msg="O "+NG.club+" não quer "+q.name+": "+t.why[0]+".";render();return true}
    NG.inc={id,n:q.name,ovr:q.ovr,v:t.v,why:t.why};NG.incOpen=false;NG.counter=null;NG.msg="";render();return true}
  if(a==="ngC"){ngOfertaClube(S,+v);save();render();return true}
  if(a==="ngRole"){NG.role=v;render();return true}
  if(a==="ngSal"){NG.sal=+v;render();return true}
  if(a==="ngJ"){ngOfertaJog(S);save();render();return true}
  if(a==="ngX"){const ok=NG.ok;NG=null;if(ok){mk.sel=null;fmsg=""}render();return true}
  return _c(a,v,b)}}
/* botão do card do jogador no mercado: "Negociar" + "Negociação rápida" */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);if(!S||!S.car)return h;
  return h.replace(/<button class="btn" data-act="mBuy"([^>]*)>Contratar por ([^<]*)<\/button>/,(m,at,pr)=>{let t=pr;try{const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);if(it)t=money(ngAsk(S,it.s||mk.src,it))}catch(e){}return `<button class="btn" data-act="mBuy"${at}>Negociar (pedem ${t})</button><button class="btn alt" data-act="mFast"${at} style="margin-top:6px">Negociação rápida</button>`})
   .replace(" Chance de aceitar: "," Chance de aceitar (sem negociar): ")}}
/* promessa de titular: se ele não começa jogando, cobra */
{const _cr=carRec;carRec=function(S,M){const r=_cr.apply(this,arguments);try{if(!S||!S.car)return r;const car=S.car,xi=(S.base&&S.base.ids?S.base.ids:S.slots.map(z=>z.p&&z.p.id));
  squad(S).forEach(p=>{const pr=p.prom;if(!pr||pr.r!=="tit")return;if(pr.y<car.year-1){delete p.prom;return}
    if(xi.includes(p.id)){pr.b=Math.max(0,pr.b-1);return}pr.b++;
    if(pr.b===3){p.moral=clamp((p.moral||0)-1.5,-5,5);car.note=(car.note||"")+" "+p.name+" cobra a promessa de titular: está há 3 jogos sem começar."}
    if(pr.b===6){p.sad=true;car.note=(car.note||"")+" "+p.name+" diz que foi enganado e quer sair: rende 4% menos até o fim do ano."}})}catch(e){logE(e)}return r}}
/* rivais disputam os melhores: quem está em cima compra mais e mira o melhor e as promessas de quem está embaixo */
{const _rv=rivMov;rivMov=function(S){const car=S.car,T=S.season,st=standing(T).filter(r=>!r.me&&r.team&&r.team.roster);if(st.length<4)return _rv.apply(this,arguments);
  const news=[],n=R(MVN[0],MVN[1]);
  for(let k=0;k<n;k++){const top=st.slice(0,Math.ceil(st.length/2)),low=st.slice(Math.floor(st.length/2));
    const sell=pick(low),rs=sell.team.roster,pool=rs.slots.concat(rs.bench).filter(p=>p&&p.pos[0]!=="GOL");if(!pool.length)continue;
    const alvo=pool.slice().sort((a,b)=>(b.ovr+((typeof isProm==="function"&&isProm(b))?4:0))-(a.ovr+((typeof isProm==="function"&&isProm(a))?4:0)))[Math.random()<0.6?0:R(0,Math.min(2,pool.length-1))],pos=alvo.pos[0];
    const quer=top.filter(r=>{const rb=r.team.roster,w=rb.slots.concat(rb.bench).filter(x=>x&&x.pos[0]===pos).sort((a,b)=>a.ovr-b.ovr)[0];return w&&w.ovr<alvo.ovr});
    if(!quer.length)continue;const buy=pick(quer),rb=buy.team.roster,mine=rb.slots.concat(rb.bench).filter(x=>x&&x.pos[0]===pos).sort((a,b)=>a.ovr-b.ovr)[0];
    const swap=(Rr,a,b)=>{let i=Rr.slots.indexOf(a);if(i>=0)Rr.slots[i]=b;else{i=Rr.bench.indexOf(a);if(i>=0)Rr.bench[i]=b}};
    swap(rs,alvo,mine);swap(rb,mine,alvo);delete alvo.bidUp;delete mine.bidUp;const val=money(ngR1(cval(alvo)*1.2));
    const outro=quer.length>1?pick(quer.filter(r=>r!==buy)):null;
    news.push(outro?"Disputa: "+buy.name+" e "+outro.name+" queriam "+alvo.name+" ("+alvo.ovr+"). O "+buy.name+" levou por "+val+" e mandou "+mine.name+" pro "+sell.name+".":alvo.name+" ("+alvo.ovr+") saiu do "+sell.name+" pro "+buy.name+" por "+val+", com "+mine.name+" indo no negócio.")}
  if(news.length){car.mnews=news.map(t=>"Rodada "+(car.mvR||1)+": "+t).concat(car.mnews||[]).slice(0,MVKEEP)}}}
/* Bola de Ouro: no fim de cada ano da Carreira, os 3 finalistas e o vencedor */
function bdoCands(S){const car=S.car,T=S.season,out=[],seen=new Set();
  const add=(p,club,div,ext)=>{if(!p||seen.has(p.id)||p.pos[0]==="GOL"&&p.ovr<88)return;seen.add(p.id);const dv=div==null?0:div;
    const sc=p.ovr+(dv===0?6:dv===1?2:dv===2?-1:-4)+(ext?5:0)+Math.min(14,(p.sg||0)*0.35)+(p.ovr>=90?3:0);out.push({p,club,div:dv,ext,sc})};
  try{squad(S).forEach(p=>add(p,car.me,car.div));T.tab.forEach(r=>{if(r.team&&r.team.roster)r.team.roster.slots.forEach(p=>add(p,r.name,car.div))});
    (car.world[0]||[]).slice().sort((a,b)=>b.r-a.r).slice(0,6).forEach(c=>{if(c.n===car.me)return;getSq(car,c).slots.forEach(p=>add(p,c.n,0))});
    forClubs(car).map(x=>x.c).sort((a,b)=>b.r-a.r).slice(0,6).forEach(c=>getSq(car,c).slots.forEach(p=>add(p,c.n,0,true)))}catch(e){logE(e)}
  return out.sort((a,b)=>b.sc-a.sc)}
{const _ce=carEnd;carEnd=function(S){let F=[];try{F=bdoCands(S).slice(0,3)}catch(e){logE(e)}const r=_ce.apply(this,arguments);
  try{const car=S.car;if(F.length){const y=car.year,me=F.map(x=>x.club===car.me);const w=F[0];
      car.bdo=(car.bdo||[]).concat([{y,n:w.p.name,c:w.club,me:me[0]}]);if(car.end)car.end.bdo=F.map((x,i)=>({n:x.p.name,c:x.club,ovr:x.p.ovr,sg:x.p.sg||0,me:me[i]}));
      if(me[0]){const p=squad(S).find(q=>q.id===w.p.id)||w.p;p.bdo=(p.bdo||0)+1;p.moral=clamp((p.moral||0)+2,-5,5);p.fama=(p.fama||0)+1}}}catch(e){logE(e)}
  return r}}
{const _vf=V.cfim;V.cfim=function(){const h=_vf.apply(this,arguments),e=S&&S.car&&S.car.end;if(!e||!e.bdo||!e.bdo.length)return h;const B=e.bdo;
  const card=`<div class="card bdoC"><h3>Bola de Ouro</h3><p class="small" style="margin:0 0 8px">${B[0].me?"<b>É do seu time!</b> ":""}O prêmio de melhor jogador do ano foi pra <b>${esc(B[0].n)}</b>, do ${esc(B[0].c)}.</p>
   ${B.map((x,i)=>`<div class="kv${x.me?" me":""}"><span>${i+1}º ${esc(x.n)} <small class="muted">${esc(x.c)}, ${x.ovr}${x.sg?", "+pl(x.sg,"gol","gols"):""}</small></span></div>`).join("")}</div>`;
  const k=h.indexOf('<div class="card');return k>=0?h.slice(0,k)+card+h.slice(k):h+card}}

/* ---- desempenho por jogo e prêmios de fim de ano (Marcel, 30/nov) ----
   Cada jogador da sua liga tem nota por jogo, gols e assistências no ano (p.ss). Os seus vêm da partida jogada;
   os dos rivais vêm dos jogos simulados (gols já existiam; assistência e nota passam a existir).
   A forma mexe no valor de mercado (até 15% pra cima ou pra baixo) e pesa na convocação. Prêmios da liga no fim do ano. */
const ssOf=(p,y)=>{if(!p.ss||p.ss.y!==y)p.ss={y,j:0,g:0,a:0,n:0};return p.ss};
const ssMed=p=>p&&p.ss&&p.ss.j?p.ss.n/p.ss.j:null;
function formV(p){const m=ssMed(p);if(m==null||p.ss.j<3)return 1;return clamp(1+(m-6.6)*0.12,0.85,1.15)*(1+0.05*Math.min(3,p.awd||0))}
function ssAdd(p,y,g,a,n){const s=ssOf(p,y);s.j++;s.g+=g;s.a+=a;s.n+=clamp(n,3,10)}
{const _am=afterMatch;afterMatch=function(S){try{if(S&&S.car){const y=S.car.year,ids=new Set();
    S.slots.forEach(z=>{if(z.p&&!z.abs)ids.add(z.p)});S.bench.concat(S.sent||[]).forEach(b=>{if(b&&(b.left||(S.sent||[]).includes(b)))ids.add(b)});
    ids.forEach(p=>{const m=p.ms||{};ssAdd(p,y,m.g||0,m.a||0,p.nota!=null?p.nota:6)})}}catch(e){logE(e)}return _am.apply(this,arguments)}}
{const _og=oppGoals;oppGoals=function(M){const r=_og.apply(this,arguments);try{if(S&&S.car&&M&&M.opp){const y=S.car.year;M.opp.slots.forEach(z=>{const p=z.p;if(!p)return;const m=p.ms||{};ssAdd(p,y,m.g||0,m.a||0,p.nota!=null?p.nota:6)})}}catch(e){logE(e)}return r}}
{const _sg=simGoals;simGoals=function(row,n){const L=row&&row.team&&row.team.roster.slots;if(!L||!S||!S.car)return _sg.apply(this,arguments);
  const y=S.car.year,b=L.map(p=>p.sg||0),r=_sg.apply(this,arguments);
  try{const gs=L.map((p,i)=>(p.sg||0)-b[i]),av=L.reduce((a,p)=>a+p.ovr,0)/L.length;
    const as=L.map(()=>0);gs.forEach((g,i)=>{for(let k=0;k<g;k++){if(Math.random()<0.22)continue;const w=L.map((p,j)=>j===i||p.pos[0]==="GOL"?0:Math.pow(((p.a&&p.a.PAS)||60)/60,3)*({MEI:3,PON:2.4,LAT:1.6,ATA:1.4,VOL:1.1}[p.pos[0]]||0.5));let q=Math.random()*w.reduce((a,c)=>a+c,0);for(let j=0;j<L.length;j++){q-=w[j];if(q<=0){as[j]++;break}}}});
    L.forEach((p,i)=>ssAdd(p,y,gs[i],as[i],6.2+(p.ovr-av)*0.05+gs[i]*1+as[i]*0.5+n*0.12+(Math.random()-0.5)*1.2))}catch(e){logE(e)}return r}}
{const _np=natPool;natPool=function(S){const L=_np.apply(this,arguments);try{L.forEach(x=>{const m=ssMed(x.p);if(m!=null&&x.p.ss.j>=5)x.b+=m>=7.3?2:m>=6.9?1:m<=5.8?-1:0;if(x.p.awdY&&x.p.awdY>=S.car.year-1)x.b+=1})}catch(e){logE(e)}return L}}
/* prêmios da liga: calculados antes de virar o ano */
function premios(S){const car=S.car,T=S.season,y=car.year,L=[];
  T.tab.forEach(r=>{const tm=r.me||r.name===car.me,ps=tm?squad(S):r.team&&r.team.roster?r.team.roster.slots.concat(r.team.roster.bench).filter(Boolean):[];ps.forEach(p=>{if(p.ss&&p.ss.y===y)L.push({p,c:tm?car.me:r.name,me:!!tm})})});
  if(!L.length)return null;const minJ=Math.max(3,Math.round((T.nr||15)*0.4)),ok=L.filter(x=>x.p.ss.j>=minJ);
  const by=(arr,f)=>arr.slice().sort((a,b)=>f(b)-f(a))[0];
  const art=by(L,x=>(x.p.sg||0)*100+x.p.ss.a),gar=by(L,x=>x.p.ss.a*100+(x.p.sg||0)),mvp=ok.length?by(ok,x=>ssMed(x.p)):null,rev=by(ok.filter(x=>(x.p.age||26)<=21),x=>ssMed(x.p));
  const sel=[];const fm={GOL:1,ZAG:2,LAT:2,VOL:1,MEI:2,PON:2,ATA:1};Object.keys(fm).forEach(k=>ok.filter(x=>x.p.pos[0]===k).sort((a,b)=>ssMed(b.p)-ssMed(a.p)).slice(0,fm[k]).forEach(x=>sel.push(x)));
  const pr=[art&&{t:"Chuteira de Ouro",x:art,v:pl(art.p.sg||0,"gol","gols")},gar&&gar.p.ss.a&&{t:"Garçom",x:gar,v:pl(gar.p.ss.a,"assistência","assistências")},mvp&&{t:"Craque da liga",x:mvp,v:"nota "+ssMed(mvp.p).toFixed(1).replace(".",",")},rev&&{t:"Revelação",x:rev,v:"nota "+ssMed(rev.p).toFixed(1).replace(".",",")}].filter(Boolean);
  pr.forEach(o=>{const p=o.x.p;p.awd=(p.awd||0)+1;p.awdY=y;if(o.x.me){p.moral=clamp((p.moral||0)+1,-5,5);try{plog(p,y,o.t+" da "+DIVN[car.div])}catch(e){}}});
  const avg=a=>a.length?+(a.reduce((s,x)=>s+ssMed(x.p),0)/a.length).toFixed(2):null;
  return {av:[avg(ok.filter(x=>x.me)),avg(ok.filter(x=>!x.me)),ok.filter(x=>x.me).length,ok.length],pr:pr.map(o=>({t:o.t,n:o.x.p.name,c:o.x.c,v:o.v,me:o.x.me})),sel:sel.map(x=>({n:x.p.name,pos:x.p.pos[0],c:x.c,me:x.me,m:ssMed(x.p)}))}}
{const _ce2=carEnd;carEnd=function(S){let P=null;try{P=premios(S)}catch(e){logE(e)}const r=_ce2.apply(this,arguments);try{if(P&&S.car.end)S.car.end.prem=P;if(P)S.car.prem=(S.car.prem||[]).concat([{y:S.car.year,pr:P.pr,av:P.av,who:P.pr.map(o=>o.me?1:0)}]).slice(-20)}catch(e){logE(e)}return r}}
{const _vf2=V.cfim;V.cfim=function(){const h=_vf2.apply(this,arguments),e=S&&S.car&&S.car.end;if(!e||!e.prem)return h;const P=e.prem;
  const card=`<div class="card prC"><h3>Prêmios da ${esc(DIVN[S.car.div]||"liga")}</h3>${P.pr.map(o=>`<div class="kv${o.me?" me":""}"><span><b>${esc(o.t)}:</b> ${esc(o.n)} <small class="muted">${esc(o.c)}, ${esc(o.v)}</small></span></div>`).join("")}
   ${P.sel.length?`<details><summary class="small"><b>Seleção do ano</b> (${P.sel.filter(x=>x.me).length} do seu time)</summary>${P.sel.map(x=>`<div class="kv small${x.me?" me":""}">${x.pos} ${esc(x.n)} <span class="muted">${esc(x.c)}, nota ${x.m.toFixed(1).replace(".",",")}</span></div>`).join("")}</details>`:""}</div>`;
  const k=h.indexOf('<div class="card bdoC');if(k>=0){const j=h.indexOf('</div>',h.indexOf('</div>',k)+1);return h.replace('<div class="card bdoC',card+'<div class="card bdoC')}const k2=h.indexOf('<div class="card');return k2>=0?h.slice(0,k2)+card+h.slice(k2):h+card}}
/* forma no mercado: nota média no card e "em alta" */
const ssTxt=p=>{const m=ssMed(p);return m==null?"":"Nota média "+m.toFixed(1).replace(".",",")+" em "+pl(p.ss.j,"jogo","jogos")+(p.ss.a?", "+pl(p.ss.a,"assistência","assistências"):"")+"."};
{const _vh2=V.hub;V.hub=function(){let h=_vh2.apply(this,arguments);try{if(NG&&S&&S.car)h+=ngH(S)}catch(e){logE(e)}try{if(S&&S.car&&typeof mk!=="undefined"&&mk.sel!=null&&/data-act="mFast"/.test(h)){const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);const t=it&&ssTxt(it.p);if(t)h=h.replace('<p class="muted small" style="margin:8px 0 0">Salário:',`<p class="small" style="margin:8px 0 0"><b>${esc(t)}</b>${formV(it.p)>1.06?" Em alta: está valendo mais.":formV(it.p)<0.94?" Em baixa: está valendo menos.":""}</p><p class="muted small" style="margin:4px 0 0">Salário:`)}}catch(e){logE(e)}return h}}
