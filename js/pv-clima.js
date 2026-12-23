/* Pacote visual, entrega 3: clima do estádio. Sol na maior parte dos jogos, fim de tarde, noite e chuva rara (1 em 20).
   Uma faixa de arquibancada atrás do campinho e o fundo do card do confronto. Só lê os dados do jogo, não muda nada. */
(function(){const PV=globalThis.PV;if(!PV)return;
 const temp=()=>{try{const c=S.car,T=S.season;return(c?c.year+"|"+(c.me||""):"")+"|"+(T?T.step:"")+"|"+(S.stage||"")}catch(e){return ""}};
 /* mesmo clima no Início, no pré-jogo e na partida: sai do nome do rival e da rodada */
 PV.climaDe=(op,fin)=>{if(fin)return "noite";const h=hsh("clima|"+op+"|"+temp())%20;return h<11?"dia":h<15?"tarde":h<19?"noite":"chuva"};
 PV.clima=()=>{let f=false;try{f=koFinal()}catch(e){}return PV.climaDe(M&&M.opp&&M.opp.name||"",f)};
 const ARQ={dia:"chuva",tarde:"tarde",noite:"noite",chuva:"noite"};/* fundo-chuva.webp virou a foto de sol em 22/dez */
 if(typeof gBg==="function"){const _g=gBg;gBg=function(){try{if(koFinal())return "final";return ARQ[PV.clima()]}catch(e){return _g()}}}
 const fan=()=>{try{const c=S.car;if(c&&typeof fanOf==="function"){const v=+fanOf(c);if(v>=0)return Math.min(1,v/100)}if(c&&typeof c.fan==="number")return Math.min(1,c.fan/100)}catch(e){}return .6};
 const fora=()=>/fora/i.test(M&&M.label||"");
 const peso=()=>{let p=0;try{if(koFinal())return 1;if(typeof prClas==="function"&&S.car&&prClas(S,M))p=.85}catch(e){}if(/oitavas|quartas|semi|mata/i.test(M&&M.label||""))p=Math.max(p,.55);return p};
 PV.cheia=()=>Math.min(.98,Math.max(.42+.5*(fora()?.7:fan()),.5+.48*peso()));
 /* card do confronto (Início e pré-jogo): foto do clima do jogo, mais clara */
 function cards(){document.querySelectorAll("#app .mup").forEach(m=>{if(m.dataset.pvC)return;m.dataset.pvC=1;const bg=m.style.backgroundImage||"",b=m.querySelectorAll(".mT b"),op=b.length>1?b[1].textContent.trim():"";if(!/fundo-/.test(bg))return;const fin=/fundo-final/.test(bg),c=PV.climaDe(op,fin),sol=c==="dia";
   m.style.backgroundImage=`linear-gradient(180deg,rgba(11,16,22,${sol?.30:.25}),rgba(11,16,22,${sol?.52:.45}) 45%,rgba(11,16,22,.86)),url(img/gol/fundo-${fin?"final":ARQ[c]}.webp)`;m.classList.add("pvMup");if(!m.querySelector(".pvViv")){const v=document.createElement("i");v.className="pvViv k-"+(fin?"noite":c);v.setAttribute("aria-hidden","true");v.innerHTML="<b></b><b></b>"+Array.from({length:14},()=>`<u style="left:${PV.rnd()*100|0}%;bottom:${PV.rnd()*55|0}%;--x:${(PV.rnd()*50-25)|0}px;--d:${(5+PV.rnd()*6).toFixed(1)}s;animation-delay:${(-PV.rnd()*10).toFixed(1)}s"></u>`).join("");m.prepend(v)}})}
 let g,cv,A,morto=!PV.real,id=0,t=0,ult=0,cena=null,emo=0,alvo=0,ug="",um=null,festa=0;
 const FS=PV.TORC+`uniform vec2 R;uniform float t,cheia,pulo,sol,tarde,chuva,D;uniform vec3 c1,c2;out vec4 o;
void main(){vec2 f=gl_FragCoord.xy/D;float H=R.y/D,W=R.x/D;float y=H-f.y,x=f.x;float px=1./D;float noite=1.-max(sol,tarde);
 vec3 ceu=mix(mix(vec3(.045,.075,.13),vec3(.02,.035,.07),smoothstep(20.,0.,y)),mix(vec3(.66,.85,.98),vec3(.27,.57,.90),smoothstep(20.,0.,y)),sol);ceu=mix(ceu,mix(vec3(.98,.62,.34),vec3(.42,.34,.56),smoothstep(20.,0.,y)),tarde);
 vec3 col=ceu;float n=no(vec2(x*.03+t*.02,y*.16));col=mix(col,vec3(1.,.97,.93),smoothstep(.55,.85,n)*.75*max(sol,tarde*.4));
 float luz=mix(mix(.74,1.02,sol),.88,tarde);vec3 tom=mix(vec3(.86,.95,1.08),vec3(1.06,1.01,.90),max(sol,tarde));tom=mix(tom,vec3(1.16,.90,.72),tarde);
 float top=17.+1.5*cos((x/W-.5)*3.);
 if(y>top){vec3 va=mix(vec3(.12,.15,.20),vec3(.50,.55,.61),max(sol,tarde*.5));vec2 q=vec2((x-W*.5)/46.,(66.-y)/47.);col=torcida(q,7.,8.4,t,cheia,pulo,c1,c2,va,px/47.)*luz*tom;
  /* escadas e sombra da cobertura */
  float es=abs(fract(x/92.+.5)-.5)*92.;col=mix(col,va*luz*1.05,smoothstep(1.9,1.2,es)*.8);col*=mix(.55,1.,smoothstep(top,top+11.,y));}
 if(abs(y-top)<2.2)col=mix(vec3(.17,.21,.27),vec3(.90,.92,.94),max(sol,tarde*.6))*(.8+.2*step(y,top));
 /* bandeiras balançando quando o jogo pesa ou a torcida está em festa */
 float qb=smoothstep(.25,.75,pulo);for(int i=0;i<4;i++){float k=float(i);vec2 b=vec2(W*(.14+.24*k)+sin(k*7.)*14.,34.+6.*sin(k*3.)-pulo*3.*abs(sin(t*3.+k)));vec2 d=vec2(x,y)-b;float a=sin(t*2.1+k*1.7)*.35;d=mat2(cos(a),-sin(a),sin(a),cos(a))*d;d.y+=sin(d.x*.42-t*6.+k)*1.3*smoothstep(0.,16.,d.x);
  float fl=max(abs(d.x-9.)-9.,abs(d.y)-5.5);vec3 fc=abs(d.y)<1.9?c2:c1;col=mix(col,fc*luz*(.85+.2*sin(d.x*.42-t*6.+k)),smoothstep(px,-px,fl)*qb);col=mix(col,vec3(.8)*luz,smoothstep(px,-px,max(abs(d.x)-.45,abs(d.y-4.)-10.))*qb);}
 if(y>66.){vec3 ad=vec3(.045,.065,.09);float ph=fract(x/70.-t*.10);ad=mix(ad,mix(c1,vec3(.18,.90,.77),.5)*.95,smoothstep(.30,.36,ph)*smoothstep(.80,.74,ph)*.75);col=ad*(1.+.2*noite);}
 if(y>72.){float s=step(.5,fract((x-W*.5)/(26.+(y-72.)*.4)));vec3 gr=mix(vec3(.12,.33,.17),vec3(.15,.39,.20),s)*mix(.62,1.05,sol)*(1.+.12*(h2(floor(f*2.))-.5));gr=mix(gr,gr*vec3(1.25,.95,.7),tarde);col=gr;}
 /* refletores à noite; sol de dia */
 if(noite>.5)for(int i=0;i<2;i++){vec2 l=vec2(i==0?W*.10:W*.90,7.);vec2 d=vec2(x,y)-l;float r=length(d);col+=vec3(.80,.92,1.)*(exp(-r*.16)*1.1+exp(-r*.028)*.16);float an=atan(d.x*(i==0?1.:-1.),d.y);col+=vec3(.7,.86,1.)*.10*exp(-pow((an-.75)*2.6,2.))*exp(-r*.007);}
 else{float r=length((vec2(x,y)-vec2(W*.82,4.))*vec2(1.,1.));col+=mix(vec3(1.,.93,.72),vec3(1.,.62,.30),tarde)*(exp(-r*.11)*.95+exp(-r*.018)*.20);}
 if(chuva>.5){vec2 r=vec2(x+y*.12,y-t*300.);float c=floor(r.x/3.2);float k=h1(c);float s=fract(r.y/54.+k*9.);col+=vec3(.6,.7,.8)*.30*smoothstep(.16,.0,s)*step(.45,k)*smoothstep(1.2,.3,abs(fract(r.x/3.2)-.5)*3.2);col*=.94;}
 col=col/(1.+max(vec3(0.),col-.88)*.8);float al=smoothstep(0.,26.,H-y);o=vec4(clamp(col,0.,1.)*al,al);}`;
 const ALT=128;
 function liga(){if(morto)return false;if(g&&!g.isContextLost())return true;try{cv=document.createElement("canvas");cv.className="pvEst";cv.setAttribute("aria-hidden","true");g=cv.getContext("webgl2",{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!g){morto=true;return false}A=PV.prog(g,PV.QUAD,FS);g.bindVertexArray(g.createVertexArray());return true}catch(e){morto=true;try{console.warn(e);logE(e)}catch(x){}return false}}
 function pinta(){const c=cena;g.viewport(0,0,cv.width,cv.height);g.useProgram(A.p);const u=A.u,k=c.k;g.uniform2f(u("R"),cv.width,cv.height);g.uniform1f(u("D"),c.d);g.uniform1f(u("t"),t);g.uniform1f(u("cheia"),c.cheia);g.uniform1f(u("pulo"),emo);g.uniform1f(u("sol"),k==="dia"?1:0);g.uniform1f(u("tarde"),k==="tarde"?1:0);g.uniform1f(u("chuva"),k==="chuva"?1:0);g.uniform3fv(u("c1"),c.c1);g.uniform3fv(u("c2"),c.c2);g.drawArrays(g.TRIANGLES,0,3)}
 function laco(T){id=0;if(!cv||!cv.isConnected||document.hidden)return;const dt=T-ult;if(dt<30){id=requestAnimationFrame(laco);return}ult=T;if(!document.querySelector(".elGol")){const s=Math.min(dt,100)/1000;t+=s;if(festa>0)festa-=s;const a=festa>0?1:alvo;emo+=(a-emo)*Math.min(1,s*(a>emo?6:1.2));pinta()}id=requestAnimationFrame(laco)}
 const toca=()=>{if(!id&&!PV.leve()&&!PV.rm()&&!document.hidden){ult=performance.now()-34;id=requestAnimationFrame(laco)}};
 function depois(){if(scr==="hub"||scr==="pre")cards();
  if(scr!=="match"||!M)return;const tv=document.querySelector("#app .pbTv");if(!tv||!liga())return;
  if(um!==M){um=M;emo=0;festa=0;ug=(M.sgf||0)+"-"+(M.sga||0);const me=typeof meuNome==="function"?meuNome(S):"",cs=PV.cores(fora()?M.opp.name:me);cena={k:PV.clima(),cheia:PV.cheia(),peso:peso(),c1:PV.rgb(cs[0]),c2:PV.rgb(cs[1]),d:1}}
  const p=(M.sgf||0)+"-"+(M.sga||0);if(p!==ug){const[a,b]=ug.split("-").map(Number);ug=p;const nos=(M.sgf||0)>a,casa=!fora();if(nos===casa)festa=7;else{festa=0;emo=0}}
  /* humor: fase da torcida, peso do jogo e placar */
  const sd=((M.sgf||0)-(M.sga||0))*(fora()?-1:1);alvo=Math.max(0,Math.min(.62,.10+.26*(fora()?.6:fan())+.26*cena.peso+(sd>0?.12:sd<0?-.16:0)));if(PV.leve()||PV.rm())emo=PV.rm()?0:festa>0?.8:alvo;
  tv.classList.add("pvTv");tv.dataset.k=cena.k;tv.prepend(cv);const W=tv.clientWidth,d=PV.leve()?1:Math.min(2,devicePixelRatio||1);if(W>0){const w=Math.round(W*d),h=Math.round(ALT*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}cena.d=d;try{pinta();toca()}catch(e){morto=true;cv.remove();tv.classList.remove("pvTv")}}}
 if(PV.real){const s=document.createElement("style");s.textContent=`
html body .pvMup{position:relative;overflow:hidden;isolation:isolate}
.pvMup>.pvViv{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;border-radius:inherit}
.pvViv>b{--c:200,230,255;position:absolute;top:-12%;width:90%;height:150%;transform-origin:50% 0;mix-blend-mode:screen;background:conic-gradient(from 162deg at 50% 0,transparent 0,rgba(var(--c),.5) 18deg,transparent 36deg);-webkit-mask-image:linear-gradient(180deg,#000 10%,transparent 78%);mask-image:linear-gradient(180deg,#000 10%,transparent 78%)}
.pvViv>b:first-child{left:-34%;animation:pvR 7s ease-in-out infinite alternate}.pvViv>b:nth-child(2){right:-34%;animation:pvR 8.5s ease-in-out infinite alternate-reverse}
.pvViv.k-dia>b{--c:255,232,170}.pvViv.k-tarde>b{--c:255,176,104}
.pvViv>u{position:absolute;width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.85);opacity:0;animation:pvP var(--d) linear infinite}.pvViv.k-dia>u{background:#FFE9AE}.pvViv.k-tarde>u{background:#FFC58A}
@keyframes pvR{from{transform:rotate(-16deg)}to{transform:rotate(18deg)}}@keyframes pvP{0%{opacity:0;transform:translate(0,0)}20%{opacity:.9}80%{opacity:.5}100%{opacity:0;transform:translate(var(--x),-120px)}}
html[data-pvl="1"] .pvViv>*,html[data-rm="1"] .pvViv>*{animation:none}html[data-pvl="1"] .pvViv>u{display:none}@media (prefers-reduced-motion:reduce){.pvViv>*{animation:none}.pvViv>u{display:none}}
html body .pvMup{text-shadow:0 1px 3px rgba(0,0,0,.85),0 0 12px rgba(0,0,0,.55)}html body .pvMup .mAp{color:#F0EEE2}html body .pvMup .mL{background:rgba(11,16,22,.78)}
html body .pbTv.pvTv{padding-top:62px;background:linear-gradient(180deg,#12301D 0,#12301D 110px,#0C1712 75%,#0B0E13)}
.pbTv.pvTv[data-k=noite],.pbTv.pvTv[data-k=chuva]{background:linear-gradient(180deg,#0A1D13 0,#0B1D14 110px,#0B1310 75%,#0B0E13)!important}
.pbTv.pvTv::before{display:none}.pvEst{position:absolute;left:0;top:0;width:100%;height:${ALT}px;display:block;pointer-events:none}
.pbTv.pvTv .pbLive{left:8px;top:7px;padding:4px 8px;border-radius:99px;background:rgba(11,14,19,.72)}
@media (max-height:700px){html body .pbTv.pvTv{padding-top:52px}}`;document.head.appendChild(s);
  const _r=render;render=function(){const r=_r.apply(this,arguments);try{depois()}catch(e){try{logE(e)}catch(x){}}return r};
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&cv&&cv.isConnected)toca()});PV.muda=()=>{try{if(scr==="match"){if(!PV.leve())toca();depois()}}catch(e){}};
  PV.cards=cards;
 }
})();
