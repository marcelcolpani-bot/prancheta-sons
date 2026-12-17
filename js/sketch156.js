/* sketch 156 (14/dez): som revisado (Marcel: "a parte de som ainda tá bugada e não saindo certinho").
   1. Torcida gravada não parava: com o som desligado ou fora do jogo, o loop continuava tocando (só o som antigo era desligado).
   2. Volume estourando: torcida + pressão + gol somavam mais que o máximo e distorciam. Agora tem limitador no final
      e volumes menores na torcida e na pressão.
   3. No iPhone, voltar pro app depois de bloquear a tela deixava o jogo mudo: o áudio fica suspenso até um toque.
      Agora o primeiro toque depois de voltar reativa o som. */
function sndCut156(){try{if(!AC)return;const t=AC.currentTime;[typeof JCR140!=="undefined"?JCR140:null,typeof JPR140!=="undefined"?JPR140:null].forEach(g=>{if(g){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.25)}})}catch(e){}}
{const _ss=sndSync;sndSync=function(){const r=_ss.apply(this,arguments);try{const game=scr==="match"||scr==="pens";if(!sndOn||!game)sndCut156()}catch(e){}return r}}
/* limitador no fim da cadeia */
let LIM156=null;
{const _ac=ac;ac=function(){const r=_ac.apply(this,arguments);try{if(r&&mG&&!LIM156){LIM156=r.createDynamicsCompressor();LIM156.threshold.value=-10;LIM156.knee.value=6;LIM156.ratio.value=12;LIM156.attack.value=0.003;LIM156.release.value=0.25;
  try{mG.disconnect()}catch(e){}mG.connect(LIM156);LIM156.connect(r.destination)}}catch(e){}return r}}
/* torcida e pressão mais baixas: a torcida é fundo, não primeiro plano */
{const _cs=crowdSet;crowdSet=function(v,dt){const r=_cs.apply(this,arguments);try{if(AC&&typeof JCR140!=="undefined"&&JCR140){const t=AC.currentTime;const base=Math.min(.7,v*2.2);JCR140.gain.cancelScheduledValues(t);JCR140.gain.setTargetAtTime(base,t,dt||.4)}
  if(!sndOn||!(scr==="match"||scr==="pens"))sndCut156()}catch(e){}return r}}
{const _st=stepTick;stepTick=function(S,M){const r=_st.apply(this,arguments);try{if(AC&&typeof JPR140!=="undefined"&&JPR140&&sndOn&&typeof scr!=="undefined"&&scr==="match"&&!M.done){const bx=(M.ball||[50,50])[0],t=AC.currentTime,v=bx>=74?0.32:bx>=62?0.14:0;JPR140.gain.cancelScheduledValues(t);JPR140.gain.setTargetAtTime(v,t,1.2)}}catch(e){}return r}}
/* reativar depois de voltar pro app */
if(typeof document!=="undefined"&&document.addEventListener){const wake=()=>{try{if(AC&&AC.state!=="running")AC.resume()}catch(e){}};
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){wake();try{if(sndOn&&(scr==="match"||scr==="pens"))setTimeout(()=>crowdSet(.16,.6),300)}catch(e){}}else sndCut156()});
  ["pointerdown","touchend","keydown"].forEach(ev=>document.addEventListener(ev,wake,{passive:true}))}
