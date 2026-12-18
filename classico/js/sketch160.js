/* sketch 160 (14/dez): o mundo também cresce, e os convites fazem sentido (Marcel: "só chega pedido de time da Série C e de
   times piores que o meu; eles não melhoram estrutura; o time tá sempre pior que o meu; e o jeito que a reputação é montada").
   1. Estrutura dos outros clubes sobe todo ano: clube grande e de divisão alta investe mais. Antes ficava parada pra sempre.
   2. Convite no meio do ano só de clube que vale a troca: divisão acima, ou elenco mais forte que o seu.
      E quando você está bem acima da meta na metade do ano, um clube da divisão de cima pode te chamar.
   3. Convites de fim de ano: sai quem é pior que o seu time; entra quem é da divisão de cima.
   4. Reputação: as divisões de baixo valem mais que antes (Série C 0,5 → 0,65, Série D 0,35 → 0,5) e o fim do ano mostra
      de onde veio cada décimo. */
const STMX160=15;
function v0st160(W,d,n){const rank=W[d].slice().sort((a,b)=>b.r-a.r).findIndex(x=>x.n===n)+1;return clamp(rd(1+(3-d)*2+(8-rank)/5),1,9)}
function stGrow160(car){if(!car||car.ol||car.stY===car.year)return;const first=car.stY==null;car.stY=car.year;
  car.world.forEach((L,d)=>{const ord=L.slice().sort((a,b)=>b.r-a.r);L.forEach(c=>{if(c.n===car.me)return;const rank=ord.indexOf(c)+1,v0=clamp(rd(1+(3-d)*2+(8-rank)/5),1,9);
    c.st=c.st||{};STK.forEach(k=>{if(c.st[k]==null)c.st[k]=v0});if(first)return;
    const p=0.3+0.14*(3-d)+(rank<=4?0.18:rank<=8?0.08:0),cap=Math.min(STMX160,v0+3+(3-d)*2);
    for(let t=0;t<2;t++)if(Math.random()<p){const k=pick(STK);if(c.st[k]<cap)c.st[k]++}})})}
{const _cs=carSeason;carSeason=function(S){const r=_cs.apply(this,arguments);try{stGrow160(S.car)}catch(e){logE(e)}return r}}
/* força de um clube: média dos 11 melhores do elenco (quando dá pra ver), senão a nota do clube */
function str160(S,n){try{if(typeof sqOf145==="function"){const q=sqOf145(S,n);if(q){const v=q.slots.concat(q.bench||[]).filter(Boolean).map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11);if(v.length)return v.reduce((a,b)=>a+b,0)/v.length}}}catch(e){}
  const c=S.car.world.flat().find(x=>x.n===n);return c?c.r:0}
const myStr160=S=>{const v=squad(S).map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0};
function worth160(S,o){if(!o)return false;const car=S.car;if(o.x)return true;if(o.d<car.div)return true;if(o.d>car.div)return false;return str160(S,o.n)>=myStr160(S)+1.5}
/* 2a. convite de rival que demitiu: só se valer a troca */
{const _bn=bibNews;bibNews=function(car,t){const had=car&&car.midOff;const r=_bn.apply(this,arguments);try{if(car&&!had&&car.midOff&&S&&S.car===car&&!worth160(S,car.midOff))car.midOff=null}catch(e){}return r}}
/* 2b. na metade do ano, bem acima da meta: a divisão de cima liga */
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{const car=S.car;if(!car||car.ol||car.job||car.midOff||car.div===0||!ev||ev.type!=="liga"||(car.midAsk||0)===car.year)return r;
  const pl=lgPlayed(T),tot=T.cal.filter(e=>e.type==="liga").length;if(pl<Math.floor(tot/2)||pl>Math.floor(tot/2)+1)return r;car.midAsk=car.year;
  const pos=standing(T).findIndex(x=>x.me)+1;if(pos>(car.goal||99)-2||(car.rep||0)<1.5)return r;if(Math.random()>0.35+0.05*(car.rep||0))return r;
  const d=car.div-1,L=car.world[d].slice().sort((a,b)=>b.r-a.r),pool=L.slice(Math.floor(L.length/2));const c=pick(pool.length?pool:L);if(!c)return r;
  car.midOff={n:c.n,d,rank:L.indexOf(c)+1,goal:jobGoal(car,d,c.n),y:car.year,up:1};bibNews(car,`${c.n} sonda o técnico do ${car.me}`)}catch(e){logE(e)}return r}}
/* 3. fim de ano: fora quem é pior; se ficar vazio num ano bom, a divisão de cima liga */
{const _co=carOffers;carOffers=function(car,nd,fired,good){let L=_co.apply(this,arguments);try{if(fired||!S||S.car!==car)return L;
  const ok=L.filter(o=>o.x||o.d<car.div||(o.d===car.div&&str160(S,o.n)>=myStr160(S)+1.5)||o.d<nd);
  if(good&&!ok.some(o=>!o.x)&&car.div>0){const d=Math.max(0,Math.min(nd,car.div)-1),W=car.world[d].slice().sort((a,b)=>b.r-a.r),c=pick(W.slice(Math.floor(W.length/3)));if(c)ok.unshift({n:c.n,d,rank:W.indexOf(c)+1,goal:goalOf(W.indexOf(c)+1)})}
  return ok}catch(e){logE(e)}return L}}
/* 4. reputação: divisões de baixo valem mais, e o fim do ano explica */
try{REPW[1]=0.8;REPW[2]=0.65;REPW[3]=0.5}catch(e){}
{const _ce=carEnd;carEnd=function(S){const car=S.car,r0=car.rep||0,d=car.div,g=car.goal;let pos=null;try{pos=standing(S.season).findIndex(x=>x.me)+1}catch(e){}
  const r=_ce.apply(this,arguments);try{const h=(car.hist||[])[car.hist.length-1]||{},w=REPW[d]||1,L=[];const diff=(g||0)-(pos||0);
    if(diff)L.push([`${diff>0?diff+" acima":(-diff)+" abaixo"} da meta (${g}º)`,diff*0.5*(diff>0?w:1)]);if(h.up)L.push(["acesso",3*w]);if(pos===1)L.push(["título da liga",2*w]);if(h.cup)L.push(["título de copa",2*w]);if(h.kc)L.push(["título continental",4*w]);if(h.km)L.push(["Mundial",5*w]);if(h.down)L.push(["rebaixamento",-3]);
    if(car.end)car.end.repB={L,d:Math.round((car.rep-r0)*10)/10,now:car.rep,cap:repCap(car),w,next:repInfo(car).next}}catch(e){logE(e)}return r}}
{const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);try{const e=S&&S.car&&S.car.end,B=e&&e.repB;if(!B)return h;const f=x=>(x>0?"+":"")+String(Math.round(x*10)/10).replace(".",",");
  const card=`<div class="card repB"><h3>Sua reputação: ${f(B.d)}</h3><p class="small muted" style="margin:0 0 6px">Agora ${String(Math.round(B.now*10)/10).replace(".",",")} de ${B.cap} possíveis neste momento da carreira. Nesta divisão, cada conquista vale ${Math.round(B.w*100)}% do que valeria na 1ª.</p>${B.L.map(([t,v])=>`<div class="kv small"><span>${esc(t)}</span><b>${f(v)}</b></div>`).join("")||'<p class="small muted" style="margin:0">Ano na meta, sem bônus.</p>'}${B.next&&B.now>=B.cap-0.05?`<p class="small" style="margin:6px 0 0">Teto atingido: ${esc(B.next)}.</p>`:""}</div>`;
  const k=h.indexOf('<div class="card prC');return k>=0?h.slice(0,k)+card+h.slice(k):h+card}catch(er){logE(er)}return h}}
{const _m=midOffH;midOffH=function(S){let h=_m.apply(this,arguments);try{if(S.car.midOff&&S.car.midOff.up)h=h.replace("acabou de demitir o técnico e quer você agora","está de olho no seu trabalho e quer você agora, na divisão de cima")}catch(e){}return h}}
