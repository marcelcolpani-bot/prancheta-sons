/* 356 (02/jan/2027, Marcel e Silvinho): o elenco precisa rodar. Carreira offline. Números em CF.
   1. DESGASTE (p.dg, 0 a 100): soma o fôlego gasto em cada jogo e sai com os DIAS até o próximo (calendário de verdade: domingo e quarta).
      Quem joga toda vez começa o jogo mais cansado. Idade recupera pior; preparação física e treino leve recuperam melhor.
   2. LESÃO por jogador, e não mais um sorteio igual pra todos: desgaste, sequência, idade, volta recente, treino e departamento médico.
      Leve (1 ou 2 jogos), média (3 a 5) e poucas graves (6 a 10). Nunca deixa uma posição sem ninguém.
   3. SINAL verde, amarelo e vermelho com o motivo, e aviso antes de começar o jogo ou de marcar treino forte com gente no vermelho.
   4. TREINO tem intensidade: leve, normal ou forte.
   5. ADVERSÁRIO também cansa, roda e chega desfalcado.
   6. Elenco até 40 na Carreira offline (o online segue em 25). Garoto fora da lista joga no time de baixo e continua evoluindo. */
var LES356={};
(function(){
 const CF={G:.58,K:.125,KF:.3,ST:.58,R:.0092,DG:24,DE:1.7,SEQ:5,SQ:.07,ID:30,IA:.055,VL:1.5,LV:[.8,1,1.35],MED:.014,GK:.3,BX:40,AM:1.55,VM:2.25,TETO:4,SQ40:40,SQ25:25,OM:.0105};
 LES356.CF=CF;const DAY=864e5;
 const on=X=>!!(X&&X.car&&!X.car.ol&&X.mode==="carr"&&!X.tut2);LES356.on=on;
 const inten=car=>car&&["l","n","f"].includes(car.tri)?car.tri:"n",iI=car=>"lnf".indexOf(inten(car));LES356.inten=inten;
 const st=(X,k)=>{try{return stOf(X.car)[k]||1}catch(e){return 1}};
 const idade=p=>p.age||26,medK=X=>1-CF.MED*(st(X,"med")-1);
 /* quanto do cansaço sai por dia */
 const kd=(X,p)=>CF.K*(1+.007*(st(X,"fis")-1))*(idade(p)>29?Math.max(.62,1-.045*(idade(p)-29)):idade(p)<=22?1.08:1)*[1.25,1,.84][iI(X.car)];
 const pinta=p=>{p.sta=Math.round(Math.max(CF.BX,Math.min(100,100-(p.dg||0)*CF.ST-(p.fd||0))))};
 const passa=(X,p,d)=>{p.dg=(p.dg||0)*Math.exp(-kd(X,p)*d);if(p.dg<.5)p.dg=0;p.fd=(p.fd||0)*Math.exp(-CF.KF*(kd(X,p)/CF.K)*d*1.6);if(p.fd<.5)p.fd=0;pinta(p)};
 /* chegou o dia do próximo jogo: todo mundo descansou o que deu */
 LES356.dia=X=>{try{if(!on(X)||!X.season||!X.season.cal)return;const T=X.season,ev=T.cal[T.step],car=X.car;if(!ev||!ev.t||car.diaJ==null)return;const d=(ev.t-car.diaJ)/DAY;if(d<=0)return;if(d>90){car.diaJ=ev.t;return}
   squad(X).forEach(p=>passa(X,p,d));car.desc=(car.desc||0)+d;car.diaJ=ev.t}catch(e){logE(e)}};
 /* ---------- risco ---------- */
 function fator(X,p,ga){const a=idade(p),pq=[],dg=p.dg||0,sq=p.sq||0;
  const x=Math.pow(dg/CF.DG,CF.DE),q=sq>=CF.SEQ?Math.min(.5,(sq-CF.SEQ+1)*CF.SQ):0,i=a>CF.ID?(a-CF.ID)*CF.IA:0,v=p.vl>0?CF.VL:1,t=CF.LV[iI(X.car)],g=ga!=null&&ga<40?1.35:1;
  if(p.vl>0)pq.push([.6,"voltou de lesão há pouco"]);if(sq>=CF.SEQ)pq.push([.15+q+x*.5,sq+" jogos seguidos sem folga"]);
  if(dg>=24)pq.push([x,(X.car.desc!=null&&X.car.desc<=4?"só "+Math.round(X.car.desc)+" dias de descanso":"cansaço acumulado")]);if(i>=.1)pq.push([i,a+" anos"]);if(t>1)pq.push([.3,"treino forte"]);
  pq.sort((m,n)=>n[0]-m[0]);return {f:(1+x)*(1+q)*(1+i)*v*t*g,pq:pq.map(z=>z[1])}}
 LES356.risco=(p,X)=>{X=X||S;if(!on(X)||!p)return {n:0,f:1,pq:[]};const r=fator(X,p);r.n=r.f>=CF.VM?2:r.f>=CF.AM?1:0;return r};
 /* sobra gente pra posição? conta quem não está fora */
 const sobra=(X,z)=>{const fora=squad(X).filter(p=>p.unav>0&&/les/i.test(p.why||"")||p.hurt||p.injN).length;if(fora>=Math.min(CF.TETO+(squad(X).length>=28?1:0),Math.max(2,Math.floor(squad(X).length/6))))return false;
  const n=X.slots.filter(s=>s.pos===z.pos).length,L=squad(X).filter(p=>p!==z.p&&!(p.unav>0)&&!p.hurt&&!p.injN&&canPlay(p,z.pos)).length;return L>=n};
 const chance=(X,z)=>CF.R*fator(X,z.p,z.p.sta).f*medK(X)*(z.pos==="GOL"?CF.GK:1)/17;
 LES356.tick=X=>act(X).reduce((a,z)=>a+(z.p.hurt?0:chance(X,z)),0)*[.88,1,1.06][X.car.dif||0];
 LES356.pick=X=>{const L=act(X).filter(z=>!z.p.hurt).map(z=>[z,chance(X,z)]);let r=Math.random()*L.reduce((a,x)=>a+x[1],0);for(const [z,c] of L){r-=c;if(r<=0)return sobra(X,z)?z:null}return null};
 LES356.dur=X=>{const r=Math.random();/* 359: 154 mil lesões reais (2012 a 2026): a cauda longa existe, com 1 em cada 20 passando de 10 jogos */let n=r<.6?R(1,2):r<.86?R(3,5):r<.955?R(6,10):r<.992?R(11,18):R(22,32);if(n>1&&Math.random()<(X.mq||0)*.6)n-=n>=11?3:n>=6?2:1;return n};
 LES356.txt=n=>n<=2?"leve":n<=5?"média":"grave";
 /* ---------- o jogo cansa ---------- */
 {const _s=startMatch;startMatch=function(X){const r=_s.apply(this,arguments);try{if(on(X))squad(X).forEach(p=>{p.s0=p.sta==null?100:p.sta})}catch(e){}return r}}
 {const _a=afterMatch;afterMatch=function(X){if(!on(X))return _a.apply(this,arguments);let L=null;
  try{const tit=new Set(X.slots.filter(z=>z.p&&!z.abs).map(z=>z.p)),foi=new Set(X.sent||[]);L=squad(X).map(p=>{const a=p.sta==null?100:p.sta,g=Math.max(0,(p.s0==null?a:p.s0)-a);return [p,a,g,tit.has(p)||p.left||foi.has(p)||g>.5,p.injN||0]})}catch(e){logE(e)}
  const r=_a.apply(this,arguments);
  try{const T=X.season,ev=T&&T.cal&&T.cal[T.step];L.forEach(([p,a,g,jogou,inj])=>{if(jogou){p.dg=Math.min(100,(p.dg||0)+g*CF.G);p.fd=Math.max(0,100-a);p.sq=(p.sq||0)+1;if(p.vl>0&&!inj)p.vl--}else p.sq=0;if(inj){p.vl=3;p.sq=0}delete p.s0;if(!(p.unav>0))p.lesAd=0});
   if(ev&&ev.t)X.car.diaJ=ev.t;X.car.desc=0;const d=1;L.forEach(([p])=>passa(X,p,d));X.car.desc=d;if(ev&&ev.t)X.car.diaJ=ev.t+d*DAY}catch(e){logE(e)}return r}}
 /* já deixa o descanso contado antes de salvar */
 {const _s=seasonApply;seasonApply=function(T,X){const r=_s.apply(this,arguments);LES356.dia(X);return r}}
 {const _c=carSeason;carSeason=function(X){const r=_c.apply(this,arguments);try{if(on(X)){squad(X).forEach(p=>{p.dg=0;p.fd=0;p.sq=0;p.vl=0;p.sta=100;p.lesAd=0});X.car.diaJ=null;X.car.desc=null}}catch(e){logE(e)}return r}}
 {const _w=weekTick;weekTick=function(X){const r=_w.apply(this,arguments);try{if(on(X)){squad(X).forEach(p=>{p.sq=0;passa(X,p,7)})}}catch(e){logE(e)}return r}}
 /* ---------- adversário: cansa, roda e chega desfalcado ---------- */
 LES356.rival=(X,O)=>{if(!on(X)||!O||!O.slots||O.r356)return;O.r356=1;const car=X.car,cur=car.desc==null?7:car.desc,m=(cur<=4?43:30)*[1.5,1,.9][car.dif||0],x=X.season&&X.season.cal?Math.min(1,X.season.step/X.season.cal.length*1.6):0,D=[];
  O.slots.forEach(z=>{if(!z.p)return;const g=z.pos==="GOL";z.p.sta=Math.round(100-Math.max(0,Math.min(45,(g?.3:1)*(m+(Math.random()*12-6))*(.35+.65*x))));
   if(D.length<3&&Math.random()<(g?.02:.05)*(.3+x)){const bi=(O.bench||[]).findIndex(b=>b&&SECTOR[b.pos[0]]===SECTOR[z.pos]&&(b.pos[0]==="GOL")===g);if(bi>=0){D.push(z.p.name);const b=O.bench[bi];O.bench[bi]=null;z.p=b}}});
  (O.bench||[]).forEach(b=>{if(b)b.sta=100});O.f356=D};
 {const _p=prepJogo;prepJogo=function(){LES356.dia(S);const r=_p.apply(this,arguments);try{if(on(S)&&M&&M.opp){LES356.rival(S,M.opp);M.o0=prof(M.opp)}}catch(e){logE(e)}return r}}
 if(typeof STD!=="undefined"){const T={med:"Cada nível tira 1,4% do risco de lesão do elenco todo, e muitas lesões passam a durar menos jogos.",fis:"O time cansa 1,7% menos por nível durante o jogo e descansa melhor entre um jogo e outro: chega mais inteiro e se machuca menos."};for(const k in T){const o=STD[k];Object.defineProperty(STD,k,{configurable:true,enumerable:true,get:()=>on(S)?T[k]:o})}}
 /* ---------- treino ---------- */
 if(typeof trainFx==="function"){const _t=trainFx;trainFx=function(car){const x=_t.apply(this,arguments);if(!car||car.ol)return x;const i=iI(car);if(i===1)return x;const k=[.45,1,1.45][i];["ent","sta","fin","atk","def","nxt"].forEach(q=>{if(x[q]>0)x[q]*=k});return x}}
 LES356.evo=(X,p,played)=>{if(!on(X))return played?1:.35;const t=[.9,1,1.12][iI(X.car)],j=idade(p)<=21;return played?t*(j?1.15:1):j&&(X.res||[]).includes(p)?t*Math.min(.56,.36+.015*(st(X,"base")-1)):.35*t};
 /* ---------- base: garoto da casa vale o que já provou ---------- */
 const daBase=p=>!!(p&&p.log&&p.log[0]&&/sub-17|subiu da base/.test(p.log[0][1])),PROVA=25,provou=p=>Math.min(PROVA,(p.gp||0)+(p.gpE||0));
 LES356.daBase=daBase;LES356.cria=p=>{try{if(!p||!p.log||idade(p)>23||!daBase(p)||typeof S==="undefined"||!on(S))return 1;return .4+.6*provou(p)/PROVA}catch(e){return 1}};
 {const _g=carGrow;carGrow=function(X){try{if(on(X))(X.car.loans||[]).forEach(L=>{if(L.p)L.p.gpE=(L.p.gpE||0)+(L.tit?25:12)})}catch(e){}return _g.apply(this,arguments)}}
 if(typeof lofMake==="function"){const _l=lofMake;lofMake=function(X,p){const o=_l.apply(this,arguments);if(o&&on(X)&&X.car.semOp)o.opt=0;return o}}
 if(typeof fichaH==="function"){const _f2=fichaH;fichaH=function(p){let h=_f2.apply(this,arguments);try{if(!on(S)||!squad(S).includes(p))return h;
   if(daBase(p)&&idade(p)<=23&&provou(p)<PROVA)h=h.replace('<div class="kv"><b>Potencial:</b>',`<div class="kv"><b>Cria da base:</b> ${provou(p)} de ${PROVA} jogos pra valer o preço cheio. Hoje o mercado paga ${Math.round(LES356.cria(p)*100)}%. Jogo no time ou emprestado conta.</div><div class="kv"><b>Potencial:</b>`);
   if(idade(p)<=21&&(S.res||[]).includes(p))h=h.replace(/<div class="kv"><b>Evolução:<\/b>/,'<div class="kv">Fora da lista, ele joga no sub-20 e evolui devagar. No time principal evolui bem mais rápido.</div><div class="kv"><b>Evolução:</b>');
   if(idade(p)<=23&&h.includes('data-act="loan"')){const i=h.indexOf('<button class="btn alt" data-act="loan"');h=h.slice(0,i)+`<button class="chip" data-act="r6Op" aria-pressed="${!!S.car.semOp}" style="margin-top:10px">Propostas de empréstimo: ${S.car.semOp?"só sem opção de compra":"com ou sem opção de compra"}</button>`+h.slice(i)}}catch(e){logE(e)}return h}}
 const pl9=L=>L.length<=2?L.join(" e "):L.slice(0,2).join(", ")+" e mais "+(L.length-2),nm=p=>p.short||p.name;
 const verm=X=>X.slots.filter(z=>z.p&&!(z.p.unav>0)&&LES356.risco(z.p,X).n===2).map(z=>z.p);LES356.verm=verm;
 let AV=null;
 const IT={l:["Leve","Descansa: o time recupera mais rápido e o risco de lesão cai. O treino rende menos da metade."],n:["Normal","O equilíbrio de sempre."],f:["Forte","O treino rende 45% mais e os jogadores evoluem mais. Recupera mais devagar e o risco de lesão sobe 35%."]};
 if(typeof trainH==="function"){const _h=trainH;trainH=function(){const h=_h.apply(this,arguments);if(!on(S))return h;const c=inten(S.car),V=verm(S);
  const b=`<div class="lb" style="margin-top:12px">Intensidade</div><div class="r6I" role="group" aria-label="Intensidade do treino">${["l","n","f"].map(k=>`<button class="chip${c===k?" on":""}" data-act="triS" data-v="${k}" aria-pressed="${c===k}">${IT[k][0]}</button>`).join("")}</div><p class="small" style="margin:8px 0 0">${IT[c][1]}</p>${AV==="f"?`<div class="r6A"><p><b>${V.length===1?esc(nm(V[0]))+" está":V.length+" titulares estão"} no vermelho.</b> Treino forte agora aumenta a chance de perder ${V.length===1?"ele":"alguém"}.</p><div class="e5B"><button class="btn alt" data-act="triS" data-v="ff">Forte mesmo assim</button><button class="btn alt" data-act="triS" data-v="${c}">Deixar como está</button></div></div>`:""}`;
  const m=h.match(/<div class="trGC">[\s\S]*?<\/div>/),i=m?h.indexOf(m[0])+m[0].length:h.lastIndexOf("</div>");return h.slice(0,i)+b+h.slice(i)}}
 if(typeof dlgTrain==="function"){const _d=dlgTrain;dlgTrain=function(X){const r=_d.apply(this,arguments);try{if(on(X)){const L=X.slots.filter(z=>z.p).map(z=>LES356.risco(z.p,X).n);X.car.tri=L.filter(n=>n===2).length>=2||L.filter(n=>n).length>=5?"l":"n"}}catch(e){}return r}}
 /* ---------- avisos ---------- */
 const SG=["baixo","médio","alto"];
 LES356.linha=p=>{const r=LES356.risco(p);return `<b class="r6T r${r.n}">Risco de lesão ${SG[r.n]}</b>${r.pq.length&&r.n?": "+esc(r.pq.slice(0,2).join(" e "))+".":r.n?".":": está descansado."}`};
 const meu=p=>on(S)&&squad(S).includes(p);
 if(typeof infoH==="function"){const _i=infoH;infoH=function(p){const h=_i.apply(this,arguments);try{if(meu(p)&&scr!=="match"&&!(p.unav>0))return h.replace('<div class="lb" style="margin-top:8px">',`<p class="small r6L">${LES356.linha(p)}</p><div class="lb" style="margin-top:8px">`)}catch(e){}return h}}
 if(typeof fichaH==="function"){const _f=fichaH;fichaH=function(p){const h=_f.apply(this,arguments);try{if(meu(p)&&!(p.unav>0))return h.replace('<div class="kv"><b>Potencial:</b>',`<div class="kv">${LES356.linha(p)} Fôlego ${Math.round(p.sta==null?100:p.sta)}%.</div><div class="kv"><b>Potencial:</b>`)}catch(e){}return h}}
 {const _n=nvNeeds;nvNeeds=function(X){LES356.dia(X);const L=_n.apply(this,arguments);try{if(on(X)){const V=verm(X);if(V.length)L.push({t:V.length===1?nm(V[0])+" com risco alto de lesão":V.length+" titulares com risco alto de lesão",sub:V.length===1?LES356.risco(V[0]).pq.slice(0,2).join(", "):pl9(V.map(nm))+". Vale dar folga",v:"elenco",tone:"y"})}}catch(e){logE(e)}return L}}
 {const _h=V.hub;V.hub=function(){LES356.dia(S);return _h.apply(this,arguments)}}
 /* antes de começar: quem está no vermelho */
 function avisoH(){const V=verm(S);if(!V.length)return "";
  return `<div class="r6M" role="dialog" aria-modal="true"><div class="card"><h3>${V.length===1?"Um titular no vermelho":V.length+" titulares no vermelho"}</h3>${V.slice(0,5).map(p=>`<p class="small"><b>${esc(nm(p))}</b>: ${esc(LES356.risco(p).pq.slice(0,2).join(" e ")||"cansaço")}. Fôlego ${Math.round(p.sta)}%.</p>`).join("")}<div class="e5B"><button class="btn alt" data-act="r6Poupa">Poupar ${V.length===1?"ele":"os "+V.length}</button><button class="btn alt" data-act="r6Vai">Jogar assim</button></div><button class="chip" data-act="r6X">Voltar e mexer no time</button></div></div>`}
 if(V.pre){const _p=V.pre;V.pre=function(){let h=_p.apply(this,arguments);try{if(!on(S)||!M||M.tick)return h;const D=(M.opp&&M.opp.f356)||[];
   if(D.length&&ptab==="adv"){const t=`<p class="small r6D"><b>Fora do time deles hoje:</b> ${esc(D.join(", "))}.</p>`;const i=h.indexOf('data-act="ptab"'),j=i>=0?h.indexOf("</div>",i):-1;if(j>=0)h=h.slice(0,j+6)+t+h.slice(j+6)}
   if(M.ms6&&M.av6!==1){const i=h.indexOf('data-act="ptab"'),j=i>=0?h.indexOf("</div>",i):-1;if(j>=0)h=h.slice(0,j+6)+`<p class="small planst r6D">${esc(M.ms6)}</p>`+h.slice(j+6)}if(M.av6===1)h+=avisoH()}catch(e){logE(e)}return h}}
 function poupa(){const V=verm(S),T=[];V.forEach(p=>{const z=S.slots.find(x=>x.p===p),L=S.bench.concat(S.res||[]).filter(q=>q&&!(q.unav>0)&&canPlay(q,z.pos)&&LES356.risco(q).n<2).sort((a,b)=>ovrAt(b,z.pos)*(.72+.28*b.sta/100)-ovrAt(a,z.pos)*(.72+.28*a.sta/100))[0];if(!L)return;
   const bi=S.bench.indexOf(L);if(bi>=0)S.bench[bi]=p;else S.res[S.res.indexOf(L)]=p;z.p=L;T.push(nm(L)+" no lugar de "+nm(p))});
  S.auto={};saveBase(S);try{S.ent=entros(S);M.p0=prof(S);M.cur=null}catch(e){logE(e)}save();M.ms6=T.length?"Entram: "+T.join("; ")+".":"Ninguém descansado joga nessas posições.";return T.length}
 LES356.poupa=poupa;
 {const _c=clubAct;clubAct=function(a,v,b){
   if(a==="triS"&&on(S)){if(v==="f"&&verm(S).length&&inten(S.car)!=="f"){AV="f";render();return true}AV=null;S.car.tri=v==="ff"?"f":v;save();render();return true}
   if(a==="r6Op"&&on(S)){S.car.semOp=S.car.semOp?0:1;save();render();return true}
   if(a==="htab")AV=null;
   if(a==="j3Go"&&on(S)&&M&&!M.tick&&M.av6!==2&&verm(S).length){M.av6=1;M.avG="j3Go";render();return true}
   if(a==="r6Poupa"){M.av6=poupa()?0:2;render();return true}
   if(a==="r6X"){M.av6=0;ptab="time";render();return true}
   if(a==="r6Vai"){M.av6=2;const g=M.avG;if(g==="j3Go")return clubAct("j3Go","",b);render();LES356.kick();return true}
   return _c.apply(this,arguments)}}
 /* o "Começar o jogo" não passa pelo clubAct: segura no kick */
 LES356.segura=()=>{if(!on(S)||!M||M.tick||M.av6===2||!verm(S).length)return false;M.av6=1;M.avG="kick";render();return true};
 LES356.kick=()=>{let e=null;try{e=document.querySelector('#app [data-act="kick"]')}catch(x){}if(e&&e.click){e.click();return}sfxWhistle(1);M.manualPens=true;saveBase(S);S.ent=entros(S);S.form0=S.form;M.p0=prof(S);M.o0=prof(M.opp);M.cur=null;go("match");loop()};
 if(typeof document!=="undefined"&&document.head&&document.createElement){
  /* sinal nas peças: cor e forma (círculo, triângulo, quadrado), pra quem não enxerga a cor */
  const marca=(e,p)=>{if(!p||p.unav>0||e.querySelector(".r6S"))return;const r=LES356.risco(p),i=document.createElement("i");i.className="r6S r"+r.n;i.setAttribute("role","img");i.setAttribute("aria-label","Risco de lesão "+SG[r.n]);i.title="Risco de lesão "+SG[r.n]+(r.pq.length?": "+r.pq.slice(0,2).join(", "):"");(e.querySelector(".dot,.pkn")||e).appendChild(i)};
  const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(on(S)&&(scr==="pre"||scr==="hub")){const A=document.getElementById("app");if(!A)return r;
    A.querySelectorAll('.board [data-act="slot"],.board [data-act="subOut"]').forEach(e=>{const z=S.slots[+e.dataset.i];z&&marca(e,z.p)});
    A.querySelectorAll('.bench [data-act="bench"],.bench [data-act="subIn"]').forEach(e=>marca(e,S.bench[+e.dataset.i]));
    A.querySelectorAll('.pkr[data-act="rSel"],.pkr[data-act="fmPl"]').forEach(e=>marca(e,squad(S).find(p=>p.id===+e.dataset.id)));
    const b=A.querySelector(".board + .bench");if(b&&!A.querySelector(".r6Lg")){const q=document.createElement("p");q.className="small muted r6Lg";q.innerHTML='Risco de lesão: <i class="r6S r0"></i> baixo <i class="r6S r1"></i> médio <i class="r6S r2"></i> alto. Toque no jogador pra ver o motivo.';b.after(q)}}}catch(e){logE(e)}return r};
  const s=document.createElement("style");s.textContent=`
 .r6S{display:inline-block;width:11px;height:11px;border-radius:50%;background:#3FCF7F;border:2px solid #0B0E13;box-sizing:content-box;flex:none;font-size:0}
 .r6S.r1{border-radius:0;background:#F2B92E;clip-path:polygon(50% 0,100% 100%,0 100%);border:0;width:15px;height:14px}.r6S.r2{border-radius:3px;background:#FF5A4E}
 .mag .dot,.pkr .pkn{position:relative}.mag .dot .r6S,.pkr .pkn .r6S{position:absolute;left:-7px;top:-5px}.mag .dot .r6S.r0,.pkr .pkn .r6S.r0{width:7px;height:7px;left:-4px;top:-2px}
 .r6Lg .r6S{vertical-align:-1px;margin:0 2px 0 6px}.r6L{margin:8px 0 0}.r6T.r1{color:#F2B92E}.r6T.r2{color:#FF7A6E}.r6T.r0{color:#57D993}
 .r6I{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:6px}.r6I .chip{min-height:46px;justify-content:center}#app .r6I .chip.on{background:#2C3845!important;border-color:#2EE6C4!important;color:#E9EEF3!important;box-shadow:inset 0 0 0 1px #2EE6C4}
 .r6A{margin-top:10px;padding:12px;border-radius:12px;background:rgba(255,90,78,.12);border:1px solid rgba(255,90,78,.5)}.r6A p{margin:0 0 4px;font-size:.94rem;line-height:1.4}
 .r6M{position:fixed;inset:0;z-index:150;background:rgba(4,5,7,.78);display:flex;align-items:flex-end;justify-content:center;padding:16px 14px calc(env(safe-area-inset-bottom,0px) + 18px)}.r6M .card{width:100%;max-width:460px;margin:0!important;max-height:86vh;overflow:auto}.r6M p{margin:0 0 8px;line-height:1.4}.r6M>.card>.chip{width:100%;justify-content:center;margin-top:8px;min-height:44px}
 .r6D{margin:10px 2px 0}#app .r6A .btn,.r6M .btn,.e5B .btn{box-sizing:border-box;min-width:0;white-space:normal}#app select{max-width:100%;min-width:0;box-sizing:border-box}`;document.head.appendChild(s)}
})();
