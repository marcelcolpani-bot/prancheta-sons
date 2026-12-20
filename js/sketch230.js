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
    <div class="pkGoal pk230G">${[0,1,2,3,4,5].map(z=>`<button class="pkZ" data-act="pk230" data-v="${z}" aria-label="${["alto à esquerda","alto no meio","alto à direita","baixo à esquerda","baixo no meio","baixo à direita"][z]}"></button>`).join("")}<span class="pkKeeper" id="pk230K"></span><div class="tqRes" id="pk230R"></div></div>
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
  const k=document.getElementById("pk230K");if(k){const gc=A.gc!=null?A.gc:[0,1,2][Math.floor(Math.random()*3)];k.style.left=["19%","50%","81%"][gc];k.style.transform=gc===1?"":`rotate(${gc?65:-65}deg)`;k.classList.add("dv")}
  const el=document.getElementById("pk230R");if(el){el.textContent=res==="gol"?"GOL!":res==="fora"?"Pra fora!":"Defendeu!";el.className="tqRes on "+(res==="gol"?"g":"b")}
  try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
  if(res!=="gol"){try{if(typeof sfxUuuh==="function")sfxUuuh(true)}catch(e){}}
  const msg=A.q?({certo:"força na medida",forte:"bateu forte demais","forte+":"bateu um pouco forte",fraco:"bateu fraco demais","fraco+":"bateu um pouco fraco"}[A.q]):"";
  const sub=document.querySelector("#pkOv .tqSub");if(sub&&msg)sub.textContent=msg.charAt(0).toUpperCase()+msg.slice(1);
  setTimeout(()=>{try{close(c,res,A.ok?0:0.9999)}catch(e){logE(e);try{M.pkC=null;M.paused=null;loop()}catch(x){}}},res==="gol"?700:1300)}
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
 .pk230 .pkKeeper{position:absolute;left:50%;bottom:0;width:22%;height:64%;margin-left:-11%;border-radius:40% 40% 8% 8%;background:linear-gradient(180deg,#FF9F5A,#C8642A);opacity:.85;transition:left .35s cubic-bezier(.2,.8,.3,1),transform .35s cubic-bezier(.2,.8,.3,1);transform-origin:50% 90%;pointer-events:none}
 .pk230 .tqRes{position:absolute;inset:auto 0 40% 0;text-align:center}
 `;document.head.appendChild(st)}}catch(e){}
})();
