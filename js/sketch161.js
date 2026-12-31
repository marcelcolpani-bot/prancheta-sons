/* sketch 161 (14/dez): pênaltis mais claros.
   - A mira em dois toques saiu na 345 (Silvinho: "mais legal bater de primeira, canto e chute ao mesmo tempo").
   - O medidor grande com botão (pkStep) ficou só pra falta (js/falta.js).
   - Escolha dos batedores com um atalho "Os 5 melhores" (era aí que o teste automático travava: precisava escolher 5 à mão). */
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="pkBest"&&pk&&pk.phase==="pick"){const P=pk.P,L=act(S).filter(z=>z.pos!=="GOL").map(z=>z.p).sort((x,y)=>penP(y,P.gkT)-penP(x,P.gkT));P.order=L.slice(0,5).map(p=>p.id);render();return true}
  return _ca.apply(this,arguments)}}
{const _vp=V.pens;V.pens=function(){let h=_vp.apply(this,arguments);try{if(!pk)return h;
  if(pk.phase==="pick"&&!/data-act="pkBest"/.test(h))h=h.replace('<h3>Escolha os 5 batedores</h3>','<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">Escolha os 5 batedores</h3><button class="chip" data-act="pkBest">Os 5 melhores</button></div>');
  /* só o visual escuro do medidor; o toque é um só (345) */
  if(pk.phase==="aim")h=h.replace(/<div class="pkMeter">[\s\S]*?<\/div>/,m=>'<div class="pkStep">'+m+"</div>")}catch(e){logE(e)}return h}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 ".pkStep .pkMeter{height:44px!important;border-radius:22px!important;margin:8px 0 10px!important;background:#2C3845!important;border:2px solid #0B0E13!important}"+
 ".pkStep .pkMeter #pkNeedle{width:8px!important;margin-left:-4px!important;background:#fff!important;box-shadow:0 0 0 2px #0B0E13!important}"+
 ".pkStep .pkLab.c{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:.72rem;font-weight:800;color:#0B0E13;pointer-events:none}"+
 ".pkStep .pkKick{width:100%;min-height:56px;font-size:1.1rem}.pkZ.on{background:rgba(46,230,196,.55)!important;outline:3px solid #2EE6C4;outline-offset:-3px}";
 document.head.appendChild(st)}}catch(e){}
