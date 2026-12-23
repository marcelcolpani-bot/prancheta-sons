/* Pacote visual (22/dez): base comum do momento do gol, do clima do estádio e do brilho.
   Só visual. Sorteio próprio (nunca Math.random: a partida usa ele com semente). Se faltar WebGL2, nada liga e fica o visual de antes. */
(function(){
 const K="elastico-pv",P={gol:"c",lev:"a",auto:0,inc:0};try{Object.assign(P,JSON.parse(localStorage.getItem(K)||"{}"));const h=new Date().toDateString();if(P.auto&&P.dia!==h)P.auto=0;P.dia=h}catch(e){}
 const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}};
 let r=2463534242;const rnd=()=>{r^=r<<13;r^=r>>>17;r^=r<<5;return(r>>>0)/4294967296};
 const real=typeof document!=="undefined"&&!!document.body&&typeof document.body.appendChild==="function"&&typeof window!=="undefined"&&typeof window.WebGL2RenderingContext==="function"&&typeof requestAnimationFrame==="function";
 const PV=globalThis.PV={P,guarda,rnd,real,rm:()=>typeof rmOn==="function"&&rmOn(),leve:()=>P.lev==="1"||P.lev==="a"&&!!P.auto};
 try{if(real&&navigator.deviceMemory&&navigator.deviceMemory<=2)P.auto=1}catch(e){}
 /* papel picado antigo gastava o sorteio da partida (Desafio do dia usa semente): agora tem sorteio próprio, então efeito ligado ou desligado dá o mesmo placar */
 if(typeof confete==="function"){const _c=confete;confete=function(){const o=Math.random;Math.random=rnd;try{return _c.apply(this,arguments)}finally{Math.random=o}}}
 /* mede o ritmo de verdade: se passar 1,5 s abaixo de uns 28 quadros por segundo, liga os gráficos leves sozinho */
 let n=0,ruim=0;PV.ritmo=dt=>{if(P.lev!=="a"||P.auto||dt>400)return;n++;if(dt>36)ruim++;if(n>=50){if(ruim>32){P.auto=1;guarda()}n=ruim=0}};
 /* cores do clube como o escudo desenha */
 let cap=null;if(typeof escDraw==="function"){const _d=escDraw;escDraw=function(f,pt,sy,si,c1,c2){if(cap)cap.c=[c1,c2];return _d.apply(this,arguments)}}
 const memo={};PV.cores=n=>{const c=cap={};let k="";try{k=escH(n,28)}catch(e){}cap=null;const C=c.c&&/^#[0-9a-f]{6}$/i.test(c.c[0]||"")&&/^#[0-9a-f]{6}$/i.test(c.c[1]||"")?c.c:null;return C||["#2EE6C4","#E9EEF3"]};
 PV.rgb=h=>{const v=parseInt(h.slice(1),16);return[(v>>16&255)/255,(v>>8&255)/255,(v&255)/255]};
 /* cor da luz: a mais viva das duas; preto não ilumina */
 PV.luz=C=>{const f=h=>{const[a,b,c]=PV.rgb(h),M=Math.max(a,b,c),m=Math.min(a,b,c);return(M-m)*1.6+M*.5-(M<.25?1:0)};const h=f(C[0])>=f(C[1])-.12?C[0]:C[1];let v=PV.rgb(h);const M=Math.max(...v);if(M<.75)v=v.map(x=>x*.75/Math.max(M,.05));return v};
 PV.prog=(g,vs,fs)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const o=g.createShader(t);g.shaderSource(o,"#version 300 es\nprecision highp float;\n"+s);g.compileShader(o);g.attachShader(p,o)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw new Error("pv shader "+g.getProgramInfoLog(p)+[...g.getAttachedShaders(p)].map(s=>g.getShaderInfoLog(s)).join(" "));const u={};return{p,u:n=>n in u?u[n]:(u[n]=g.getUniformLocation(p,n))}};
 PV.QUAD="const vec2 Q[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));void main(){gl_Position=vec4(Q[gl_VertexID],0.,1.);}";
 /* torcida ao longe: silhuetas simples, sem rosto. q.x corrido, q.y de 0 a 1 na arquibancada */
 PV.TORC=`
float h1(float n){return fract(sin(n*91.3458)*47453.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 torcida(vec2 q,float rows,float asp,float t,float cheia,float pulo,vec3 c1,vec3 c2,vec3 vazio,float px){
 float y=q.y*rows,r0=floor(y);vec3 col=vazio*(.55+.45*step(.12,fract(y)));
 for(int k=1;k>=-1;k--){float r=r0+float(k);if(r<0.||r>=rows)continue;
  float x=q.x*asp+h1(r+3.)*7.,c=floor(x);float s=h2(vec2(c,r)),s2=h2(vec2(c+9.,r+4.));
  if(s2>cheia)continue;
  float onda=.5+.5*sin(t*1.1+c*.13+r*.4);
  float j=pulo*(.35+.65*s)*abs(sin(t*(4.6+s*1.6)+s2*6.28))*mix(.55,1.,onda)*.55;
  vec2 p=vec2(fract(x)-.5+(s-.5)*.16,y-r-j);
  float cab=length((p-vec2(0.,.86))*vec2(1.,.95))-.165;
  float cor=max(abs(p.x)-.33+max(0.,p.y-.45)*.35,p.y-.68);
  float br=1.;if(pulo>.25&&s>.42){vec2 a=vec2(abs(p.x)-.30,p.y-.9);br=max(abs(a.x+a.y*-.12)-.065,abs(a.y)-.3);}
  float w=px*rows*1.1;vec3 ro=s<.42?c1:s<.68?c2:s<.86?vec3(.82,.84,.86):vec3(.16,.18,.22);ro*=.62+.5*s2;
  vec3 pe=mix(vec3(.30,.19,.13),vec3(.78,.58,.44),h1(c*1.7+r));
  col=mix(col,ro,smoothstep(w,-w,cor));col=mix(col,pe,max(smoothstep(w,-w,cab),smoothstep(w,-w,br)));
 }
 return col*(.62+.38*q.y);}
`;
 /* botões de ajuste */
 const GT={c:"Gol: completo",k:"Gol: curto","0":"Gol: sem festa"},LT=()=>P.lev==="1"?"Gráficos leves: sim":P.lev==="0"?"Gráficos leves: não":"Gráficos leves: auto"+(P.auto?" (ligado)":"");
 const bt=()=>`<button class="chip" data-pv="gol">${GT[P.gol]||GT.c}</button><button class="chip" data-pv="lev">${LT()}</button>`+(PV.rm()?`<span class="small muted" style="flex-basis:100%;text-align:center">Menos movimento está ligado (aqui ou nos ajustes do celular): o gol em cena, a torcida e o brilho ficam parados.</span>`:"");PV.bt=bt;
 if(typeof V!=="undefined"&&real){
  if(V.home){const _h=V.home;V.home=function(){let h=_h.apply(this,arguments);return h.replace(/(<button class="chip" data-act="rmT"[^>]*>Menos movimento<\/button>)/,(m)=>m+'</div><div class="row pvCh" style="justify-content:center;margin:-4px 0 12px">'+bt()+(PV.incOk&&PV.incOk()?`<button class="chip" data-pv="inc">Brilho ao inclinar: ${P.inc?"sim":"não"}</button>`:""))}}
  document.addEventListener("click",e=>{const b=e.target&&e.target.closest&&e.target.closest("[data-pv]");if(!b)return;e.stopPropagation();const k=b.dataset.pv;
   if(k==="gol")P.gol=P.gol==="c"?"k":P.gol==="k"?"0":"c";else if(k==="lev"){P.lev=P.lev==="a"?"1":P.lev==="1"?"0":"a";if(P.lev==="a")P.auto=0}else if(k==="inc"){PV.incT&&PV.incT(b);return}
   guarda();document.querySelectorAll("[data-pv=gol]").forEach(x=>x.textContent=GT[P.gol]);document.querySelectorAll("[data-pv=lev]").forEach(x=>x.textContent=LT());PV.muda&&PV.muda()},true)}
})();
