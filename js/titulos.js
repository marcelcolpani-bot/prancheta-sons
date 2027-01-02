/* Títulos (28/dez, versão 336). Pedido do Marcel e do Silvinho: o jogo avisa quando o próximo jogo pode dar o título,
   comemora NA HORA (no apito, ou assim que a rodada fecha) com a taça daquela competição, e lembra que já é campeão nas rodadas que sobram.
   Regra: título de liga só é anunciado quando é matemático. Nada aqui muda resultado de jogo nem usa Math.random. */
var TIT={on:false};
(function(){
 const e0=typeof esc==="function"?esc:x=>x,rot=n=>n+(n===1?" rodada":" rodadas"),pts=n=>n+(n===1?" ponto":" pontos");
 const real=typeof document!=="undefined"&&!!document.body&&typeof document.body.appendChild==="function"&&typeof requestAnimationFrame==="function"&&typeof document.querySelector==="function";
 const ol=S=>!!(S&&S.car&&S.car.ol),UP=()=>typeof UPN==="number"?UPN:3;
 /* ---------- qual taça é de qual competição ---------- */
 const NT={cont:"natc",wm:"natm",ln:"natl",cc:"natcc"};
 const COP=[[/campe[õo]es continentais/i,"natcc"],[/liga das sele/i,"natl"],[/continental de sele/i,"natc"],[/mundial das na|mundial de sele|copa do mundo/i,"natm"],[/prata|copa austral|danúbio|oásis/i,"pra"],[/novo mundo|velho mundo|copa oriente/i,"cont"],[/supermundial/i,"smund"],[/mundial/i,"mund"],[/taça das divis/i,"otd"],[/supercopa do pa/i,"osup"],[/copa do pa/i,"opais"],[/supercopa/i,"sup"],[/estadual/i,"est"],[/copa nacional/i,"nac"],[/copa elite|copa continental|continental/i,"cont"],[/pré-temporada|pre-temporada/i,"pre"],[/copa rápida/i,"copa"]];
 const nivel=n=>{const q=String(n).split(",")[0].trim(),L=[];try{L.push(DIVN)}catch(e){}try{L.push(DN3)}catch(e){}try{for(const k in CT)L.push(CT[k].dn||[])}catch(e){}for(const a of L){const i=(a||[]).indexOf(q);if(i>=0)return Math.min(3,i)}return 0};
 TIT.taca=n=>{try{const q=String(n).split(",")[0].trim();if(DIVN.includes(q)||Object.values(CT).some(c=>(c.dn||[]).includes(q)))return "liga"+nivel(n)}catch(e){}for(const[r,k]of COP)if(r.test(n))return k;try{if(Object.values(NACN).includes(n)||n===KN.nac[0])return "nac"}catch(e){}return "liga"+nivel(n)};
 const KT={est:"est",nac:"nac",sup:"sup",pra:"pra",cont:"cont",mund:"mund",smund:"smund",opais:"opais",osup:"osup",otd:"otd"};
 TIT.src=k=>"img/tacas/"+k+".webp";
 TIT.img=(k,c)=>`<img class="ttI${c?" "+c:""}" src="${TIT.src(k)}" alt="" decoding="async">`;
 const ligaNm=S=>{try{return S.car?DIVN[S.car.div]:"Liga"}catch(e){return "Liga"}};
 const ligaTt=S=>({k:"liga"+Math.min(3,S.car?S.car.div:0),n:ligaNm(S)});
 const copaTt=(S,t)=>t==="copa"?{k:"nac",n:"Copa"}:{k:KT[t]||"nac",n:(KN[t]&&KN[t][0])||"Copa"};
 /* ---------- a conta do título ---------- */
 const resta=T=>T.cal.slice(T.step).filter(e=>e.type==="liga").length;
 const mundo=S=>S&&S.season&&S.season.tab&&S.season.cal&&(S.car||S.mode==="temp")?S.season:null;
 /* estado agora: já é campeão, já subiu */
 function garante(T,S){const rem=resta(T),me=T.tab[0],O=T.tab.slice(1);if(!O.length||me.pts==null)return{t:false,a:false,rem};
  if(!rem){const p=standing(T).findIndex(c=>c.me||c===me)+1;return{t:p===1,a:!!(S.car&&!ol(S)&&S.car.div>0&&p<=UP()),rem}}
  const ac=O.filter(r=>r.pts+3*rem>=me.pts).length;return{t:ac===0,a:!!(S.car&&!ol(S)&&S.car.div>0&&ac<UP()),rem}}
 TIT.garante=garante;
 /* e se hoje fizer g pontos (3, 1 ou 0)? conta o pior caso dos outros jogos da rodada */
 function seFizer(T,ev,g){const me=T.tab[0],rem=resta(T),oi=eventOpp(T,ev),P=me.pts+g;return T.tab.map((r,i)=>i?{r,i,mx:r.pts+3*(rem-1)+(i===oi?(g===3?0:g===1?1:3):3),mn:r.pts+3*(rem-1)}:null).filter(Boolean).filter(x=>x.mx>=P)}
 const antec=n=>n>0?"com "+rot(n)+" de antecedência":"na última rodada";
 const ehFinal=(T,ev)=>ev&&(ev.type==="copa"?ev.phase==="ko"&&ev.stage===3:!!(KN[ev.type]&&T.ko&&T.ko[ev.type]&&ev.stage===KN[ev.type][1].length-1&&!(typeof isGrp==="function"&&isGrp(T,ev))));
 /* aviso do que está em jogo. Devolve {k,h,b,s} ou null */
 TIT.aviso=function(S){const T=mundo(S);if(!T)return null;const ev=T.cal[T.step];if(!ev)return null;
  if(ehFinal(T,ev)){const c=copaTt(S,ev.type);return{k:c.k,h:"É a final",b:"Vale a taça",s:c.n+(ev.leg===1?", jogo de ida":ev.leg===2?", jogo de volta: hoje sai o campeão":": quem ganhar leva")}}
  const G=garante(T,S),L=ligaTt(S);if(!G.rem)return null;
  if(G.t)return{k:L.k,h:"Título garantido",b:"Você já é o campeão",s:L.n+": falta"+(G.rem>1?"m":"")+" "+rot(G.rem)+" e ninguém alcança mais"};
  const me=T.tab[0],st=standing(T),pos=st.findIndex(c=>c.me||c===me)+1,liga=ev.type==="liga";
  if(liga){const V=seFizer(T,ev,3),E=seFizer(T,ev,1);
   if(!V.length)return{k:L.k,q:1,h:"Pode ser hoje",b:"Ganhou, é campeão",s:L.n+" "+antec(G.rem-1)+(E.length?"":". O empate também serve")};
   if(V.length===1){const x=V[0],P=me.pts+3,n=e0(x.r.name);
    if(P>x.mn+1)return{k:L.k,q:1,h:"Pode ser hoje",b:"Ganhe e torça contra o "+n,s:"Se o "+n+" não ganhar, o título da "+L.n+" sai hoje, "+antec(G.rem-1)};
    if(P>x.mn)return{k:L.k,q:1,h:"Pode ser hoje",b:"Ganhe e torça contra o "+n,s:"Se o "+n+" perder, o título da "+L.n+" sai hoje, "+antec(G.rem-1)}}
   if(G.rem===1&&V.every(x=>x.mx<=me.pts+3)){const x=V[0].r,sg=r=>{const d=(r.gf||0)-(r.ga||0);return(d>0?"+":"")+d};return{k:L.k,q:1,h:"Última rodada",b:"O título sai hoje",s:"Ganhar deixa você, no pior caso, empatado em pontos com o "+e0(x.name)+". Aí decide o saldo: você "+sg(me)+", eles "+sg(x)}}
   if(G.rem===1&&pos<=4&&me.pts+3>=st[0].pts&&pos>1)return{k:L.k,q:1,h:"Última rodada",b:"Ainda dá título",s:"Ganhe e torça contra o líder, "+e0(st[0].name)+", que tem "+pts(st[0].pts)+" contra "+me.pts+" seus"};
   if(S.car&&!ol(S)&&S.car.div>0&&!G.a&&V.length<UP()){let n="";try{n=DIVN[S.car.div-1]}catch(e){}return{k:"acesso",q:1,h:"Pode ser hoje",b:"Ganhou, subiu",s:"Vitória garante a vaga na "+n+" "+antec(G.rem-1)+(E.length<UP()?". O empate também serve":"")}}}
  if(pos===1&&G.rem<=10){const o=st.slice(1).reduce((a,r)=>r.pts>a.pts?r:a,st[1]),f=o.pts+3*G.rem-me.pts+1;return{k:L.k,h:"Reta final",b:"Faltam "+pts(f)+" pro título",s:"Líder da "+L.n+" com "+pts(me.pts-o.pts)+" na frente do "+e0(o.name)+". Cada ponto que eles perdem também conta"}}
  if(pos>1&&pos<=4&&G.rem<=6&&st[0].pts-me.pts<=2*G.rem){const d=st[0].pts-me.pts;return{k:L.k,h:"Reta final",b:"Ainda dá título",s:(d?pts(d)+" atrás do líder, ":"Empatado em pontos com o líder, ")+e0(st[0].name)+". Falta"+(G.rem>1?"m ":" ")+rot(G.rem)}}
  return null};
 const placarTx=m=>{const o=(m.opp&&m.opp.name)||"";let t=m.gf+" x "+m.ga+" no "+o;try{if(typeof ARTIGOS!=="undefined")t=ARTIGOS.corrige(t,o)}catch(e){}return t+(m.pens?", "+m.pens+" nos pênaltis":"")};
 /* este jogo, com este placar, dá taça? devolve {k,n,...} ou null. fim=true exige jogo encerrado */
 TIT.apito=function(fim){try{if(typeof M==="undefined"||!M||typeof S==="undefined"||!S||M.pensPending)return null;if(fim&&!M.done)return null;
  const w=fim?M.win===true:M.gf>M.ga,pl0=placarTx(M);
  if(S.mode==="copa")return w&&!M.league&&S.stage===3?{k:"copa",n:"Copa rápida",p:pl0}:null;
  if(S.mode==="nat"&&S.nat){const nt=S.nat;if(nt.fd)return null;
   if(nt.gb){if(!fim||!w||typeof gbRes!=="function"||!/^Campe/.test(gbRes()))return null;const t=nt.gb.t;return{k:KT[t]||"nac",n:(KN[t]&&KN[t][0])||nt.t,p:pl0,clube:nt.gb.n}}
   return w&&nt.opps&&nt.stage===nt.opps.length-1?{k:NT[nt.k]||TIT.taca(nt.t),n:nt.t,p:pl0,nat:1}:null}
  const T=mundo(S);if(!T)return null;const ev=T.cal[T.step];if(!ev)return null;
  if(ehFinal(T,ev)){if(ev.leg===1)return null;if(!fim&&ev.leg===2)return null;return w?Object.assign(copaTt(S,ev.type),{p:pl0}):null}
  if(ev.type!=="liga")return null;const G=garante(T,S);if(G.t)return null;const g=M.gf>M.ga?3:M.gf<M.ga?0:1;
  if(!seFizer(T,ev,g).length)return Object.assign(ligaTt(S),{ant:G.rem-1,liga:1,p:pl0,pt:T.tab[0].pts+g,g});return null}catch(e){logE(e);return null}};
 /* ---------- fila de comemorações, guardada no save ---------- */
 let FEITO=null;
 const poe=(S,x)=>{if(FEITO&&FEITO===x.k){FEITO=null;return}(S.tq=S.tq||[]).push(x)};
 if(typeof seasonApply==="function"){const _sa=seasonApply;seasonApply=function(T,X,Mx){let a=null,ev=null,K=null,k0=false;const meu=X&&T&&T===X.season&&mundo(X);
  try{if(meu){ev=T.cal[T.step];a=garante(T,X);K=ev&&(ev.type==="copa"?T.cup:T.ko&&T.ko[ev.type]);k0=!!(K&&K.won)}}catch(e){a=null}
  const r=_sa.apply(this,arguments);
  try{if(meu&&a&&ev){const pl0=Mx?placarTx(Mx):"";
   if(ev.type==="liga"){const b=garante(T,X),me=T.tab[0];
    if(b.t&&!a.t)poe(X,Object.assign(ligaTt(X),{liga:1,ant:b.rem,pt:me.pts,sobe:b.a}));
    else if(b.a&&!a.a&&!b.t)poe(X,{k:"acesso",n:DIVN[X.car.div-1],ant:b.rem,pt:me.pts,acesso:1})}
   else if(K){const won=!!(K.won||(ev.type==="copa"&&T.cup.champ===0));if(won&&!k0)poe(X,Object.assign(copaTt(X,ev.type),{p:pl0}))}
   FEITO=null}}catch(e){logE(e)}return r}}
 if(typeof natFinish==="function"){const _nf=natFinish;natFinish=function(X,N){const r=_nf.apply(this,arguments);try{const h=X.car.nat&&X.car.nat.hist,z=h&&h[h.length-1];if(r&&r.won&&z&&z.won)poe(X,{k:NT[N.nat.k]||TIT.taca(z.t),n:z.t,nat:1})}catch(e){logE(e)}FEITO=null;return r}}
 const ano=()=>{try{return S&&S.car?S.car.year:0}catch(e){return 0}};
 const camp=(S,x)=>{try{if(!x.liga&&!x.acesso)return"";const T=S.season,m=T.tab[0],w=m.w!=null?m.w:m.v,d=m.d!=null?m.d:m.e,l=m.l;const g=x.g,n=(v,a,b)=>v+" "+(v===1?a:b);return w+d+l>0?n(w+(g===3),"vitória","vitórias")+", "+n(d+(g===1),"empate","empates")+", "+n(l+(g===0),"derrota","derrotas"):""}catch(e){return""}};
 /* tem comemoração esperando? (as outras cenas do jogo aguardam a vez) */
 TIT.espera=()=>{try{if(TIT.on)return true;if(typeof S==="undefined"||!S)return false;if(["hub","cfim","fim"].includes(scr)&&S.tq&&S.tq.length)return true;return scr==="sumula"&&M&&!M.__tt&&!!TIT.apito(true)}catch(e){return false}};
 /* ---------- a cerimônia ---------- */
 const rm=()=>{try{return typeof rmOn==="function"&&rmOn()}catch(e){return false}};
 const letras=(w)=>{const L=typeof LMARCA!=="undefined"&&LMARCA[w];if(!L)return `<b class="ttLt">${w==="ACESSO"?"SUBIU!":"CAMPEÃO"}</b>`;return `<svg class="ttLm" viewBox="-4 -34 ${L.w+8} 142" role="img" aria-label="${w==="ACESSO"?"Acesso":"Campeão"}">${L.l.map((d,i)=>`<g style="--i:${i}"><path fill-rule="evenodd" d="${d}"/></g>`).join("")}</svg>`};
 const nota=(t,f,d,g,w)=>{try{if(sndOn&&ac())hit(AC.currentTime+t,{w:w||"triangle",f,d,g})}catch(e){}};
 function sons(ms){/* silêncio, subida e o acorde na hora em que a taça assenta */
  try{if(typeof crowdSet==="function")crowdSet(.02,.25)}catch(e){}
  setTimeout(()=>{nota(0,65,1.5,.22,"sine");nota(.5,98,1.1,.14,"sine");try{crowdSet(.18,1.3)}catch(e){}},ms.t);
  setTimeout(()=>{nota(0,55,.6,.4,"sine");[262,330,392,523,659,784].forEach((f,i)=>nota(i*.035,f,1.9,.075));[523,659,784,1047].forEach((f,i)=>nota(.45+i*.12,f,1.1,.06));try{crowdSet(.95,.12);setTimeout(()=>crowdSet(.3,2.5),3200);setTimeout(()=>crowdSet(0,1.6),7000)}catch(e){}try{navigator.vibrate&&navigator.vibrate([18,50,90])}catch(e){}},ms.a)}
 /* papel picado contínuo na cena, com sorteio próprio */
 function papel(cv,cs,vivo){const g=cv.getContext("2d");if(!g)return;const D=Math.min(2,window.devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;cv.width=W*D;cv.height=H*D;g.scale(D,D);let s=77123;const R=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296};
  const lv=typeof PV!=="undefined"&&PV.leve&&PV.leve(),N=lv?46:120,novo=(b)=>({x:b?W*(.5+(R()-.5)*.2):R()*W,y:b?H*.5:-20-R()*H*.5,vx:b?(R()-.5)*15:(R()-.5)*1.4,vy:b?-7-R()*13:1+R()*1.6,r:R()*6.3,v:(R()-.5)*.24,w:5+R()*6,h:7+R()*8,c:cs[(R()*cs.length)|0],p:R()*6.3});
  const P=Array.from({length:N},(_,i)=>novo(i<N*.62));let u=0;const st=t=>{if(!vivo())return;const k=u?Math.min(2.4,(t-u)/16.7):1;u=t;g.clearRect(0,0,W,H);for(const p of P){p.vy=Math.min(p.vy+.17*k,2.1+p.w*.12);p.vx*=Math.pow(.972,k);p.x+=(p.vx+Math.sin(t/620+p.p)*.55)*k;p.y+=p.vy*k;p.r+=p.v*k;if(p.y>H+20)Object.assign(p,novo(false),{y:-20});g.save();g.translate(p.x,p.y);g.rotate(p.r);const f=Math.cos(t/210+p.p);g.globalAlpha=.55+.45*Math.abs(f);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2*Math.abs(f),p.w,p.h*Math.abs(f)+1);g.restore()}requestAnimationFrame(st)};requestAnimationFrame(st)}
 /* taça girando: folha 6x6 com 36 quadros. Sem a folha, fica a imagem parada */
 const folha={};TIT.folha=k=>folha[k]||(folha[k]=new Promise(ok=>{if(k==="acesso"){ok(null);return}const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src="img/tacas/giro/"+k+".webp"}));
 const quadro=(cv,im,f)=>{const g=cv.getContext("2d"),z=im.naturalWidth/6,n=((Math.round(f)%36)+36)%36;g.clearRect(0,0,cv.width,cv.height);g.drawImage(im,(n%6)*z,((n/6)|0)*z,z,z,0,0,cv.width,cv.height)};
 TIT.quadro=quadro;
 const brasao=n=>{try{return escH(n,150)}catch(e){return""}};
 function css(){if(document.getElementById("titCss"))return;const s=document.createElement("style");s.id="titCss";s.textContent=CSS;document.head.appendChild(s)}
 TIT.festa=function(x,done,placar){
  if(!real){done&&done();return}css();TIT.on=true;
  const par=rm(),clube=x.clube||(x.nat?"":(S&&S.car&&S.car.me)||""),C=(()=>{if(x.nat)return["#F4C81E","#1F8F4E"];try{return clube?PV.cores(clube):["#2EE6C4","#E9EEF3"]}catch(e){return["#2EE6C4","#E9EEF3"]}})();
  const h=new Date().getHours(),luz=x.liga||x.acesso?"sol":"noite",ini=placar&&!par?1500:0,ms={t:ini+250,a:ini+1950};
  const el=document.createElement("div");el.className="ttF "+luz+(par?" par":"")+(x.acesso?" ac":"");el.setAttribute("role","dialog");el.setAttribute("aria-label",(x.acesso?"Acesso: ":"Campeão: ")+x.n);
  el.style.setProperty("--c1",C[0]);el.style.setProperty("--c2",C[1]);el.style.setProperty("--t0",ini+"ms");
  const T=S&&S.season,L1=x.acesso?(clube?e0(clube):"Seu time"):x.nat?"Com a Seleção":clube?e0(clube):"Seu time";
  const quando=x.liga||x.acesso?(x.ant>0?"com "+rot(x.ant)+" de antecedência":"na última rodada"):x.p?"final: "+e0(x.p):"",cp=camp(S,x),inf=[x.pt!=null?pts(x.pt)+(cp?": "+cp:""):"",x.sobe?"E o time sobe de divisão":""].filter(Boolean);
  el.innerHTML=`<img class="ttBz" src="img/festa/${luz}.webp" alt=""><div class="ttBg"><img src="img/festa/${luz}.webp" alt=""><i class="ttCm"></i></div><i class="ttEs"></i><i class="ttFa"></i>
   ${placar?`<div class="ttPl"><p>Fim de jogo</p><div class="ttSb"></div></div>`:""}
   <canvas class="ttPp"></canvas>
   <div class="ttCt"><p class="ttSu">${L1}</p>${letras(x.acesso?"ACESSO":"CAMPEAO")}<p class="ttNo">${x.acesso?"Vaga na "+e0(x.n)+" garantida":e0(x.n)}</p>${quando?`<p class="ttQd">${quando}</p>`:""}</div>
   <div class="ttTa"><i class="ttHa"></i><div class="ttSl">${x.acesso?`<div class="ttBr">${brasao(clube)}</div>`:`<img src="${TIT.src(x.k)}" alt=""><canvas width="380" height="380"></canvas>`}</div></div>
   <div class="ttPe">${inf.length?`<p class="ttIn">${inf.join("<br>")}</p>`:""}${typeof PREM!=="undefined"?PREM.festa(x):""}<button type="button" class="btn">${x.acesso?"Comemorar":"Guardar a taça"}</button></div>`;
  if(placar){const sb=document.querySelector("#app .sb, #app .sb2");if(sb){const c=sb.cloneNode(true);c.querySelectorAll(".tl,.tline,[class*=prog],[class*=bar]").forEach(z=>z.remove());el.querySelector(".ttSb").appendChild(c)}else el.querySelector(".ttSb").innerHTML=`<b>${M.gf} x ${M.ga}</b>`}
  document.body.appendChild(el);const ov=document.documentElement.style.overflow;document.documentElement.style.overflow="hidden";
  let vivo=true,pronto=par,t0=0;const im=el.querySelector(".ttSl img"),cv=el.querySelector(".ttSl canvas");
  im&&im.addEventListener("error",()=>{im.src="img/tacas/liga0.webp"},{once:true});
  const fim=()=>{if(pronto)return;pronto=true;el.classList.add("ja")};
  const sai=()=>{if(!vivo)return;vivo=false;el.classList.add("out");try{crowdSet(0,.8)}catch(e){}document.documentElement.style.overflow=ov;setTimeout(()=>{el.remove();TIT.on=false;done&&done();try{pbCine.go&&pbCine.go()}catch(e){}},par?0:300)};
  el.addEventListener("click",ev=>{ev.stopPropagation();if(ev.target.closest("button")&&pronto){sai();return}if(!pronto)fim()});
  if(!par){el.classList.add("vai");sons(ms);
   setTimeout(()=>vivo&&papel(el.querySelector(".ttPp"),[C[0],C[1],"#E9C15A","#F4F1E4"],()=>vivo),ms.a);
   setTimeout(()=>{if(vivo)pronto=true},ms.a+1500);
   if(cv)TIT.folha(x.k).then(fo=>{if(!fo||!vivo){return}const D=1700,volta=36*3;let q=0;
    /* três voltas que freiam; termina exatamente no quadro da frente e troca pra imagem nítida */
    const st=t=>{if(!vivo)return;if(!t0)t0=t;const k=(t-t0-ms.t)/D;if(k<0){requestAnimationFrame(st);return}if(k>=1||el.classList.contains("ja")){cv.style.opacity=0;im.style.opacity=1;return}im.style.opacity=0;cv.style.opacity=1;const f=volta*(1-Math.pow(1-k,2.6))-volta;if(Math.round(f)!==q){q=Math.round(f);quadro(cv,fo,q)}requestAnimationFrame(st)};requestAnimationFrame(st)})}
  try{el.querySelector("button").focus({preventScroll:true})}catch(e){}};
 /* ---------- quando dispara ---------- */
 function olha(){try{if(!real||TIT.on||typeof S==="undefined"||!S)return;
  if(scr==="sumula"&&typeof M!=="undefined"&&M&&!M.__tt){const a=TIT.apito(true);if(a){M.__tt=1;FEITO=a.k;TIT.festa(a,null,true)}return}
  if(["hub","cfim","fim"].includes(scr)&&S.tq&&S.tq.length){const x=S.tq.shift();try{if(S.mode!=="temp"||scr!=="fim")save()}catch(e){}TIT.festa(x,()=>olha())}}catch(e){TIT.on=false;logE(e)}}
 /* placar parcial que vale taça: faixa embaixo do placar, durante o jogo */
 function faixa(){if(!real||scr!=="match"||!M||M.done)return;const v=document.querySelector("#app .ttAo");const a=M.tick||M.min>0?TIT.apito(false):null;if(!a){v&&v.remove();return}if(v)return;const sb=document.querySelector("#app .sb, #app .sb2");if(sb)sb.insertAdjacentHTML("afterend",`<div class="ttAo">${TIT.img(a.k)}<b>Com esse placar, você é campeão</b></div>`)}
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{faixa();poeCartao()}catch(e){logE(e)}olha();return r}}
 /* ---------- cartões ---------- */
 const cartao=(a,x)=>`<div class="card ttC${a.q&&!rm()?" q":""}${x||""}">${a.k==="acesso"?`<span class="ttUp" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l8 9h-5v9H9v-9H4z"/></svg></span>`:TIT.img(a.k)}<div><p class="ttH">${a.h}</p><b>${a.b}</b><span>${a.s}</span></div></div>`;
 /* o que está em jogo agora, pra tela atual. Entra pelo DOM: outras partes do jogo reorganizam o HTML do Início */
 TIT.cartao=function(){if(scr==="hub"&&S&&S.season&&(S.mode!=="carr"||htab==="jogo"))return TIT.aviso(S);
  if(scr!=="pre"||!M||M.tick)return null;
  if(S.mode==="copa")return !M.league&&S.stage===3?{k:"copa",h:"É a final",b:"Vale a taça",s:"Copa rápida: quem ganhar leva"}:null;
  if(S.mode==="nat"&&S.nat){const nt=S.nat;return !nt.fd&&!nt.gb&&nt.opps&&nt.stage===nt.opps.length-1?{k:NT[nt.k]||TIT.taca(nt.t),h:"É a final",b:"Vale a taça",s:e0(nt.t)+": quem ganhar leva"}:null}
  const a=TIT.aviso(S);return a&&(a.q||a.h==="É a final"||a.h==="Título garantido")?a:null};
 function poeCartao(){if(!real)return;if(scr==="cfim"){if(!document.querySelector("#app .ttAn")){const h=TIT.anoH(),c=h&&[...document.querySelectorAll("#app .card")].find(q=>!q.parentElement.closest(".card,details,.dock"));if(c)c.insertAdjacentHTML("beforebegin",h)}return}if(scr==="hub"&&S&&S.car&&htab==="tab")setTimeout(()=>{const q=document.querySelector("#app .banr>b");if(q&&!q.parentElement.querySelector(".ttI")){q.parentElement.style.position="relative";q.parentElement.insertAdjacentHTML("beforeend",TIT.img(TIT.taca(q.textContent)))}},0);const a=TIT.cartao();if(!a||document.querySelector("#app .ttC,#app .drwO"))return;const hr=document.querySelector("#app .v2Hero");if(hr){hr.insertAdjacentHTML("beforebegin",cartao(a));return}const c=[...document.querySelectorAll("#app .card")].find(x=>!x.closest(".dock")&&!x.parentElement.closest(".card,details"));if(c)c.insertAdjacentHTML(scr==="pre"?"afterend":"beforebegin",cartao(a))}
 const antes=(h,c)=>{const i=h.indexOf('<div class="card');return i>=0?h.slice(0,i)+c+h.slice(i):h+c};
 if(typeof V!=="undefined"){
  if(V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(S&&S.car&&htab==="tro")h=sala(h)}catch(e){logE(e)}return h}}
  /* fim do ano: as taças em primeiro lugar, sem repetir festa */
  const doAno=()=>{const car=S.car,e=car.end,y=e.y,L=[],hs=(car.hist||[]).find(x=>x.y===y)||{},add=(k,n)=>{if(!L.some(z=>z[0]===k))L.push([k,n])};
   if(e.pos===1)add("liga"+Math.min(3,hs.d!=null?hs.d:car.div),(()=>{try{return divNm(hs.k||car.pais||"BR",hs.d)}catch(z){return "Liga"}})());
   if(e.cup)add("nac",KN.nac?KN.nac[0]:"Copa Nacional");if(e.kc)add("cont",KN.cont[0]);if(e.km)add("mund",KN.mund?KN.mund[0]:"Mundial de Clubes");
   Object.keys(car.koW||{}).forEach(q=>{const[t,a]=q.split(":");if(+a===y&&KT[t])add(KT[t],KN[t]?KN[t][0]:t)});
   ((car.nat||{}).hist||[]).forEach(z=>{if(z.y===y&&z.won)add(TIT.taca(z.t),z.t)});return L};
  TIT.anoH=()=>{if(!(S&&S.car&&S.car.end))return"";const L=doAno();return L.length?`<div class="card ttAn"><p class="ttH">${L.length>1?"Taças do ano":"Taça do ano"}</p><div>${L.map(([k,n])=>`<figure>${TIT.img(k)}<figcaption>${e0(n)}</figcaption></figure>`).join("")}</div></div>`:""};
 }
 /* ---------- sala de troféus ---------- */
 function anos(k,n){const car=S.car,L=[];const nm=String(n);
  if(/^liga/.test(k))(car.hist||[]).forEach(h=>{try{if(h.pos===1){const a=divNm(h.k||"BR",h.d);if(nm===a||nm.indexOf(a+",")===0&&nm.indexOf(CT[h.k||"BR"].n)>0)L.push([h.y,h.club])}}catch(e){}});
  else if(/^nat/.test(k))((car.nat||{}).hist||[]).forEach(z=>{if(z.won&&TIT.taca(z.t)===k)L.push([z.y,"Seleção"])});
  else{const f={nac:"cup",cont:"kc",mund:"km"}[k],V0={};(car.hist||[]).forEach(h=>{if(f&&h[f]){V0[h.y]=1;L.push([h.y,h.club])}});Object.keys(car.koW||{}).forEach(q=>{const[t,a]=q.split(":");if(KT[t]===k&&!V0[a]){const h=(car.hist||[]).find(z=>z.y===+a);L.push([+a,h?h.club:car.me])}})}
  return L.sort((a,b)=>b[0]-a[0])}
 function sala(h){const i=h.indexOf('<div class="trG">');if(i<0)return h;const j=h.indexOf("</div></div>",i);if(j<0)return h;
  const L=[...h.slice(i,j+6).matchAll(/<div class="tr[^"]*">[\s\S]*?<b>(\d+)<\/b><small>([\s\S]*?)<\/small><\/div>/g)].map(m=>[m[2],+m[1]]);if(!L.length)return h;
  const car=S.car,kw=t=>Object.keys(car.koW||{}).filter(x=>x.split(":")[0]===t).length,nn=t=>((car.nat||{}).hist||[]).filter(x=>x.won&&x.t===t).length;
  if(h.includes("<h3>Mais conquistas</h3>")||!ol(S)){[["Campeonato Estadual",kw("est")],["Supercopa",kw("sup")],["Copa Continental Prata",kw("pra")],["Supermundial de Clubes",kw("smund")],["Copa dos Campeões Continentais",nn("Copa dos Campeões Continentais")],["Liga das Seleções",nn("Liga das Seleções")]].forEach(x=>{if(!L.some(z=>z[0]===x[0]))L.push(x)});
   h=h.replace(/<div class="card"><h3>Mais conquistas<\/h3>(?:<div class="kv">[\s\S]*?<\/div>)*<\/div>/,"")}
  ["opais","osup","otd"].forEach(t=>{if((ol(S)||kw(t))&&KN[t]&&!L.some(z=>z[0]===KN[t][0]))L.push([KN[t][0],kw(t)])});
  const O=["liga0","nac","cont","mund","smund","sup","est","pra","natm","natc","natcc","natl","opais","osup","otd","liga1","liga2","liga3"],R=L.map(([n,c])=>({n,c,k:TIT.taca(n.replace(/<[^>]+>/g,""))})).sort((a,b)=>(b.c>0)-(a.c>0)||O.indexOf(a.k)-O.indexOf(b.k));
  R.forEach(x=>{if(/^nat/.test(x.k))x.c=anos(x.k,x.n).length});R.sort((a,b)=>(b.c>0)-(a.c>0)||O.indexOf(a.k)-O.indexOf(b.k));const tot=R.reduce((a,x)=>a+x.c,0),tp=R.filter(x=>x.c),ult=tp.map(x=>({x,a:(anos(x.k,x.n)[0]||[0])[0]})).sort((a,b)=>b.a-a.a)[0];
  const g=`<div class="ttVi${ult?"":" vz"}"${ult?` data-tt="${ult.x.k}" data-tn="${ult.x.n}"`:""}>${ult?TIT.img(ult.x.k):""}<p>${ult?`<small>Última conquista</small><b>${ult.x.n}</b>`:`<b>O pedestal está esperando</b><small>A primeira taça da carreira vai aparecer aqui</small>`}</p></div>
  <div class="ttGr">${R.map(x=>`<button type="button" class="ttB${x.c?"":" off"}" data-tt="${x.k}" data-tn="${x.n}">${TIT.img(x.k).replace("<img","<img loading=\"lazy\"")}${x.c?`<b>${x.c}</b>`:""}<small>${x.n}</small></button>`).join("")}</div>`;
  const i2=h.indexOf('<div class="trG">'),j2=h.indexOf("</div></div>",i2);return h.slice(0,i2)+g+h.slice(j2+6)}
 /* taça na mão: gira com o dedo */
 TIT.ver=function(k,n){if(!real)return;css();const A=anos(k,n),el=document.createElement("div");el.className="ttV";el.setAttribute("role","dialog");el.setAttribute("aria-label",n);
  el.innerHTML=`<div class="ttVc"><div class="ttSl${A.length?"":" off"}"><img src="${TIT.src(k)}" alt=""><canvas width="380" height="380" style="opacity:0"></canvas></div><b>${e0(n)}</b>${A.length?`<div class="ttY">${A.map(a=>`<span>Ano ${a[0]}<small>${e0(a[1]||"")}</small></span>`).join("")}</div>`:`<p>Você ainda não ganhou esta.</p>`}<p class="ttDi"></p><button type="button" class="btn alt">Fechar</button></div>`;
  document.body.appendChild(el);const x=()=>el.remove();el.addEventListener("click",e=>{e.stopPropagation();if(e.target===el||e.target.closest("button"))x()});
  TIT.folha(k).then(fo=>{if(!fo||!el.isConnected)return;const im=el.querySelector("img"),cv=el.querySelector("canvas"),z=el.querySelector(".ttSl");el.querySelector(".ttDi").textContent="Arraste pra girar";let f=0,px=null,v=rm()?0:1.6,u=0,ro=0;
   const mostra=()=>{im.style.opacity=0;cv.style.opacity=1;quadro(cv,fo,f)};const st=t=>{if(!el.isConnected){ro=0;return}const d=u?Math.min(50,t-u)/16.7:1;u=t;if(px==null){f+=v*d;v*=Math.pow(.965,d);if(Math.abs(v)<.08){const a=Math.round(f/36)*36;f+=(a-f)*.12*d;if(Math.abs(a-f)<.3){f=a;ro=0;cv.style.opacity=0;im.style.opacity=1;return}}}mostra();requestAnimationFrame(st)};
   const vai=()=>{if(!ro){ro=1;u=0;requestAnimationFrame(st)}};z.style.touchAction="pan-y";z.addEventListener("pointerdown",e=>{px=e.clientX;v=0;try{z.setPointerCapture(e.pointerId)}catch(q){}vai()});z.addEventListener("pointermove",e=>{if(px==null)return;const d=(e.clientX-px)/7;px=e.clientX;f+=d;v=d});const so=()=>{px=null};z.addEventListener("pointerup",so);z.addEventListener("pointercancel",so);if(v)vai()})};
 if(real)document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("#app [data-tt]");if(b){e.stopPropagation();TIT.ver(b.dataset.tt,b.dataset.tn)}},true);
 const CSS=`
 .ttI{display:block;object-fit:contain}
 .ttC{display:flex;align-items:center;gap:12px;position:relative;overflow:hidden;border-color:rgba(233,193,90,.38)!important;background:linear-gradient(105deg,rgba(233,193,90,.16),rgba(20,27,36,0) 62%),var(--card)}
 .ttC{margin-bottom:12px!important}.ttC .ttI{width:74px;height:74px;flex:none;margin:-4px 0 -4px -4px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}
 .ttC div{min-width:0}.ttH{margin:0 0 2px!important;font-size:.74rem;font-weight:700;color:#E9C15A}
 .ttC b{display:block;font-size:1.12rem;line-height:1.18}.ttC span:not(.ttUp){display:block;margin-top:3px;font-size:.86rem;line-height:1.35;color:var(--muted)}
 .ttC.q::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 42%,rgba(255,240,200,.16) 50%,transparent 58%);transform:translateX(-100%);animation:ttSw 4.5s 1s ease-in-out infinite;pointer-events:none}
 @keyframes ttSw{0%{transform:translateX(-100%)}35%,100%{transform:translateX(100%)}}
 .ttUp{width:58px;height:58px;flex:none;display:grid;place-items:center;border-radius:14px;background:linear-gradient(180deg,#7ff5e0,#1fbfa3)}.ttUp svg{width:32px;fill:#0B0E13}
 .ttAo{display:flex;align-items:center;justify-content:center;gap:8px;margin:8px 0;padding:6px 12px;border-radius:12px;background:linear-gradient(90deg,rgba(233,193,90,.08),rgba(233,193,90,.24),rgba(233,193,90,.08));color:#F3DDA0}.ttAo .ttI{width:34px;height:34px}.ttAo b{font-size:.9rem}
 #app .banr>.ttI{position:absolute;right:14px;top:50%;width:92px;height:92px;margin-top:-46px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.6))}
 .ttAn{margin-bottom:12px!important}.ttAn>div{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 10px}.ttAn figure{margin:0;width:104px;text-align:center}.ttAn .ttI{width:104px;height:104px;filter:drop-shadow(0 10px 14px rgba(0,0,0,.55))}.ttAn figcaption{font-size:.82rem;font-weight:600;line-height:1.2;margin-top:2px}
 .ttVi{position:relative;height:270px;margin:0 -4px 12px;border-radius:14px;overflow:hidden;background:#0a0f15 url(img/festa/sala.webp) 50% 100%/cover;cursor:pointer}
 .ttVi::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 58%,rgba(8,12,17,.92));pointer-events:none}
 .ttVi .ttI{position:absolute;left:50%;bottom:62px;width:190px;height:190px;margin-left:-95px;filter:drop-shadow(0 12px 12px rgba(0,0,0,.6))}
 .ttVi p{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;z-index:1}.ttVi b,.ttVi small{display:block}.ttVi b{font-size:1.05rem}.ttVi small{font-size:.8rem;color:#c2ccd6}.ttVi.vz{height:210px;cursor:default}
 .ttGr{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 6px}
 .ttB{position:relative;appearance:none;border:0;background:none;color:inherit;font:inherit;padding:0 2px 2px;text-align:center;cursor:pointer;min-width:0}
 .ttB .ttI{width:100%;aspect-ratio:1;max-width:112px;margin:0 auto;filter:drop-shadow(0 9px 9px rgba(0,0,0,.55))}
 .ttB::before{content:"";position:absolute;left:4%;right:4%;top:calc(min(100%,112px) - 4px);height:0}
 .ttB small{display:block;padding-top:6px;border-top:2px solid rgba(46,230,196,.45);font-size:.78rem;font-weight:600;line-height:1.2;box-shadow:0 -6px 12px -8px rgba(46,230,196,.55)}
 .ttB b{position:absolute;right:6px;top:0;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#E9C15A;color:#1a1406;font-size:.86rem;line-height:24px}
 .ttB.off .ttI{filter:grayscale(1) brightness(.5) contrast(.8);opacity:.5}.ttB.off small{color:var(--muted);font-weight:500;border-top-color:rgba(142,154,167,.22);box-shadow:none}
 .ttB:active .ttI{transform:scale(.95)}.ttB:focus-visible{outline:2px solid #2EE6C4;outline-offset:3px;border-radius:8px}
 .ttV{position:fixed;inset:0;z-index:210;display:grid;place-items:center;padding:20px;background:radial-gradient(90% 60% at 50% 36%,#1b2c36,#070a0e 78%)}
 .ttVc{width:100%;max-width:380px;text-align:center}.ttVc>b{display:block;font-size:1.4rem;line-height:1.15;margin-top:6px}.ttVc p{margin:6px 0;color:#8E9AA7;font-size:.86rem}.ttVc .btn{margin-top:14px}
 .ttVc .ttSl{position:relative;width:min(82vw,46vh,340px);aspect-ratio:1;margin:0 auto;cursor:grab}.ttSl img,.ttSl canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}.ttSl.off{filter:brightness(.35) saturate(.4)}
 .ttY{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:10px;max-height:22vh;overflow:auto}.ttY span{padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.07);font-weight:700;font-size:.86rem}.ttY small{display:block;font-weight:500;color:#8E9AA7}
 .ttF{position:fixed;inset:0;z-index:220;overflow:hidden;background:#04070a;color:#fff;cursor:pointer;user-select:none;-webkit-user-select:none}
 .ttBg{position:absolute;left:50%;bottom:0;height:max(100%,150vw);aspect-ratio:2/3;transform:translateX(-50%);transform-origin:50% 100%;min-width:100%}
 .ttBg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 .ttCm{position:absolute;left:0;right:0;bottom:0;height:26.05%;background:var(--c1);mix-blend-mode:multiply;-webkit-mask:url(img/festa/camisa.webp) 0 100%/100% auto no-repeat;mask:url(img/festa/camisa.webp) 0 100%/100% auto no-repeat}
 .ttEs{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,8,12,.62),rgba(4,8,12,.06) 36%,transparent 60%,transparent 80%,rgba(4,7,10,.5) 90%,rgba(4,7,10,.96))}
 .ttFa{position:absolute;left:-30%;right:-30%;top:0;height:86%;transform-origin:50% 0;background:conic-gradient(from 180deg at 50% -6%,rgba(255,243,212,.9) 0,rgba(255,238,196,.42) 6deg,transparent 21deg,transparent 339deg,rgba(255,238,196,.42) 354deg,rgba(255,243,212,.9));-webkit-mask:linear-gradient(#000 20%,transparent 96%);mask:linear-gradient(#000 20%,transparent 96%);opacity:.45;mix-blend-mode:screen}
 .ttPl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 22px;z-index:4;opacity:0;pointer-events:none}.ttPl p{margin:0 0 12px;font-weight:700;opacity:.75}.ttSb{width:100%;max-width:420px}.ttSb>*{margin:0!important}.ttSb>b{display:block;text-align:center;font-size:3rem}
 .ttPp{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
 .ttCt{position:absolute;left:0;right:0;top:max(5.5%,calc(env(safe-area-inset-top,0px) + 14px));z-index:4;text-align:center;padding:0 16px}
 .ttSu{margin:0 0 2px;font-weight:700;font-size:clamp(.95rem,4.2vw,1.2rem);text-shadow:0 2px 8px rgba(0,0,0,.7)}
 .ttLm{display:block;width:min(92vw,560px,68vh);margin:0 auto;overflow:visible;filter:drop-shadow(0 5px 0 rgba(0,0,0,.28)) drop-shadow(0 10px 22px rgba(0,0,0,.55))}.ttLm path{fill:#fff}.ttLt{display:block;font-size:clamp(3rem,15vw,5.4rem);line-height:1}
 .ttNo{margin:8px 0 0;font-weight:800;font-size:clamp(1.25rem,6vw,1.9rem);line-height:1.1;color:#FFE3A0;text-shadow:0 2px 10px rgba(0,0,0,.75)}
 .ttTa{position:absolute;left:50%;top:27%;width:min(76vw,41vh,430px);aspect-ratio:1;transform:translateX(-50%);z-index:2}
 .ttSl{position:absolute;inset:0;transform-origin:50% 96%}.ttTa .ttSl{filter:drop-shadow(0 18px 20px rgba(0,0,0,.45))}.ttTa canvas{opacity:0}
 .ttHa{position:absolute;inset:-22%;background:radial-gradient(closest-side,rgba(255,240,196,.62),rgba(255,226,150,.18) 52%,transparent);mix-blend-mode:screen}
 .ttBr{position:absolute;inset:12%;display:grid;place-items:center}.ttBr>*{width:100%!important;height:100%!important}.ttBr svg,.ttBr img{width:100%;height:100%;object-fit:contain}
 .ttPe{position:absolute;left:0;right:0;bottom:0;z-index:5;padding:0 18px max(18px,calc(env(safe-area-inset-bottom,0px) + 12px));max-width:460px;margin:0 auto}
 .ttIn{margin:0 0 10px;text-align:center;font-weight:600;font-size:.92rem;line-height:1.35;text-shadow:0 1px 6px #000}
 .ttQd{margin:3px 0 0;font-weight:600;font-size:clamp(.92rem,4vw,1.1rem);text-shadow:0 2px 8px rgba(0,0,0,.8)}
 .ttF.out{opacity:0;transition:opacity .3s}
 .vai .ttPl{animation:ttPl var(--t0) both}@keyframes ttPl{0%{opacity:0;transform:scale(.92)}14%{opacity:1;transform:none}74%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-26px) scale(.96)}}
 .vai .ttBg{animation:ttBg 1.1s calc(var(--t0) + 1800ms) cubic-bezier(.16,.8,.3,1) both}@keyframes ttBg{0%{opacity:0;transform:translateX(-50%) translateY(6%) scale(1.16)}100%{opacity:1;transform:translateX(-50%)}}
 .vai .ttBz{animation:ttUp .9s calc(var(--t0) + 1800ms) ease-out both}
 .vai .ttFa{animation:ttFa 2.6s calc(var(--t0) + 60ms) ease-out both}@keyframes ttFa{0%{opacity:0;transform:scaleX(.12)}34%{opacity:.95;transform:scaleX(.3)}66%{opacity:.95;transform:scaleX(.42)}78%{opacity:1;transform:scaleX(1.12)}100%{opacity:.45;transform:none}}
 .vai .ttHa{animation:ttHa 2.4s calc(var(--t0) + 1500ms) ease-out both}@keyframes ttHa{0%{opacity:0;transform:scale(.4)}22%{opacity:1;transform:scale(1.18)}100%{opacity:.72;transform:none}}
 .vai .ttTa .ttSl{animation:ttTa 2.35s calc(var(--t0) + 250ms) both}
 @keyframes ttTa{0%{opacity:0;transform:translateY(95%) scale(.5);animation-timing-function:cubic-bezier(.2,.75,.25,1)}14%{opacity:1}56%{transform:translateY(-9%) scale(1.06);animation-timing-function:cubic-bezier(.6,0,.9,.5)}72%{transform:translateY(0) scale(1.05,.93);animation-timing-function:ease-out}82%{transform:translateY(-1.6%) scale(.985,1.02)}100%{opacity:1;transform:none}}
 .vai .ttSu{animation:ttUp .5s calc(var(--t0) + 2000ms) ease-out both}.vai .ttNo{animation:ttUp .55s calc(var(--t0) + 2520ms) ease-out both}.vai .ttQd{animation:ttUp .55s calc(var(--t0) + 2700ms) ease-out both}.vai .ttPe{animation:ttUp .6s calc(var(--t0) + 3150ms) ease-out both}@keyframes ttUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
 .vai .ttLm g{transform-box:fill-box;transform-origin:50% 100%;animation:ttLe .52s calc(var(--t0) + 1950ms + var(--i)*55ms) both}@keyframes ttLe{0%{opacity:0;transform:translateY(-46%) scaleY(1.35);animation-timing-function:cubic-bezier(.5,0,.9,.6)}48%{opacity:1;transform:scale(1.07,.84);animation-timing-function:ease-out}74%{transform:scale(.985,1.05)}100%{opacity:1;transform:none}}
 .ttF.ja *{animation-duration:.01s!important;animation-delay:0s!important}.ttF.ja .ttPl{display:none}
 .ttF.par .ttPl{display:none}
 .ttBz{display:none}@media (min-aspect-ratio:3/4){.ttBz{display:block;position:absolute;inset:-6%;width:112%;max-width:none;height:112%;object-fit:cover;object-position:50% 30%;filter:blur(26px) brightness(.55)}.ttBg{height:100%;min-width:0;-webkit-mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}.ttTa{width:41vh}.ttLm{width:min(80vw,58vh)}.ttEs{background:linear-gradient(180deg,rgba(4,8,12,.5),transparent 36%,transparent 80%,rgba(4,7,10,.9))}}
 @media (max-height:640px){.ttTa{top:31%;width:38vh}.ttLm{width:min(84vw,52vh)}}
 @media (prefers-reduced-motion:reduce){.ttC.q::after{animation:none;display:none}}
 html.rm .ttC.q::after{animation:none;display:none}`;
 if(real)css();
})();
