/* Pacote visual (22/dez, Marcel): cor do símbolo do escudo.
   1. O técnico escolhe a cor do símbolo (Personalizar o clube, aba Escudo; e na fundação do clube online). Sem escolha, fica automática.
      Guardado em car.sCor[nome do clube]. Só visual: não mexe em camisa, campinho nem em cores do clube.
   2. Símbolo em cima de duas cores (listras, diagonal, faixa...) ganha contorno quando uma das cores do fundo é parecida com a dele. */
(function(){try{
 if(typeof escDraw!=="function"||typeof escH!=="function")return;
 let CUR=null;
 const car0=()=>typeof S!=="undefined"&&S&&S.car||null,limpo=n=>String(n||"").replace(/ \d+$/,"");
 const corDe=n=>{const c=car0(),m=c&&c.sCor;return m&&m[limpo(n)]||null};
 const com=(cor,fn)=>{const a=CUR;CUR=cor||null;try{return fn()}finally{CUR=a}};
 const lum=h=>{const v=parseInt(String(h).slice(1),16);return .299*(v>>16&255)+.587*(v>>8&255)+.114*(v&255)};
 const _d=escDraw;escDraw=function(f,pt,sy,si,c1,c2,w){let h=_d.apply(this,arguments);try{
  h=h.replace(/<i class="eS" style="([^"]*)"><\/i>/,(m,st)=>{const k=st.match(/background:(#[0-9A-Fa-f]{6});/);if(!k)return m;const cor=CUR||k[1];st=st.replace(k[0],`background:${cor};`);
   const F=pt?[c1,c2].concat(ESC3?[ESC3]:[]):[c1];let o="";
   if(pt&&CUR||F.some(c=>colDist(c,cor)<(pt?120:70))){const p=(st.match(/-webkit-mask-position:([\d.]+)% ([\d.]+)%/)||[]),im=(st.match(/-webkit-mask-image:(url\([^)]+\))/)||[])[1];
    if(p[1]!=null&&im){const e="var(--sc)",P=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[.7,-.7],[-.7,.7],[-.7,-.7]].map(([x,y])=>`calc(${p[1]}% + ${e}*${x}) calc(${p[2]}% + ${e}*${y})`).join(","),I=P.replace(/calc\([^,]*?\) calc\([^,]*?\)(?=,|$)/g,im);
     const s2=st.replace(`background:${cor};`,`background:${lum(cor)>120?"#10151B":"#F3F6F9"};`).replace(/(-webkit-)?mask-image:[^;]+;/g,"").replace(/(-webkit-)?mask-position:[^;]+;?/g,"").replace(/;?$/,";");
     o=`<i class="eS eSC" style="${s2}-webkit-mask-image:${I};mask-image:${I};-webkit-mask-position:${P};mask-position:${P}"></i>`}}
   return o+`<i class="eS" style="${st}"></i>`})}catch(e){}return h};
 const _h=escH;escH=function(nm){const a=arguments;return com(corDe(nm),()=>_h.apply(this,a))};
 /* editor e fundação: a peça mostrada segue a cor escolhida ali */
 const corZ=z=>typeof setup!=="undefined"&&setup&&setup.olz===z?z.sc:(car0()?corDe(car0().me):null);
 if(typeof escTile==="function"){const _t=escTile;escTile=function(z){const a=arguments;return com(corZ(z),()=>_t.apply(this,a))}}
 if(typeof olEscPv==="function"){const _o=olEscPv;olEscPv=function(z){const a=arguments;return com(z&&z.sc,()=>_o.apply(this,a))}}
 if(typeof escPv==="function"){const _p=escPv;escPv=function(){const a=arguments,c=car0();return com(c&&corDe(c.me),()=>_p.apply(this,a))}}
 const PAL=["#F2C230","#B8862F"].concat(KPAL,["#E86FA6","#6B4A2B","#12284C"]);
 const pal=(on,act)=>`<div class="lb">Cor do símbolo</div><div class="pal"><button class="pc pcA${on?"":" on"}" data-act="${act}" data-k="sc" data-v="" aria-label="cor automática">Auto</button>${PAL.map(x=>`<button class="pc${on===x?" on":""}" style="background:${x}" data-act="${act}" data-k="sc" data-v="${x}" aria-label="cor do símbolo"></button>`).join("")}</div>`;
 if(typeof custCardH==="function"){const _c=custCardH;custCardH=function(car){let h=_c.apply(this,arguments);try{if(!car)return h;const p=pal(corDe(car.me),"scSet");
  if(!isOwner(car)){h=h.replace("Personalizar o clube</b> <span class=\"muted small\">só para o dono</span>","Personalizar o clube</b> <span class=\"muted small\">cor do símbolo; o resto é do dono</span>").replace(/<\/details>\s*$/,`<div class="czH" style="margin-top:12px">${escH(car.me,64,"big")}<div><b>${esc(car.me)}</b></div></div>${p}</details>`);if(SCO)h=h.replace('<details class="card fold"','<details open class="card fold"')}
  else{const i=h.indexOf('<div class="lb">Símbolo</div>');if(i>=0)h=h.slice(0,i)+p+h.slice(i);if(SCO)h=h.replace('<details class="card fold cust">','<details open class="card fold cust">')}}catch(e){logE(e)}return h}}
 let SCO=false;
 if(typeof V!=="undefined"&&V.olnew){const _n=V.olnew;V.olnew=function(){let h=_n.apply(this,arguments);try{const i=h.indexOf('<div class="lb">Símbolo</div>');if(i>=0)h=h.slice(0,i)+pal(olZ().sc,"olSc")+h.slice(i)}catch(e){logE(e)}return h}}
 if(typeof clubAct==="function"){const _a=clubAct;clubAct=function(a,v,b){
  if(a==="scSet"){const c=car0();if(!c)return true;const n=limpo(c.me),m=Object.assign({},c.sCor);if(v)m[n]=v;else delete m[n];c.sCor=m;SCO=true;save();render();return true}
  if(a==="olSc"){olRead().sc=v||null;render();return true}
  if(a!=="czSet"&&a!=="czT")SCO=false;
  return _a.apply(this,arguments)}}
 if(typeof carNew==="function"){const _w=carNew;carNew=function(){const F=typeof setup!=="undefined"&&setup&&setup.olc?setup.olFund:null,sc=F&&setup.olz&&setup.olz.sc,c=_w.apply(this,arguments);if(sc&&c&&c.me===F.n)c.sCor={[limpo(c.me)]:sc};return c}}
 if(typeof czRename==="function"){const _r=czRename;czRename=function(car){const o=car&&car.me,r=_r.apply(this,arguments);try{if(car&&car.me!==o&&car.sCor&&car.sCor[limpo(o)])car.sCor[limpo(car.me)]=car.sCor[limpo(o)]}catch(e){logE(e)}return r}}
 if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=".esc .eSC{--sc:max(.8px,calc(var(--w)*.026));clip-path:inset(calc(var(--sc)*1.1))}.pc.pcA{background:#1b222b;color:#E9EEF3;font-weight:700;font-size:12px}";document.head.appendChild(s)}
}catch(e){try{logE(e)}catch(x){}}})();
