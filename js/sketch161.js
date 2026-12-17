/* sketch 161 (14/dez): pênaltis mais claros.
   - Mira em dois toques: primeiro o canto (fica marcado), depois "Chutar" no momento certo do medidor. Antes era tudo num
     toque só, mirando e acertando o tempo ao mesmo tempo, e muita cobrança ia pra fora sem a pessoa entender por quê.
   - Medidor maior, com "no ponto" escrito na faixa verde, e o botão Chutar logo embaixo dele.
   - Escolha dos batedores com um atalho "Os 5 melhores" (era aí que o teste automático travava: precisava escolher 5 à mão). */
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="pkZone"&&pk&&pk.phase==="aim"&&!pk.zGo){pk.zSel=+v;render();return true}
  if(a==="pkKick"&&pk&&pk.phase==="aim"&&pk.zSel!=null){const z=pk.zSel;pk.zGo=true;pk.zSel=null;try{clubAct("pkZone",String(z),b)}finally{pk.zGo=false}
    /* se nenhum tratador antigo cuidou (fluxo sem repetição), chuta pelo caminho original */
    if(pk.phase==="aim"){const r=pensKick(S,pk.P,{z,v:pkVal()});pk.phase="run";pk.cur=Object.assign({ph:"res"},r);render();timer=setTimeout(pkRun,fast?600:1500)}return true}
  if(a==="pkBest"&&pk&&pk.phase==="pick"){const P=pk.P,L=act(S).filter(z=>z.pos!=="GOL").map(z=>z.p).sort((x,y)=>penP(y,P.gkT)-penP(x,P.gkT));P.order=L.slice(0,5).map(p=>p.id);render();return true}
  return _ca.apply(this,arguments)}}
{const _vp=V.pens;V.pens=function(){let h=_vp.apply(this,arguments);try{if(!pk)return h;
  if(pk.phase==="pick"&&!/data-act="pkBest"/.test(h))h=h.replace('<h3>Escolha os 5 batedores</h3>','<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">Escolha os 5 batedores</h3><button class="chip" data-act="pkBest">Os 5 melhores</button></div>');
  if(pk.phase==="aim"){const z=pk.zSel;
    h=h.replace(/Toque no canto quando o medidor estiver no verde\./,"<b>1.</b> Toque no canto do gol. <b>2.</b> Toque em Chutar quando o ponteiro estiver no verde.");
    h=h.replace(/(<button class="pkZ" data-act="pkZone" data-v="(\d)")/g,(m,a,n)=>+n===z?a.replace('class="pkZ"','class="pkZ on"'):a);
    /* medidor e botão embaixo do gol */
    const mi=h.indexOf('<div class="pkMeter">');if(mi>=0){const me=h.indexOf("</div>",mi)+6;const meter=h.slice(mi,me).replace('<span class="pkLab l">fraco</span>','<span class="pkLab l">fraco</span><span class="pkLab c">no ponto</span>');h=h.slice(0,mi)+h.slice(me);
      const gi=h.indexOf('<div class="pkGoal">');const ge=gi>=0?h.indexOf('<span class="pkKeeper"></span></div>',gi):-1;if(ge>0){const at=ge+'<span class="pkKeeper"></span></div>'.length;
        h=h.slice(0,at)+`<div class="pkStep">${z==null?'<p class="small" style="margin:8px 0 6px">Escolha o canto primeiro.</p>':""}${meter}<button class="btn pkKick" data-act="pkKick" ${z==null?"disabled":""}>${z==null?"Chutar":"Chutar agora"}</button></div>`+h.slice(at)}}}}catch(e){logE(e)}return h}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 ".pkStep .pkMeter{height:44px!important;border-radius:22px!important;margin:8px 0 10px!important;background:#2E4236!important;border:2px solid #0E1712!important}"+
 ".pkStep .pkMeter #pkNeedle{width:8px!important;margin-left:-4px!important;background:#fff!important;box-shadow:0 0 0 2px #0E1712!important}"+
 ".pkStep .pkLab.c{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:.72rem;font-weight:800;color:#0E1712;pointer-events:none}"+
 ".pkStep .pkKick{width:100%;min-height:56px;font-size:1.1rem}.pkZ.on{background:rgba(242,194,48,.55)!important;outline:3px solid #F2C230;outline-offset:-3px}";
 document.head.appendChild(st)}}catch(e){}
