/* 343 (30/dez, Marcel): TRÊS JEITOS DE JOGAR na Carreira offline.
   0 Simular: um toque e o auxiliar joga com o seu plano e as suas ordens (as mesmas do online). Rende bem menos (SIM).
   1 Técnico: a partida como sempre, com paradas, gritos, trocas e plano. Lances, faltas e pênaltis saem sozinhos.
   2 Técnico + chutes: o de cima e você ainda bate os lances, as faltas e os pênaltis com o dedo.
   1 e 2 são a opção "Lances no jogo" de antes (tqMode 0 / 1 ou 2). Online, tutorial, Copa e Temporada não mudam. */
var J343={};
(function(){
 if(typeof ordRun!=="function"||typeof M205==="undefined")return;
 const CF=J343.CF={SIM:.028},K="elastico-jeito";let SIMON=null;
 const off=J343.off=()=>{try{return !!(S&&S.car&&!S.car.ol&&S.mode==="carr"&&!S.tut2)}catch(e){return false}};
 const simOn=()=>{if(SIMON==null)try{SIMON=localStorage.getItem(K)==="0"}catch(e){SIMON=false}return SIMON};
 const jeito=J343.jeito=()=>off()&&simOn()?0:M205.tqMode()?2:1;
 J343.set=v=>{SIMON=+v===0;try{localStorage.setItem(K,SIMON?"0":"")}catch(e){}if(+v===1&&M205.tqMode())clubAct("tqMode","0",{dataset:{}});if(+v===2&&!M205.tqMode())clubAct("tqMode","2",{dataset:{}})};
 /* simulando, nada para pra você jogar com o dedo */
 {const _t=M205.tqMode;M205.tqMode=function(){try{if(M&&M.j3&&!M.done)return 0}catch(e){}return _t.apply(this,arguments)}}
 {const _m=mult;mult=function(T,s){const v=_m.apply(this,arguments);try{if(T===S&&M&&M.j3&&!M.done)return v*(1-CF.SIM)}catch(e){}return v}}
 /* ordens: as do online, guardadas na carreira offline */
 const ORD0=()=>({rules:[{q:"perd",min:60,p:"pressao"},{q:"emp",min:75,p:"pressao"},{q:"ganh",min:75,p:"retranca"}],sn:2,sm:65,yel:1,rest:70,gr:"aux",v6:1});
 {const _o=ordOf;ordOf=function(car){if(car&&!car.ol&&S&&S.car===car&&S.mode==="carr"){const o=car.j3o||(car.j3o=ORD0());if(!o.v6){o.v6=1;if(o.rest===50)o.rest=70;/* 356: agora o fôlego cai de verdade entre os jogos */}return o}return _o.apply(this,arguments)}}
 J343.txt=()=>{let t="";try{t=ordTxt(S.car)}catch(e){logE(e)}const o=ordOf(S.car);return t.replace(/\.$/,"")+(o.gr==="eu"?"; se for grave, o jogo te chama.":"; lesão e expulsão o auxiliar resolve.")};
 /* lesão e expulsão: o auxiliar se vira */
 function socorro(){S.slots.forEach((s,i)=>{if(s.p&&s.p.hurt&&!s.out&&s.pos!=="GOL")ordSub(S,M,i,"lesão");if(s.p&&s.p.hurt&&s.pos==="GOL")ordSub(S,M,i,"lesão")});
  const v=S.slots.find(s=>!s.p&&s.hole&&(s.pos==="GOL"||s.pos==="ZAG")&&!s.j3);if(!v||M.subs>=MAXSUB)return;v.j3=1;
  let bi=-1,bs=-1;S.bench.forEach((p,k)=>{if(!p||p.left||p.hurt||p.unav>0||!canPlay(p,v.pos))return;const q=ovrAt(p,v.pos);if(q>bs){bs=q;bi=k}});if(bi<0)return;
  const sai=S.slots.filter(s=>s.p&&!s.out&&["ATA","PON","MEI"].includes(s.pos)).sort((a,b)=>a.p.ovr-b.p.ovr)[0];if(!sai)return;
  const inn=S.bench[bi],out=sai.p;inn.nota=6;inn.ms=MS();v.p=inn;v.hole=false;sai.p=null;sai.hole=true;S.bench[bi]=out;out.left=true;M.subs++;M.cur=null;M.log.unshift({m:M.min,t:"Auxiliar: com um a menos, entra "+inn.name+" e sai "+out.name+"."})}
 /* roda até o fim, ou até algo grave se você pediu pra ser chamado */
 function roda(){let g=0;while(!M.done&&g++<60){ordRun(S,M);stepTick(S,M);
   if(M.pkC)M230.sim(M,"auto");if(M.tqC)M211.sim(M,"auto");
   if(M.paused==="red"&&!M.done){if(ordOf(S.car).gr==="eu")return false;socorro()}M.paused=null;M.alert=null}
  S.slots.forEach(s=>{delete s.j3});return M.done}
 J343.simula=()=>{prepJogo();if(!M||!M.opp)return false;M.j3=1;const o=ordOf(S.car);saveBase(S);if(o.rest&&typeof M253!=="undefined"&&M253.rest)M253.rest(S,M);M.manualPens=false;S.ent=entros(S);S.form0=S.form;M.p0=prof(S);M.o0=prof(M.opp);M.cur=null;return true};
 const segue=()=>{if(roda()){hold=0;M.sgf=M.gf;M.sga=M.ga;stab="res";go("sumula")}else{hold=0;go("match");tab="time";render()}};
 J343.segue=segue;
 /* chamado no meio: resolveu, a simulação continua */
 {const _l=loop;loop=function(){if(M&&M.j3&&!M.done&&!M.paused){clearTimeout(timer);segue();return}return _l.apply(this,arguments)}}
 /* ---------- telas ---------- */
 /* 344 (Silvinho): a escolha mora num lugar só, em cima do botão de começar. Cada frase se explica sozinha. */
 const N=[["Simular","O auxiliar joga por você, seguindo as suas ordens. É mais rápido, mas o time rende menos."],["Técnico","Você assiste e comanda: grito, troca e plano. Os chutes saem sozinhos."],["Técnico + chutes","Você comanda e ainda chuta com o dedo: lances, faltas e pênaltis."]];
 const barra=()=>{const j=jeito(),t=M205.tqMode();return `<div class="j3B" role="group" aria-label="Jeito de jogar">${N.map((x,i)=>`<button data-act="j3Set" data-v="${i}" class="${i===j?"on":""}" aria-pressed="${i===j}">${x[0]}</button>`).join("")}</div><div class="j3T"><p>${N[j][1]}</p>${j===0?`<button data-act="j3Ord">Ver as ordens</button>`:j===2?`<button data-act="tqMode" data-v="${t===2?1:2}" aria-label="Lances com o dedo: ${t===2?"em todo jogo":"só em jogo grande"}. Tocar para trocar.">Lances: ${t===2?"todo jogo":"jogo grande"}</button>`:""}</div>`};
 if(V.pre){const _p=V.pre;V.pre=function(){let h=_p.apply(this,arguments);try{if(!off()||!M||!M.opp)return h;const j=jeito();
   h=h.replace(/<div style="margin-top:8px"><div class="row tqSet"[\s\S]*?<\/div><\/div>/,"");
   const i=h.lastIndexOf('<div class="dock">');if(i<0)return h;let d=h.slice(i),a=h.slice(0,i);d=d.replace('<div class="dock">','<div class="dock j3D">'+barra());if(j===0)d=d.replace(/data-act="kick"([^>]*)>[^<]*</,'data-act="j3Go"$1>Simular a partida<');
   return a+d}catch(e){logE(e)}return h}}
 if(V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(off()&&jeito()===0)h=h.replace(/<div class="dock">\s*<button class="btn"([^>]*)data-act="prep"([^>]*)>[^<]*<\/button>\s*<\/div>/,'<div class="dock j3H"><button class="btn alt" data-act="prep">Preparar</button><button class="btn" data-act="j3Sim">Simular o jogo</button></div>')}catch(e){logE(e)}return h}}
 if(V.sumula){const _s=V.sumula;V.sumula=function(){let h=_s.apply(this,arguments);try{if(M&&M.j3){const c=`<p class="small j3S" style="margin:8px 2px"><b>Partida simulada pelo auxiliar.</b> Com você no banco o time rende mais.</p>`,k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}
 V.j3ord=function(){const o=ordOf(S.car);let h=V.olord();
  h=h.replace("Plano pré-programado</h2>","Ordens pro auxiliar</h2>").replace(/data-act="go" data-to="hub"/,'data-act="j3Volta"').replace(/Vale quando você não entra pra jogar ao vivo\.|A rodada roda sozinha no horário combinado, com ou sem você\./,"Vale quando você simula a partida.").replace('data-act="olOrdSave"','data-act="j3OrdSave"').replace("Salvar plano","Salvar ordens");
  const c=`<div class="card"><h3>Lesão ou expulsão</h3><div class="ordR"><span>Se acontecer</span>${ordSel("j3gr",[["aux","o auxiliar resolve"],["eu","para o jogo e me chama"]],o.gr||"aux")}</div></div>`,i=h.lastIndexOf('<div class="dock">');return h.slice(0,i)+c+h.slice(i)};
 {const _c=clubAct;clubAct=function(a,v,b){
   if(a==="j3Set"&&off()){J343.set(v);render();return true}
   if(a==="j3Ord"&&off()){J343.de=scr;go("j3ord");return true}
   if(a==="j3Volta"||a==="j3OrdSave"){if(a==="j3OrdSave"){ordReadDom(S.car);try{const e=document.getElementById("j3gr");if(e)ordOf(S.car).gr=e.value}catch(e){}save()}if(J343.de==="pre"&&M&&M.opp&&!M.tick)go("pre");else go("hub");return true}
   if((a==="j3Sim"||a==="j3Go")&&off()){clubAct("prep","",{dataset:{}});if(J343.simula())segue();return true}
   return _c.apply(this,arguments)}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .j3B{display:grid;grid-template-columns:1fr 1fr 1.35fr;gap:4px;background:#19222D;border-radius:12px;padding:4px;margin:0 0 8px}.j3B button{min-height:44px;border:0;border-radius:9px;background:transparent;color:#B4C0CB;font:inherit;font-size:.9rem;padding:4px 6px;line-height:1.15}.j3B button.on{background:#2C3845;color:#E9EEF3;font-weight:700;box-shadow:inset 0 0 0 1.5px #2EE6C4}
 .dock.j3H{display:grid!important;grid-template-columns:1fr 1.6fr;gap:8px}.dock.j3H .btn{margin:0!important;width:100%}.j3T{display:flex;align-items:center;gap:10px;margin:0 2px 8px;min-height:44px}.j3T p{flex:1;margin:0;font-size:14px;line-height:1.3;color:#C9D3DC;text-align:left}.j3T button{flex:0 0 auto;max-width:38%;min-height:44px;padding:4px 10px;border:1px solid #2C3845;border-radius:10px;background:#19222D;color:#2EE6C4;font:inherit;font-size:13px;line-height:1.2}
 /* 347 (Silvinho): rodapé do pré-jogo baixo e encostado na borda. Aqui não tem o menu de baixo, então sai o vão de 68px que o .dock guarda pra ele; o toque passa um pouco do desenho.
    calc() de propósito: é a exceção pedida ao mínimo de 14px do clareza.js */
 body.nv #app:has(.j3D),#app:has(.j3D){padding-bottom:0;margin-bottom:calc(-1*env(safe-area-inset-bottom,0px))}
 body.nv .dock.j3D,.dock.j3D{bottom:0;margin-top:8px;padding:12px 14px calc(max(env(safe-area-inset-bottom,0px),4px) + 4px)}
 .j3D .j3B{padding:3px;gap:3px;margin:0 0 4px;border-radius:10px}.j3D .j3B button{position:relative;min-height:34px;padding:2px 4px;font-size:.84rem;border-radius:8px;white-space:nowrap}.j3D .j3B button::after{content:"";position:absolute;inset:-9px 0 -3px}
 .j3D .j3T{gap:8px;margin:0 2px 5px;min-height:32px}#app .j3D .j3T p{font-size:calc(12.5px)!important;line-height:1.25;letter-spacing:-.01em}#app .j3D .j3T button{position:relative;max-width:none;min-height:32px;padding:2px 7px;border-radius:9px;font-size:calc(12.5px)!important;white-space:nowrap}.j3D .j3T button::after{content:"";position:absolute;inset:-4px 0 -4px}
 #app .dock.j3D .btn{min-height:46px;padding-top:6px;padding-bottom:6px;font-size:1.06rem;margin:0}
 `;document.head.appendChild(st)}}catch(e){}
})();
