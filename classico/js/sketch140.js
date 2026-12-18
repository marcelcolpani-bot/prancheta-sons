/* sketch 140 (08/dez): som do jogo com gravação de verdade (Marcel: "a parte sonora tá meio falha").
   Antes, torcida, apito, "uuuh" e gol eram ruído e tons gerados no código. Agora são gravações feitas no ElevenLabs:
   torcida de fundo, torcida em pressão (sobe quando o seu ataque chega perto da área), explosão no gol, lamento no gol contra,
   "uuuh", apito curto, apito final e vaia quando o seu jogador leva cartão.
   Enquanto as gravações não carregam, toca o som antigo: nunca fica mudo. */
const JS140=["torcida","pressao","gol","golc","uuuh","apito","apitof","vaia"],JB140={};let JL140=false,JCR140=null,JPR140=null,JVA140=0;
function jDec140(n,ab){return new Promise((ok,no)=>{try{const p=AC.decodeAudioData(ab,ok,no);if(p&&p.then)p.then(ok,no)}catch(e){no(e)}}).then(buf=>{JB140[n]=buf;if(n==="torcida"&&JCR140==null&&(scr==="match"||scr==="pens"))crowdSet(.16,.6)})}
/* os sons ficam no GitHub (marcelcolpani-bot/prancheta-sons) e chegam pelo jsDelivr: o publicador do site não aceita arquivo de áudio */
const JBASE140="https://cdn.jsdelivr.net/gh/marcelcolpani-bot/prancheta-sons@74fd641e4ae7/jogo/";
function jLoad140(){if(JL140||!AC||typeof fetch==="undefined")return;JL140=true;
  JS140.forEach(n=>{fetch(JBASE140+n+".mp3").then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>jDec140(n,ab)).catch(()=>{})})}
{const _ac=ac;ac=function(){const r=_ac.apply(this,arguments);try{if(r)jLoad140()}catch(e){}return r}}
function jPlay140(n,v,rate){if(!AC||!JB140[n]||!mG)return false;try{const s=AC.createBufferSource(),g=AC.createGain();s.buffer=JB140[n];if(rate)s.playbackRate.value=rate;g.gain.value=v;s.connect(g);g.connect(mG);s.start();return true}catch(e){return false}}
function jLoop140(n){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=JB140[n];s.loop=true;s.loopStart=0.05;s.loopEnd=Math.max(0.1,JB140[n].duration-0.05);g.gain.value=0;s.connect(g);g.connect(mG);s.start(0,Math.random()*Math.max(0,JB140[n].duration-1));return g}

/* torcida: gravação em loop. v vem do jogo (0,16 normal; 0,75 explosão; 0,05 silêncio do gol contra) */
{const _cs=crowdSet;crowdSet=function(v,dt){if(!AC)return;if(!JB140.torcida)return _cs.apply(this,arguments);
  try{if(crG){const t0=AC.currentTime;crG.gain.cancelScheduledValues(t0);crG.gain.setTargetAtTime(0,t0,.2)}
    if(!JCR140)JCR140=jLoop140("torcida");if(!JPR140&&JB140.pressao)JPR140=jLoop140("pressao");
    const t=AC.currentTime,base=Math.min(1,v*3.2);JCR140.gain.cancelScheduledValues(t);JCR140.gain.setTargetAtTime(base,t,dt||.4);
    if(JPR140&&v<0.1){JPR140.gain.cancelScheduledValues(t);JPR140.gain.setTargetAtTime(0,t,dt||.4)}}catch(e){logE(e)}}}
/* pressão: sobe quando o seu ataque chega perto da área, desce no resto */
{const _st=stepTick;stepTick=function(S,M){const r=_st.apply(this,arguments);try{if(JPR140&&AC&&typeof scr!=="undefined"&&scr==="match"&&!M.done){const bx=(M.ball||[50,50])[0],t=AC.currentTime,v=bx>=74?0.55:bx>=62?0.25:0;
  JPR140.gain.cancelScheduledValues(t);JPR140.gain.setTargetAtTime(v,t,1.2)}}catch(e){}return r}}

/* apito: 1 = curto, 2 = dois curtos (intervalo), 3 = final */
{const _wh=sfxWhistle;sfxWhistle=function(n){if(!sndOn||!ac())return;n=n||1;
  if(n>=3&&jPlay140("apitof",.9))return;if(n<3&&JB140.apito){jPlay140("apito",.9);if(n===2)setTimeout(()=>jPlay140("apito",.9),420);return}return _wh.apply(this,arguments)}}
/* gol: explosão (a favor) ou lamento (contra), e a música do gol continua por cima */
{const _sg=sfxGoal;sfxGoal=function(us,e){if(!sndOn||!ac())return;if(!JB140.gol||!JB140.golc)return _sg.apply(this,arguments);
  try{if(us&&typeof sfxGolMus==="function")sfxGolMus(e);jPlay140(us?"gol":"golc",us?.85:.8);crowdSet(us?.3:.05,.15);
    setTimeout(()=>{if(scr==="match"||scr==="pens")crowdSet(.16,1.6)},us?5200:3200)}catch(x){logE(x)}}}
/* quase: "uuuh" do seu ataque; do ataque deles, um alívio mais baixo */
{const _uh=typeof sfxUuuh==="function"?sfxUuuh:null;if(_uh)sfxUuuh=function(us){if(!sndOn||!ac())return;if(jPlay140("uuuh",us?.8:.35,us?1:1.08))return;return _uh.apply(this,arguments)}}
/* vaia: seu jogador leva cartão (no máximo uma a cada 20 s) */
{const _cd=card;card=function(T,s,M,isUs){const y0=M&&M.stats?(M.stats.yU||0)+(M.stats.rU||0):0;const r=_cd.apply(this,arguments);try{if(isUs&&M&&M.stats&&(M.stats.yU||0)+(M.stats.rU||0)>y0&&sndOn&&AC&&typeof scr!=="undefined"&&scr==="match"&&Date.now()-JVA140>20000){JVA140=Date.now();jPlay140("vaia",.55)}}catch(e){}return r}}
/* sair do jogo: tudo baixa */
{const _ss=sndSync;sndSync=function(){const r=_ss.apply(this,arguments);try{if(AC&&JPR140&&!(scr==="match"||scr==="pens")){const t=AC.currentTime;JPR140.gain.cancelScheduledValues(t);JPR140.gain.setTargetAtTime(0,t,.4)}}catch(e){}return r}}
