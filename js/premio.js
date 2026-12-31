/* 349 (31/dez, Silvinho e Marcel): prêmio de campeonato na hora.
   No apito do jogo que decide, o dinheiro entra no caixa, o jogo salva e o extrato guarda título, temporada e valor.
   Paga uma vez só: car.prz é o recibo (ano + clube + competição). Sem recibo novo não há dinheiro novo, venha de onde vier a chamada.
   Valores: copa = o prêmio da final que já existia (KN); Copa Nacional soma o bônus que caía só no fim do ano; liga = a premiação por posição
   que caía só no fim do ano (carEnd desconta o que já foi pago). Vice de copa: VICE do título. Quem cai na semifinal divide o 3º lugar: TERC. */
var PREM={VICE:.3,TERC:.15};
(function(){
 const e0=typeof esc==="function"?esc:x=>x,LG=["Campeão","Vice-campeão","3º lugar"];
 const real=typeof document!=="undefined"&&!!document.body&&typeof document.body.appendChild==="function"&&typeof requestAnimationFrame==="function"&&typeof document.querySelector==="function";
 const dono=X=>!!(X&&X.car&&X.season&&(X.mode==="carr"||X.car.ol));
 /* ---------- valores ---------- */
 const un=car=>cunit(car.div)*(car.div===0?TOPK:1)*DM[car.dif||0]*(typeof lgPz==="function"?lgPz(car):1);
 PREM.liga=(car,n,pos)=>un(car)*(.8+(n+1-pos)/n*1.6+(pos===1?1:0));
 PREM.copa=(car,t,lug)=>{const I=KN[t];if(!I)return 0;const v=koPrize(car,t,I[2].length-1)+(t==="nac"?un(car):0);return lug===1?v:v*(lug===2?PREM.VICE:PREM.TERC)};
 const ult=t=>KN[t][1].length-1;
 PREM.final=(T,ev)=>!!(ev&&KN[ev.type]&&T.ko&&T.ko[ev.type]&&!isGrp(T,ev)&&ev.stage===ult(ev.type)&&KN[ev.type][2][ev.stage]>0);
 /* frase do pré-jogo: na final, o que vale é o título */
 PREM.frase=(car,T,ev)=>PREM.final(T,ev)?"O título vale "+money(PREM.copa(car,ev.type,1))+(PREM.VICE?" e o vice, "+money(PREM.copa(car,ev.type,2)):""):"Passar de fase vale "+money(koPrize(car,ev.type,ev.stage));
 /* ---------- recibo ---------- */
 const acha=(car,t)=>(car.prz||[]).find(r=>r.y===car.year&&r.c===car.me&&r.t===t);
 PREM.recibo=acha;PREM.pago=(car,t)=>{const r=acha(car,t);return r?r.v:0};
 PREM.paga=(X,t,lug,n,v)=>{const car=X.car;if(acha(car,t)||!(v>0))return 0;
  car.prz=(car.prz||[]).concat([{y:car.year,c:car.me,t,p:lug,n,v}]).slice(-120);car.cash=(car.cash||0)+v;
  const f=car.fin=car.fin||{},k=t==="liga"?"lg":"cp";f[k]=(f[k]||0)+v;
  (X.season.last=X.season.last||[]).push("Prêmio de "+LG[lug-1].toLowerCase()+", "+n+": "+money(v)+".");
  if(lug>1)(X.pq=X.pq||[]).push({p:lug,n,v});return v};
 /* que lugar este jogo de copa define: 1, 2, 3 ou 0 */
 PREM.lugar=(T,ev,Mx)=>{if(!ev||!T.ko||!T.ko[ev.type]||!KN[ev.type]||isGrp(T,ev)||ev.leg===1||!Mx)return 0;const u=ult(ev.type);if(!(KN[ev.type][2][u]>0))return 0;
  return ev.stage===u?(Mx.win?1:2):ev.stage===u-1&&!Mx.win?3:0};
 PREM.ko=(X,T,ev,Mx)=>{const l=PREM.lugar(T,ev,Mx);return l?PREM.paga(X,ev.type,l,KN[ev.type][0],PREM.copa(X.car,ev.type,l)):0};
 const ligaPaga=(X,T,pos)=>PREM.paga(X,"liga",pos,DIVN[X.car.div],PREM.liga(X.car,T.tab.length,pos));
 /* depois da rodada: título que saiu com o resultado dos outros, e as posições finais */
 {const _sa=seasonApply;seasonApply=function(T,X,Mx){const meu=dono(X)&&T===X.season,ev=meu?T.cal[T.step]:null,r=_sa.apply(this,arguments);
  if(meu&&ev)try{delete X.car.fim;if(ev.type==="liga"&&!acha(X.car,"liga")){const G=TIT.garante(T,X);
    if(G.t){ligaPaga(X,T,1);if(!(X.tq||[]).some(q=>q.liga))(X.pq=X.pq||[]).push({p:1,n:DIVN[X.car.div],v:PREM.pago(X.car,"liga")})}
    else if(!G.rem){const p=standing(T).findIndex(c=>c.me)+1;if(p===2||p===3)ligaPaga(X,T,p)}}}catch(e){logE(e)}return r}}
 /* ---------- no apito ---------- */
 PREM.apito=()=>{try{if(!dono(S)||!M||!M.done||M.pensPending||M.__pz||(typeof CS!=="undefined"&&CS))return;M.__pz=1;const T=S.season,ev=T.cal[T.step];if(!ev)return;let v=0;
   if(T.ko&&T.ko[ev.type])v=PREM.ko(S,T,ev,M);else if(ev.type==="liga"){const a=TIT.apito(true);if(a&&a.liga)v=ligaPaga(S,T,1)}
   /* Guarda junto o jogo encerrado: se o app fechar na súmula, volta na súmula, e não antes do jogo.
      No online o resultado já fica guardado à parte (sketch 253) e é aplicado na volta. */
   if(v&&S.mode==="carr"&&!S.car.ol){S.car.fim={k:chave(S),m:svStr(M)};save()}}catch(e){logE(e)}};
 const chave=X=>[X.car.me,X.car.year,X.season.step].join("|");
 function volta(){const f=S.car.fim;try{if(f.k!==chave(S)||S.car.phase&&S.car.phase!=="season"){delete S.car.fim;return false}
   const m=svParse(f.m),T=S.season,ev=T.cal[T.step],P={},row=T.tab.find(r=>r.team&&m.opp&&r.name===m.opp.name);
   squad(S).concat(S.sent||[]).forEach(p=>{if(p)P[p.id]=p});if(row)m.opp=row.team;if(m.opp&&m.opp.slots)m.opp.slots.map(z=>z.p).concat(m.opp.bench||[]).forEach(p=>{if(p&&!P[p.id])P[p.id]=p});
   const anda=(o,d)=>{if(!o||typeof o!=="object"||d>6)return;for(const k in o){const x=o[k];if(!x||typeof x!=="object")continue;if(x.id!=null&&x.pos&&P[x.id])o[k]=P[x.id];else if(x!==m.opp)anda(x,d+1)}};anda(m,0);
   if(!ev||!m.done)return false;M=m;stab="res";hold=0;fx=null;return true}catch(e){logE(e);delete S.car.fim;return false}}
 {const _g=go;go=function(s){let t=s;try{if(s==="sumula")PREM.apito();else if(s==="hub"&&S&&S.mode==="carr"&&S.car&&S.car.fim&&S.season&&!(typeof CS!=="undefined"&&CS)&&volta())t="sumula"}catch(e){logE(e)}return _g.call(this,t)}}
 /* ---------- telas ---------- */
 PREM.de=x=>{try{if(!S||!S.car||x.nat||x.clube||x.acesso)return 0;const r=acha(S.car,/^liga/.test(x.k)?"liga":x.k);return r&&r.p===1?r.v:0}catch(e){return 0}};
 PREM.selo=v=>v>0?`<div class="pzS"><small>Prêmio</small><b>${money(v)}</b><span>já no caixa do clube</span></div>`:"";
 PREM.espera=()=>{try{return !!(S&&S.pq&&S.pq.length&&["sumula","hub","cfim"].includes(scr))}catch(e){return false}};
 function mostra(){if(!real||TIT.on||!S||!S.pq||!S.pq.length||!["sumula","hub","cfim"].includes(scr)||(["hub","cfim"].includes(scr)&&S.tq&&S.tq.length))return;
  const x=S.pq.shift();TIT.on=true;if(scr!=="sumula")try{save()}catch(e){}
  const el=document.createElement("div");el.className="pzF";el.setAttribute("role","dialog");el.setAttribute("aria-label",LG[x.p-1]+": "+x.n);
  el.innerHTML=`<div class="pzC"><i class="pzM m${x.p}">${x.p}º</i><h2>${LG[x.p-1]}</h2><p>${e0(x.n)}</p>${PREM.selo(x.v)}<button type="button" class="btn">Continuar</button></div>`;
  document.body.appendChild(el);el.addEventListener("click",ev=>{ev.stopPropagation();if(!ev.target.closest("button"))return;el.remove();TIT.on=false;mostra();if(!TIT.on)try{pbCine.go&&pbCine.go()}catch(e){}});
  try{el.querySelector("button").focus({preventScroll:true})}catch(e){}}
 PREM.mostra=mostra;
 {const _e=TIT.espera;TIT.espera=()=>_e()||PREM.espera()}
 {const _f=TIT.festa;TIT.festa=function(x,done,pl){return _f.call(this,x,()=>{done&&done();mostra()},pl)}}
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{mostra()}catch(e){logE(e)}return r}}
 /* extrato: título, temporada e valor */
 if(typeof FINI!=="undefined"&&!FINI.some(x=>x[0]==="lg"))FINI.push(["lg","Prêmio da liga"]);
 PREM.extrato=car=>{const L=(car.prz||[]).slice().reverse();if(!L.length)return "";const li=r=>`<div class="pzE"><i class="pzM m${r.p}">${r.p}º</i><span><b>${LG[r.p-1]}, ${e0(r.n)}</b><small>Temporada ${r.y}${r.c!==car.me?" · "+e0(r.c):""}</small></span><b class="pzV">+${money(r.v)}</b></div>`;
  return `<div class="pzX"><h4>Prêmios de campeonato</h4>${L.slice(0,6).map(li).join("")}${L.length>6?`<details><summary>Ver os outros ${L.length-6}</summary>${L.slice(6).map(li).join("")}</details>`:""}</div>`};
 if(typeof finCardH==="function"){const _fc=finCardH;finCardH=function(car){const h=_fc.apply(this,arguments),i=h.lastIndexOf("</div>");return i<0?h:h.slice(0,i)+PREM.extrato(car)+h.slice(i)}}
 if(real){const s=document.createElement("style");s.textContent=`
 .pzS{margin:0 auto 12px;width:fit-content;min-width:210px;max-width:100%;padding:8px 22px 9px;border-radius:16px;text-align:center;background:linear-gradient(180deg,#FFE9A8,#E9B93E);color:#1a1406;box-shadow:0 8px 24px rgba(0,0,0,.45)}
 .pzS small,.pzS span{display:block;font-size:.84rem;font-weight:600;line-height:1.2;color:#3d2f08}.pzS b{display:block;font-size:1.75rem;font-weight:800;line-height:1.12;white-space:nowrap}
 .pzF{position:fixed;inset:0;z-index:215;display:grid;place-items:center;padding:20px;background:rgba(5,9,13,.9)}
 .pzC{width:100%;max-width:340px;text-align:center;padding:24px 20px 20px;border-radius:20px;background:#17202a;border:1px solid #2C3845}.pzC h2{margin:12px 0 2px;font-size:1.6rem}.pzC p{margin:0 0 16px;color:#B4C0CC;font-size:1rem}.pzC .btn{margin-top:4px}
 .pzM{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;font-style:normal;font-weight:800;font-size:.92rem;color:#14181d;background:#E9C15A}.pzM.m2{background:#C9D3DC}.pzM.m3{background:#D9955F}.pzC .pzM{width:68px;height:68px;margin:0 auto;font-size:1.5rem}
 .pzE{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid rgba(142,154,167,.18)}.pzX{margin-top:14px;padding-top:12px;border-top:1px solid rgba(142,154,167,.3)}.pzX h4{margin:0 0 2px;font-size:1rem}.pzX h4+.pzE{border-top:0}.pzE>span{flex:1;min-width:0}.pzE span b,.pzE span small{display:block;line-height:1.25}.pzE small{color:var(--muted);margin-top:2px}.pzV{color:#2EE6C4;white-space:nowrap}
 @media (max-height:640px){.ttPe .pzS{padding:4px 18px 5px;margin-bottom:8px}.ttPe .pzS b{font-size:1.4rem}.ttPe .ttIn{margin-bottom:6px;font-size:.86rem}.ttPe .btn{min-height:46px;padding-top:9px;padding-bottom:9px}}`;document.head.appendChild(s)}
})();
