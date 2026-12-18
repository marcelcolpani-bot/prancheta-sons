/* sketch 232 (18/dez): partida com cara de transmissão de TV + gráficos de análise (AR).
   - Gramado em perspectiva, listras de corte, luz de refletor e vinheta.
   - Cada jogador ganha um anel no chão (turquesa = seu time, gelo = adversário); a camisa fica de pé.
   - Camada AR: zona de pressão que segue a bola, seta do ataque quando a bola está perto da área, rastro da bola.
   - Placar estilo "bug" de TV com minuto.
   Só visual: não mexe no motor nem nos testes. */
(function(){
 if(typeof pitchH!=="function")return;
 const _ph=pitchH;
 pitchH=function(){let h=_ph.apply(this,arguments);
  try{
   const m=h.match(/class="ball" data-k="b" data-x="([\d.]+)" data-y="([\d.]+)"/);const bx=m?+m[1]:50,by=m?+m[2]:50;
   const atk=bx>=62,def=bx<=38;
   let ar=`<span class="arGrid"></span><span class="arZone" style="left:${bx}%;top:${by}%"></span>`;
   if(atk||def){const x2=atk?97:3,c=atk?"#2EE6C4":"#FF6B6B",mx=(bx+x2)/2,my=Math.min(by,50)-14;
    ar+=`<svg class="arArr" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${bx} ${by} Q${mx} ${my} ${x2} 50" fill="none" stroke="${c}" stroke-width="1.1" stroke-dasharray="3 2" vector-effect="non-scaling-stroke"/></svg>`}
   h=h.replace(/^<div class="pitch([^"]*)">/,'<div class="pbTv"><div class="pitch$1 pbP">'+ar).replace(/<span class="dir">seu ataque →<\/span><\/div>$/,'</div><span class="dir pbDir">SEU ATAQUE <b>→</b></span><span class="pbLive"><i></i>AO VIVO</span></div>');
  }catch(e){}return h};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 .pbTv{position:relative;margin-top:10px;border-radius:14px;padding:16px 6px 12px;overflow:hidden;
   background:radial-gradient(120% 70% at 50% -10%,rgba(255,255,255,.16),transparent 55%),linear-gradient(180deg,#0E1A16 0%,#0B0E13 100%);
   border:1px solid rgba(46,230,196,.22);box-shadow:inset 0 0 40px rgba(0,0,0,.5)}
 .pbTv::before{content:"";position:absolute;left:-10%;right:-10%;top:0;height:40%;background:radial-gradient(40% 60% at 20% 0%,rgba(200,235,255,.18),transparent 70%),radial-gradient(40% 60% at 80% 0%,rgba(200,235,255,.18),transparent 70%);pointer-events:none}
 .pbTv .pitch.pbP{margin:0;height:210px;border:2px solid rgba(233,238,243,.85);border-radius:6px;transform:perspective(700px) rotateX(18deg);transform-origin:50% 100%;transform-style:preserve-3d;
   background:radial-gradient(90% 80% at 50% 40%,rgba(255,255,255,.10),transparent 70%),linear-gradient(180deg,rgba(0,0,0,.12),transparent 40%,rgba(0,0,0,.14)),repeating-linear-gradient(90deg,#3C9A5C 0 8.33%,#34894F 8.33% 16.66%);
   box-shadow:0 18px 30px rgba(0,0,0,.55),inset 0 0 50px rgba(0,0,0,.22)}
 .pbTv .pitch.pbP::before{border-left-color:rgba(255,255,255,.8)}
 .pbTv .pitch .cc,.pbTv .pitch .pk,.pbTv .pitch .sm{border-color:rgba(255,255,255,.8)}
 .pbTv .pitch.gu{box-shadow:0 0 0 3px #2EE6C4,0 0 30px rgba(46,230,196,.6)}
 .pbTv .pitch.gt{box-shadow:0 0 0 3px #FF6B6B,0 0 30px rgba(255,107,107,.5)}
 .pbTv .arGrid{position:absolute;inset:0;background-image:linear-gradient(rgba(159,216,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(159,216,255,.07) 1px,transparent 1px);background-size:8.33% 20%;pointer-events:none}
 .pbTv .arZone{position:absolute;width:34%;height:70%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(46,230,196,.32),rgba(46,230,196,.10) 60%,transparent);transition:left .5s ease,top .5s ease;pointer-events:none;mix-blend-mode:screen}
 .pbTv .arArr{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;filter:drop-shadow(0 0 3px rgba(46,230,196,.8));animation:pbDash 1.2s linear infinite}
 @keyframes pbDash{to{stroke-dashoffset:-10}}
 .pbTv .pd{width:21px;height:21px;transform:translate(-50%,-80%) rotateX(-18deg);transform-origin:50% 100%}
 .pbTv .pd::after{content:"";position:absolute;left:50%;bottom:-5px;width:22px;height:9px;transform:translateX(-50%);border-radius:50%;border:2px solid rgba(159,216,255,.75);box-shadow:0 0 6px rgba(159,216,255,.5)}
 .pbTv .pd.u::after{border-color:#2EE6C4;box-shadow:0 0 8px rgba(46,230,196,.8)}
 .pbTv .pd.gk::after{border-style:dashed}
 .pbTv .pd svg{filter:drop-shadow(0 3px 2px rgba(0,0,0,.6))}
 .pbTv .ball{width:9px;height:9px;border:1.5px solid #0B0E13;box-shadow:0 0 0 3px rgba(255,255,255,.25),0 0 14px 4px rgba(255,255,255,.55);transform:translate(-50%,-50%) rotateX(-18deg)}
 .pbTv .pbDir{position:absolute;right:12px;bottom:6px;font:600 10px/1 var(--mono,monospace);letter-spacing:.12em;color:#9FD8FF}
 .pbTv .pbDir b{color:#2EE6C4}
 .pbTv .pbLive{position:absolute;left:12px;top:6px;font:700 10px/1 var(--mono,monospace);letter-spacing:.14em;color:#E9EEF3;display:flex;align-items:center;gap:5px}
 .pbTv .pbLive i{width:7px;height:7px;border-radius:50%;background:#FF6B6B;box-shadow:0 0 8px #FF6B6B;animation:pbBlink 1.4s infinite}
 @keyframes pbBlink{50%{opacity:.3}}
 @media (prefers-reduced-motion: reduce){.pbTv .arArr,.pbTv .pbLive i{animation:none}}
 `;document.head.appendChild(s)}}catch(e){}
})();
