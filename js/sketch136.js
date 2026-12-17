/* sketch 136 (08/dez): renovar contrato a qualquer momento (Marcel: "diz contrato acabando, mas não achei onde renovar").
   - Quem tem contrato acabando no fim do ano ganha um bloco "Renovar agora" na ficha.
   - Antecipar sai mais barato: ainda sob contrato, ele pede 20% a menos de aumento do que pediria na virada.
   - Insatisfeito não negocia agora: prefere decidir no fim do ano.
   - No Planejador, cada contrato acabando tem um botão "Renovar" que abre a ficha dele. */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".renE{margin-top:10px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--yellow);background:rgba(242,194,48,.08)}.renE h4{margin:0 0 4px;font-size:1rem}"+
 ".renE .row{gap:6px;margin-top:8px}.renE .chip{flex:1 1 0}.plnP .renB{margin-top:4px;padding:4px 10px;min-height:0;font-size:.74rem}";document.head.appendChild(st)}}catch(e){}

const REY136={};
function renEOk(S,p){const car=S&&S.car;return !!(car&&!car.ol&&p&&p.ct!=null&&p.ct<=1&&squad(S).some(x=>x.id===p.id)&&car.phase!=="renov")}
function renEAsk(S,p){const x=renAsk(S,p),r=x.raise<0?x.raise:Math.round(x.raise*0.8*20)/20;const yrs=REY136[p.id]&&REY136[p.id]>=x.mn&&REY136[p.id]<=x.mx?REY136[p.id]:Math.min(x.mx,3);
  return Object.assign({},x,{raise:r,yrs})}
function renEH(S,p){if(!renEOk(S,p))return "";const x=renEAsk(S,p),rr=renRaise(x),nw=wage(p)*(1+rr);
  if(p.sad)return `<div class="renE"><h4>Renovar agora</h4><p class="small" style="margin:0">${esc(p.name)} está insatisfeito e prefere decidir no fim do ano. Se ele voltar a ficar feliz no clube, dá pra conversar antes.</p></div>`;
  return `<div class="renE"><h4>Renovar agora</h4><p class="small" style="margin:0">O contrato acaba no fim do ano. Renovando agora, ele ${rr<0?"aceita ganhar "+rd(-rr*100)+"% a menos":"pede "+rd(rr*100)+"% de aumento"}: de ${money(wage(p))} para <b>${money(nw)}</b> por ano, valendo já. ${x.raise>=0?"Na virada ele pediria mais.":""}</p>
   <div class="lb" style="margin-top:8px">Duração do contrato novo</div><div class="row">${renYrs(x).map(y=>`<button class="chip" data-act="renEY" data-id="${p.id}" data-v="${y}" aria-pressed="${x.yrs===y}">${pl(y,"ano","anos")}</button>`).join("")}</div>
   <p class="small muted" style="margin:6px 0 0">Contrato mais longo custa 5% a mais por ano extra.</p>
   <button class="btn" data-act="renE" data-id="${p.id}" style="margin-top:8px">Renovar por ${pl(x.yrs,"ano","anos")}</button></div>`}
function renEDo(S,id){const p=squad(S).find(q=>q.id===id);if(!p||!renEOk(S,p)||p.sad)return "";const x=renEAsk(S,p);
  p.wf=wage(p)*(1+renRaise(x));p.ct=x.yrs;delete REY136[id];return p.name+" renovou por "+pl(x.yrs,"ano","anos")+" e passa a ganhar "+money(wage(p))+" por ano."}

{const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{const c=renEH(S,p);if(c){const k=h.lastIndexOf("</div>");h=h.slice(0,k)+c+h.slice(k)}}catch(e){logE(e)}return h}}
{const _ph=planH;planH=function(S){let h=_ph.apply(this,arguments);try{squad(S).filter(p=>renEOk(S,p)).forEach(p=>{
  const a=`<span>${esc(p.name)}<small>`,i=h.indexOf(a);if(i<0)return;const e=h.indexOf("</small></span>",i);if(e<0)return;
  h=h.slice(0,e)+`</small><button class="chip renB" data-act="renOpen" data-id="${p.id}">Renovar</button></span>`+h.slice(e+"</small></span>".length)})}catch(e){logE(e)}return h}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="renEY"&&S&&S.car){REY136[+b.dataset.id]=+v;render();return true}
  if(a==="renE"&&S&&S.car){const t=renEDo(S,+b.dataset.id);if(t){fmsg=t;if(typeof save==="function")save()}render();return true}
  if(a==="renOpen"&&S&&S.car){htab="elenco";rsel=+b.dataset.id;render();try{setTimeout(()=>{const e=document.querySelector(".renE");e&&e.scrollIntoView({block:"center"})},60)}catch(e){}return true}
  return _ca.apply(this,arguments)}}
