/* sketch 240 (21/dez, Marcel): no online, camisa se troca na hora que quiser, sem esperar a virada da temporada.
   No cartão de camisa do Seu Clube aparecem as cores do clube e todas as camisas compradas na loja (as do Vestiário);
   um toque troca e já vale no próximo jogo. Os 3 modelos da diretoria e o "Montar a minha" também ficam sempre abertos.
   Na Carreira offline nada muda (a camisa da temporada continua mudando na virada do ano). */
(function(){
 if(typeof kitCardH!=="function"||typeof clubAct!=="function")return;
 const isOl=car=>!!(car&&car.ol);
 /* abre a troca no online sem mexer na regra da Carreira: o "aberto" do cartão olha o passo da temporada */
 const withOpen=(fn)=>{const ss=S&&S.season;if(!ss)return fn();const st=ss.step;ss.step=0;try{return fn()}finally{ss.step=st}};
 const _kc=kitCardH;kitCardH=function(car){if(!isOl(car))return _kc.apply(this,arguments);
  let h=withOpen(()=>_kc.call(this,car));
  try{const sl=typeof KSLOT!=="undefined"?KSLOT:0,k2=sl?(car.kits||[])[sl-1]:null,eq=sl?(k2&&k2.lj&&ljOwn(k2.lj)?ljItem(k2.lj):null):typeof ljEq==="function"?ljEq("kit"):null,own=(typeof LJC!=="undefined"?LJC:[]).filter(x=>x.k==="kit"&&ljOwn(x.id));
   const cur=kitOf(car);
   const row=`<div class="olK"><button class="olKb${eq?"":" on"}" data-act="olKit" data-v=""><span class="kitS">${shirtSvg(cur)}</span><small>Cores do clube</small></button>${own.map(x=>`<button class="olKb${eq&&eq.id===x.id?" on":""}" data-act="olKit" data-v="${esc(x.id)}">${itImg(x)}<small>${esc(x.n)}</small></button>`).join("")}</div>
    ${own.length?"":`<p class="small muted" style="margin:6px 0 0">As camisas que você comprar na loja aparecem aqui.</p>`}`;
   h=h.replace("<h3>Camisa da temporada</h3>",`<h3>Camisa do clube</h3><p class="small muted" style="margin:-4px 0 8px">Troque quando quiser: vale a partir do próximo jogo.</p>${row}<div class="lb" style="margin-top:12px">Modelos nas cores do clube</div>`)
    .replace("A diretoria mandou 3 modelos. Escolha um ou monte o seu. A troca é grátis agora, antes do primeiro jogo.","Escolha um ou monte o seu.");
  }catch(e){logE(e)}return h};
 const _ca=clubAct;clubAct=function(a,v,b){const car=S&&S.car;
  if(isOl(car)){
   if(a==="olKit"){try{if(typeof KSLOT!=="undefined"&&KSLOT>0){kitsOf(car);const q=car.kits[KSLOT-1];if(v&&ljOwn(v))q.lj=v;else delete q.lj}else ljEquip(v||null,"kit");if(typeof sfxOk==="function")sfxOk();save();render()}catch(e){logE(e)}return true}
   if(a==="kitPick"||a==="kitE"||a==="kitSave"){const r=withOpen(()=>_ca.apply(this,arguments));
    /* escolheu um modelo nas cores do clube: sai da camisa da loja pra ele aparecer em campo */
    if(a!=="kitE"&&!(typeof KSLOT!=="undefined"&&KSLOT>0)){try{ljEquip(null,"kit")}catch(e){}render()}return r}}
  return _ca.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .olK{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scroll-snap-type:x mandatory}
 .olK .olKb{flex:0 0 auto;width:86px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px;border-radius:12px;border:1px solid rgba(233,238,243,.14);background:rgba(255,255,255,.03);color:inherit}
 .olK .olKb.on{border-color:#2EE6C4;box-shadow:0 0 0 2px rgba(46,230,196,.25);background:rgba(46,230,196,.08)}
 .olK .olKb small{font-size:.62rem;line-height:1.15;text-align:center;opacity:.85;max-height:2.4em;overflow:hidden}
 .olK .olKb .kitS,.olK .olKb .itI{width:58px;height:58px}
 .olK .olKb .kitS svg{width:100%;height:100%}
 `;document.head.appendChild(st)}}catch(e){}
})();
