/* sketch 226: conversa com o insatisfeito mais rica (Marcel: "opções de conversa ainda estão defasadas").
   Além de venda, aumento, minutos e papel de referência, entram:
   - Ouvir o que ele tem a dizer: chance alta, mas só alivia (a chateação baixa um nível; se era leve, passa).
   - Mostrar o plano dele no clube: o ambicioso e o veterano escutam; o mercenário não.
   - Dar a braçadeira de capitão: só pra quem é dos melhores e tem pelo menos 23 anos; o capitão antigo sente.
   - Pedir pro capitão conversar com ele: depende da liderança do capitão.
   - Cobrar postura: arriscado. Se der errado, a chateação piora um nível.
   As opções aparecem conforme o motivo, o perfil e o momento; a chance de cada uma aparece no botão. */
var M226={};
(function(){
 if(typeof window==="undefined"||!window.talkCh202||!window.talkApply200||typeof M198==="undefined")return;
 const NEW={escutar:"Ouvir o que ele tem a dizer",plano:"Mostrar o plano dele no clube",cap:"Dar a braçadeira de capitão",capc:"Pedir pro capitão conversar com ele",cobrar:"Cobrar postura"};
 const BASE={escutar:[0,0.8,0.66,0.5],plano:[0,0.6,0.45,0.3],cap:[0,0.82,0.68,0.52],capc:[0,0.62,0.48,0.32],cobrar:[0,0.5,0.34,0.2]};
 const top=(S,p,n)=>squad(S).slice().sort((x,y)=>y.ovr-x.ovr).slice(0,n).includes(p);
 const capP=S=>{try{return S.cap!=null?squad(S).find(x=>x.id===S.cap):null}catch(e){return null}};
 const _ch=window.talkCh202;window.talkCh202=(S,p,o)=>{if(!BASE[o])return _ch(S,p,o);const L=p.sadL||2,pf=pfOf(p),t=typeof perfOf==="function"?perfOf(p):"";let c=BASE[o][L];
  if(o==="escutar")c+=(pf==="L"?0.08:0)+(t==="Sensível"?0.08:0)-(pf==="M"?0.1:0);
  if(o==="plano"){const T=S.season,pos=T&&typeof standing==="function"?standing(T).findIndex(r=>r.me)+1:9,n=T&&T.tab?T.tab.length:16;c+=(pf==="A"?0.12:pf==="V"?0.08:pf==="M"?-0.22:0)+(pos&&pos<=n/3?0.1:pos>n*2/3?-0.1:0)}
  if(o==="cap")c+=(t==="Vaidoso"?0.1:0)+(pf==="V"?0.06:0);
  if(o==="capc"){const k=capP(S),lb=k&&typeof capB==="function"?capB(k):0;c+=clamp((lb||0)*0.04,-0.1,0.15)}
  if(o==="cobrar")c+=(t==="Chinelinho"?0.15:0)+(t==="Sensível"?-0.15:0)+(pf==="A"?0.05:0);
  if(p.prB)c-=0.2;return clamp(c,0.05,0.9)};
 const _can=window.talkCan202;window.talkCan202=(S,p,o)=>{if(!BASE[o])return _can(S,p,o);
  if(o==="cap")return S.cap!==p.id&&(p.age||25)>=23&&top(S,p,6);
  if(o==="capc"){const k=capP(S);return !!(k&&k!==p)}
  if(o==="plano")return (p.age||25)<=30||pfOf(p)==="V";return true};
 const _ap=window.talkApply200;window.talkApply200=function(S,p,o){if(!BASE[o])return _ap.apply(this,arguments);const clr=t=>{p.sad=false;p.sadL=0;p.sadN=0;p.moral=clamp((p.moral||0)+0.5,-5,5);return t};
  if(o==="escutar"){if((p.sadL||1)<=1)return clr(p.name+" desabafou e saiu mais leve. Passou.");const L=p.sadL-1,x=M198.SADL[L];p.sadL=L;p.sadN=Math.min(p.sadN||x.n,x.n);p.moral=clamp((p.moral||0)+0.2,-5,5);return p.name+" desabafou. A chateação baixou um nível; dá pra resolver de vez numa próxima conversa."}
  if(o==="plano")return clr(p.name+" gostou de ouvir o que você pensa pra ele e decidiu ficar focado.");
  if(o==="cap"){const old=capP(S);S.cap=p.id;if(old&&old!==p)old.moral=clamp((old.moral||0)-0.4,-5,5);return clr(p.name+" agora é o capitão."+(old&&old!==p?" "+old.name+" não gostou de perder a braçadeira.":""))}
  if(o==="capc"){const k=capP(S);return clr((k?k.name:"O capitão")+" chamou "+p.name+" pra conversar no vestiário. Resolvido.")}
  if(o==="cobrar")return clr(p.name+" ouviu a cobrança, baixou a cabeça e prometeu responder em campo.");return ""};
 const _tk=window.talk200;window.talk200=function(S,id,o){const p=squad(S).find(x=>x.id===id),L0=p?p.sadL:0;let r=_tk.apply(this,arguments);try{if(BASE[o]&&typeof r==="string"&&/^undefined/.test(r)){const why={escutar:p.name+" não quis abrir o jogo.",plano:p.name+" não comprou o plano.",cap:p.name+" não quis a braçadeira agora.",capc:"A conversa com o capitão não adiantou.",cobrar:p.name+" não gostou da cobrança."}[o];r=r.replace(/^undefined/,why);
   if(o==="cobrar"&&p&&p.sad&&(p.sadL||1)<3){p.sadL=(p.sadL||1)+1;const x=M198.SADL[p.sadL];p.sadN=Math.max(p.sadN||0,x.n);r+=" A chateação piorou um nível."}}}catch(e){}return r};
 /* botões novos na ficha, junto dos antigos */
 const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{if(!S||!S.car||S.car.ol||!p.sad||!squad(S).includes(p))return h;const left=window.talkLeft202(S,p);if(!left)return h;
   const used=o=>{try{const key=o;return p.tk&&p.tk[key]&&p.tw&&p.tk[key]===p.tw.k}catch(e){return false}};
   const ct=c=>c>=0.65?"alta":c>=0.4?"média":"baixa";
   const btns=Object.keys(NEW).filter(o=>window.talkCan202(S,p,o)).map(o=>used(o)?`<button class="chip" disabled>${NEW[o]} (já tentou)</button>`:`<button class="chip" data-act="sadT" data-v="${o}" data-id="${p.id}">${NEW[o]} · chance ${ct(window.talkCh202(S,p,o))}</button>`).join("");
   const i=h.indexOf('data-act="sadT"');if(i<0)return h;const rowEnd=h.indexOf("</div>",i);if(rowEnd<0)return h;h=h.slice(0,rowEnd)+btns+h.slice(rowEnd)}catch(e){logE(e)}return h};
 M226.ok=1;
})();
/* personalidade nos filtros do mercado (pedido do Marcel) e no elenco */
(function(){
 if(typeof mkList!=="function"||typeof TRAITS==="undefined")return;
 const PFL={A:"Ambicioso",M:"Mercenário",V:"Veterano",L:"Leal ao clube",E:"Equilibrado"};
 const _ml=mkList;mkList=function(S,src){let L=_ml.apply(this,arguments);try{if(typeof mk!=="undefined"&&mk&&Array.isArray(L)){if(mk.pers)L=L.filter(x=>perfOf(x.p)===mk.pers);if(mk.carr)L=L.filter(x=>pfOf(x.p)===mk.carr)}}catch(e){}return L};
 if(typeof V!=="undefined"&&V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(typeof htab!=="undefined"&&htab==="merc"&&typeof mk!=="undefined"&&(mk.tab||"buy")==="buy"&&/class="mk2Bar"|data-mk="src"/.test(h)&&!/data-mk="pers"/.test(h)){
   const sel=`<div class="mkF"><div><div class="lb">Personalidade</div><select data-mk="pers"><option value="">Qualquer</option>${TRAITS.map(t=>`<option value="${esc(t)}" ${mk.pers===t?"selected":""}>${esc(t)}</option>`).join("")}</select></div><div><div class="lb">Perfil de carreira</div><select data-mk="carr"><option value="">Qualquer</option>${Object.keys(PFL).map(k=>`<option value="${k}" ${mk.carr===k?"selected":""}>${PFL[k]}</option>`).join("")}</select></div></div>`;
   const sel2=sel.replace('<div class="mkF">','<div class="mkF pers226">');if(/class="mk2Bar"/.test(h)){const i=h.indexOf('class="mk2Bar"'),e=h.indexOf('</div>',i);h=h.slice(0,e+6)+sel2+h.slice(e+6)}else h=h.replace(/(<div class="lb" style="margin-top:6px">Posição<\/div>)/,sel+"$1");
   if(mk.pers||mk.carr)h=h.replace(/(<button class="chip" data-act="mAff")/,`<button class="chip" data-act="mPersClr">Tirar filtro de perfil</button>$1`)}}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`html body #app .pers226{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 4px}html body #app .pers226 select{width:100%;min-height:40px}`;document.head.appendChild(st)}}catch(e){}
 const _c=clubAct;clubAct=function(a,v,b){if(a==="mClr"&&typeof mk!=="undefined"){mk.pers="";mk.carr=""}if(a==="mPersClr"){mk.pers="";mk.carr="";mk.sel=null;render();return true}return _c.apply(this,arguments)};
})();
