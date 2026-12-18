/* sketch 164 (14/dez): convites naturais (Marcel: "tem que ter de times melhores e piores, sem regras inflexíveis; qualquer rodada,
   não só no meio do ano, não só da Série B; tem que ser natural, mas tem que rolar").
   - Qualquer rodada da liga (fora as 3 primeiras e as 3 últimas) pode trazer um convite. A chance sobe com a reputação e com o
     quanto você está acima da meta, e cai se acabou de chegar uma proposta.
   - O clube que liga sai de uma faixa em volta do seu "tamanho": divisão de cima, a sua e a de baixo. Quem está indo bem atrai
     clubes maiores; mas clubes do seu porte e menores também ligam. Nada de filtro rígido.
   - Fim de ano: além dos convites de clube maior (ano bom), entram clubes do seu porte ou menores, como na vida real.
   - Os cartões mostram se o clube é maior, do mesmo porte ou menor, e a força do elenco, pra decisão fazer sentido. */
try{worth160=function(){return true}}catch(e){}
function tier164(car,d,n){const L=car.world[d]||[],N=L.length||16,rk=L.slice().sort((a,b)=>b.r-a.r).findIndex(c=>c.n===n)+1||N;return (LD-d)*4+(N-rk)/N*4}
function pickNat164(car,shift,excl){const d=car.div,my=tier164(car,d,car.me),ap=my+shift,C=[];
  for(let k=Math.max(0,d-1-((car.rep||0)>=8?1:0));k<=Math.min(LD,d+1);k++)(car.world[k]||[]).forEach(c=>{if(c.n===car.me||(excl&&excl.includes(c.n)))return;const t=tier164(car,k,c.n),w=Math.exp(-Math.pow(t-ap,2)/(2*2.6*2.6));if(w>0.02)C.push({c,k,w})});
  if(!C.length)return null;let s=C.reduce((a,x)=>a+x.w,0)*Math.random();for(const x of C){s-=x.w;if(s<=0){const rank=carRank(car.world,x.k,x.c.n);return {n:x.c.n,d:x.k,rank,goal:jobGoal(car,x.k,x.c.n),nat:1}}}
  const x=C[C.length-1];return {n:x.c.n,d:x.k,rank:carRank(car.world,x.k,x.c.n),goal:jobGoal(car,x.k,x.c.n),nat:1}}
function cmp164(car,o){if(!o||o.x)return "";const a=tier164(car,o.d,o.n),b=tier164(car,car.div,car.me);return a>b+1?"up":a<b-1?"down":"eq"}
const CMPT164={up:"Clube maior que o seu",eq:"Clube do seu porte",down:"Clube menor que o seu"};
/* rodada qualquer: chance natural */
{const _cr=carRound;carRound=function(S,T,M,ev){const car=S&&S.car;try{if(car)car.midAsk=car.year}catch(e){}const r=_cr.apply(this,arguments);
  try{if(!car||car.ol||car.job||car.fire||car.midOff||!ev||ev.type!=="liga")return r;const pl=lgPlayed(T),tot=T.cal.filter(e=>e.type==="liga").length;
    if(pl<4||pl>tot-3)return r;if((car.natN||{})[car.year]>=3)return r;if(car.natLast&&car.natLast.y===car.year&&pl-car.natLast.r<5)return r;
    const pos=standing(T).findIndex(x=>x.me)+1,diff=(car.goal||pos)-pos,rep=car.rep||0;
    const p=clamp(0.04+0.012*diff+0.004*Math.min(rep,12),0.015,0.15);if(Math.random()>p)return r;
    const o=pickNat164(car,clamp(diff*0.35+rep*0.08,-1.5,3.5));if(!o)return r;
    o.y=car.year;car.midOff=o;car.natN=car.natN||{};car.natN[car.year]=(car.natN[car.year]||0)+1;car.natLast={y:car.year,r:pl};
    bibNews(car,`${o.n} sonda o técnico do ${car.me}`)}catch(e){logE(e)}return r}}
/* fim de ano: mistura natural */
{const _co=carOffers;carOffers=function(car,nd,fired,good){let L=_co.apply(this,arguments);try{if(fired||car.ol)return L;
  const ex=L.map(o=>o.n),add=[],n=good?(Math.random()<0.6?1:0):(Math.random()<0.55?(Math.random()<0.3?2:1):0);
  for(let i=0;i<n;i++){const o=pickNat164(car,good?0:-0.8,ex.concat(add.map(x=>x.n)));if(o)add.push(o)}
  L=L.concat(add);return L.slice(0,4)}catch(e){logE(e)}return L}}
/* cartões: porte e força do elenco */
function tag164(S,o){try{const c=cmp164(S.car,o);if(!c)return "";let t=CMPT164[c];try{const a=str160(S,o.n),b=myStr160(S);if(a&&b)t+=` · elenco ${Math.round(a)} (o seu ${Math.round(b)})`}catch(e){}
  return `<span class="cmp164 ${c}">${t}</span>`}catch(e){return ""}}
{const _m=midOffH;midOffH=function(S){let h=_m.apply(this,arguments);try{const o=S.car.midOff;if(o&&o.nat)h=h.replace("O clube acabou de demitir o técnico e quer você agora.","O clube quer trocar de técnico e o seu nome está no topo da lista.");
  const t=tag164(S,o);if(t)h=h.replace(/(<h3>Convite: [^<]*<\/h3>)/,`$1${t}`)}catch(e){logE(e)}return h}}
{const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);try{const e=S&&S.car&&S.car.end;if(!e||!e.offers)return h;
  e.offers.forEach((o,i)=>{const t=tag164(S,o);if(!t)return;const re=new RegExp(`(data-act="cJoin" data-i="${i}"[\\s\\S]*?)(</button>)`);h=h.replace(re,`$1${t}$2`)})}catch(er){logE(er)}return h}}
