/* sketch 217 (pedidos do Marcel, 17/dez):
   1. Tocar num jogador da lista não pula mais a tela pra cima. A lista fica onde está; aparece uma barrinha flutuante
      "Ver a ficha de X" que leva até a ficha só se você quiser (e você ainda pode tocar em outro pra trocar).
   2. Contratação nova fora dos relacionados: o hub pergunta "Relacionar pro próximo jogo?", com quem sairia,
      "Ver no elenco" ou "Agora não". Não entra sozinho. */
var M217={};
(function(){
 M217.jump=typeof toSel==="function"?toSel:function(){};
 toSel=function(){};
 /* ---------- 1. barrinha da ficha ---------- */
 function selName(){try{if(typeof rsel!=="undefined"&&rsel!=null&&S&&S.car){const p=squad(S).find(x=>x.id===rsel);if(p)return p.short||p.name}if(typeof mk!=="undefined"&&mk&&mk.sel!=null)return null}catch(e){}return null}
 function pill(){try{const old=document.getElementById("pill217");if(old)old.remove();const f=document.getElementById("selF");if(!f||typeof scr==="undefined"||scr!=="hub")return;
   const r=f.getBoundingClientRect();if(r.top<window.innerHeight-120&&r.bottom>80)return;
   const nm=selName(),b=document.createElement("button");b.id="pill217";b.type="button";b.innerHTML=(nm?"Ver a ficha de <b>"+esc(nm)+"</b>":"Ver a ficha")+' <span aria-hidden="true">'+(r.top>0?"↓":"↑")+"</span>";
   b.addEventListener("click",()=>{try{const y=f.getBoundingClientRect().top+(window.scrollY||0)-12;window.scrollTo({top:Math.max(0,y),behavior:"smooth"})}catch(e){M217.jump()}b.remove()});document.body.appendChild(b);
   if(!M217.sc){M217.sc=1;window.addEventListener("scroll",()=>{clearTimeout(M217.st);M217.st=setTimeout(()=>{const p=document.getElementById("pill217"),g=document.getElementById("selF");if(p&&g){const q=g.getBoundingClientRect();if(q.top<window.innerHeight-120&&q.bottom>80)p.remove()}else if(!p&&g)pill()},80)},{passive:true})}}catch(e){}}
 /* ---------- 2. contratação nova ---------- */
 function pend(S){const car=S.car;if(!car)return null;const ids=squad(S).map(p=>p.id);if(!car.k217){car.k217=ids;return null}
  const known=new Set(car.k217),res=S.res||[],np=res.find(p=>!known.has(p.id));
  if(!np){if(ids.some(i=>!known.has(i)))car.k217=Array.from(new Set(car.k217.concat(ids)));return null}return np}
 function sector(pos){return pos==="GOL"?0:(pos==="ZAG"||pos==="LAT")?1:(pos==="VOL"||pos==="MEI")?2:3}
 function outFor(S,np){const B=(S.bench||[]).filter(Boolean);if(!B.length)return null;const sc=sector(np.pos[0]);const same=B.filter(p=>sector(p.pos[0])===sc);const L=(same.length?same:B).slice().sort((a,b)=>a.ovr-b.ovr);return L[0]}
 function nrel(S){return S.slots.filter(z=>z.p).length+(S.bench||[]).filter(Boolean).length}
 function cardH(S,np){const room=nrel(S)<RELN,o=room?null:outFor(S,np);
  return `<div class="card r217"><p class="small muted" style="margin:0">Chegou ao elenco</p><h3 style="margin:2px 0 4px">${esc(np.name)} <span class="small muted">${np.pos.join(" ")}, ${np.ovr}</span></h3>
   <p class="small" style="margin:0 0 10px">Ele chegou fora dos relacionados, então não joga a próxima partida. Quer relacionar?</p>
   <button class="btn r217go" data-act="r217Go" data-id="${np.id}"${o?` data-out="${o.id}"`:""}>${room?"Relacionar pro próximo jogo":"Relacionar no lugar de "+esc(o?o.short||o.name:"alguém do banco")}</button>
   <div class="row" style="gap:8px;margin-top:8px"><button class="chip" data-act="r217El" data-id="${np.id}" style="flex:1">Escolher no elenco</button><button class="chip" data-act="r217No" data-id="${np.id}" style="flex:1">Agora não</button></div></div>`}
 if(typeof V!=="undefined"&&V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(S&&S.car){const np=pend(S);if(np){const c=cardH(S,np),k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):c+h}}}catch(e){logE(e)}return h}}
 function known(S,id){const car=S.car;car.k217=Array.from(new Set((car.k217||[]).concat(squad(S).map(p=>p.id),[id])))}
 const _c=clubAct;clubAct=function(a,v,b){
  if(a==="r217Go"){try{const id=+b.dataset.id,out=b.dataset.out!=null?+b.dataset.out:null;let ok=false;if(nrel(S)<RELN)ok=carUp(S,id);else if(out!=null)ok=carSwap(S,id,out);known(S,id);
    if(typeof fmsg!=="undefined"){const p=squad(S).find(x=>x.id===id);fmsg=ok?(p?p.name:"Ele")+" está relacionado pro próximo jogo.":"Não deu pra relacionar agora: escolha no elenco."}save();render()}catch(e){logE(e)}return true}
  if(a==="r217El"){try{const id=+b.dataset.id;known(S,id);htab="elenco";sub=null;swp=null;rsel=id;save();render();M217.jump()}catch(e){logE(e)}return true}
  if(a==="r217No"){try{known(S,+b.dataset.id);save();render()}catch(e){logE(e)}return true}
  if(a==="sadGo"){const r=_c.apply(this,arguments);try{M217.jump()}catch(e){}return r}
  return _c.apply(this,arguments)};
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"&&document.getElementById&&document.createElement&&document.body)setTimeout(pill,30)}catch(e){}return r};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 #pill217{position:fixed;left:50%;bottom:calc(150px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:60;border:1px solid rgba(242,201,76,.6);background:rgba(10,24,16,.94);color:#F2C94C;padding:10px 16px;border-radius:999px;font:inherit;font-size:14px;box-shadow:0 10px 30px rgba(0,0,0,.5);animation:p217 .3s cubic-bezier(.2,.9,.3,1.3) both;white-space:nowrap}
 #pill217 b{color:#fff}@keyframes p217{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
 html body #app .r217{border:1.5px solid rgba(242,201,76,.55)}`;document.head.appendChild(st)}}catch(e){}
})();
