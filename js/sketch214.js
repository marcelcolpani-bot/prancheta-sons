/* sketch 214: APITO FINAL dirigido (aprendizados Disney). Antes da súmula, uma cena de 2,6 s:
   fundo apaga, o placar vem pro centro e assenta, o carimbo do resultado bate (antecipação: encolhe, depois carimba),
   torcida reage (festa na vitória, murmúrio na derrota), vibração. Toque em qualquer lugar pula. */
var M214={};
(function(){
 function stampOf(Mx){const lb=String(Mx.label||"").toLowerCase(),ko=!Mx.league&&/(final|semi|quartas|oitavas|mata|fase|rodada \d+ da copa|copa)/.test(lb),fin=/final/.test(lb)&&!/semi|quartas|oitavas/.test(lb);
  if(Mx.pensPending)return null;
  if(Mx.win===true)return fin?["CAMPEÃO!","w"]:ko?["CLASSIFICADO","w"]:["VITÓRIA","w"];
  if(Mx.win===false)return ko?["ELIMINADO","l"]:["DERROTA","l"];
  return ["EMPATE","d"]}
 M214.stampOf=stampOf;
 function scene(done){if(typeof document==="undefined"||!document.body||!document.createElement||typeof M==="undefined"||!M){done();return}
  let fired=false;const fin=()=>{if(fired)return;fired=true;try{ov.classList.add("out");setTimeout(()=>{try{ov.remove()}catch(e){}},260)}catch(e){}done()};
  const st=stampOf(M);if(!st||typeof TIT!=="undefined"&&TIT.apito&&TIT.apito(true)){done();return}
  const sb=document.querySelector("#app .sb, #app .sb2");const ov=document.createElement("div");ov.className="ft214 "+st[1];
  ov.innerHTML=`<div class="ftIn"><p class="ftK">Fim de jogo</p><div class="ftSb"></div><div class="ftSt">${st[0]}</div>${M.pens?`<p class="ftP">Pênaltis: ${M.pens}</p>`:""}<p class="ftT">toque pra continuar</p></div>`;
  if(sb){const c=sb.cloneNode(true);c.querySelectorAll(".tl,.tline,[class*=prog],[class*=bar]").forEach(x=>x.remove());ov.querySelector(".ftSb").appendChild(c)}
  ov.addEventListener("click",fin);document.body.appendChild(ov);
  try{if(typeof crowdSet==="function")crowdSet(st[1]==="w"?.85:st[1]==="l"?.12:.35,.4);setTimeout(()=>{try{crowdSet(.2,1.2)}catch(e){}},1800)}catch(e){}
  try{navigator.vibrate&&navigator.vibrate(st[1]==="w"?[40,60,80]:[30])}catch(e){}
  try{if(st[1]==="w"&&typeof confete==="function"&&!(typeof rmOn==="function"&&rmOn()))setTimeout(()=>confete(st[0]==="CAMPEÃO!"?160:60),520)}catch(e){}
  setTimeout(fin,st[0]==="CAMPEÃO!"?3600:2600)}
 M214.scene=scene;
 const _g=go;go=function(s){try{if(s==="sumula"&&typeof scr!=="undefined"&&scr==="match"&&typeof M!=="undefined"&&M&&M.done&&!M.__ft&&!(typeof fast!=="undefined"&&fast&&false)){M.__ft=1;const a=arguments,t=this;scene(()=>_g.apply(t,a));return}}catch(e){logE(e)}return _g.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 .ft214{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(110% 70% at 50% 45%,rgba(8,22,14,.97),rgba(3,4,5,.995));-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:ftBg .3s ease-out both;cursor:pointer}
 .ft214.out{animation:ftOut .25s ease-in both}
 .ft214 .ftIn{width:100%;max-width:420px;text-align:center}
 .ft214 .ftK{margin:0 0 10px;font-size:13px;letter-spacing:.22em;text-transform:uppercase;opacity:.6;animation:ftUp .4s .05s both}
 .ft214 .ftSb > *{margin:0!important;animation:ftSb .55s .1s cubic-bezier(.2,.9,.3,1.3) both;box-shadow:0 24px 60px rgba(0,0,0,.6)}
 .ft214 .ftSt{margin-top:22px;font-size:clamp(28px,10.5vw,46px);font-weight:900;letter-spacing:.01em;white-space:nowrap;animation:ftStamp .5s .55s cubic-bezier(.3,1.6,.4,1) both}
 .ft214.w .ftSt{color:#2EE6C4;text-shadow:0 0 28px rgba(46,230,196,.55)}.ft214.l .ftSt{color:#ff8f80}.ft214.d .ftSt{color:#e8efe9}
 .ft214 .ftP{margin:8px 0 0;opacity:.75;animation:ftUp .4s .9s both}
 .ft214 .ftT{margin:26px 0 0;font-size:12px;opacity:0;animation:ftHint .5s 1.4s both}
 @keyframes ftBg{from{opacity:0}to{opacity:1}}@keyframes ftOut{to{opacity:0}}
 @keyframes ftUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
 @keyframes ftSb{0%{opacity:0;transform:scale(.8) translateY(30px)}100%{opacity:1;transform:none}}
 @keyframes ftStamp{0%{opacity:0;transform:scale(2.2) rotate(-6deg)}60%{opacity:1;transform:scale(.92) rotate(-2deg)}100%{opacity:1;transform:scale(1) rotate(-2deg)}}
 @keyframes ftHint{to{opacity:.45}}
 @media (prefers-reduced-motion:reduce){.ft214,.ft214 *{animation:none!important}}`;document.head.appendChild(s)}}catch(e){}
})();
