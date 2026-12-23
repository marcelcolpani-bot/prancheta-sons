/* sketch 258 (22/dez, Marcel, jogando no online): "cadê a 2ª e a 3ª camisa no online?", "essa tela [Você] tem que ser
   mais personalizável e monetizável", "onde está a opção de jogar o lance no online? precisa ter um tempo máximo".
   1. Segunda e terceira camisa no Campeonato online e no ranking (cores do clube ou camisa da loja em cada uma).
   2. Clube > Estilo (era "Você"): camisas, escudo, moldura, bola, mosaico, festa do gol, som, narração e técnico num lugar só.
      O que você tem se usa com um toque; o que não tem abre a página do item na loja, com o preço (comprar é outro toque).
      Tudo visual: nada ali muda a força do time.
   3. Lance com o dedo em todo jogo online (ranking, duelo, desafio, Campeonato), com liga e desliga no ranking.
   4. Relógio no online: parada 60 s, intervalo 90 s, lance 15 s, pênalti 12 s. Zerou, segue como está ou vai no automático.
   5. Tela inicial: clube que ainda está no draft não diz mais que "já jogou". */
var M258={};
(function(){
 if(typeof M206==="undefined"||!M206.olGet||typeof V==="undefined")return;
 const isO=X=>!!(X&&X.car&&X.car.ol),clube=()=>{const g=M206.olGet();return g?g.S:null};
 /* 23/dez (Silvinho): o clube do online aparecia na jogadinha do Desafio do dia, da Taça e da Copa. Agora é o mesmo nome do placar. */
 M258.meu=()=>{try{if(S&&S.dlOpp&&S.dlOpp.rk){const X=clube();if(X)return X.car.me}if(S&&S.mode==="nat")return S.nat&&S.nat.gb?S.nat.gb.n:"Brasil";if(S)return meuNome(S)}catch(e){}return "Você"};
 /* ---------- 1. camisas ---------- */
 const lj=(car,j)=>{if(j===0)return ljEq("kit");const k=(car.kits||[])[j-1];return k&&k.lj&&ljOwn(k.lj)?ljItem(k.lj):null};
 const cor=(car,j)=>{const it=lj(car,j);return it?it.c.slice():kitsOf(car)[j]};M258.cor=cor;
 {const _pk=pitchKits;pitchKits=function(){const r=_pk.apply(this,arguments);try{const rk=S&&S.mode==="duel"&&S.dlOpp&&S.dlOpp.rk,X=rk?clube():isO(S)?S:null;if(!X||typeof M==="undefined"||!M||!M.opp)return r;
   const car=X.car,opp=teamCol(M.opp.key||M.opp.name,["#E9EEF3","#181E26"]);let home=true;if(!rk&&!M.done)try{home=isHome(S,seasonEvent(S.season,S))}catch(e){}
   const mine=(home?[0,1,2]:[1,0,2]).map(j=>cor(car,j)).find(k=>colDist(k[0],opp[0])>=90);if(mine)return [mine,opp];
   const p=cor(car,0),alt=[opp[1],opp[0]];return [p,colDist(p[0],alt[0])>=90?alt:colDist(p[0],"#E9EEF3")>=90?["#E9EEF3",opp[0]]:["#181E26",opp[0]]]}catch(e){logE(e)}return r}}
 if(typeof kitHeroH==="function"){const _kh=kitHeroH;kitHeroH=function(car){let h=_kh.apply(this,arguments);try{if(car&&car.ol){const it=lj(car,typeof KSLOT!=="undefined"?KSLOT:0);if(it)h=h.replace(/<div class="kitHw">[\s\S]*?<\/svg>/,`<div class="kitHw kh258">${itImg(it,"lg")}`).replace(/(<b>[^<]*<\/b><span class="muted small">)[^<]*/,"$1"+esc(it.n))}}catch(e){logE(e)}return h}}
 /* ---------- 2. estilo ---------- */
 const SEC=[["esc","Anel do escudo"],["mold","Moldura dos jogadores"],["bola","Bola do jogo"],["mos","Mosaico da torcida"],["com","Festa do gol"],["nar","Narração do gol"],["som","Música do estádio"],["tec","Roupa do técnico"]];
 const tl=(it,on)=>`<button class="et258${on?" on":""}" data-act="es258" data-v="${it.id}" aria-pressed="${on}">${itImg(it)}<b>${esc(it.n)}</b><small>${on?"Em uso":"Usar"}</small></button>`;
 const tv=it=>`<button class="et258 vd" data-act="ljVer" data-v="${it.id}">${itImg(it)}<b>${esc(it.n)}</b><small>${it.p?`<i class="mo258"></i>${it.p}`:it.ev?"em evento":it.pass?"no Patrocínio":it.prem?"Premium":""}</small></button>`;
 function secH(k,n){const L=ljShop(k),eq=ljEq(k),own=L.filter(x=>ljOwn(x.id)),vd=L.filter(x=>!ljOwn(x.id)),day=Math.floor(Date.now()/864e5),pg=vd.filter(x=>x.p),r=pg.length?day%pg.length:0,mostra=pg.slice(r).concat(pg.slice(0,r)).slice(0,5);if(!L.length)return "";
  return `<div class="es258S"><div class="es258H"><b>${n}</b><button class="lk258" data-act="es258v" data-v="${k}">Ver ${L.length}</button></div><div class="es258R"><button class="et258${eq?"":" on"}" data-act="es258x" data-v="${k}" aria-pressed="${!eq}"><span class="nd258">padrão</span><b>Padrão</b><small>${eq?"Usar":"Em uso"}</small></button>${own.map(x=>tl(x,eq&&eq.id===x.id)).join("")}${mostra.map(tv).join("")}</div></div>`}
 function estH(car){const L=ljLoad(),tot=SEC.concat([["kit"]]).reduce((a,[k])=>{const Q=ljShop(k);a[0]+=Q.filter(x=>ljOwn(x.id)).length;a[1]+=Q.length;return a},[0,0]);let crest="";try{crest=escH(car.me,64,"big")}catch(e){}
  return `<div class="card es258 es258T">${crest}<div><h3>${esc(car.me)}</h3><small class="muted">${tot[0]} de ${tot[1]} itens na coleção</small></div><button class="chip" data-act="ljOpen"><i class="mo258"></i>${L.mo} · Loja</button></div>`}
 const secs=()=>`<div class="card es258"><h3>Personalize o clube</h3><p class="small muted" style="margin:-4px 0 4px">Só visual: nada aqui deixa o time mais forte.</p>${SEC.map(([k,n])=>secH(k,n)).join("")}</div>`;
 M258.estH=estH;
 {const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(isO(S)&&htab==="car"){const car=S.car,i=h.indexOf('<div class="card kitC'),a=estH(car),b=secs();if(i>=0){const h2=M208.cutAt(h,i),kit=h.slice(i,i+h.length-h2.length);h=h.slice(0,i)+a+kit+b+h2.slice(i)}else{const d=h.lastIndexOf('<div class="dock">');h=d>0?h.slice(0,d)+a+b+h.slice(d):h+a+b}
   h=h.replace(/(<button data-act="htab" data-v="car"[^>]*>)/,"$1")}}catch(e){logE(e)}return h}}
 /* ---------- 4. relógio do online ---------- */
 const TL={ht:90,tq:15,pk:12,p:60};M258.TL=TL;
 const online=()=>typeof S!=="undefined"&&S&&typeof M!=="undefined"&&M&&!M.done&&scr==="match"&&(isO(S)||(S.mode==="duel"&&S.dlOpp&&!S.tut2&&!S.dlOpp.tut2&&!S.dlOpp.tc));
 let ck=null,t0=0,dn=0;
 const kind=()=>M.paused==="tq"?"tq":M.paused==="pk"?"pk":M.paused==="ht"?"ht":"p";
 function passo(now){if(!online()||!M.paused||M.paused==="tq_pk"||(globalThis.fxBusy237&&globalThis.fxBusy237())){ck=null;return null}
  const k=kind(),c=k==="tq"?M.tqC:k==="pk"?M.pkC:null;if((k==="tq"||k==="pk")&&(!c||c.busy)){return null}
  const id=k+"|"+M.tick+"|"+M.paused+"|"+(c?c.m:"")+"|"+M.ga+M.gf;if(id!==ck){ck=id;t0=now}
  const left=TL[k]-(now-t0)/1000;if(left>0||(dn&&now-dn<4000&&left>-4))return {k,left:Math.max(0,left),tot:TL[k]};
  ck=null;if(k==="tq")clubAct("tqGo","auto",{dataset:{v:"auto"}});else if(k==="pk")clubAct("pk230","auto",{dataset:{v:"auto"}});else{const b=document.querySelector('#app [data-act="resume"]');if(b&&b.click)b.click();else return null;if(typeof ljToast==="function")ljToast("Tempo esgotado: o jogo voltou.")}return {k,left:0,tot:TL[k],fim:1}}
 M258.passo=passo;
 const mm=s=>{s=Math.ceil(s);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
 function pinta(){try{const x=passo(Date.now());let e=document.getElementById("rl258");const ov=document.getElementById("tqOv")||document.getElementById("pkOv");
  /* 22/dez: o relógio saía da tela na hora do chute e o campo inteiro descia. Agora fica preso no título (não ocupa espaço) e só apaga */
  if(ov&&(!x||x.fim)){if(e&&ov.contains(e))e.style.opacity=0;else if(e)e.remove();return}
  if(!x||x.fim){if(e)e.remove();return}
  const host=x.k==="tq"?document.querySelector("#tqOv .tqHd"):x.k==="pk"?document.querySelector("#pkOv .tqHd"):document.querySelector('#app .dock');if(!host){if(e)e.remove();return}
  if(!e||e.parentElement!==host){if(e)e.remove();e=document.createElement("div");e.id="rl258";e.setAttribute("role","timer");e.innerHTML="<i><i></i></i><span></span>";if(x.k==="tq"||x.k==="pk")host.appendChild(e);else host.insertBefore(e,host.firstChild)}e.style.opacity=1;
  e.className=(x.k==="tq"||x.k==="pk"?"ov ":"")+(x.left<=(x.tot>30?10:5)?"fim":"");e.querySelector("i i").style.width=(x.left/x.tot*100).toFixed(1)+"%";e.querySelector("span").textContent=x.k==="tq"||x.k==="pk"?Math.ceil(x.left)+" s":"O jogo volta em "+mm(x.left)}catch(err){}}
 try{if(typeof window!=="undefined"&&window.setInterval&&typeof document!=="undefined"&&document.querySelectorAll&&document.addEventListener){window.setInterval(pinta,250);document.addEventListener("pointerdown",e=>{if(e.target&&e.target.closest&&e.target.closest("#tqOv"))dn=Date.now()},true);["pointerup","pointercancel"].forEach(k=>document.addEventListener(k,()=>{dn=0},true))}}catch(e){}
 /* ---------- 3. o liga e desliga do lance no ranking e no início ---------- */
 const tqH=()=>{const m=M205.tqMode();return `<div class="tq258"><div><b>Jogar os lances com o dedo</b><small class="muted">${m?"Nas chances do seu time, você passa e chuta. 15 segundos por lance.":"Desligado: o time joga as chances sozinho."}</small></div><button class="chip${m?" on":""}" data-act="tq258" aria-pressed="${!!m}">${m?"Ligado":"Desligado"}</button></div>`};
 const comOl=fn=>{const k=S;if(!(S&&(isO(S)||(S.mode==="duel"&&S.dlOpp))))S={mode:"duel",dlOpp:{rk:1}};try{return fn()}finally{S=k}};
 if(V.rank){const _vr=V.rank;V.rank=function(){let h=_vr.apply(this,arguments);try{const i=h.indexOf('data-act="rkGo"');if(i>=0){const j=h.indexOf("</button>",i)+9;h=h.slice(0,j)+comOl(tqH)+h.slice(j)}}catch(e){logE(e)}return h}}
 {const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(isO(S)&&htab==="jogo"&&!S.car.ol.end){const i=h.indexOf('<div class="card m250">');const t=`<div class="card">${tqH()}</div>`;if(i>=0)h=h.slice(0,i)+t+h.slice(i)}}catch(e){logE(e)}return h}}
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="tq258"){comOl(()=>{const m=M205.tqMode();_ca("tqMode",m?"0":"2",b||{dataset:{}})});render();return true}
  if(a==="es258"){const it=ljItem(v);if(it&&ljOwn(v)){ljEquip(v,it.k);if(it.k==="nar"&&typeof narPlay==="function")try{narPlay(v)}catch(e){}if(typeof sfxOk==="function")sfxOk()}render();return true}
  if(a==="es258x"){ljEquip(null,v);render();return true}
  if(a==="es258v"){_ca("ljOpen","",b||{dataset:{}});return _ca("ljTab",v,b||{dataset:{}})}
  return _ca.apply(this,arguments)};
 /* ---------- 5. tela inicial ---------- */
 {const _h=V.home;V.home=function(){let h=_h.apply(this,arguments);try{if(h.includes('<div class="card olAg">')){const X=clube();if(X&&M258.montando(X))h=h.replace(/(<div class="card olAg">[\s\S]*?<p class="small"[^>]*>)[\s\S]*?(<\/p>)/,"$1Falta terminar de montar o time. Entre pra fechar.$2")}}catch(e){logE(e)}return h}}
 M258.montando=X=>!X.season||(X.slots||[]).some(z=>!z.p)&&!(X.season.step>0)&&!(X.car.ol.log||[]).length&&(X.round!=null&&typeof NPICK!=="undefined"&&X.round<NPICK);
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 #app .es258T{display:flex;align-items:center;gap:12px}#app .es258T>div{flex:1;min-width:0}#app .es258T h3{margin:0;overflow:hidden;text-overflow:ellipsis}#app .es258T .chip{flex:none}
 #app .mo258{display:inline-block;width:12px;height:12px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE9A6,#D9A32B);margin-right:5px;vertical-align:-1px}
 #app .es258S{margin-top:16px}#app .es258H{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}#app .lk258{font:inherit;font-size:.85rem;background:none;border:0;color:#2EE6C4;padding:6px 0 6px 12px}
 #app .es258R{display:flex;gap:8px;overflow-x:auto;margin:0 -14px 0 0;padding:2px 14px 6px 2px;scroll-snap-type:x proximity;scrollbar-width:none}#app .es258R::-webkit-scrollbar{display:none}
 #app .et258{flex:0 0 96px;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;padding:10px 6px;border-radius:14px;border:1px solid rgba(233,238,243,.12);background:rgba(255,255,255,.03);color:inherit;font:inherit;min-height:122px}
 #app .et258.on{border-color:#2EE6C4;box-shadow:0 0 0 1px #2EE6C4 inset;background:rgba(46,230,196,.1)}#app .et258 b{font-size:.76rem;line-height:1.15;text-align:center;max-height:2.3em;overflow:hidden}#app .et258 small{font-size:.72rem;opacity:.75;margin-top:auto}#app .et258.on small{color:#2EE6C4;opacity:1}#app .et258.vd .itI{opacity:.85}
 #app .nd258{width:48px;height:48px;border-radius:50%;border:1px dashed rgba(233,238,243,.3);display:flex;align-items:center;justify-content:center;font-size:.6rem;opacity:.6}
 #app .kh258{display:flex;align-items:center;justify-content:center}
 #app .tq258{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,.08)}#app .card>.tq258:first-child{margin:0;padding:0;border:0}#app .tq258 b,#app .tq258 small{display:block}#app .tq258 .chip{flex:none}
 #rl258{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:.84rem;color:#C3CCD5;font-variant-numeric:tabular-nums}#rl258>i{flex:1;height:5px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden}#rl258>i>i{display:block;height:100%;border-radius:4px;background:#2EE6C4;transition:width .25s linear}#rl258.fim{color:#FF8A73}#rl258.fim>i>i{background:#FF6B4A}#tqOv .tqHd,#pkOv .tqHd{position:relative;width:100%;max-width:430px;padding-bottom:24px}#rl258.ov{position:absolute;left:0;right:0;bottom:0;margin:0;transition:opacity .15s}`;document.head.appendChild(s)}}catch(e){}
})();
