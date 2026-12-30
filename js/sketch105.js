/* sketch 105 (06/dez): calendário por semana.
   - Acabou a temporada curta: Temporada e Carreira são sempre longas (ida e volta).
   - Cada jogo tem data. Liga no domingo, copa e continental na quarta. Brasil em ano corrido (abr a dez), Europa e o resto de ago a mai, com pausa no meio.
   - Pré-temporada de 6 semanas com a janela aberta: dá pra passar semana a semana e o mercado anda (propostas, rivais, listas).
   - Pausa do meio do ano de 3 semanas, também com janela aberta.
   - Tela de Calendário na seção Copas, mês a mês, com uma cor por competição. */

/* ---------- fim da curta ---------- */
{const _ms=mkSeason;mkSeason=function(S,len,opps){return _ms.call(this,S,"longa",opps)}}
{const _cs=carSeason;carSeason=function(S){if(S&&S.car&&S.car.len==="curta")S.car.len="longa";return _cs.apply(this,arguments)}}
if(typeof setup!=="undefined")setup.len="longa";
{const _r=render;render=function(){if(typeof setup!=="undefined"&&setup.len==="curta")setup.len="longa";const r=_r.apply(this,arguments);
  try{if(typeof document!=="undefined"){document.querySelectorAll('[data-act="len"][data-v="curta"]').forEach(b=>b.remove());const l=document.querySelector('[data-act="len"][data-v="longa"]');if(l){const s=l.querySelector("span");if(s)s.textContent="Ida e volta, como na vida real, com copa nacional e continental.";}}}catch(e){}return r}}

/* ---------- datas ---------- */
const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],MESF=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"],DSEM=["dom","seg","ter","qua","qui","sex","sáb"];
const CALY0=2026;
const calEU=car=>{const k=(car&&car.pais)||"BR";return k!=="BR"&&k!=="AR"};
/* início da liga (domingo) e quantas semanas ela ocupa */
function calFrame(car){const y=CALY0+(car.year||1),eu=calEU(car);
  const d0=eu?new Date(Date.UTC(y,7,16)):new Date(Date.UTC(y,3,12));while(d0.getUTCDay()!==0)d0.setUTCDate(d0.getUTCDate()+1);
  return {d0,span:eu?40:34,brk:3}}
const addD=(d,n)=>{const x=new Date(d.getTime());x.setUTCDate(x.getUTCDate()+n);return x};
const dTxt=t=>{const d=new Date(t);return DSEM[d.getUTCDay()]+", "+d.getUTCDate()+" "+MES[d.getUTCMonth()]};
function calDates(S){const car=S.car,T=S.season;if(!car||!T||!T.cal)return;const F=calFrame(car),lg=T.cal.filter(e=>e.type==="liga"),n=lg.length;if(!n)return;
  const usable=F.span-F.brk,half=Math.floor(n/2);
  lg.forEach((e,i)=>{let w=n>1?Math.round(i*(usable-1)/(n-1)):0;if(i>=half)w+=F.brk;e.wk=w;e.t=addD(F.d0,w*7).getTime()});
  let last=null,mid=0;T.cal.forEach(e=>{if(e.type==="liga"){last=e;mid=0;return}
    const base=last?last.t:addD(F.d0,-7).getTime();mid++;e.wk=last?last.wk:-1;e.t=addD(new Date(base),mid===1?3:mid===2?4:5).getTime()});
  T.brkW=half;T.cal0=F.d0.getTime()}
{const _cc=carCal;carCal=function(S){const r=_cc.apply(this,arguments);try{calDates(S)}catch(e){logE(e)}return r}}
const evDate=ev=>ev&&ev.t?dTxt(ev.t):"";

/* ---------- pré-temporada e pausa: semanas com a janela aberta ---------- */
const PREW=6,BRKW=3;
function preOf(car,T){if(!T||T.step!==0||!car)return null;if(!car.pre||car.pre.y!==car.year)car.pre={y:car.year,w:0};return car.pre.w<PREW?car.pre:null}
function brkOf(car,T){if(!T||!car)return null;const ev=T.cal[T.step];if(!ev||ev.type!=="liga"||T.brkW==null||ev.r!==T.brkW)return null;
  if(!car.brk||car.brk.y!==car.year)car.brk={y:car.year,w:0};return car.brk.w<BRKW?car.brk:null}
{const _wi=winInfo;winInfo=function(S){const car=S&&S.car,T=S&&S.season;try{
  if(car&&T){const p=preOf(car,T);if(p)return {open:true,txt:"Pré-temporada: janela aberta. Semana "+(p.w+1)+" de "+PREW+"."};
   const b=brkOf(car,T);if(b)return {open:true,txt:"Pausa no meio da temporada: janela aberta. Semana "+(b.w+1)+" de "+BRKW+"."}}}catch(e){logE(e)}
  const r=_wi.apply(this,arguments);try{if(r&&r.txt&&T&&T.brkW!=null)r.txt=r.txt.replace(/rodada (\d+)/,(m,x)=>"rodada "+x)}catch(e){}return r}}
/* uma semana sem jogo: o mercado anda */
function weekTick(S){const car=S.car,news=[];
  try{rivMov(S)}catch(e){logE(e)}
  try{const nb=mkBids(S),old=(car.bids||[]).filter(b=>squad(S).some(p=>p.id===b.id));if(Math.random()<0.6)car.bids=old.concat(nb.filter(b=>!old.some(o=>o.id===b.id))).slice(0,4)}catch(e){logE(e)}
  try{if(typeof lstOf==="function")squad(S).forEach(p=>{const t=lstOf(p,car.year);
    if(t==="emp"){const n=(car.lof||[]).filter(o=>o.id===p.id).length;if(n<LSTMAX&&Math.random()<0.45){const o=lofMake(S,p);if(o){car.lof=(car.lof||[]).concat([o]);news.push("O "+o.club+" quer "+p.name+" emprestado")}}}
    else if(t==="venda"&&!(car.bids||[]).some(b=>b.id===p.id)&&Math.random()<0.4){const pr=rd2(p.lst.pr*(0.78+Math.random()*0.3));car.bids=(car.bids||[]).concat([{id:p.id,club:forBid(car),price:pr,kind:"lista"}]).slice(-6);news.push("Chegou oferta por "+p.name+": "+money(pr))}})}catch(e){logE(e)}
  squad(S).forEach(p=>{if(p.sta!=null)p.sta=Math.min(100,p.sta+10)});
  return news}
function passWeek(S,kind){const car=S.car,T=S.season,o=kind==="pre"?preOf(car,T):brkOf(car,T);if(!o)return "";
  const n=weekTick(S);o.w++;const left=(kind==="pre"?PREW:BRKW)-o.w;
  return (kind==="pre"?"Passou a semana "+o.w+" da pré-temporada. ":"Passou a semana "+o.w+" da pausa. ")+(n.length?n.join(". ")+". ":"Mercado calmo. ")+(left>0?pl(left,"semana","semanas")+" até "+(kind==="pre"?"a estreia.":"a volta."):"Agora é jogo.")}
function weekCardH(S){const car=S.car,T=S.season,p=preOf(car,T),b=!p&&brkOf(car,T);if(!p&&!b)return "";const k=p?"pre":"brk",o=p||b,N=p?PREW:BRKW;
  const ev=T.cal[T.step];
  return `<div class="card wkC"><div class="wkT"><small>${p?"Pré-temporada":"Pausa no meio da temporada"}</small><b>Semana ${o.w+1} de ${N}</b><span>${p?"Estreia":"Volta"} ${evDate(ev)}. Janela aberta: o mercado anda a cada semana que passa.</span></div>
   <div class="wkD">${Array.from({length:N},(_,i)=>`<i class="${i<o.w?"done":i===o.w?"now":""}"></i>`).join("")}</div>
   <div class="row" style="gap:8px;margin-top:10px"><button class="btn alt" data-act="wkPass" data-v="${k}" style="flex:1">Passar uma semana</button><button class="btn alt" data-act="wkSkip" data-v="${k}" style="flex:1">Pular pro jogo</button></div></div>`}
{const _c=clubAct;clubAct=function(a,v,b){
  if(a==="wkPass"&&S&&S.car){fmsg=passWeek(S,v);save();render();return true}
  if(a==="wkSkip"&&S&&S.car){const o=v==="pre"?preOf(S.car,S.season):brkOf(S.car,S.season);if(o)o.w=v==="pre"?PREW:BRKW;fmsg="";save();render();return true}
  return _c.apply(this,arguments)}}

/* ---------- tela de calendário ---------- */
const CALC={liga:["#2EE6C4","Liga"],nac:["#6FD39A","Copa Nacional"],cont:["#7DB7E8","Continental"],mund:["#E2786B","Mundial"],copa:["#6FD39A","Copa"]};
function calScrH(S){const car=S.car,T=S.season;if(!T||!T.cal)return "";if(T.cal.some(e=>!e.t))calDates(S);
  const me=car.me,by={};T.cal.forEach((e,i)=>{if(!e.t)return;const d=new Date(e.t),k=d.getUTCFullYear()*12+d.getUTCMonth();(by[k]=by[k]||[]).push([e,i])});
  const ks=Object.keys(by).map(Number).sort((a,b)=>a-b);
  const opp=e=>{try{if(e.type==="liga"){const o=eventOpp(T,e);return T.tab[o]?T.tab[o].name:""}}catch(x){}return ""};
  const res=e=>{const L=(car.calRes||{})[car.year+"-"+T.cal.indexOf(e)];return L||""};
  const leg=Object.keys(CALC).filter(k=>k!=="copa"&&T.cal.some(e=>e.type===k)).map(k=>`<span><i style="background:${CALC[k][0]}"></i>${CALC[k][1]}</span>`).join("");
  return `<div class="card calC"><h3>Calendário ${CALY0+(car.year||1)}</h3><div class="calLg">${leg}</div>
   ${ks.map(k=>`<div class="calM"><div class="calMn">${MESF[k%12]}</div>${by[k].map(([e,i])=>{const c=CALC[e.type]||CALC.liga,now=i===T.step,past=i<T.step;
     return `<div class="calE${now?" now":""}${past?" past":""}"><span class="calD">${dTxt(e.t)}</span><i style="background:${c[0]}"></i><span class="calN">${e.type==="liga"?"Rodada "+(e.r+1)+(opp(e)?" · "+esc(opp(e)):""):esc(evLabel(e))}</span><b>${res(e)}</b></div>`}).join("")}</div>`).join("")}
   <p class="small muted" style="margin:8px 0 0">A pausa no meio da temporada tem ${BRKW} semanas com a janela aberta. A pré-temporada tem ${PREW}.</p></div>`}
/* guarda o placar de cada jogo pro calendário */
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(car&&M&&ev){const i=T.cal.indexOf(ev);car.calRes=car.calRes||{};
  Object.keys(car.calRes).forEach(k=>{if(!k.startsWith(car.year+"-"))delete car.calRes[k]});car.calRes[car.year+"-"+i]=(M.gf!=null?M.gf+"x"+M.ga:"")}}catch(e){logE(e)}return r}}

/* ---------- montagem ---------- */
{const _vh=V.hub;V.hub=function(){const cal=htab==="cal",h0=cal?(htab="tab",null):null;let h=_vh.apply(this,arguments);if(cal)htab="cal";try{if(S&&S.car&&S.season){
  /* data no topo */
  const ev=S.season.cal[S.season.step];if(ev&&ev.t)h=h.replace(/(<div class="evL"><span class="pill">[^<]*)(<\/span>)/,`$1 · ${evDate(ev)}$2`);
  if((htab==="tab"||htab==="copa"||cal)&&!/class="nvSub"/.test(h)){const a=h.indexOf('<div class="nvOld">');if(a>=0)h=h.slice(0,a)+`<div class="nvSub" role="tablist"><button role="tab" data-act="htab" data-v="tab" aria-selected="${!cal}">Tabela</button></div>`+h.slice(a)}
  if(/class="nvSub"/.test(h)&&(htab==="tab"||htab==="copa"||cal))h=h.replace(/(<div class="nvSub" role="tablist">[\s\S]*?)(<\/div>)/,`$1<button role="tab" data-act="htab" data-v="cal" aria-selected="${cal}">Calendário</button>$2`);
  /* calendário dentro de Copas */
  if(cal){const a=h.indexOf('<div class="nvSub"'),z=a>=0?h.indexOf("</div>",a)+6:-1;let body=calScrH(S);
    const nav=h.lastIndexOf('<nav class="nvNav"');
    /* tira o conteúdo de Tabela e põe o calendário */
    if(z>0&&nav>z){const dock=h.lastIndexOf('<div class="dock">',nav);const end=dock>z?dock:nav;h=h.slice(0,z)+body+h.slice(end)}else h+=body;
    h=h.replace(/(<button role="tab" data-act="htab" data-v="tab" aria-selected=")true/,"$1false");
}
  /* semanas sem jogo no Início */
  if(htab==="jogo"){const w=weekCardH(S);if(w){const i=h.indexOf('<section class="nvSec"');h=i>=0?h.slice(0,i)+w+h.slice(i):w+h}}
 }}catch(e){logE(e)}return h}}
