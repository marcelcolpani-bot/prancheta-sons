/* sketch 238 (20/dez, pedido do Marcel): DISPUTA DE PÊNALTIS COM O MESMO MERGULHO DO PÊNALTI NO JOGO.
   Depois de cada cobrança (a sua e a deles) aparece o gol com o goleiro desenhado: ele se arma, mergulha
   (ou fica e pula no meio), a bola vai pro canto, e no gol a rede estufa. Usa a animação do sketch 230 (M230.anim).
   Só visual: o resultado continua vindo de pensKick, nada muda na conta. */
(function(){
 if(typeof M230==="undefined"||!M230.anim||typeof V==="undefined"||!V.pens)return;
 const goalH=them=>`<div class="pk230 pk238${them?" them":""}"><div class="pkGoal pk230G">${[0,1,2,3,4,5].map(()=>`<span class="pkZ"></span>`).join("")}<span class="pkKeeper" id="pk230K"></span><i class="pkBall" id="pk230B"></i><i class="pkNet" id="pk230Net"></i><div class="pkFx" id="pk230Fx"></div><div class="tqRes" id="pk230R"></div></div></div>`;
 const _pv=V.pens;V.pens=function(){let h=_pv.apply(this,arguments);
  try{const c=typeof pk!=="undefined"&&pk&&pk.cur;
   if(c&&c.ph==="res"&&pk.phase!=="aim"&&pk.phase!=="gk"&&!c.__an238){
    c.__an238=1;
    const save=!c.ok&&c.how==="def";
    let z=c.z!=null?c.z:Math.floor(Math.random()*6);
    let gc=c.gc;if(gc==null)gc=save?z%3:[0,1,2].filter(x=>x!==z%3)[Math.floor(Math.random()*2)];
    const res=c.ok?"gol":save?"defesa":"fora";
    const i=h.indexOf('<div class="fx ');const g=goalH(!c.us);h=i>=0?h.slice(0,i)+g+h.slice(i):h+g;
    setTimeout(()=>{try{if(!document.getElementById("pk230K"))return;M230.anim(z,res,{gc});
     setTimeout(()=>{const r=document.getElementById("pk230R");if(r&&!c.us){r.className="tqRes on "+(c.ok?"b":"g pop");r.textContent=c.ok?"Gol deles":save?"DEFENDEU!":"Pra fora!"}},460)}catch(e){logE(e)}},40)}
  }catch(e){logE(e)}return h}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .pk238{margin:6px auto 4px;max-width:430px}
 .pk238 .pkGoal{grid-template-rows:repeat(2,58px)!important}
 .pk238 .pkZ{pointer-events:none;border:1px dashed rgba(159,216,255,.18);border-radius:4px}
 .pk238 .pkBall{top:calc(100% + 18px)}
 .pk238.them .pkFx i{background:#FF6B5E;box-shadow:0 0 8px #FF6B5E}
 .pk238.them .pk230G.gol{box-shadow:0 0 0 2px #FF6B5E,0 0 34px rgba(255,107,94,.45)}
 `;document.head.appendChild(st)}}catch(e){}
})();
