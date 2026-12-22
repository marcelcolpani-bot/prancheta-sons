/* sketch 133 (08/dez): como o time do online cresce (aprovado pelo Marcel).
   Pontos de treino (PT) ganhos jogando, nunca vendidos. Gastos em overall, habilidade e encaixe.
   Teto por faixa (ranking) e por divisão (Campeonato online): média dos 11 titulares e jogador mais forte.
   Ranking: 1 PT por jogo valendo ponto, +1 na vitória. Campeonato: 3 PT por jogo, +2 na vitória.
   Missão do dia: vencer sem levar gol, +2 PT (1 por dia). Teto semanal 40 PT. */
const PTW=40,PTC={ovr:10,hab:15,fit:4},PTFIT=5;
const RKCAP=[[72,82],[72,82],[72,82],[75,85],[75,85],[75,85],[78,88],[78,88],[78,88],[81,92],[81,92],[81,92],[83,94],[83,94],[83,94],[85,96]];
const OLCAP=[[82,95],[78,90],[75,86],[72,82]];
const ptWk=()=>typeof rkWeek==="function"?rkWeek():String(Math.floor(Date.now()/(7*864e5)));
const ptDay=()=>new Date(Date.now()-3*36e5).toISOString().slice(0,10);
function ptBox(o){if(!o.pt)o.pt={n:0,wk:ptWk(),w:0,md:"",rs:""};if(o.pt.wk!==ptWk()){o.pt.wk=ptWk();o.pt.w=0}return o.pt}
function ptAdd(o,v,clean){const b=ptBox(o);let g=Math.max(0,Math.min(v,PTW-b.w));let m="";if(clean&&b.md!==ptDay()&&b.w+g<PTW){b.md=ptDay();const x=Math.min(2,PTW-b.w-g);g+=x;if(x)m=" Missão do dia cumprida (vencer sem levar gol): +"+x+"."}b.n+=g;b.w+=g;return g?"+"+g+" pontos de treino."+m:(b.w>=PTW?" Pontos de treino da semana no limite ("+PTW+").":"")}
function up1(p){const o=p.ovr;for(let i=0;i<4&&rd(ovrAt(p,p.pos[0]))<=o;i++){(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(k=>{p.a[k]=clamp(p.a[k]+1,20,99)})}p.ovr=rd(ovrAt(p,p.pos[0]));return p.ovr>o}

/* ---------- ranking: time em código ---------- */
const rkCap=o=>RKCAP[clamp(o.f||0,0,RKCAP.length-1)];
const avg11=L=>L.length?L.reduce((a,x)=>a+x,0)/L.length:0;
function rkObj(o){const r=rkMe(o);return r&&!r.err?r.o:null}
function rkPut(o,t){o.me=teamCode(t);rkSave(o)}
function rkSpend(k,i,hk){const o=rkLoad(),t=rkObj(o);if(!t)return "";const b=ptBox(o),q=t.p[i];if(!q)return "";const cap=rkCap(o),c=PTC[k];if(b.n<c)return "Faltam pontos de treino: precisa de "+c+".";
  t.hb=t.hb||{};t.fx=t.fx||{};
  if(k==="ovr"){const p=dlMk(q,t.n);if((p.ovr+1)>cap[1])return "Na faixa "+RKF[o.f]+" ninguém passa de "+cap[1]+".";const tmp=t.s.map(j=>j===i?p.ovr+1:t.p[j][5]);if(t.s.includes(i)&&avg11(tmp)>cap[0])return "A média dos titulares não pode passar de "+cap[0]+" na faixa "+RKF[o.f]+". Suba de faixa ou equilibre o time.";
    if(!up1(p))return "Ele já está no limite.";q[3]=DLA.map(x=>rd(p.a[x]));q[5]=p.ovr}
  if(k==="hab"){const L=t.hb[i]||[],pos=String(q[2]).split("/")[0];if(!HAB[hk]||!HAB[hk].ps.includes(pos))return "Essa habilidade não combina com a posição dele.";if(L.length>=HABMAX||L.includes(hk))return "Ele já tem o máximo de habilidades ou já tem essa.";t.hb[i]=L.concat(hk)}
  if(k==="fit"){const sg=familSig(t.i);if(t.fxSig!==sg){t.fx={};t.fxSig=sg}if((t.fx[i]||0)>=20)return "Encaixe extra no máximo (+20).";t.fx[i]=(t.fx[i]||0)+PTFIT}
  b.n-=c;rkPut(o,t);return "Treino feito: "+(k==="ovr"?q[0]+" agora é "+q[5]:k==="hab"?q[0]+" aprendeu "+HAB[hk].n:q[0]+" encaixa mais no plano")+"."}
function rkReset(i){const o=rkLoad(),t=rkObj(o),b=ptBox(o);if(!t)return "";if(b.rs===ptWk())return "O desfazer grátis é 1 por semana.";const L=(t.hb||{})[i]||[],fx=(t.fx||{})[i]||0,back=Math.floor((L.length*PTC.hab+fx/PTFIT*PTC.fit)/2);if(!back)return "Nada pra desfazer nesse jogador (overall não volta).";
  if(t.hb)delete t.hb[i];if(t.fx)delete t.fx[i];b.n+=back;b.rs=ptWk();rkPut(o,t);return "Desfeito: "+back+" pontos de volta."}
/* aplica habilidade e encaixe extra quando o time vira partida */
{const _so=sOfTeam;sOfTeam=function(o){const X=_so.apply(this,arguments);try{const P=X.dlP||[];if(o.hb)for(const i in o.hb)if(P[i])P[i].chx=o.hb[i].slice();if(o.fx){const ok=o.fxSig===familSig(o.i);for(const i in o.fx)if(P[i])P[i].fitB=ok?o.fx[i]:Math.floor(o.fx[i]/2)}}catch(e){logE(e)}return X}}
{const _f=fitOf;fitOf=function(p){const v=_f.apply(this,arguments);return p&&p.fitB?Math.min(99,v+p.fitB):v}}
/* teto ao jogar: caiu de faixa, joga com o teto da faixa nova */
{const _rs=rkStart;rkStart=function(){_rs.apply(this,arguments);try{if(S&&M&&M.rk){const o=rkLoad(),cap=rkCap(o),a=avg11(S.slots.filter(z=>z.p).map(z=>z.p.ovr));S.capK=a>cap[0]?cap[0]/a:1}}catch(e){logE(e)}}}
{const _mu=mult;mult=function(T,s){const v=_mu.apply(this,arguments);return T&&T.capK&&T.capK<1?v*T.capK:v}}
/* ganha PT no fim do jogo do ranking */
{const _de=dlEnd;dlEnd=function(){let add="";try{const op=S&&S.dlOpp;if(op&&op.rk){const o=rkLoad();rkDia(o);if(o.day.n<RKDIA){const w=M.win===true||(M.pens&&M.win);add=ptAdd(o,1+(w?1:0),w&&!M.ga);rkSave(o)}}}catch(e){logE(e)}
  const r=_de.apply(this,arguments);try{if(add)rkq.msg=(rkq.msg||"")+" "+add}catch(e){}return r}}
function ptTeamH(kind,list,pt,cap,sel,extra){const p=list.find(x=>x.i===sel)||list[0];if(!p)return "";const hb=p.hb||[];
  const ok=HABK.filter(k=>HAB[k].ps.includes(p.pos)&&!hb.includes(k));
  return `<div class="card ptC"><div class="row" style="justify-content:space-between;align-items:baseline"><h3 style="margin:0">Treino do time</h3><b>${pt.n} PT</b></div>
   <p class="small muted" style="margin:4px 0 8px">Ganha jogando (${pt.w} de ${PTW} nesta semana), nunca à venda. Teto aqui: média dos titulares ${cap[0]}, ninguém acima de ${cap[1]}. ${extra||""}</p>
   <div class="mkF"><div class="full"><div class="lb">Jogador</div><select data-ptsel="${kind}">${list.map(x=>`<option value="${x.i}" ${x.i===p.i?"selected":""}>${esc(x.n)} (${x.pos}, ${x.ovr})${x.tit?" · titular":""}</option>`).join("")}</select></div></div>
   <p class="small" style="margin:8px 0">${esc(p.n)}: ${p.ovr} · encaixe ${p.fit}${hb.length?" · "+hb.map(k=>HAB[k].n).join(", "):""}</p>
   <div class="grid2"><button class="chip" data-act="ptGo" data-k="ovr" data-v="${kind}" data-i="${p.i}">+1 overall (${PTC.ovr} PT)</button><button class="chip" data-act="ptGo" data-k="fit" data-v="${kind}" data-i="${p.i}">+${PTFIT} encaixe (${PTC.fit} PT)</button></div>
   ${ok.length&&hb.length<HABMAX?`<div class="lb" style="margin-top:8px">Treinar habilidade (${PTC.hab} PT)</div><div class="row" style="gap:6px;flex-wrap:wrap">${ok.map(k=>`<button class="chip xs" data-act="ptHab" data-v="${kind}" data-i="${p.i}" data-hk="${k}">${esc(HAB[k].n)}</button>`).join("")}</div>`:""}
   <button class="chip xs" data-act="ptRs" data-v="${kind}" data-i="${p.i}" style="margin-top:8px">Desfazer este jogador (1 por semana, volta metade)</button></div>`}
let PTSEL={rk:0,ol:null};
{const _vr=V.rank;V.rank=function(){let h=_vr.apply(this,arguments);try{const o=rkLoad(),t=rkObj(o);if(!t)return h;const pt=ptBox(o);
  const list=t.p.map((q,i)=>{const P=dlMk(q,t.n);P.chx=(t.hb||{})[i]||[];P.fitB=(t.fx||{})[i]||0;return {i,n:q[0],pos:String(q[2]).split("/")[0],ovr:q[5],hb:P.chx,fit:fitOf(P,P.pos[0],t.i),tit:t.s.includes(i)}});
  const c=ptTeamH("rk",list,pt,rkCap(o),PTSEL.rk,"Média dos seus titulares hoje: "+Math.round(avg11(t.s.map(j=>t.p[j][5])))+".");
  const k=h.indexOf('<div class="card"><h3>Ranking da faixa');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}catch(e){logE(e)}return h}}

/* ---------- Campeonato online: elenco normal ---------- */
const olCap=car=>OLCAP[clamp(car.div==null?3:car.div,0,3)];
{const _am=afterMatch;afterMatch=function(S){const r=_am.apply(this,arguments);try{if(S&&S.car&&S.car.ol&&M&&!M.ptD){M.ptD=1;const w=M.win===true;S.car.ptMsg=ptAdd(S.car,3+(w?2:0),w&&!M.ga)}}catch(e){logE(e)}return r}}
function olSpend(S,k,id,hk){const car=S.car,b=ptBox(car),p=squad(S).find(x=>x.id===id),cap=olCap(car),c=PTC[k];if(!p)return "";if(b.n<c)return "Faltam pontos de treino: precisa de "+c+".";
  if(k==="ovr"){if(p.ovr+1>cap[1])return "Nesta divisão ninguém passa de "+cap[1]+".";const tit=S.slots.some(z=>z.p===p);if(tit){const a=avg11(S.slots.filter(z=>z.p).map(z=>z.p===p?p.ovr+1:z.p.ovr));if(a>cap[0])return "A média dos titulares não pode passar de "+cap[0]+" nesta divisão."}if(!up1(p))return "Ele já está no limite."}
  if(k==="hab"){if(!HAB[hk]||!HAB[hk].ps.includes(p.pos[0]))return "Essa habilidade não combina com a posição dele.";const L=habOf(p);if(L.length>=HABMAX||L.includes(hk))return "Ele já tem o máximo de habilidades ou já tem essa.";p.chx=L.concat(hk)}
  if(k==="fit"){const sg=familSig(S.ins);if(p.fxSig!==sg){p.fitB=0;p.fxSig=sg}if((p.fitB||0)>=20)return "Encaixe extra no máximo (+20).";p.fitB=(p.fitB||0)+PTFIT}
  b.n-=c;if(typeof save==="function")save();return "Treino feito: "+p.name+(k==="ovr"?" agora é "+p.ovr:k==="hab"?" aprendeu "+HAB[hk].n:" encaixa mais no plano")+"."}
function olReset(S,id){const car=S.car,b=ptBox(car),p=squad(S).find(x=>x.id===id);if(!p)return "";if(b.rs===ptWk())return "O desfazer grátis é 1 por semana.";const hk=(p.chx||[]).filter(k=>!(habOf(Object.assign({},p,{chx:undefined}))||[]).includes(k)),back=Math.floor((hk.length*PTC.hab+(p.fitB||0)/PTFIT*PTC.fit)/2);
  if(!back)return "Nada pra desfazer nesse jogador (overall não volta).";p.chx=(p.chx||[]).filter(k=>!hk.includes(k));p.fitB=0;b.n+=back;b.rs=ptWk();if(typeof save==="function")save();return "Desfeito: "+back+" pontos de volta."}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||!S.car.ol||htab!=="elenco")return h;const car=S.car,pt=ptBox(car),sq=squad(S);
  const list=sq.map(p=>({i:p.id,n:p.name,pos:p.pos[0],ovr:p.ovr,hb:habOf(p),fit:fitOf(p),tit:S.slots.some(z=>z.p===p)}));
  const c=(car.ptMsg?`<p class="small planst fb">${esc(car.ptMsg)}</p>`:"")+ptTeamH("ol",list,pt,olCap(car),PTSEL.ol==null?(list[0]||{}).i:PTSEL.ol,"Média dos seus titulares hoje: "+Math.round(avg11(S.slots.filter(z=>z.p).map(z=>z.p.ovr)))+".");h=nvTop128(h,c)}catch(e){logE(e)}return h}}

{const _c=clubAct;clubAct=function(a,v,b){const ds=b&&b.dataset?b.dataset:{},i=+ds.i;
  if(a==="ptGo"||a==="ptHab"||a==="ptRs"){const hk=a==="ptHab"?ds.hk:null;let m="";
    if(v==="rk"){PTSEL.rk=i;m=a==="ptRs"?rkReset(i):rkSpend(a==="ptHab"?"hab":ds.k,i,hk);rkq.msg=m}
    else if(S&&S.car&&S.car.ol){PTSEL.ol=i;m=a==="ptRs"?olReset(S,i):olSpend(S,a==="ptHab"?"hab":ds.k,i,hk);S.car.ptMsg=m}
    render();return true}
  return _c.apply(this,arguments)}}
if(typeof document!=="undefined")document.addEventListener("change",e=>{const t=e.target;if(t&&t.dataset&&t.dataset.ptsel){const v=+t.value;if(t.dataset.ptsel==="rk")PTSEL.rk=v;else PTSEL.ol=v;render()}});
