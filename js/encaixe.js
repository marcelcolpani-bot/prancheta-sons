/* Pacote visual (22/dez): encaixe do escudo dentro do anel.
   Antes o anel era esticado pro formato do escudo (virava oval) e o escudo ficava solto no meio.
   Agora o anel fica sempre redondo e o escudo é centralizado e dimensionado pela medida real do furo de cada anel
   e do contorno de cada formato de escudo, com um fundo escuro na cor do clube atrás. Só visual. */
(function(){try{
 if(typeof escH!=="function"||typeof LJC==="undefined"||typeof ART15==="undefined"||!ART15.has("aneis"))return;
 /* anel: centro x, centro y e raio do furo, em fração do desenho */
 const AN=[[.496,.481,.298],[.496,.531,.356],[.492,.473,.271],[.492,.488,.308],[.5,.473,.300],[.492,.543,.339],[.492,.449,.282],[.488,.492,.323],[.5,.453,.255],[.523,.469,.264],[.496,.477,.285],[.492,.484,.328],[.492,.465,.338],[.492,.449,.306],[.492,.477,.319],[.481,.516,.279]];
 /* escudo (40 formatos): centro x, centro y e raio do contorno, em larguras do escudo a partir do meio */
 const ES=[[-0.006,-0.039,0.611],[0.004,-0.007,0.499],[-0.003,-0.05,0.622],[-0.003,-0.003,0.748],[0.0,-0.003,0.494],[-0.003,-0.004,0.491],[0.0,-0.005,0.58],[-0.006,-0.065,0.586],[-0.006,-0.065,0.587],[-0.006,-0.11,0.607],[-0.006,-0.121,0.587],[-0.006,-0.103,0.607],[-0.006,-0.006,0.516],[-0.006,-0.126,0.592],[-0.006,-0.094,0.529],[-0.006,-0.094,0.504],[-0.006,-0.008,0.449],[-0.003,-0.007,0.523],[-0.006,-0.027,0.518],[-0.006,-0.003,0.481],[-0.006,-0.0,0.564],[-0.006,-0.006,0.541],[-0.006,-0.12,0.493],[-0.006,-0.006,0.707],[-0.003,-0.019,0.529],[-0.006,-0.001,0.458],[-0.006,-0.171,0.462],[-0.006,-0.019,0.528],[-0.006,0.116,0.515],[-0.006,-0.017,0.606],[-0.006,-0.07,0.592],[-0.006,-0.006,0.459],[-0.003,-0.016,0.532],[-0.006,0.057,0.565],[-0.006,-0.003,0.471],[-0.006,-0.05,0.466],[-0.006,-0.046,0.581],[-0.006,-0.067,0.576],[-0.003,-0.019,0.528],[-0.003,-0.023,0.557]];
 const CX=1.84,FOLGA=1.0,f3=x=>x.toFixed(3);
 const forma=h=>{if(/class="esc fl/.test(h))return[0,0,.60,.72];const m=h.match(/mask-size:(3200|800)% 100%;-webkit-mask-position:([\d.]+)%/);if(!m)return[0,0,.6,1.18];const i=m[1]==="800"?Math.round(m[2]*7/100):8+Math.round(m[2]*31/100);return(ES[i]||[0,0,.6]).concat(1.18)};
 /* escudo já desenhado (sem anel) -> escudo encaixado no anel */
 const encH=function(h,id,px){const it=LJC.find(x=>x.id===id&&x.k==="esc"),a=it&&it.i!=null&&AN[it.i];if(!a)return h;const s=forma(h),k=a[2]*CX*FOLGA/s[2],l=a[0]*CX-(.5+s[0])*k,t=a[1]*CX-(s[3]/2+s[1])*k,c=(h.match(/class="eB" style="background:[^#;]*(#[0-9A-Fa-f]{6})/)||[])[1]||"#141B24";
  h=h.replace(/style="--w:[^"]*"/,`style="--w:calc(var(--ezs)*${f3(k)});left:calc(var(--ezs)*${f3(l)});top:calc(var(--ezs)*${f3(t)})"`);
  return `<span class="ezR enc ez-${id}" style="--ezs:${px||28}px;--ac:${c};--ax:${f3(a[0]*100)}%;--ay:${f3(a[1]*100)}%;--ar:${f3(a[2]*206)}%">${h}</span>`};
 const _e=escH;escH=function(nm,px,cls){const h=_e(nm,px,cls),m=h.match(/^<span class="ezR ez-([\w-]+)" style="[^"]*">([\s\S]*)<\/span>$/);return m?encH(m[2],m[1],px):h};
 if(typeof itImg==="function"){const _i=itImg;itImg=function(it,g){if(it&&it.k==="esc"&&it.i!=null&&AN[it.i]){const lg=g==="lg",px=lg?88:36;let h=escH(myClub()||"Seu Clube",px);const m=h.match(/^<span class="ezR enc[^>]*>([\s\S]*)<\/span>$/);if(m)h=_e(myClub()||"Seu Clube",px).replace(/^<span class="ezR[^>]*>([\s\S]*)<\/span>$/,"$1");return `<span class="itI itI-${lg?"lg":"sm"} itRing">${encH(h,it.id,px)}</span>`}return _i.apply(this,arguments)}}
 if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 html body .ezR.enc{position:relative;display:inline-block;flex:none;width:calc(var(--ezs)*${CX});height:calc(var(--ezs)*${CX});margin:0;line-height:0;vertical-align:middle}
 html body .ezR.enc>.esc{position:absolute;z-index:2;margin:0}
 html body .ezR.enc::after{inset:0!important;z-index:1}
 html body .ezR.enc::before{content:"";position:absolute;z-index:0;left:var(--ax);top:var(--ay);width:var(--ar);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 50% 35%,rgba(255,255,255,.16),transparent 60%),linear-gradient(rgba(11,14,19,.62),rgba(11,14,19,.82)),var(--ac);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),inset 0 3px 10px rgba(0,0,0,.55)}`;document.head.appendChild(s)}
}catch(e){try{logE(e)}catch(x){}}})();
