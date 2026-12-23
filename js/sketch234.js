/* sketch 234: gol do rival bem comunicado. Mesmo na velocidade rápida o gol deles ganha a cena inteira
   (aviso "Perigo!" antes, cena vermelha, placar pulsando e a tela rolando até a cena). Goleiro caído sem distorção. */
(function(){if(typeof playFx!=="function")return;
const rg=e=>e&&e.goal&&!e.us;
function alert234(){try{if(typeof document==="undefined"||typeof document.querySelector!=="function")return;
  const sb=document.querySelector(".sb.stick")||document.querySelector(".sb");if(sb){sb.classList.remove("pbConc");void sb.offsetWidth;sb.classList.add("pbConc");setTimeout(()=>{try{sb.classList.remove("pbConc")}catch(e){}},2600)}
  const g=document.querySelector(".gsc.gt");if(g&&g.scrollIntoView)g.scrollIntoView({block:"center",behavior:"smooth"});
  if(navigator&&navigator.vibrate)navigator.vibrate([60,40,60])}catch(e){}}
playFx=function(q,done){const k=SPDF[spdNow()]||1;
  if(!q.length){fx=null;hold=0;M.sgf=M.gf;M.sga=M.ga;done();return}
  const e=q.shift(),r=rg(e),fs=fast&&!r;fx={ev:e,ph:"pre"};render();
  timer=setTimeout(()=>{if(!fx)return;fx.ph="res";if(e.goal){sfxGoal(e.us,e);if(e.us)M.sgf++;else M.sga++;if(e.g)e.g.hid=false}else if(typeof sfxUuuh==="function")sfxUuuh(e.us);render();
    const base=fs?350:r?Math.max(2800,k*(typeof rmOn==="function"&&rmOn()?2200:3400)):k*(e.goal?(typeof rmOn==="function"&&rmOn()?1800:3200):(!e.us?1500:900));
    /* pacote visual: cena do gol por cima; se não abrir, fica a festa de antes */
    const pv=e.goal&&typeof pvGol==="function"?pvGol(e,M,()=>{clearTimeout(timer);timer=setTimeout(()=>playFx(q,done),350)}):0;
    if(r)alert234();if(e.goal&&!fs&&!pv){fxShake(e.us);if(e.us)confete(70)}
    const rm=typeof rmOn==="function"&&rmOn();
    timer=setTimeout(()=>playFx(q,done),pv?(fs?pv+120:Math.max(base,pv+1100)):base)},fs?220:r?Math.max(800,850*k):850*k)};
if(typeof fxH==="function"){const _fx=fxH;fxH=function(){if(typeof fx!=="undefined"&&fx&&rg(fx.ev)&&fast){fast=false;try{return _fx()}finally{fast=true}}return _fx()}}
if(typeof gScene==="function"){const _g=gScene;gScene=function(e){let h=_g(e);if(!e.us)h=h.replace('class="gA" src="img/gol/sofrido-goleiro','class="gA gK" src="img/gol/sofrido-goleiro').replace("<b>Gol deles</b>","<b>Gol deles</b><i class=\"gTag\">"+esc((M&&M.opp&&M.opp.name)||"Adversário")+" marcou</i>");return h}}
})();
