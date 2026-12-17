/* sketch 90 (24/nov): Campeonato online pronto pra ligar com o servidor.
   Desenho do Marcel e do Silvinho (doc "Prancheta: desenho dos modos online", 24/nov):
   - 30 rodadas, uma por dia às 20h, só a liga (copas entram depois); 16 clubes por divisão, sobem 3 e caem 3.
   - Plano pré-programado: regras de mudança de plano por placar e minuto, trocas por cansaço e amarelado no intervalo.
   - Escalação trava 10 minutos antes da rodada. Agenda da próxima rodada na tela inicial.
   - Prêmios em moedas por jogar, vencer, subir e ser campeão. Nunca vantagem dentro do campeonato.
   A liga de ranking ao vivo fica guardada até ter jogadores suficientes. */

/* ===== 1. formato: liga de 30 rodadas, sem copas ===== */
{const _on=olNew;olNew=function(){const r=_on.apply(this,arguments);setup.len="longa";return r}}
{const _cs=carSeason;carSeason=function(S){const r=_cs.apply(this,arguments);try{if(S&&S.car&&S.car.ol&&S.car.len==="longa"&&S.season){
  S.season.cal=S.season.cal.filter(e=>e.type==="liga");S.season.cup.alive=false;S.season.cup.off=1;S.season.olLiga=1}}catch(e){logE(e)}return r}}
{const _vo=V.olnew;V.olnew=function(){return _vo.apply(this,arguments).replace("Temporada de um mês, com liga, Copa Nacional, Continental e Mundial.","Temporada de 30 rodadas, uma por dia, com 16 clubes por divisão. Por enquanto só a liga: as copas online entram depois.")}}

/* ===== 2. plano pré-programado ===== */
const ORDQ={perd:"perdendo",emp:"empatando",ganh:"ganhando"},ORDMIN=[30,45,60,75],ORDSUBM=[55,65,75];
function ordOf(car){const o=car&&car.ol;if(!o)return null;return o.ord||(o.ord={rules:[{q:"perd",min:60,p:"pressao"},{q:"ganh",min:75,p:"retranca"},{q:"",min:60,p:"equil"}],sn:2,sm:65,yel:1})}
const ordPlanNm=k=>(PLANS[k]||PLANS.equil)[0];
function ordTxt(car){const o=ordOf(car),L=o.rules.filter(r=>r.q).map(r=>`se estiver ${ORDQ[r.q]} aos ${r.min}', vai de ${ordPlanNm(r.p).toLowerCase()}`);
  if(o.sn)L.push(`aos ${o.sm}', troca ${o.sn===1?"o jogador mais cansado":"os "+o.sn+" mais cansados"}`);if(o.yel)L.push("amarelado sai no intervalo");return L.length?L.join("; ")+".":"Sem ordens: o time joga o plano inicial do começo ao fim."}
function ordSub(S,M,si,why){const s=S.slots[si];if(!s||!s.p||M.subs>=MAXSUB)return false;const out=s.p;
  let bi=-1,bs=-1e9;S.bench.forEach((p,k)=>{if(!p||p.left||p.unav>0)return;const v=ovrAt(p,s.pos)+(canPlay(p,s.pos)?6:0);if(v>bs){bs=v;bi=k}});if(bi<0)return false;
  const inn=S.bench[bi];inn.nota=6;inn.ms=MS();s.p=inn;S.bench[bi]=out;out.left=true;M.subs++;
  M.log.unshift({m:M.min,t:"Plano pré-programado: entra "+inn.name+", sai "+out.name+" ("+why+")."});M.cur=null;return true}
function ordRun(S,M){const car=S.car,o=ordOf(car);if(!o||!M||M.done)return;M._ord=M._ord||{r:{},s:0,y:0};const F=M._ord,d=M.gf-M.ga;
  o.rules.forEach((r,i)=>{if(!r.q||F.r[i]||M.min<r.min)return;const ok=r.q==="perd"?d<0:r.q==="emp"?d===0:d>0;if(!ok)return;F.r[i]=1;
    if(planOf(S.ins,S,true)===r.p)return;S.ins=Object.assign({},S.ins,planIns(r.p));M.log.unshift({m:M.min,t:`Plano pré-programado: ${ORDQ[r.q]} aos ${r.min}', o time passa pra ${ordPlanNm(r.p).toLowerCase()}.`})});
  if(o.yel&&!F.y&&M.min>=45){F.y=1;S.slots.forEach((s,i)=>{if(s.p&&M.yel&&M.yel[s.p.id])ordSub(S,M,i,"amarelado")})}
  if(o.sn&&!F.s&&M.min>=o.sm){F.s=1;const idx=S.slots.map((s,i)=>i).filter(i=>S.slots[i].p&&S.slots[i].pos!=="GOL").sort((a,b)=>(S.slots[a].p.sta||100)-(S.slots[b].p.sta||100)).slice(0,o.sn);idx.forEach(i=>ordSub(S,M,i,"cansaço"))}}
{const _st=stepTick;stepTick=function(S,M){try{if(isOL(S)&&M&&!M.done)ordRun(S,M)}catch(e){logE(e)}return _st.apply(this,arguments)}}
const ordSel=(id,opts,cur)=>`<select id="${id}" class="ordS">${opts.map(([v,t])=>`<option value="${v}"${String(v)===String(cur)?" selected":""}>${esc(t)}</option>`).join("")}</select>`;
V.olord=function(){const car=S.car,o=ordOf(car),PK=Object.keys(PLANS);
  return `<div class="top"><h2>Plano pré-programado</h2><button class="back" data-act="go" data-to="hub">Voltar</button></div>
 <div class="card main" style="margin-top:0"><p style="margin:0">A rodada roda sozinha no horário combinado, com ou sem você. Estas ordens dizem ao time o que fazer durante o jogo. Quem programa melhor leva vantagem.</p></div>
 <div class="card"><h3>Mudar o plano conforme o placar</h3>${o.rules.map((r,i)=>`<div class="ordR"><span>Se estiver</span>${ordSel("oq"+i,[["","(regra desligada)"],["perd","perdendo"],["emp","empatando"],["ganh","ganhando"]],r.q)}<span>a partir dos</span>${ordSel("om"+i,ORDMIN.map(m=>[m,m+"'"]),r.min)}<span>vai de</span>${ordSel("op"+i,PK.map(k=>[k,PLANS[k][0]]),r.p)}</div>`).join("")}
  <p class="small muted" style="margin:8px 0 0">Cada regra vale uma vez por jogo, na primeira vez que o placar bater a partir daquele minuto.</p></div>
 <div class="card"><h3>Substituições</h3><div class="ordR"><span>Trocar</span>${ordSel("osn",[[0,"ninguém"],[1,"o mais cansado"],[2,"os 2 mais cansados"],[3,"os 3 mais cansados"]],o.sn)}<span>aos</span>${ordSel("osm",ORDSUBM.map(m=>[m,m+"'"]),o.sm)}</div>
  <div class="ordR"><span>Quem tomou amarelo</span>${ordSel("oy",[[1,"sai no intervalo"],[0,"continua"]],o.yel?1:0)}</div>
  <p class="small muted" style="margin:8px 0 0">Entra sempre o melhor do banco para a posição. Respeita o limite de ${MAXSUB} trocas.</p></div>
 ${olcTrava(S)?`<p class="small planst">Escalação e ordens travadas: falta menos de 10 minutos pra rodada.</p>`:""}
 <div class="dock"><button class="btn" data-act="olOrdSave"${olcTrava(S)?" disabled":""}>Salvar plano</button></div>`};
function ordReadDom(car){const o=ordOf(car),g=id=>{const e=typeof document!=="undefined"&&document.getElementById(id);return e?e.value:null};
  o.rules.forEach((r,i)=>{const q=g("oq"+i),m=g("om"+i),p=g("op"+i);if(q!=null)r.q=q;if(m!=null)r.min=+m;if(p!=null&&PLANS[p])r.p=p});
  const sn=g("osn"),sm=g("osm"),y=g("oy");if(sn!=null)o.sn=+sn;if(sm!=null)o.sm=+sm;if(y!=null)o.yel=+y;return o}

/* ===== 3. trava de 10 minutos e agenda ===== */
const OLLOCK=10*6e4;
function olcTrava(S){const o=S&&S.car&&S.car.ol;if(!o||o.end)return false;const ms=o.next-olNow();return ms>0&&ms<=OLLOCK}
const OLLOCKA=["subIn","subOut","slot","bench","planSet","plan","ins","form","fSet","autoXI","olOrdSave","talkSet","tSet"];
const OLAGK="prancheta.olagenda.v1";
function olAgenda(S){try{if(!isOL(S))return;const o=S.car.ol,T=S.season,lg=T?T.cal.filter(e=>e.type==="liga").length:30,done=T?T.cal.slice(0,T.step).filter(e=>e.type==="liga").length:0;
  lsSet(OLAGK,{me:S.car.me,next:o.end?0:o.next,r:done+1,n:lg,div:S.car.div,end:o.end?1:0,y:S.car.year,t:Date.now()})}catch(e){logE(e)}}
{const _hub=V.hub;V.hub=function(){let h=_hub.apply(this,arguments);if(!isOL(S))return h;olAgenda(S);
  const o=S.car.ol,lock=olcTrava(S),ord=`<div class="card olOrd"><p style="margin:0"><b>Plano pré-programado:</b> ${esc(ordTxt(S.car))}</p><button class="chip" data-act="olOrd" style="margin-top:8px">${lock?"Ver plano (travado)":"Editar o plano"}</button>${lock?`<p class="small planst" style="margin:6px 0 0">Escalação travada: a rodada começa em menos de 10 minutos.</p>`:""}</div>`;
  const i=h.indexOf('<div class="card olC">');return i>=0?h.slice(0,i)+ord+h.slice(i):h+ord}}
{const _home=V.home;V.home=function(){let h=_home.apply(this,arguments);const a=lsGet(OLAGK,null);if(!a||!a.me)return h;
  const box=`<div class="card olAg"><p style="margin:0"><b>${esc(a.me)}</b> · Campeonato online</p><p class="small" style="margin:4px 0 0">${a.end?"Temporada encerrada.":"Rodada "+a.r+" de "+a.n+": "+olWhen(a.next)+". A escalação trava 10 minutos antes."}</p></div>`;
  const k=h.indexOf('<h3 class="sec">');return k>=0?h.slice(0,k)+box+h.slice(k):h+box}}

/* ===== 4. prêmios em moedas ===== */
const OLPR={jogo:5,vit:10,acesso:100,tit:200,titA:500};
{const _p1=olPlayOne;olPlayOne=function(S){const L0=S.car.ol.log||[],b0=L0[L0.length-1],r=_p1.apply(this,arguments);try{const L=S.car.ol.log||[],x=L[L.length-1];
  if(x&&x!==b0){const m=OLPR.jogo+(x[4]===1?OLPR.vit:0);ljAdd(m,"Campeonato online: "+(x[4]===1?"vitória":"rodada jogada"))}}catch(e){logE(e)}return r}}
{const _ce=carEnd;carEnd=function(S){const r=_ce.apply(this,arguments);try{const car=S&&S.car;if(car&&car.ol&&!car.ol.pz){const h=(car.hist||[]).slice(-1)[0];if(h){car.ol.pz=car.year;
  let m=0,why=[];if(h.up){m+=OLPR.acesso;why.push("acesso")}if(h.pos===1){const t=h.d===0?OLPR.titA:OLPR.tit;m+=t;why.push(h.d===0?"campeão da Série A":"campeão da divisão")}
  if(m){ljAdd(m,"Campeonato online: "+why.join(" e "));fmsg="Campeonato online: +"+m+" moedas ("+why.join(" e ")+")."}}}else if(car&&car.ol&&car.ol.pz!==car.year)car.ol.pz=0}catch(e){logE(e)}return r}}

/* ===== ações ===== */
{const _ca=clubAct;clubAct=function(a,v,b){
  if(isOL(S)&&olcTrava(S)&&OLLOCKA.includes(a)&&(scr==="hub"||scr==="olord"||scr==="pre")){fmsg="Escalação travada: a rodada começa em menos de 10 minutos.";render();return true}
  if(a==="olOrd"&&isOL(S)){go("olord");return true}
  if(a==="olOrdSave"&&isOL(S)){ordReadDom(S.car);save();fmsg="Plano pré-programado salvo.";go("hub");return true}
  return _ca(a,v,b)}}
if(typeof scr!=="undefined"&&scr==="home")render();

/* ===== 5. horário combinado (pedido do Marcel, 24/nov) =====
   Os dois técnicos veem as mesmas 3 opções de horário fora do horário comercial e escolhem.
   Escolheram igual: o jogo fica naquele horário. Não bateu: vale a escolha do rival e, se você não puder, o time joga pelo plano pré-programado.
   Sem escolha: 20h. Depois de fechado, dá pra pedir troca pagando moedas; o rival pode recusar (sem cobrança se recusar).
   Por enquanto os rivais são bots e respondem sozinhos. */
const OLHS=[12,18,19,20,21,22],OLHCHG=20;
const hrTx=h=>h+"h";
function olcRod(S){const T=S.season;return T?T.cal.slice(0,T.step).filter(e=>e.type==="liga").length:0}
function atHour(t,h){const d=new Date(t-3*36e5);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())+(h+3)*36e5}
function olSch(S){const o=S.car.ol,r=olcRod(S);if(!o.sch||o.sch.r!==r||o.sch.y!==S.car.year){const k=hsh(S.car.me+"|"+S.car.year+"|"+r),L=OLHS.slice();
  const op=[];for(let i=0;i<3;i++)op.push(L.splice((k>>>(i*5))%L.length,1)[0]);o.sch={r,y:S.car.year,opts:op.sort((a,b)=>a-b),me:null,op:null,fx:null,chg:0}}return o.sch}
function olOppTxt(S){try{const T=S.season,ev=seasonEvent(T,S);return ev?evTeam(S,T,ev).name:"o rival"}catch(e){return "o rival"}}
function olPick(S,h){const s=olSch(S),k=hsh(S.car.me+"|op|"+s.r+"|"+S.car.year);if(s.me!=null||!s.opts.includes(h))return "";s.me=h;
  s.op=k%10<6?h:s.opts.filter(x=>x!==h)[k%2];s.fx=s.op;const o=S.car.ol,t=atHour(o.next,s.fx);if(t>olNow())o.next=t;
  return s.op===h?"Horário fechado: vocês dois escolheram "+hrTx(h)+".":"Não bateu: "+olOppTxt(S)+" escolheu "+hrTx(s.op)+". O jogo fica às "+hrTx(s.op)+"; se você não puder, o time joga pelo plano pré-programado."}
function olChg(S,h){const s=olSch(S),L=ljLoad();if(s.fx==null||s.chg||h===s.fx||!s.opts.includes(h))return "";if(L.mo<OLHCHG)return "Você precisa de "+OLHCHG+" moedas pra pedir a troca.";
  s.chg=1;const ok=hsh(S.car.me+"|chg|"+s.r+"|"+S.car.year)%2===0;if(!ok)return olOppTxt(S)+" recusou a troca. O jogo continua às "+hrTx(s.fx)+" e você não pagou nada.";
  const t=atHour(S.car.ol.next,h);if(t<=olNow())return "Esse horário já passou hoje.";ljAdd(-OLHCHG,"Campeonato online: troca de horário");s.fx=h;S.car.ol.next=t;return olOppTxt(S)+" aceitou: o jogo passa pras "+hrTx(h)+" (−"+OLHCHG+" moedas)."}
{const _cu=olCatchUp;olCatchUp=function(S){const n=_cu.apply(this,arguments);try{if(isOL(S)&&!S.car.ol.end&&S.season){const o=S.car.ol,r=olcRod(S),had=o.sch&&o.sch.r===r&&o.sch.y===S.car.year;
  const s=olSch(S);if(!had){const t=atHour(o.next,20);if(t>olNow())o.next=t}else if(s.fx!=null){const t=atHour(o.next,s.fx);if(t>olNow())o.next=t}}}catch(e){logE(e)}return n}}
function olSchH(S){const s=olSch(S),o=S.car.ol,past=h=>atHour(o.next,h)<=olNow(),lock=olcTrava(S);
  const chips=(act,dis)=>s.opts.map(h=>`<button class="chip${s.fx===h?" on":""}" data-act="${act}" data-v="${h}"${dis(h)?" disabled":""}>${hrTx(h)}</button>`).join("");
  let body;if(s.me==null)body=`<p class="small" style="margin:4px 0 6px">Escolha o horário da rodada ${s.r+1}, contra ${esc(olOppTxt(S))}. Se os dois escolherem igual, fica esse. Sem escolha, vale 20h.</p><div class="row" style="gap:6px;flex-wrap:wrap">${chips("olHr",h=>past(h)||lock)}</div>`;
  else body=`<p class="small" style="margin:4px 0 6px">Rodada ${s.r+1}: <b>${hrTx(s.fx)}</b>${s.me===s.op?" (vocês dois escolheram)":" (escolha do rival; você tinha marcado "+hrTx(s.me)+")"}.</p>${s.chg||lock?"":`<p class="small muted" style="margin:0 0 6px">Quer trocar? Custa ${OLHCHG} moedas e o rival pode recusar.</p><div class="row" style="gap:6px;flex-wrap:wrap">${chips("olHrChg",h=>h===s.fx||past(h))}</div>`}`;
  return `<div class="card olHr"><p style="margin:0"><b>Horário combinado</b></p>${body}</div>`}
{const _hub=V.hub;V.hub=function(){let h=_hub.apply(this,arguments);if(!isOL(S)||S.car.ol.end)return h;const i=h.indexOf('<div class="card olOrd">');const x=olSchH(S),sc=olSch(S);h=h.replace("Joga sozinho às 20h","Joga sozinho às "+hrTx(sc.fx!=null?sc.fx:20));return i>=0?h.slice(0,i)+x+h.slice(i):h+x}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if((a==="olHr"||a==="olHrChg")&&isOL(S)){if(olcTrava(S)){fmsg="Horário travado: a rodada começa em menos de 10 minutos.";render();return true}
    const m=a==="olHr"?olPick(S,+v):olChg(S,+v);if(m){fmsg=m;olAgenda(S);save()}render();return true}
  return _ca(a,v,b)}}

/* ===== 6. vitrine com limite (decisão do Marcel, 24/nov: mantém, sem virar pay to win) =====
   1 compra por semana e 3 por temporada; o jogador da vitrine nunca passa da média dos seus titulares + 2. */
const VITSEM=1,VITTEMP=3;
function vitTeto(S){const xi=S.slots.map(z=>z.p).filter(Boolean);return xi.length?Math.round(xi.reduce((a,p)=>a+p.ovr,0)/xi.length)+2:70}
vitOffer=function(S){const car=S.car;if(car.vit&&car.vit.y===car.year&&car.vit.r===(S.season?S.season.step:0)&&car.vit.cap)return car.vit;
  const t=vitTeto(S),ps=fyS(["ZAG","MEI","ATA"]);const P=ps.map((x,i)=>carP(car,x,Math.min(t,rd(carClub(car).r+1+i+R(0,2))),R(22,29)));
  car.vit={y:car.year,r:S.season?S.season.step:0,P,taken:0,cap:1};return car.vit};
function vitLeft(S){const st=vitSt(),car=S.car,ny=car.vitY===car.year?(car.vitN||0):0;return Math.max(0,Math.min(VITSEM-st.n,VITTEMP-ny))}
{const _vv=V.vit;V.vit=function(){let h=_vv.apply(this,arguments);const l=vitLeft(S);
  h=h.replace(/Restam [^.]*esta semana\.|Limite da semana atingido\./,l>0?"Você pode comprar 1 jogador esta semana.":"Limite atingido: 1 por semana e "+VITTEMP+" por temporada.");
  if(l<=0)h=h.replace(/data-act="vitBuy" data-v="(\d)" /g,'data-act="vitBuy" data-v="$1" disabled ');
  return h.replace("Sem sorteio pago:","Limite pra ninguém comprar o campeonato: 1 por semana, "+VITTEMP+" por temporada, e o jogador nunca passa da média dos seus titulares + 2. Sem sorteio pago:")}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="vitBuy"&&isOL(S)){if(vitLeft(S)<=0){vitM="Limite da vitrine atingido: 1 por semana e "+VITTEMP+" por temporada.";render();return true}
    const car=S.car,n0=vitSt().n,r=_ca(a,v,b);if(vitSt().n>n0){if(car.vitY!==car.year){car.vitY=car.year;car.vitN=0}car.vitN++;save()}return r}
  if(a==="olWait"&&isOL(S)){const s=olSch(S);olMsg="No campeonato online o jogo roda sozinho no horário combinado ("+hrTx(s.fx!=null?s.fx:20)+"). Ajuste o time, a tática e o plano pré-programado até lá.";render();return true}
  return _ca(a,v,b)}}

/* ===== 7. ícones da Leva 20 (online e duelos) ===== */
const icUI=(i,px)=>ic19("../l20/ui",i,px||26);
const UIH=(h,old,i,px)=>h.replace(old,icUI(i,px)+" "+old);
{const f=V.olnew;V.olnew=function(){return UIH(f.apply(this,arguments),"Funde o seu clube</h3>",0,30).replace('<h3>'+icUI(0,30),'<h3 class="icH">'+icUI(0,30))}}
{const f=olSchH;olSchH=function(S){return f.apply(this,arguments).replace("<b>Horário combinado</b>",icUI(1,24)+" <b>Horário combinado</b>").replace("Quer trocar?",icUI(2,20)+" Quer trocar?")}}
{const f=V.hub;V.hub=function(){let h=f.apply(this,arguments);if(!isOL(S))return h;return h.replace("<b>Plano pré-programado:</b>",icUI(3,22)+" <b>Plano pré-programado:</b>").replace(/(<p class="small planst"[^>]*>)(Escalação travada)/,"$1"+icUI(4,18)+" $2")}}
{const f=V.olord;V.olord=function(){return f.apply(this,arguments).replace("<h2>Plano pré-programado</h2>","<h2>"+icUI(3,30)+" Plano pré-programado</h2>")}}
{const f=V.home;V.home=function(){return f.apply(this,arguments).replace('<div class="card olAg"><p style="margin:0">','<div class="card olAg"><p style="margin:0">'+icUI(5,24)+" ")}}
{const f=dlEscH;dlEscH=function(){return f.apply(this,arguments).replace("<h3>Escada de duelos</h3>","<h3>"+icUI(7,26)+" Escada de duelos</h3>")}}
{const f=dlSemH;dlSemH=function(){return f.apply(this,arguments).replace("<h3>Desafio da semana</h3>","<h3>"+icUI(8,26)+" Desafio da semana</h3>")}}
{const f=dlPerfH;dlPerfH=function(){return f.apply(this,arguments).replace("<b>Maior rival:</b>",icUI(10,20)+" <b>Maior rival:</b>").replace("<b>Freguês:</b>",icUI(11,20)+" <b>Freguês:</b>").replace("<b>Carrasco:</b>",icUI(12,20)+" <b>Carrasco:</b>")}}
{const f=V.pre;V.pre=function(){return f.apply(this,arguments).replace('data-act="autoXI">Escalar o melhor time','data-act="autoXI">'+icUI(13,22)+" Escalar o melhor time")}}
{const f=V.cfim;V.cfim=function(){return f.apply(this,arguments).replace("<b>Você tem dinheiro pra comprar um clube.</b>",icUI(15,24)+" <b>Você tem dinheiro pra comprar um clube.</b>")}}
if(typeof scr!=="undefined"&&scr==="home")render();
