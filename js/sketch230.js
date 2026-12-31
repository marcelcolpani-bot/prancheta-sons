/* sketch 230 (18/dez, pedido do Marcel): PÊNALTI NO MEIO DO JOGO, VOCÊ BATE.
   Quando o seu time ganha um pênalti com bola rolando e "Lances no jogo" não está Desligado (vale em qualquer jogo,
   não só nos grandes), o jogo congela e aparece a cobrança: medidor de força + 6 cantos, igual à disputa de pênaltis.
   O resultado usa a mesma conta da disputa (penAim: finalização do batedor, goleiro, força e canto) e entra no motor
   pelo rabo do lance jogável (M211.tail via M211.close), então festa do gol, súmula e notas seguem iguais.
   "Deixar no automático" cobra como antes. */
var M230={};
(function(){
 if(typeof M211==="undefined")return;
 const PER=1100,PERF=1500;/* pênalti (igual ao PKPER da disputa) e falta */
 const NVAZ="Escolha o canto primeiro";
 /* 345 (Silvinho): pênalti voltou a um toque só, no canto e na hora certa, aqui e na disputa. O medidor com botão ficou só pra falta, que tem canto e curva pra escolher antes */
 const medidor=M230.medidor=(w,ok)=>`<div class="pkStep"><div class="pkMeter"><i class="pkG" style="left:${PKC-w}%;width:${2*w}%"></i><i class="pkRed l" style="width:${PKLO}%"></i><i class="pkRed r" style="left:${PKHI}%;width:${100-PKHI}%"></i><b id="pk230N" style="left:0%"></b><span class="pkLab l">fraco</span><span class="pkLab r">forte</span></div><button class="btn pkKick" data-act="pkGo230" id="pk230Go" ${ok?"":"disabled"}>${ok?"Chutar agora":NVAZ}</button></div>`;
 function escolhe(z){const c=M.pkC;if(!c||c.busy||!(z>=0&&z<=5))return;c.z=z;try{document.querySelectorAll(".pk230G .pkZ").forEach((b,i)=>{b.classList.toggle("on",i===z);b.setAttribute("aria-pressed",String(i===z))});const g=document.getElementById("pk230Go");if(g){g.disabled=false;g.textContent="Chutar agora"}if(c.fk)F342.muda(c)}catch(e){logE(e)}}
 function modeOn(){try{return M205&&M205.tqMode?M205.tqMode():1}catch(e){return 1}}
 function on(Sx,Mx){if(typeof S==="undefined"||typeof M==="undefined"||Sx!==S||Mx!==M)return false;if(!Sx||!Mx||Mx.done||(Sx.mode==="duel"?!Sx.dlOpp:!Sx.car&&!["copa","temp","nat"].includes(Sx.mode))/* 23/dez: vale também na Copa e na Temporada */)return false;return modeOn()>0}
 M230.on=on;
 /* defender: só com goleiro nosso em campo */
 M230.onD=(Sx,Mx)=>on(Sx,Mx)&&!Sx.tut2&&!!(Sx.slots||[]).find(z=>z.pos==="GOL"&&z.p&&!z.out);
 const val=c=>{const P=c.fk?PERF:PER,t=((Date.now()-(c.t0||0))%(2*P))/P;return (t<1?t:2-t)*100};
 /* o motor (sketch211) guarda a cobrança em M.pkC; aqui ela vira pausa "pk" */
 const _st=stepTick;stepTick=function(Sx,Mx){const r=_st.apply(this,arguments);
  try{if(Mx&&Mx.pkC){const c=Mx.pkC;if(Mx.done||!c.sh||!c.sh.p||c.sh.out){Mx.pkC=null}else if(Mx.paused!=="pk"){if(Mx.paused&&Mx.paused!=="tq")Mx.pkNext=Mx.paused;Mx.paused="pk";c.t0=Date.now()-Math.random()*PER}}}catch(e){logE(e)}return r};
 function gkOf(c){return c.gk&&c.gk.p&&!c.gk.out?c.gk.p:null}
 function ovD(){const c=M.pkC,p=c.sh.p,g=gkOf(c);
  return `<div class="tq211 pk230 pk230D" id="pkOv"><div class="tqSc"><span>${esc(S.car&&S.car.me?S.car.me:typeof M258!=="undefined"&&M258.meu?M258.meu():"Você")}</span><b>${M.gf} x ${M.ga}</b><span>${esc(M.opp&&M.opp.name||"")}</span></div>
   <div class="tqHd"><span class="tqMin">${c.m}'</span><b class="tqTit">Pênalti contra!</b><span class="tqSub">${esc(p.name)} vai bater · finalização ${p.a.FIN} · seu goleiro ${g?esc(g.short||g.name)+" ("+g.a.GOL+")":"improvisado"}</span></div>
   <div class="pk230Box"><div class="pkGoal gk pk230G">${[0,1,2].map(z=>`<button class="pkZ" data-act="pkD230" data-v="${z}">${["Esquerda","Meio","Direita"][z]}</button>`).join("")}<span class="pkKeeper" id="pk230K"></span><i class="pkBall" id="pk230B"></i><i class="pkNet" id="pk230Net"></i><div class="pkFx" id="pk230Fx"></div><div class="tqRes" id="pk230R"></div></div></div>
   <p class="tqHint">Pra onde o seu goleiro pula? Batedor costuma ir no canto. Acertar o lado deixa a defesa bem mais provável.</p>
   <button class="tqAuto" data-act="pkD230" data-v="auto">Deixar no automático</button></div>`}
 /* a conta é a mesma da disputa (pensKick com o canto do goleiro) */
 function calcD(c,z){const sc=[0,0,1,2,2][Math.floor(Math.random()*5)],g=c.gk&&c.gk.p&&!c.gk.out?c.gk.p.a.GOL:45,pr=sc===z?c.xg-0.25*clamp(g/80,0.7,1.2):Math.min(0.97,c.xg+0.06),ok=Math.random()<pr;
  return {ok,col:sc,res:ok?"gol":sc===z?"defesa":"fora"}}
 function tailD(X,c,R){const n=X.log.length;M211.tail(c.A,c.D,c.pa,c.pd,X,false,c.m,"penalti","",null,c.sh,c.xg,c.gk,c.K,undefined,R?(R.ok?0:0.9999):undefined);
  if(R&&R.res==="fora"){const l=X.log[0];if(X.log.length>n&&/^Defesaça/.test(l.t))l.t=c.sh.p.name+" mandou o pênalti pra fora";if(c.gk&&c.gk.p){c.gk.p.nota-=0.4;c.gk.p.ms.sv--}}
  if(R&&R.res==="defesa"){const l=X.log[0];if(X.log.length>n&&/^Defesaça/.test(l.t))l.t=(c.gk&&c.gk.p?c.gk.p.name:"O goleiro")+" defendeu o pênalti!"}}
 function closeD(c,R){const Mx=M;if(!Mx||Mx.pkC!==c)return;Mx.sgf=Mx.gf;Mx.sga=Mx.ga;Mx.ev=Mx.ev||[];const gn=Mx.goals.length,e0=Mx.ev.length;Mx.pkC=null;Mx.paused=Mx.pkNext||null;Mx.pkNext=null;tailD(Mx,c,R);
  const ng=Mx.goals.slice(gn);ng.forEach(g=>{g.hid=true});let gi=0;const q=Mx.ev.slice(e0).filter(e=>e.goal).map(e=>Object.assign({},e,{g:ng[gi++]||null}));Mx.ev=[];
  const after=()=>{try{fx=null}catch(e){}try{Mx.sgf=Mx.gf;Mx.sga=Mx.ga;ng.forEach(g=>{g.hid=false});if(Mx.paused){loop();return}render();loop()}catch(e){logE(e)}};
  if(q.length&&typeof playFx==="function")playFx(q,after);else after()}
 function dive(z){const c=M.pkC;if(!c||c.busy)return;c.busy=true;const R=calcD(c,z),hi=Math.random()<0.4;
  document.querySelectorAll(".pk230D .pkZ").forEach((b,i)=>{b.classList.toggle("on",i===z)});
  anim(R.col+(hi?0:3),R.res,{gc:z});
  setTimeout(()=>{const r=document.getElementById("pk230R");if(r){r.className="tqRes on "+(R.ok?"b":"g pop");r.textContent=R.ok?"Gol deles":R.res==="defesa"?"DEFENDEU!":"Pra fora!"}},470);
  try{navigator.vibrate&&navigator.vibrate(R.ok?30:[40,40,80])}catch(e){}
  if(!R.ok){try{if(typeof sfxUuuh==="function")sfxUuuh(false)}catch(e){}}
  setTimeout(()=>{try{closeD(c,R)}catch(e){logE(e);try{M.pkC=null;M.paused=null;loop()}catch(x){}}},R.ok?1500:2000)}
 function ovH(){const c=M.pkC;if(c.fk)return F342.tela(c);const p=c.sh.p,g=gkOf(c),w=typeof penW==="function"?penW(p):8;
  return `<div class="tq211 pk230" id="pkOv"><div class="tqSc"><span>${esc(S.car&&S.car.me?S.car.me:typeof M258!=="undefined"&&M258.meu?M258.meu():"Você")}</span><b>${M.gf} x ${M.ga}</b><span>${esc(M.opp&&M.opp.name||"")}</span></div>
   <div class="tqHd"><span class="tqMin">${c.m}'</span><b class="tqTit">Pênalti!</b><span class="tqSub">${esc(p.name)} vai bater · finalização ${p.a.FIN} · goleiro ${g?esc(g.short||g.name)+" ("+g.a.GOL+")":"improvisado"}</span></div>
   <div class="pk230Box">
    <div class="pkMeter"><i class="pkG" style="left:${PKC-w}%;width:${2*w}%"></i><i class="pkRed l" style="width:${PKLO}%"></i><i class="pkRed r" style="left:${PKHI}%;width:${100-PKHI}%"></i><b id="pk230N" style="left:0%"></b><span class="pkLab l">fraco</span><span class="pkLab r">forte</span></div>
    <div class="pkGoal pk230G">${[0,1,2,3,4,5].map(z=>`<button class="pkZ" data-act="pk230" data-v="${z}" aria-label="${["alto à esquerda","alto no meio","alto à direita","baixo à esquerda","baixo no meio","baixo à direita"][z]}"></button>`).join("")}<span class="pkKeeper" id="pk230K"></span><i class="pkBall" id="pk230B"></i><i class="pkNet" id="pk230Net"></i><div class="pkFx" id="pk230Fx"></div><div class="tqRes" id="pk230R"></div></div>
   </div>
   <p class="tqHint">Toque no canto quando a agulha estiver na faixa verde. Ângulo de cima rende mais e arrisca mais.</p>
   <button class="tqAuto" data-act="pk230" data-v="auto">Deixar no automático</button></div>`}
 if(V.match){const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{if(M&&M.paused==="pk"&&M.pkC&&!(globalThis.fxBusy237&&globalThis.fxBusy237()))h+=M.pkC.us?ovH():ovD()}catch(e){logE(e)}return h}}
 function tick(){try{const c=M&&M.pkC,n=document.getElementById("pk230N");if(!c||M.paused!=="pk"||!n||c.busy)return;n.style.left=val(c).toFixed(1)+"%";requestAnimationFrame(tick)}catch(e){}}
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"&&document.getElementById&&M&&M.pkC&&M.paused==="pk"&&!M.pkC.busy)requestAnimationFrame(tick)}catch(e){}return r}}
 /* fecha pelo mesmo caminho do lance jogável: vira um lance de pênalti sem campinho */
 function close(c,res,roll){const Mx=M;
  const t={A:c.A,D:c.D,pa:c.pa,pd:c.pd,us:true,m:c.m,r:c.fk?c.r:"penalti",sp:c.fk?c.sp:"",tk:c.fk?c.tk:null,sh:c.sh,xg:c.xg,gk:c.gk,K:c.K,n:0,
   geo:{h:{x:50,y:12},T:[],D:[],k:{x:50,y:2},hold:-1,passes:0},xgCur:c.xg,hc:1};
  if(res!=="auto")t.out={xg:c.xg,roll,k:1,res};
  Mx.pkC=null;Mx.tqC=t;Mx.tqNext=Mx.pkNext||null;Mx.pkNext=null;Mx.paused="tq_pk";
  M211.close(t,res==="auto"?"auto":res)}
 const QM={certo:"Força na medida",forte:"Bateu forte demais","forte+":"Bateu um pouco forte",fraco:"Bateu fraco demais","fraco+":"Bateu um pouco fraco"};
 function kickF(c,z,v){const R=F342.bate(c,z,c.cv||0,v),n=document.getElementById("pk230N"),go=document.getElementById("pk230Go"),d=document.getElementById("fkD");if(n)n.style.left=v.toFixed(1)+"%";if(go)go.disabled=true;if(d)d.textContent=QM[R.q]+".";
  F342.anima(c,z,c.cv||0,R);try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}if(!R.ok){try{if(typeof sfxUuuh==="function")sfxUuuh(true)}catch(e){}}
  setTimeout(()=>{try{F342.log(c,R,M);close(c,R.res,R.ok?0:0.9999)}catch(e){logE(e);try{M.pkC=null;M.paused=null;loop()}catch(x){}}},R.ok?2000:1800)}
 function kick(z){const c=M.pkC;if(!c||c.busy)return;c.busy=true;if(c.fk)return kickF(c,z,val(c));const v=val(c),g=gkOf(c);const go=document.getElementById("pk230Go");if(go)go.disabled=true;
  const bk=typeof penCapB==="function"?penCapB(S,c.sh.p):0;
  const A=penAim(c.sh.p,g?g.a.GOL:45,z,v,bk);const res=A.ok?"gol":A.how==="fora"?"fora":"defesa";
  const n=document.getElementById("pk230N");if(n)n.style.left=v.toFixed(1)+"%";
  document.querySelectorAll(".pk230G .pkZ").forEach((b,i)=>{if(i===z)b.classList.add("on")});
  anim(z,res,A);
  try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
  if(res!=="gol"){try{if(typeof sfxUuuh==="function")sfxUuuh(true)}catch(e){}}
  const msg=A.q?({certo:"força na medida",forte:"bateu forte demais","forte+":"bateu um pouco forte",fraco:"bateu fraco demais","fraco+":"bateu um pouco fraco"}[A.q]):"";
  const sub=document.querySelector("#pkOv .tqSub");if(sub&&msg)sub.textContent=msg.charAt(0).toUpperCase()+msg.slice(1);
  setTimeout(()=>{try{close(c,res,A.ok?0:0.9999)}catch(e){logE(e);try{M.pkC=null;M.paused=null;loop()}catch(x){}}},res==="gol"?1700:1600)}

 /* sketch 238 (20/dez, Marcel: "pode ser melhor a animação do goleiro e de quando sai gol"):
    goleiro desenhado que se agacha, lê e se estica pro canto (alto ou baixo), bola que sai da marca e
    viaja até o canto, rede que estufa, clarão e faíscas no gol; na defesa a bola espirra; no "fora" passa raspando. */
 function anim(z,res,A){
  const col=z%3,hi=z<3,G=document.querySelector(".pk230G"),k=document.getElementById("pk230K"),b=document.getElementById("pk230B"),el=document.getElementById("pk230R");
  /* pra onde o goleiro vai: na defesa ele chega na bola; no gol ou lê errado o lado, ou acerta o lado e erra a altura */
  let gc=A.gc!=null?A.gc:[0,1,2][Math.floor(Math.random()*3)];const save=res==="defesa"||res==="def";if(save)gc=col;
  const kHi=save?hi:(gc===col?!hi:Math.random()<0.5),X=["17%","50%","83%"],Y=hi?"26%":"72%";
  if(k){k.classList.add("set");setTimeout(()=>{try{k.classList.remove("set");
    if(gc===1){k.classList.add("up");k.style.transform=kHi?"translateY(-16%)":"translateY(4%) scaleY(.92)"}
    else{k.classList.add("dv",save?"hold":"miss",kHi?"hi":"lo");k.style.left=gc===0?"30%":"70%";k.style.transform=gc===0?"scaleX(-1)":""}}catch(e){}},140)}
  if(b){b.classList.add("go");let tx=X[col],ty=Y;
   if(res==="fora"){if(hi){ty="-14%"}else{tx=col===0?"-6%":col===2?"106%":X[col];ty=col===1?"-14%":"70%"}}
   b.style.left=tx;b.style.top=ty;
   if(save)setTimeout(()=>{try{b.style.opacity="0"}catch(e){}},400)}
  setTimeout(()=>{try{
   if(res==="gol"){const n=document.getElementById("pk230Net");if(n){n.style.left=X[col];n.style.top=Y;n.classList.add("on")}
    if(G)G.classList.add("gol");const fx=document.getElementById("pk230Fx");
    if(fx){let h="";for(let i=0;i<16;i++){const a=(i/16)*Math.PI*2+Math.random()*0.3,d=40+Math.random()*60;h+=`<i style="left:${X[col]};top:${Y};--dx:${(Math.cos(a)*d).toFixed(0)}px;--dy:${(Math.sin(a)*d).toFixed(0)}px;animation-delay:${(Math.random()*0.08).toFixed(2)}s"></i>`}fx.innerHTML=h}}
   if(el){el.textContent=res==="gol"?"GOL!":res==="fora"?"Pra fora!":"Defendeu!";el.className="tqRes on "+(res==="gol"?"g pop":"b")}
  }catch(e){}},430)}
 M230.kick=kick;M230.anim=anim;
 /* simulação sem tela (testes): canto e força bons ou automático */
 M230.sim=function(X,mode){const c=X.pkC;if(!c)return null;X.pkC=null;X.paused=X.pkNext||null;X.pkNext=null;
  if(c.fk){const t=(ro,x)=>M211.tail(c.A,c.D,c.pa,c.pd,X,true,c.m,c.r,c.sp,c.tk,c.sh,x,c.gk,c.K,undefined,ro);if(mode==="auto"){t(undefined,c.xg);return {res:"auto",fk:1}}
   let bz=0,be=0,bp=-1;for(let z=0;z<6;z++)for(const e of [-1,0,1]){const q=F342.chance(c,z,e,true);if(q>bp){bp=q;bz=z;be=e}}const R=mode==="bad"?F342.bate(c,4,0,40):F342.bate(c,bz,be,PKC);F342.log(c,R,X);t(R.ok?0:0.9999,c.xg);return {res:R.res,fk:1,p:R.p}}
  if(!c.us){const R=mode==="auto"?null:calcD(c,mode==="bad"?1:0);tailD(X,c,R);return {res:R?R.res:"auto",them:1}}
  const T=M211.tail;if(mode==="auto"){T(c.A,c.D,c.pa,c.pd,X,true,c.m,"penalti","",null,c.sh,c.xg,c.gk,c.K,undefined,undefined);return {res:"auto"}}
  const g=c.gk&&c.gk.p?c.gk.p.a.GOL:45,A=penAim(c.sh.p,g,mode==="bad"?4:0,mode==="bad"?20:PKC,0);T(c.A,c.D,c.pa,c.pd,X,true,c.m,"penalti","",null,c.sh,c.xg,c.gk,c.K,undefined,A.ok?0:0.9999);return {res:A.ok?"gol":"perdeu"}};
 {const _c=clubAct;clubAct=function(a,v,b){
   if((a==="pkD230"||a==="pk230")&&typeof M!=="undefined"&&M&&M.pkC&&!M.pkC.us){const c=M.pkC;if(c.busy)return true;if(v==="auto"||a==="pk230"){c.busy=true;closeD(c,null)}else dive(+v);return true}
   if(a==="pk230"&&typeof M!=="undefined"&&M&&M.pkC){if(v==="auto"){const c=M.pkC;if(c.busy)return true;c.busy=true;close(c,"auto")}else if(M.pkC.fk)escolhe(+v);else if(M.pkC.us)kick(+v);return true}
   if(a==="pkGo230"){const c=typeof M!=="undefined"&&M&&M.pkC;if(c&&c.us&&c.z!=null)kick(c.z);return true}
   if(a==="resume"&&typeof M!=="undefined"&&M&&M.pkC&&M.paused==="pk"){const c=M.pkC;if(!c.busy){c.busy=true;if(c.us)close(c,"auto");else closeD(c,null)}return true}
   return _c.apply(this,arguments)}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .pk230 .pk230Box{width:100%;max-width:430px}
 .pk230 .pkMeter{background:#141B24;border:1px solid rgba(46,230,196,.35);height:40px;border-radius:20px}
 .pk230 .pkMeter .pkG{background:linear-gradient(180deg,#5FF3D6,#22CFAE)}
 .pk230 .pkMeter .pkRed{background:#FF6B6B;opacity:.55}
 .pk230 .pkMeter #pk230N{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;background:#fff;border-radius:3px;box-shadow:0 0 10px rgba(255,255,255,.8)}
 .pk230 .pkMeter .pkLab{top:13px;font-family:var(--mono,monospace);text-transform:uppercase;letter-spacing:.08em;font-size:10px;opacity:.75}
 .pk230 .pkGoal{position:relative;border:5px solid #E9EEF3;border-bottom:0;border-radius:6px 6px 0 0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.06) 0 2px,transparent 2px 9px),linear-gradient(180deg,#0F1A17,#0B0E13);grid-template-rows:repeat(2,78px)}
 .pk230 .pkZ{border:1px dashed rgba(159,216,255,.45);background:rgba(46,230,196,.04)}
 .pk230 .pkZ:active,.pk230 .pkZ.on{background:rgba(46,230,196,.35);border-style:solid;border-color:#2EE6C4}
 .pk230 .pk230G{overflow:visible;margin-bottom:46px}
 .pk230D .pkGoal.gk{grid-template-columns:repeat(3,1fr);grid-template-rows:156px!important;border-color:#FF9A8F}.pk230D .pkZ{color:#E9EEF3;font:700 14px 'Space Grotesk',system-ui;display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;z-index:3;text-shadow:0 1px 6px #000}.pk230D .tqTit{color:#FF9A8F}.pk230D .pkGoal .pkKeeper{display:block!important;opacity:1!important;z-index:2}.pk230D .pkBall{z-index:4}.pk230D .pkZ{background:transparent}.pk230D .pkFx i{background:#FF6B5E!important;box-shadow:0 0 8px #FF6B5E!important}.pk230D .pk230G.gol{box-shadow:0 0 0 2px #FF6B5E,0 0 34px rgba(255,107,94,.45)!important}
 html body .pk230 .pkKeeper{z-index:2;transition:left .4s cubic-bezier(.15,.8,.25,1),transform .4s cubic-bezier(.15,.8,.25,1),bottom .4s cubic-bezier(.15,.8,.25,1);transform-origin:50% 90%;animation:pkSway 1.6s ease-in-out infinite;width:36%!important;margin-left:-18%!important;height:96%!important}
 html body .pk230 .pkKeeper.set{animation:none;transform:scaleY(.93) translateY(3%)}
 html body .pk230 .pkKeeper.up{animation:none}
 html body .pk230 .pkKeeper.dv{animation:none;width:62%!important;margin-left:-31%!important;height:62%!important;background-position:center!important}
 html body .pk230 .pkKeeper.dv.miss{background-image:url(img/seq/seq-goleiro-2.webp)!important}
 html body .pk230 .pkKeeper.dv.hold{background-image:url(img/seq/seq-goleiro-3.webp)!important}
 html body .pk230 .pkKeeper.dv.hi{bottom:33%}
 html body .pk230 .pkKeeper.dv.lo{bottom:-2%}
 @keyframes pkSway{0%,100%{transform:translateX(-4%)}50%{transform:translateX(4%)}}
 .pk230 .pkBall{position:absolute;left:50%;top:calc(100% + 30px);width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;z-index:3;pointer-events:none;
  background:radial-gradient(circle at 35% 30%,#fff 0 30%,#DDE5EC 60%,#9AA7B3 100%);box-shadow:0 4px 8px rgba(0,0,0,.5),inset -3px -3px 0 rgba(0,0,0,.12);
  transition:left .42s cubic-bezier(.3,.7,.2,1),top .42s cubic-bezier(.3,.7,.2,1),transform .42s}
 .pk230 .pkBall.go{transform:scale(.62) rotate(540deg)}
 .pk230 .pkBall.rb{transition:left .5s ease-out,top .5s ease-out,transform .5s,opacity .5s .2s;transform:scale(.55) rotate(900deg);opacity:.0}
 .pk230 .pkNet{position:absolute;width:0;height:0;border-radius:50%;pointer-events:none;z-index:1;transform:translate(-50%,-50%);border:2px solid rgba(233,238,243,.0)}
 .pk230 .pkNet.on{animation:pkNet .7s ease-out forwards}
 @keyframes pkNet{0%{width:0;height:0;border-color:rgba(233,238,243,.9);background:rgba(233,238,243,.25)}100%{width:150px;height:110px;border-color:rgba(233,238,243,0);background:rgba(233,238,243,0)}}
 .pk230 .pk230G.gol{animation:pkShake .5s ease-out;box-shadow:0 0 0 2px #2EE6C4,0 0 40px rgba(46,230,196,.55)}
 @keyframes pkShake{0%{transform:translateY(0)}20%{transform:translateY(-3px) scale(1.01)}45%{transform:translateY(2px)}70%{transform:translateY(-1px)}100%{transform:none}}
 .pk230 .pkFx{position:absolute;inset:0;pointer-events:none;z-index:4}
 .pk230 .pkFx i{position:absolute;width:7px;height:7px;margin:-3px;border-radius:50%;background:#2EE6C4;box-shadow:0 0 8px #2EE6C4;animation:pkSpark .8s ease-out forwards}
 .pk230 .pkFx i:nth-child(3n){background:#9FD8FF;box-shadow:0 0 8px #9FD8FF}
 .pk230 .pkFx i:nth-child(4n){background:#fff}
 @keyframes pkSpark{0%{transform:translate(0,0) scale(1.2);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
 .pk230 .tqRes.pop{animation:pkPop .55s cubic-bezier(.2,1.6,.3,1) both;font-size:44px;letter-spacing:.04em;text-shadow:0 0 18px rgba(46,230,196,.8)}
 @keyframes pkPop{0%{transform:scale(.3);opacity:0}100%{transform:scale(1);opacity:1}}
 @media (prefers-reduced-motion:reduce){.pk230 .pkKeeper,.pk230 .pkBall,.pk230 .pk230G.gol,.pk230 .pkFx i{animation:none!important;transition-duration:.01s!important}}
 .pk230 .tqRes{position:absolute;inset:auto 0 40% 0;text-align:center}
 `;document.head.appendChild(st)}}catch(e){}
})();
