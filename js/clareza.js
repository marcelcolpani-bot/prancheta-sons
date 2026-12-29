/* 338 (29/dez, Marcel): geral de clareza no celular. Carrega por último. Só visual: nada aqui mexe em regra nem em sorteio.
   1. LETRA: nada de leitura abaixo de 14 px e nenhum rótulo abaixo de 12. As regras de tamanho estão espalhadas em mais de cem
      arquivos, então aqui o ajuste é feito uma vez só, depois que todas carregaram: 12 a 13,9 vira 14; 11 a 11,9 vira 13; menor que 11 vira 12.
      Peça que não cabe (carta, escudo, camisa) fica de fora em FORA.
   2. TOQUE: botão, aba e linha com 44 px de altura.
   3. CORES PARA DALTÔNICOS (opcional): o verde de "bom" vira azul, o vermelho de "ruim" vira laranja, e as camisas dos dois times
      são conferidas do jeito que o daltônico enxerga. Forma e texto continuam dizendo a mesma coisa sem a cor. */
var CLA={};
(function(){
 const real=typeof document!=="undefined"&&!!document.styleSheets&&!!document.head&&typeof document.createElement==="function";
 const KEY="elastico-dalt";let on=false;try{on=localStorage.getItem(KEY)==="1"}catch(e){}
 CLA.dalt=()=>on;
 /* ---------- o que o daltônico vê (Viénot 1999, em luz linear) ---------- */
 const lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)},gam=v=>{v=Math.max(0,Math.min(1,v));return 255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055)};
 CLA.ve=(hex,t)=>{const [r,g,b]=hexRgb(hex).map(lin);const a=t==="p"?[.1124*r+.8876*g,.1124*r+.8876*g,.004*r-.004*g+b]:[.2927*r+.7073*g,.2927*r+.7073*g,-.0223*r+.0223*g+b];return a.map(gam)};
 CLA.dist=(a,b)=>Math.min(...["p","d"].map(t=>{const x=CLA.ve(a,t),y=CLA.ve(b,t);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])}),colDist(a,b));
 if(typeof pitchKits==="function"){const _pk=pitchKits;pitchKits=function(){const k=_pk.apply(this,arguments);try{if(on&&CLA.dist(k[0][0],k[1][0])<95){const c=[[k[1][1],k[1][0]],["#F2EFE4",k[1][0]],["#16261D","#F2EFE4"],["#2B6CB0","#F2EFE4"],["#F2C230","#16261D"]];let m=k[1],d=-1;for(const q of c){const z=CLA.dist(k[0][0],q[0]);if(z>=95){m=q;break}if(z>d){d=z;m=q}}return [k[0],m]}}catch(e){}return k}}
 if(!real)return;
 /* ---------- letra ---------- */
 const FORA=/\.(fig|fA|fB|fita|card3|cFace|esc|shirt|camV|tcC|kitP|pfb? )|\.tq211 \.tp|svg|\.ico|\.nvI|\.arm|\.pkLab|\.pbD/;
 const px=v=>{const m=/^([\d.]+)(rem|px)$/.exec(v||"");return m?+m[1]*(m[2]==="rem"?16:1):null};
 const novo=f=>f>=14||f<8?null:f>=12?14:f>=11?13:12;
 const feito=new WeakSet(),pint=[];
 function regras(L,fn){for(const r of L){if(r.style&&r.selectorText)fn(r);if(r.cssRules&&r.cssRules.length)regras(r.cssRules,fn)}}
 function letra(r){const f=px(r.style.fontSize);if(f==null||FORA.test(r.selectorText))return;let n=novo(f);if(n===14&&/\.nm\b/.test(r.selectorText))n=13;if(n)r.style.setProperty("font-size",n/16+"rem",r.style.getPropertyPriority("font-size"))}
 /* ---------- cor ---------- */
 const PROPS=["color","background-color","background-image","border-color","border-top-color","border-left-color","border-bottom-color","border-right-color","fill","stroke","box-shadow"];
 const RX=/rgba?\(([^)]+)\)|#[0-9a-f]{6}\b/gi;
 function hsl(r,g,b){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0;if(d){h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,d?d/(1-Math.abs(2*l-1)):0,l]}
 function troca(c){let a=[],al=null;if(c[0]==="#")a=hexRgb(c);else{a=c.replace(/[^\d.,\s/]/g,"").split(/[\s,/]+/).filter(Boolean).map(Number);al=a[3];a=a.slice(0,3)}
  const [h,s,l]=hsl(...a);if(s<.28||l<.3)return c;const H=h>=85&&h<=158?212:h>=338||h<=22?34:null;if(H==null)return c;
  return `hsla(${H},${Math.round(Math.max(s,.75)*100)}%,${Math.round(Math.min(.72,Math.max(.56,l))*100)}%,${al==null?1:al})`}
 CLA.troca=troca;
 const FORAC=/pitch|\.pk|tqPitch|tq211 svg|bandeira|flag|esc|kit|shirt|\.tt|pvG|elGol|brilho/i;
 function cor(r){if(FORAC.test(r.selectorText))return;for(const p of PROPS){const v=r.style.getPropertyValue(p);if(!v||!/rgb|#/.test(v))continue;const n=v.replace(RX,troca);if(n!==v)pint.push([r,p,v,n,r.style.getPropertyPriority(p)])}
  for(const p of ["--green","--red"]){const v=r.style.getPropertyValue(p).trim();if(v)pint.push([r,p,v,p==="--green"?"#5AA9FF":"#FF9F2E",r.style.getPropertyPriority(p)])}}
 function pinta(){for(const [r,p,v,n,q] of pint)r.style.setProperty(p,on?n:v,q)}
 let qtd=-1;
 function passa(){const F=[...document.styleSheets];if(F.length===qtd)return;qtd=F.length;let nov=false;for(const f of F){if(feito.has(f))continue;let R;try{R=f.cssRules}catch(e){feito.add(f);continue}if(!R)continue;feito.add(f);nov=true;regras(R,r=>{letra(r);cor(r)})}if(nov&&on)pinta()}
 CLA.passa=passa;
 function marca(){try{document.documentElement.classList.toggle("dalt",on)}catch(e){}}
 const st=document.createElement("style");st.textContent=`
 #app .chip,#app [data-act="htab"],#app [data-act="v2seg"],#app [data-act="cpSel"],#app [data-act="tmSel"],#app [data-act="mTab"],#app [data-act="mPos"],#app [data-act="spd3"],#app [data-act="ptab"],#app [data-act="stab"],#app [data-act="tab"]{min-height:44px!important}
 #app .chip{display:inline-flex;align-items:center;justify-content:center}
 .tq211 .tqLupa small{font-size:13px!important;opacity:.85!important}.tq211 .tqSc,.tq211 .tqHint{font-size:15px!important}.tq211 .tqHint{opacity:.9!important}.tq211 .tqMin{font-size:14px!important;opacity:.8!important}.tq211 .tqSub{font-size:15px!important;opacity:.9!important}.tq211 .tqAuto{font-size:15px!important;min-height:44px;opacity:.95!important}
 .dalt .tq211 .tqLbl.bad,.dalt .tq211 .tqRes.b{color:#FF9F2E!important}.dalt .tq211 .tqLbl.good{color:#7CC0FF!important}`;
 document.head.appendChild(st);feito.add(st.sheet);
 marca();passa();if(document.readyState!=="complete")addEventListener("load",()=>{qtd=-1;passa()});
 if(typeof render==="function"){const _r=render;render=function(){const x=_r.apply(this,arguments);try{passa()}catch(e){}return x}}
 /* ---------- botão: tela inicial e partida ---------- */
 const bt=()=>`<button class="chip" data-act="daltT" aria-pressed="${on}">Cores para daltônicos${on?": ligado":""}</button>`;
 if(typeof V!=="undefined"&&V.home){const _h=V.home;V.home=function(){const h=_h.apply(this,arguments);return h.replace(/(<button class="chip" data-act="rmT"[^>]*>[^<]*<\/button>)/,m=>m+bt())}}
 if(typeof V!=="undefined"&&V.match){const _m=V.match;V.match=function(){const h=_m.apply(this,arguments);return h.replace(/(<button class="chip" data-act="vibT"[^>]*>[^<]*<\/button>)/,m=>m+bt())}}
 if(typeof clubAct==="function"){const _c=clubAct;clubAct=function(a){if(a==="daltT"){on=!on;try{localStorage.setItem(KEY,on?"1":"0")}catch(e){}marca();pinta();render();return true}return _c.apply(this,arguments)}}
})();
