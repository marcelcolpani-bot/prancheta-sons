/* sketch 230 (18/dez, pedido do Marcel): PÊNALTI NO MEIO DO JOGO, VOCÊ BATE.
   Quando o seu time ganha um pênalti com bola rolando e "Lances no jogo" não está Desligado (vale em qualquer jogo,
   não só nos grandes), o jogo congela e aparece a cobrança: medidor de força + 6 cantos, igual à disputa de pênaltis.
   O resultado usa a mesma conta da disputa (penAim: finalização do batedor, goleiro, força e canto) e entra no motor
   pelo rabo do lance jogável (M211.tail via M211.close), então festa do gol, súmula e notas seguem iguais.
   "Deixar no automático" cobra como antes. */
var M230={};
(function(){
 if(typeof M211==="undefined")return;
 const PER=1100;
 function modeOn(){try{return M205&&M205.tqMode?M205.tqMode():1}catch(e){return 1}}
 function on(Sx,Mx){if(typeof S==="undefined"||typeof M==="undefined"||Sx!==S||Mx!==M)return false;if(!Sx||!Mx||Mx.done||Sx.mode==="duel"||!Sx.car)return false;return modeOn()>0}
 M230.on=on;
 const val=c=>{const t=((Date.now()-(c.t0||0))%(2*PER))/PER;return (t<1?t:2-t)*100};
 /* o motor (sketch211) guarda a cobrança em M.pkC; aqui ela vira pausa "pk" */
 const _st=stepTick;stepTick=function(Sx,Mx){const r=_st.apply(this,arguments);
  try{if(Mx&&Mx.pkC){const c=Mx.pkC;if(Mx.done||!c.sh||!c.sh.p||c.sh.out){Mx.pkC=null}else if(Mx.paused!=="pk"){if(Mx.paused&&Mx.paused!=="tq")Mx.pkNext=Mx.paused;Mx.paused="pk";c.t0=Date.now()-Math.random()*PER}}}catch(e){logE(e)}return r};
 function gkOf(c){return c.gk&&c.gk.p&&!c.gk.out?c.gk.p:null}
 function ovH(){const c=M.pkC,p=c.sh.p,g=gkOf(c),w=typeof penW==="function"?penW(p):8;
  return `<div class="tq211 pk230" id="pkOv"><div class="tqSc"><span>${esc(S.car&&S.car.me?S.car.me:"Você")}</span><b>${M.gf} x ${M.ga}</b><span>${esc(M.opp&&M.opp.name||"")}</span></div>
   <div class="tqHd"><span class="tqMin">${c.m}'</span><b class="tqTit">Pênalti!</b><span class="tqSub">${esc(p.name)} vai bater · finalização ${p.a.FIN} · goleiro ${g?esc(g.short||g.name)+" ("+g.a.GOL+")":"improvisado"}</span></div>
   <div class="pk230Box">
    <div class="pkMeter"><i class="pkG" style="left:${PKC-w}%;width:${2*w}%"></i><i class="pkRed l" style="width:${PKLO}%"></i><i class="pkRed r" style="left:${PKHI}%;width:${100-PKHI}%"></i><b id="pk230N" style="left:0%"></b><span class="pkLab l">fraco</span><span class="pkLab r">forte</span></div>
    <div class="pkGoal pk230G">${[0,1,2,3,4,5].map(z=>`<button class="pkZ" data-act="pk230" data-v="${z}" aria-label="${["alto à esquerda","alto no meio","alto à direita","baixo à esquerda","baixo no meio","baixo à direita"][z]}"></button>`).join("")}<span class="pkKeeper" id="pk230K"><svg viewBox="0 0 60 80" aria-hidden="true"><g class="pkArms"><path d="M14 30 L4 14" /><path d="M46 30 L56 14" /><circle cx="4" cy="12" r="4.2" class="pkGl"/><circle cx="56" cy="12" r="4.2" class="pkGl"/></g><circle cx="30" cy="12" r="7.5" class="pkHd"/><path d="M18 22 Q30 18 42 22 L44 50 Q30 54 16 50 Z" class="pkBd"/><path d="M20 50 L16 74" class="pkLg"/><path d="M40 50 L44 74" class="pkLg"/></svg></span><i class="pkBall" id="pk230B"></i><i class="pkNet" id="pk230Net"></i><div class="pkFx" id="pk230Fx"></div><div class="tqRes" id="pk230R"></div></div>
   </div>
   <p class="tqHint">Toque no canto quando a agulha estiver na faixa verde. Ângulo de cima rende mais e arrisca mais.</p>
   <button class="tqAuto" data-act="pk230" data-v="auto">Deixar no automático</button></div>`}
 if(V.match){const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{if(M&&M.paused==="pk"&&M.pkC&&!(globalThis.fxBusy237&&globalThis.fxBusy237()))h+=ovH()}catch(e){logE(e)}return h}}
 function tick(){try{const c=M&&M.pkC,n=document.getElementById("pk230N");if(!c||M.paused!=="pk"||!n||c.busy)return;n.style.left=val(c).toFixed(1)+"%";requestAnimationFrame(tick)}catch(e){}}
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"&&document.getElementById&&M&&M.pkC&&M.paused==="pk"&&!M.pkC.busy)requestAnimationFrame(tick)}catch(e){}return r}}
 /* fecha pelo mesmo caminho do lance jogável: vira um lance de pênalti sem campinho */
 function close(c,res,roll){const Mx=M;
  const t={A:c.A,D:c.D,pa:c.pa,pd:c.pd,us:true,m:c.m,r:"penalti",sp:"",tk:null,sh:c.sh,xg:c.xg,gk:c.gk,K:c.K,n:0,
   geo:{h:{x:50,y:12},T:[],D:[],k:{x:50,y:2},hold:-1,passes:0},xgCur:c.xg,hc:1};
  if(res!=="auto")t.out={xg:c.xg,roll,k:1,res};
  Mx.pkC=null;Mx.tqC=t;Mx.tqNext=Mx.pkNext||null;Mx.pkNext=null;Mx.paused="tq_pk";
  M211.close(t,res==="auto"?"auto":res)}
 function kick(z){const c=M.pkC;if(!c||c.busy)return;c.busy=true;const v=val(c),g=gkOf(c);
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
  /* pra onde o goleiro vai: na defesa ele chega na bola; no gol ele pode ter lido certo e não alcançar */
  let gc=A.gc!=null?A.gc:[0,1,2][Math.floor(Math.random()*3)];if(res==="defesa"||res==="def")gc=col;
  const X=["17%","50%","83%"],Y=hi?"26%":"72%";
  if(k){k.classList.add("set");setTimeout(()=>{try{k.classList.remove("set");k.classList.add(gc===1?"up":"dv");k.style.left=X[gc];
    const ang=gc===1?0:(gc===0?-1:1)*(hi&&gc===col?78:62);k.style.transform=`translateY(${gc===1?(hi?-26:-6):(hi&&gc===col?-22:-4)}%) rotate(${ang}deg)`}catch(e){}},140)}
  if(b){b.classList.add("go");let tx=X[col],ty=Y;
   if(res==="fora"){if(hi){ty="-14%"}else{tx=col===0?"-6%":col===2?"106%":X[col];ty=col===1?"-14%":"70%"}}
   b.style.left=tx;b.style.top=ty;
   if(res==="defesa"||res==="def")setTimeout(()=>{try{b.classList.add("rb");b.style.left=col===0?"-4%":col===2?"104%":(Math.random()<0.5?"8%":"92%");b.style.top=hi?"-10%":"104%"}catch(e){}},430)}
  setTimeout(()=>{try{
   if(res==="gol"){const n=document.getElementById("pk230Net");if(n){n.style.left=X[col];n.style.top=Y;n.classList.add("on")}
    if(G)G.classList.add("gol");const fx=document.getElementById("pk230Fx");
    if(fx){let h="";for(let i=0;i<16;i++){const a=(i/16)*Math.PI*2+Math.random()*0.3,d=40+Math.random()*60;h+=`<i style="left:${X[col]};top:${Y};--dx:${(Math.cos(a)*d).toFixed(0)}px;--dy:${(Math.sin(a)*d).toFixed(0)}px;animation-delay:${(Math.random()*0.08).toFixed(2)}s"></i>`}fx.innerHTML=h}}
   if(el){el.textContent=res==="gol"?"GOL!":res==="fora"?"Pra fora!":"Defendeu!";el.className="tqRes on "+(res==="gol"?"g pop":"b")}
  }catch(e){}},430)}
 M230.kick=kick;
 /* simulação sem tela (testes): canto e força bons ou automático */
 M230.sim=function(X,mode){const c=X.pkC;if(!c)return null;X.pkC=null;X.paused=X.pkNext||null;X.pkNext=null;
  const T=M211.tail;if(mode==="auto"){T(c.A,c.D,c.pa,c.pd,X,true,c.m,"penalti","",null,c.sh,c.xg,c.gk,c.K,undefined,undefined);return {res:"auto"}}
  const g=c.gk&&c.gk.p?c.gk.p.a.GOL:45,A=penAim(c.sh.p,g,mode==="bad"?4:0,mode==="bad"?20:PKC,0);T(c.A,c.D,c.pa,c.pd,X,true,c.m,"penalti","",null,c.sh,c.xg,c.gk,c.K,undefined,A.ok?0:0.9999);return {res:A.ok?"gol":"perdeu"}};
 {const _c=clubAct;clubAct=function(a,v,b){
   if(a==="pk230"&&typeof M!=="undefined"&&M&&M.pkC){if(v==="auto"){const c=M.pkC;if(c.busy)return true;c.busy=true;close(c,"auto")}else kick(+v);return true}
   if(a==="resume"&&typeof M!=="undefined"&&M&&M.pkC&&M.paused==="pk"){const c=M.pkC;if(!c.busy){c.busy=true;close(c,"auto")}return true}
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
 .pk230 .pkKeeper{position:absolute;left:50%;bottom:0;width:26%;height:74%;margin-left:-13%;background:none;border-radius:0;opacity:1;transition:left .42s cubic-bezier(.15,.8,.25,1),transform .42s cubic-bezier(.15,.8,.25,1);transform-origin:50% 85%;pointer-events:none;z-index:2;filter:drop-shadow(0 6px 8px rgba(0,0,0,.5));animation:pkSway 1.6s ease-in-out infinite}
 .pk230 .pkKeeper svg{width:100%;height:100%;overflow:visible}
 .pk230 .pkKeeper .pkHd{fill:#E9C8A6}
 .pk230 .pkKeeper .pkBd{fill:#FF8A3D;stroke:#C8642A;stroke-width:1.5}
 .pk230 .pkKeeper .pkLg{stroke:#1B2430;stroke-width:6;stroke-linecap:round;fill:none}
 .pk230 .pkKeeper .pkArms path{stroke:#FF8A3D;stroke-width:6;stroke-linecap:round;fill:none;transition:d .3s}
 .pk230 .pkKeeper .pkGl{fill:#2EE6C4;stroke:#0B0E13;stroke-width:1}
 .pk230 .pkKeeper .pkArms{transform-origin:30px 30px;transition:transform .3s;transform:rotate(0deg) scaleY(.75)}
 .pk230 .pkKeeper.set{animation:none;transform:scaleY(.9) translateY(4%)}
 .pk230 .pkKeeper.dv,.pk230 .pkKeeper.up{animation:none}
 .pk230 .pkKeeper.dv .pkArms,.pk230 .pkKeeper.up .pkArms{transform:scaleY(1.15)}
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
