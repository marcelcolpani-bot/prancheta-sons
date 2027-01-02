/* 358 (02/jan/2027, Marcel: "bora" pra "ficar no topo dar trabalho", em vez de deixar os rivais mais fortes). Só na Carreira offline.
   1. AUMENTO DEPOIS DE TÍTULO: na virada do ano, quem pesou na campanha pede aumento. Dá pra aumentar, pagar um prêmio único ou recusar.
   2. RESERVA BOM QUER JOGAR: reserva que seria titular em quase todo rival da liga reclama se não joga. Usa a conversa que já existe.
   3. ÍDOLO ENVELHECENDO: aos 32 anos ou mais, uma conversa só: último ano, papel de mentor no grupo ou despedida.
   4. CLUBE RICO: campeão recebe proposta alta pelos melhores em toda janela, e dá pra cobrir com salário.
   Números em T358.CF. */
var T358={};
(function(){
 if(typeof M198==="undefined"||typeof acAsk!=="function"||typeof V==="undefined"||!V.renov)return;
 const CF=T358.CF={AU0:.1,AU1:.05,AUG:.5,AUT:.25,AUX:.4,AUN:3,AUS:.05,AUJ:.4,PR:1.5,RJ:.35,RN:6,RK:3,RA:3,RS:2,VI:32,VN:1,VC:.7,VE:1.15,VJ:.3,AS:.85,AP:1.4,CMIN:.1,CMAX:.4,COB:.6};
 const on=X=>!!(X&&X.car&&!X.car.ol&&X.mode==="carr"&&!X.tut2);T358.on=on;
 const ult=car=>{const h=(car.hist||[]).slice(-1)[0];return h&&h.club===car.me?h:null};
 /* quantos títulos de peso no último ano */
 const tits=T358.tits=car=>{const h=ult(car);return h&&!h.fired?(h.pos===1&&h.d===0?1:0)+(h.cup?1:0)+(h.kc?1:0)+(h.km?1:0):0};
 /* anos seguidos com título: quanto mais longa a sequência, mais caro segurar o time */
 const seguidos=T358.seguidos=car=>{let n=0;const H=car.hist||[];for(let i=H.length-1;i>=0;i--){const h=H[i];if(h.club===car.me&&((h.pos===1&&h.d===0)||h.cup||h.kc||h.km))n++;else break}return n};
 const s05=v=>Math.round(v*20)/20,pct=v=>rd(v*100)+"%",nome=p=>p.short||p.name,ach=id=>squad(S).find(p=>p.id===id);
 const SET={def:"da defesa",mei:"do meio",atk:"do ataque"},st=p=>mStOf(p.pos[0]);
 /* ---------- 1 e 3: virada do ano ---------- */
 function pedeTitulo(X){const car=X.car,n=tits(car),h=ult(car);if(!n||h.up)return [];const sg=seguidos(car)-1;const sq=squad(X),mx=Math.max(1,...sq.map(p=>p.gs||0)),L=[];
  sq.forEach(p=>{const pf=pfOf(p),a=p.age||26;if(!(p.ct>0)||(p.gs||0)<mx*CF.AUJ||a>=33||p.raiseY===car.year-1||pf==="L"&&Math.random()<.6)return;
   const falta=Math.max(0,wbase(p)/wage(p)-1),r=s05(clamp(CF.AU0+CF.AU1*(n-1)+CF.AUS*Math.min(2,sg)+(pf==="M"?.05:0)+Math.min(CF.AUT,falta*CF.AUG),CF.AU0,CF.AUX));
   L.push({sc:p.ovr+(p.gs||0)/mx*4+(pf==="M"?2:pf==="A"?1:0)+Math.random()*3,x:{id:p.id,ac:1,tit:n,raise:r,yrs:p.ct,pf:PFN[pf]}})});
  return L.sort((a,b)=>b.sc-a.sc).slice(0,CF.AUN+(sg>=2?1:0)).map(o=>o.x)}
 function pedeVet(X,fora){return squad(X).filter(p=>p.ct>0&&(p.age||0)>=CF.VI&&!p.ex&&!fora.has(p.id)&&(idolOf(p)>=1||(p.yrs||0)>=5)).sort((a,b)=>idPts(b)-idPts(a)).slice(0,CF.VN).map(p=>({id:p.id,ac:1,vet:1,raise:CF.VC-1,yrs:p.ct}))}
 {const _a=acAsk;acAsk=function(X){const r=_a.apply(this,arguments)||[];if(!on(X))return r;try{const t=pedeTitulo(X),f=new Set(r.concat(t).map(x=>x.id));return r.concat(t,pedeVet(X,f))}catch(e){logE(e);return r}}}
 const premio=T358.premio=(p,x)=>wage(p)*x.raise*CF.PR;
 const tira=(car,id)=>{car.ren=(car.ren||[]).filter(r=>r.id!==id)};
 function vet(X,p,v){const car=X.car;tira(car,p.id);
  if(v==="g"){p.wf=wage(p)*CF.VC;p.ex={r:"g",y:car.year};plog(p,car.year,"virou mentor do grupo");return p.name+" vira mentor do grupo: ganha "+money(wage(p))+" por ano, aceita o banco e ajuda os garotos "+SET[st(p)]+" a evoluir."}
  if(v==="a"){p.ex={r:"a",y:car.year};plog(p,car.year,"anunciou o último ano");return p.name+" anunciou que este é o último ano dele. A torcida quer ver ele em campo em pelo menos "+pct(CF.VJ)+" dos jogos."}
  hallAdd(car,p,"se despediu do clube");txPrep(X);dropP(X,p.id);if(X.base)saveBase(X);return p.name+" se despediu com festa. A folha cai "+money(wage(p))+" por ano, e a torcida entendeu."}
 {const _r=renAns;renAns=function(X,id,ok){const x=X&&X.car&&(X.car.ren||[]).find(r=>r.id===id),p=x&&squad(X).find(q=>q.id===id);if(x&&x.vet&&p)return vet(X,p,ok?"g":"a");
  const r=_r.apply(this,arguments);if(x&&x.tit&&p&&ok)p.raiseY=X.car.year;return r}}
 T358.vet=vet;
 /* o ano da despedida termina: se aposenta de verdade e pode voltar como mentor do clube */
 {const _g=carGrow;carGrow=function(X,n){const L=[];try{if(on(X))squad(X).forEach(p=>{if(p.ex&&p.ex.r==="a"&&p.ex.y<=X.car.year){L.push([p,p.age,((p.gp||0)-(p.gp0||0))/Math.max(1,n||X.car.played||1)]);p.age=60}})}catch(e){logE(e)}
  const r=_g.apply(this,arguments);try{L.forEach(([p,a,sh])=>{p.age=a+1;const mc=X.car.world.flat().find(c=>c.n===X.car.me),bom=sh>=CF.VJ;if(mc)mc.fans=clamp((mc.fans||1)+(bom?.05:-.04),.5,2.5);
   bibNews(X.car,bom?p.name+" se aposentou em campo, com a torcida de pé":p.name+" se aposentou quase sem jogar, e a torcida reclamou")})}catch(e){logE(e)}return r}}
 /* mentor do grupo puxa os garotos do setor */
 if(typeof LES356!=="undefined"&&LES356.evo){const _e=LES356.evo;LES356.evo=function(X,p){let v=_e.apply(this,arguments);try{if(on(X)&&(p.age||26)<=23&&squad(X).some(q=>q.ex&&q.ex.r==="g"&&st(q)===st(p)))v*=CF.VE}catch(e){}return v}}
 /* ---------- 2: reserva bom ---------- */
 const nivel=T358.nivel=X=>{const L=X.season.tab.filter(r=>!r.me&&r.team).flatMap(r=>(r.team.slots||[]).filter(z=>z.p).map(z=>z.p.ovr));return L.length?L.reduce((a,b)=>a+b,0)/L.length:99};
 {const _c=carRec;carRec=function(X){const r=_c.apply(this,arguments);try{if(!on(X)||!X.season)return r;const car=X.car,n=car.played||0,y=car.year;squad(X).forEach(p=>{if(p.ex&&p.ex.r==="g"&&p.sad&&p.sadW==="joga pouco"){p.sad=false;p.sadL=0;p.sadN=0}});
  if(n<CF.RN||n%CF.RK)return r;const sq=squad(X),ja=sq.filter(p=>p.resY===y).length;if(ja>=CF.RA||sq.filter(p=>p.sad&&p.sadW==="joga pouco").length>=CF.RS)return r;
  const lv=nivel(X),c=sq.filter(p=>{const a=p.age||26,g=(p.gp||0)-(p.gp0||0);return !p.sad&&!p.ex&&p.resY!==y&&!p.prM&&!p.prV&&!(p.unav>0)&&p.pos[0]!=="GOL"&&a>=21&&a<=32&&pfOf(p)!=="L"&&!M198.isTit(X,p)&&!M198.blind(X,p)&&!(p.arrG!=null&&p.arr&&String(p.arr).startsWith(String(y))&&n-p.arrG<8)&&g/n<CF.RJ&&p.ovr>=lv+1}).sort((a,b)=>b.ovr-a.ovr)[0];
  if(c){c.resY=y;const g=(c.gp||0)-(c.gp0||0),pf=pfOf(c);M198.setSad(X,c,pf==="A"||pf==="M"?2:1,"joga pouco");car.note=(car.note||"")+" "+c.name+" seria titular em quase todo rival da liga, jogou "+g+" de "+n+" e quer conversar."}}catch(e){logE(e)}return r}}
 /* ---------- 4: clube rico ---------- */
 const cobre=T358.cobre=(b,p)=>s05(clamp((b.sal?(b.sal-1)*CF.COB:.2)*(pfOf(p)==="L"?.5:1),CF.CMIN,CF.CMAX));
 const podeCob=T358.podeCob=(X,b,p)=>!!(on(X)&&b&&p&&b.wants&&!b.multa&&!b.prom&&(b.kind==="fora"||b.kind==="acima")&&p.raiseY!==X.car.year);
 {const _t=carTick;carTick=function(X){try{if(on(X)&&X.season&&winInfo(X).open){const car=X.car,k=M198.wkey(X);if(k&&k!=="pre"&&car.asK!==k){car.asK=k;
   if(tits(car)&&squad(X).length>MINSQ+1&&Math.random()<CF.AS){const p=squad(X).filter(p=>p.pos[0]!=="GOL"&&!M198.blind(X,p)&&!p.prV&&!p.ex&&p.cob!==car.year&&(p.age||26)<=31&&!(car.bids||[]).some(b=>b.id===p.id)).sort((a,b)=>cval(b)-cval(a)).slice(0,4);
    if(p.length){const q=pick(p);const o9=plOffer(car,q,1);car.bids=[{id:q.id,club:o9.club||forBid(car,1),pais:o9.pais,price:Math.max(o9.price||0,cval(q)*CF.AP),kind:"fora",sal:1.3+Math.random()*.4,rico:1}].concat(car.bids||[])}}}}}catch(e){logE(e)}return _t.apply(this,arguments)}}
 /* quem teve a proposta coberta não é mais procurado neste ano */
 {const _m=mkBids;mkBids=function(X){const r=_m.apply(this,arguments);try{if(on(X)&&Array.isArray(r))return r.filter(b=>{const p=squad(X).find(q=>q.id===b.id);return !(p&&p.cob===X.car.year)})}catch(e){logE(e)}return r}}
 function cobrir(X,i){const car=X.car,b=(car.bids||[])[i],p=b&&squad(X).find(q=>q.id===b.id);if(!podeCob(X,b,p))return "";const x=cobre(b,p),cl=b.club;b.wants=false;bidAns(X,i,false);
  p.wf=wage(p)*(1+x);p.raiseY=car.year;p.cob=car.year;p.ct=Math.min(5,(p.ct||0)+2);p.sad=false;p.sadL=0;p.sadN=0;p.moral=clamp((p.moral||0)+.5,-5,5);
  return p.name+" disse não ao "+cl+" e fica: aumento de "+pct(x)+", "+money(wage(p))+" por ano, contrato de "+pl(p.ct,"ano","anos")+"."}
 T358.cobrir=cobrir;
 /* ---------- telas ---------- */
 const topoC=(p,pill)=>`<div class="mkD t8D">${fig(p,{tag:"span",sm:true,sub:ageTxt(p)})}<div><p style="margin:0 0 6px"><b>${esc(p.name)}</b> <span class="pill">${esc(pill)}</span></p>`;
 const TT=h=>[h.pos===1&&h.d===0?"da liga":"",h.cup?"da copa":"",h.kc?"continental":"",h.km?"mundial":""].filter(Boolean).join(" e ");
 function cartaT(p,x){const pr=premio(p,x),semC=S.car.cash<pr;return topoC(p,"Campeão "+TT(ult(S.car)))+`<p class="small" style="margin:0;font-weight:400">Jogou ${pl(p.gs||0,"vez","vezes")} no ano do título e pede ${pct(x.raise)} de aumento: de ${money(wage(p))} para ${money(wage(p)*(1+x.raise))} por ano.</p></div></div>
  <div class="t8B"><button class="chip" data-act="renOk" data-id="${p.id}"><b>Dar o aumento</b><small>Fica na folha todo ano. Ano que vem ele não pede de novo.</small></button>
  <button class="chip" data-act="t8Pr" data-id="${p.id}"${semC?" disabled":""}><b>Pagar prêmio de ${money(pr)}</b><small>${semC?"Falta dinheiro no caixa.":"Uma vez só, sem mexer na folha. Ganhou de novo, ele volta a pedir."}</small></button>
  <button class="chip" data-act="renNo" data-id="${p.id}"><b>Recusar</b><small>Começa o ano chateado: rende 3% menos nos 10 primeiros jogos.</small></button></div>`}
 function cartaV(p){const t=idolOf(p),d=p.dv<0?`Caiu ${-p.dv} no último ano`:"Ainda segura o nível";return topoC(p,t?IDN[t]:pl(p.yrs||0,"ano","anos")+" de clube")+`<p class="small" style="margin:0;font-weight:400">Aos ${p.age}, ele quer saber qual é o papel dele. ${d}, e daqui pra frente a tendência é cair todo ano.</p></div></div>
  <div class="t8B"><button class="chip" data-act="t8V" data-v="g" data-id="${p.id}"><b>Mentor do grupo</b><small>Salário cai 30%, ele aceita o banco, e os garotos ${SET[st(p)]} até 23 anos evoluem 15% mais rápido.</small></button>
  <button class="chip" data-act="t8V" data-v="a" data-id="${p.id}"><b>Último ano em campo</b><small>Se aposenta no fim do ano. Jogando pelo menos ${pct(CF.VJ)} dos jogos, a torcida cresce. Se não jogar, ela encolhe.</small></button>
  <button class="chip" data-act="t8V" data-v="s" data-id="${p.id}"><b>Despedida agora</b><small>Sai de graça com homenagem, sem perder torcida. Economiza ${money(wage(p))} por ano.</small></button></div>`}
 {const _v=V.renov;V.renov=function(){let h=_v.apply(this,arguments);try{if(!on(S))return h;const L=(S.car.ren||[]).filter(x=>x.tit||x.vet);if(!L.length)return h;const P=h.split('<div class="card main">');
  for(let i=1;i<P.length;i++){const m=P[i].match(/data-act="renNo" data-id="(\d+)"/),x=m&&L.find(r=>r.id===+m[1]),p=x&&ach(x.id);if(p)P[i]=P[i].replace(/^[\s\S]*?data-act="renNo"[^>]*>[^<]*<\/button>\s*<\/div>\s*<\/div>/,()=>(x.vet?cartaV(p):cartaT(p,x))+"</div>")}
  h=P.join('<div class="card main">');if(L.some(x=>x.vet))h=h.replace(/<button class="btn alt" data-act="renAll"[\s\S]*?<\/button>/,"")}catch(e){logE(e)}return h}}
 if(V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(on(S)&&htab==="merc"&&typeof mk!=="undefined"&&mk.tab==="bids")h=h.replace(/<button class="chip" data-act="bidNo" data-i="(\d+)"[^>]*>Recusar<\/button>\s*<\/div>/g,(m,i)=>{const b=(S.car.bids||[])[+i],p=b&&ach(b.id);if(!podeCob(S,b,p))return m;const x=cobre(b,p);
   return m+`<div class="t8B"><button class="chip" data-act="t8C" data-i="${i}"><b>Cobrir a proposta</b><small>Aumento de ${pct(x)} (mais ${money(wage(p)*x)} por ano) e 2 anos de contrato. Ele fica feliz, e ninguém mais vem atrás dele neste ano.</small></button></div>`})}catch(e){logE(e)}return h}}
 {const _f=fichaH;fichaH=function(p){let h=_f.apply(this,arguments);try{if(on(S)&&p.ex&&squad(S).includes(p)){const c=`<div class="kv"><b>${p.ex.r==="g"?"Mentor do grupo:":"Último ano:"}</b> ${p.ex.r==="g"?"aceita o banco e ajuda os garotos "+SET[st(p)]+" a evoluir.":"se aposenta no fim do ano. Jogou "+((p.gp||0)-(p.gp0||0))+" de "+(S.car.played||0)+"."}</div>`,k=h.indexOf('<div class="kv">');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}
 {const _c=clubAct;clubAct=function(a,v,b){if(!/^t8/.test(a)||!S||!S.car)return _c.apply(this,arguments);const id=+b.dataset.id,x=(S.car.ren||[]).find(r=>r.id===id),p=x&&ach(id);
  if(a==="t8Pr"&&p&&x.tit){const pr=premio(p,x);if(S.car.cash>=pr){S.car.cash-=pr;tira(S.car,id);p.nra=0;fmsg=p.name+" recebeu o prêmio de "+money(pr)+". O salário continua igual."}}
  else if(a==="t8V"&&p&&x.vet)fmsg=vet(S,p,v);
  else if(a==="t8C")fmsg=cobrir(S,+b.dataset.i)||fmsg;
  save();render();return true}}
 try{const s=document.createElement("style");s.textContent=`.t8B{display:grid;gap:8px;margin-top:10px}#app .t8B .chip{display:block;width:100%;box-sizing:border-box;min-height:48px;padding:10px 14px;border-radius:14px!important;text-align:left;white-space:normal;line-height:1.35}.t8D>div{min-width:0}#app .t8D .pill{display:inline-block;max-width:100%;white-space:normal;box-sizing:border-box;margin-top:4px;border-radius:12px}.t8B b{display:block}.t8B small{display:block;margin-top:2px;font-size:.875rem;font-weight:400;opacity:.85}`;document.head.appendChild(s)}catch(e){}
})();
