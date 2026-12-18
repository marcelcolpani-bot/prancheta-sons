/* sketch 144 (08/dez): convite de outro clube com "Ver o clube" (Marcel: "tinha que ter um ver time pra você poder avaliar
   melhor: overall do time, estruturas e nível delas, quanto tem de dinheiro, principais jogadores e uma pré-avaliação do
   seu assistente dizendo lacunas"). Mostra situação na tabela, força do elenco, caixa ao chegar, estruturas lado a lado com
   as suas e a leitura do auxiliar. Também corrige a meta do cartão: quando o clube está na sua liga, a meta mostrada é a
   que vale de verdade ao assumir (2 posições acima de onde ele está). */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".moV{margin-top:10px;border-top:1px solid rgba(255,255,255,.08);padding-top:8px}.moG{display:grid;grid-template-columns:1fr auto auto;gap:4px 12px;font-size:.86rem;align-items:center}"+
 ".moG .h{color:#8E9AA7;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase}.moG .up{color:#2faa62;font-weight:700}.moG .dn{color:#e0702a;font-weight:700}"+
 ".moA{background:rgba(46,230,196,.08);border-left:3px solid #2EE6C4;border-radius:8px;padding:8px 10px;margin-top:10px}.moA p{margin:4px 0;font-size:.9rem}.moA b.v{color:#2EE6C4}";document.head.appendChild(st)}}catch(e){}

let MO144=false;
function mo144(S){const car=S.car,o=car.midOff,T=S.season,fc=Object.assign(Object.create(car),{me:o.n,div:o.d}),c=carClub(fc);if(!c)return null;
  const same=o.d===car.div&&T&&T.tab.some(r=>r.name===o.n);let pos=null,pts=null,n=null,goal=o.goal,gpts=null,left=null,myPos=null;
  if(same){const st=standing(T);n=st.length;pos=st.findIndex(r=>r.name===o.n)+1;pts=st[pos-1].pts;myPos=st.findIndex(r=>r.me)+1;goal=Math.max(1,Math.min(n-3,pos-2));gpts=st[goal-1]?st[goal-1].pts:null;
    const tot=T.cal.filter(e=>e.type==="liga").length;left=tot-lgPlayed(T)}
  const L=car.world[o.d],avg=L.reduce((a,k)=>a+k.r,0)/L.length,rk=carRank(car.world,o.d,o.n);
  const sq=squad(S),my=sq.length?sq.map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11).reduce((a,b)=>a+b,0)/Math.min(11,sq.length):0;
  let s2={},s1={};try{s2=stOf(fc)}catch(e){}try{s1=stOf(car)}catch(e){}
  let cash=0;try{cash=startCash(fc)}catch(e){}
  return {o,c,same,pos,pts,n,goal,gpts,left,myPos,avg,rk,r:c.r,my,s1,s2,cash,cash1:car.cash||0,nL:L.length}}
function moAx144(X,car){const A=[],aux=(()=>{try{return stf17(car,"aux").n}catch(e){return "Seu auxiliar"}})();let sc=0;
  if(X.same&&X.pos){const gap=X.gpts!=null?X.gpts-X.pts:0;
    A.push(`Estão em ${X.pos}º com ${X.pts} pontos. Pra cumprir a meta tem que terminar em ${X.goal}º${gap>0?`, hoje ${gap} ${gap===1?"ponto":"pontos"} acima`:""}, com ${X.left} rodadas pela frente.`);
    sc+=gap<=X.left*0.4?1:gap<=X.left*0.8?0:-1}
  else A.push(`É ${X.rk}ª força de ${X.nL} na ${typeof divNm==="function"?divNm(car.pais||"BR",X.o.d):DIVN[X.o.d]}. A meta é o ${X.goal}º.`);
  const dr=X.r-X.avg;A.push(dr>=2?`O elenco é dos fortes da liga (nível ${X.r}, média da liga ${Math.round(X.avg)}).`:dr<=-2?`O elenco está abaixo da média da liga (nível ${X.r} contra ${Math.round(X.avg)}). Vai precisar de reforço.`:`O elenco está na média da liga (nível ${X.r}).`);sc+=dr>=2?1:dr<=-2?-1:0;
  const ks=STK.filter(k=>X.s2[k]!=null),fr=ks.filter(k=>X.s2[k]<X.s1[k]).map(k=>STN[k].toLowerCase()),fo=ks.filter(k=>X.s2[k]>X.s1[k]).map(k=>STN[k].toLowerCase());
  if(fr.length)A.push(`Lacunas de estrutura: ${fr.slice(0,3).join(", ")} ${fr.length>1?"estão":"está"} abaixo do que você tem hoje${fr.length>3?` (e mais ${fr.length-3})`:""}.`);
  if(fo.length)A.push(`Ganho de estrutura: ${fo.slice(0,3).join(", ")} melhor que o seu.`);sc+=(fo.length-fr.length)>2?1:(fr.length-fo.length)>2?-1:0;
  if(X.same&&X.myPos&&X.myPos<X.pos){A.push(`Hoje você está em ${X.myPos}º, à frente deles.`);sc-=1}
  A.push(X.cash>=X.cash1*1.2?`Tem mais dinheiro pra mexer no elenco que você tem agora (${money(X.cash)}).`:X.cash<X.cash1*0.8?`Chega com menos dinheiro que você tem agora (${money(X.cash)} contra ${money(X.cash1)}).`:`O caixa é parecido com o seu (${money(X.cash)}).`);
  if(X.o.d<car.div){A.push("É uma divisão acima: mais visibilidade e mais dinheiro de cota.");sc+=1}
  const v=sc>=2?"Eu iria.":sc<=-1?"Eu ficaria. O risco é maior que o ganho.":"Dá pra ir, mas é aposta.";
  return {aux,A,v}}
function moH144(S){const X=mo144(S);if(!X)return "";const car=S.car,ax=moAx144(X,car);
  const row=(k)=>{const a=X.s1[k]||1,b=X.s2[k]||1;return `<span>${esc(STN[k])}</span><b class="${b>a?"up":b<a?"dn":""}">${b}</b><span class="muted">${a}</span>`};
  return `<div class="moV"><div class="moG"><span class="h">O clube</span><span class="h">Lá</span><span class="h">Você</span>
   ${X.same?`<span>Posição</span><b>${X.pos}º</b><span class="muted">${X.myPos}º</span>`:`<span>Força na liga</span><b>${X.rk}º</b><span class="muted">-</span>`}
   <span>Nível do elenco</span><b class="${X.r>X.my+1?"up":X.r<X.my-1?"dn":""}">${X.r}</b><span class="muted">${Math.round(X.my)}</span>
   <span>Caixa ao chegar</span><b class="${X.cash>X.cash1*1.05?"up":X.cash<X.cash1*0.95?"dn":""}">${money(X.cash)}</b><span class="muted">${money(X.cash1)}</span>
   ${["est","ct","base","olh","med","fis"].map(row).join("")}</div>
   <div class="moA"><p class="small muted" style="margin:0"><b>${esc(ax.aux)}</b>, seu auxiliar:</p>${ax.A.map(t=>`<p>${esc(t)}</p>`).join("")}<p><b class="v">${esc(ax.v)}</b></p></div>
   <p class="small muted" style="margin:8px 0 0">Ao assumir, você monta o elenco no draft com os olheiros do clube, no nível dele.</p></div>`}
{const _m=midOffH;midOffH=function(S){let h=_m.apply(this,arguments);try{const X=mo144(S);if(X&&X.same)h=h.replace(/Meta até o fim do ano: \d+º lugar/,`Meta até o fim do ano: ${X.goal}º lugar (hoje ${X.pos}º)`);
  h=h.replace('<div class="row"><button class="btn" data-act="midYes">',`<button class="chip" data-act="moV" style="margin:0 0 10px">${MO144?"Fechar":"Ver o clube"}</button>${MO144?moH144(S):""}<div class="row" style="margin-top:10px"><button class="btn" data-act="midYes">`)}catch(e){logE(e)}return h}}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="moV"){MO144=!MO144;render();return true}if(a==="midYes"||a==="midNo")MO144=false;return _ca.apply(this,arguments)}}
