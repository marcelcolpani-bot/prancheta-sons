/* Pacote visual, entrega 2: momento do gol. Câmera atrás da rede: a bola entra, a rede balança, a luz na cor do time abre, papel picado e a torcida pulando.
   Comum 3 s, importante (empate ou virada) 3,8 s, final 5 s. Gol sofrido: 1,7 s, sóbrio. Toque pula. Fica fora do #app, por cima. */
(function(){const PV=globalThis.PV;if(!PV)return;globalThis.pvGol=()=>0;if(!PV.real)return;
let g,cv,A,B,morto=false,el=null,fim=null;
const FS=PV.TORC+`
uniform vec2 R;uniform float t,D,us,forca,noite,cheia,leve,sai;uniform vec3 c1,c2,L;uniform vec2 P0;out vec4 o;
void main(){vec2 uv=gl_FragCoord.xy/R;float a=R.x/R.y;vec2 p=(uv-.5)*vec2(a,1.);
 float hit=.30,s=max(0.,t-hit);
 /* câmera respira de leve; treme só na batida */
 p+=vec2(sin(t*1.3),cos(t*1.1))*.003+us*vec2(sin(s*38.),cos(s*31.))*.006*exp(-s*5.)*step(0.,t-hit);
 float px=1.3/R.y;
 /* céu */
 float y=p.y;vec3 dia=mix(vec3(.62,.82,.98),vec3(.17,.47,.86),smoothstep(.22,.5,y)),noi=mix(vec3(.05,.09,.16),vec3(.015,.025,.05),smoothstep(.2,.5,y));
 vec3 col=mix(dia,noi,noite);
 if(noite<.5){float n=no(p*vec2(5.,11.)+t*.03)*.6+no(p*vec2(11.,23.))*.4;col=mix(col,vec3(1.),smoothstep(.55,.85,n)*.7);col+=vec3(1.,.86,.55)*.55*exp(-length((p-vec2(a*.33,.47))*vec2(1.,1.))*5.);}
 float pulo=us*smoothstep(hit,hit+.35,t)*mix(.75,1.15,forca);
 vec3 va=mix(vec3(.55,.60,.66),vec3(.10,.13,.18),noite);float luzT=mix(1.,.62,noite);
 /* anel de cima, cobertura e anel de baixo */
 if(y<.335&&y>.17){vec2 q=vec2(p.x,(y-.17)/.165);col=torcida(q,8.,52.,t+3.,cheia,pulo*.8,c1,c2,va,px/.165)*luzT*.86;}
 if(y>.325&&y<.36)col=mix(vec3(.86,.89,.92),vec3(.16,.2,.26),noite)*(.7+.3*smoothstep(.325,.35,y));
 if(y>.145&&y<=.17)col=mix(vec3(.10,.13,.17),L,.35+.25*sin(p.x*9.+t*2.));
 if(y<=.145&&y>-.13){vec2 q=vec2(p.x*.94,(y+.13)/.275);col=torcida(q,11.,38.,t,cheia,pulo,c1,c2,va,px/.275)*luzT;}
 /* placas e gramado */
 if(y<=-.13&&y>-.165){col=mix(vec3(.05,.07,.10),L*.9,smoothstep(.35,.5,fract(p.x*2.2-t*.12))*smoothstep(.95,.8,fract(p.x*2.2-t*.12))*.75);}
 if(y<=-.165){float z=.11/(-.12-y+.0);vec2 w=vec2(p.x*z*3.,z*5.);float f=step(.5,fract(w.y*.7));float gr=h2(floor(gl_FragCoord.xy*vec2(.5,.35)))*.10+no(p*vec2(60.,160.))*.16;
  col=mix(vec3(.17,.40,.15),vec3(.23,.49,.19),f)*(.82+gr)*mix(1.12,.66,noite);col=mix(col,vec3(.9),smoothstep(.012,.0,abs(y+.215)-.0025)*.75);col*=smoothstep(-.75,-.16,y)*.6+.5;}
 /* profundidade: o fundo atrás da rede perde um pouco de contraste */
 col=mix(col,mix(vec3(.80,.88,.93),vec3(.09,.13,.19),noite),.10);

 col*=mix(mix(vec3(.90,.95,1.04),vec3(1.10,1.03,.90),smoothstep(-.3,.35,p.x+p.y*.4)),vec3(1.),noite);
 /* luz na cor do time: cresce em 0,25 s e assenta, sem piscar */
 vec2 d=p-P0;float rr=length(d),an=atan(d.y,d.x);float e=us*smoothstep(0.,.25,s)*exp(-s*mix(1.5,.85,forca));
 float ra=no(vec2(an*5.+t*.25,1.))*no(vec2(an*11.-t*.3,7.));
 col+=L*e*(.50*exp(-rr*rr*10.)+ra*1.15*exp(-rr*1.9));
 float an2=s*1.05;col+=L*us*.55*exp(-pow((rr-an2)*13.,2.))*exp(-s*2.6)*step(.001,s);
 col=mix(col,col*(.7+.6*L),us*.25*smoothstep(0.,.5,s));
 /* rede: malha losango puxada pela bola */
 float amp=(us>.5?.62:.40)*(exp(-s*2.3)*cos(s*15.)*.55+.45*exp(-s*.9))*step(0.,t-hit)*smoothstep(0.,.05,s);
 vec2 q=p-d*amp*exp(-rr*rr*11.);q.y+=.012*sin(q.x*9.-s*13.+rr*10.)*exp(-s*1.7)*step(.001,s);
 q.y-=.02*q.x*q.x;vec2 m=mat2(.7071,-.7071,.7071,.7071)*q*23.;vec2 gg=abs(fract(m)-.5);float li=min(.5-gg.x,.5-gg.y)/23.;
 float gros=.0015+.0012*exp(-rr*rr*14.)*amp*3.;float rede=smoothstep(gros+px*.8,gros-px*.4,li);
 float dentro=step(abs(p.x),a*.5-.035)*step(p.y,.425);
 vec3 cr=mix(vec3(.97),vec3(.72,.78,.86),noite)+L*e*.6;col=mix(col,cr,rede*dentro*mix(.62,.5,noite));
 float so=smoothstep(gros*2.6,gros,abs(li-gros*1.6));col*=1.-.16*so*dentro;
 /* traves */
 float tx=abs(abs(p.x)-(a*.5-.024))-.012,ty=max(abs(p.y-.437)-.012,abs(p.x)-(a*.5-.012));float tr=min(max(tx,p.y-.449),ty);
 float vol=clamp(1.-abs((tx<ty?(abs(p.x)-(a*.5-.024)):(p.y-.437))/.012),0.,1.);col=mix(col,mix(vec3(.62,.66,.7),vec3(1.),vol)*mix(1.,.8,noite),smoothstep(px,-px,tr));
 /* bola: vem do campo, estufa a rede e escorre */
 float u=clamp(t/hit,0.,1.);vec2 b=mix(vec2(P0.x*-.4,-.10),P0,u)+vec2(0.,.10*u*(1.-u));float br=mix(.008,.062,u*u);
 if(s>0.){b=P0+vec2(P0.x*.12*s,-1.05*max(0.,s-.16)*max(0.,s-.16));b.y=max(b.y,-.60);}
 vec2 bd=(p-b)/br;float bl=length(bd);if(bl<1.08){float z=sqrt(max(0.,1.-bl*bl));vec3 n=vec3(bd,z);float g1=t*(s>0.?2.:9.);n.yz=mat2(cos(g1),-sin(g1),sin(g1),cos(g1))*n.yz;
  /* gomos pelos 12 vértices do icosaedro */
  float mx=0.;const float f=1.618;vec3 k[6]=vec3[6](vec3(0,1,f),vec3(0,-1,f),vec3(1,f,0),vec3(-1,f,0),vec3(f,0,1),vec3(f,0,-1));for(int i=0;i<6;i++)mx=max(mx,abs(dot(n,normalize(k[i]))));
  vec3 bc=mix(vec3(.96),vec3(.07,.08,.10),smoothstep(.945,.958,mx));bc*=.50+.55*clamp(dot(vec3(bd,z),normalize(vec3(-.3,.75,.6))),0.,1.);bc+=L*e*.18;
  col=mix(col,bc,smoothstep(1.,1.-2.2*px/br,bl));col=mix(col,vec3(.95),rede*dentro*step(.001,s)*.75*step(bl,1.));}
 /* sofrido: cor vai embora, luz baixa */
 if(us<.5){float l=dot(col,vec3(.3,.59,.11));col=mix(col,vec3(l)*vec3(.80,.88,1.),.72*smoothstep(.2,.7,t))*mix(1.,.68,smoothstep(.25,.8,t));}
 /* base escura pro texto e vinheta */
 col*=1.-.62*smoothstep(-.02,-.42,p.y)*smoothstep(.25,.6,t);col*=1.-.35*pow(length(p/vec2(max(a,.6),1.)),2.2);
 col=col/(1.+max(vec3(0.),col-.85)*.75);col+=(h2(gl_FragCoord.xy+t)-.5)/160.;
 float al=smoothstep(0.,.14,t)*sai;o=vec4(clamp(col,0.,1.)*al,al);}`;
/* papel picado: tudo calculado no shader a partir do número do papel */
const VP=`uniform vec2 R;uniform float t,forca,sai,ouro;uniform vec3 c1,c2;out vec3 c;out float al;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){float i=float(gl_InstanceID);float a=R.x/R.y;vec2 q=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1)*2.-1.);
 float g=h(i+.3),s=max(0.,t-.34-h(i+1.)*mix(.25,.9,forca));float ch=step(.62,g);float la=h(i+2.)<.5?-1.:1.;
 vec2 p0=mix(vec2(la*a*.52,-.34-.1*h(i+3.)),vec2((h(i+4.)-.5)*a*1.1,.54+h(i+5.)*.25),ch);
 vec2 v=mix(vec2(-la*(.35+1.5*h(i+6.))*max(a,.55),1.3+1.7*h(i+7.)),vec2((h(i+6.)-.5)*.2,-.05),ch);
 float k=mix(2.3,1.2,ch);vec2 p=p0+v*(1.-exp(-k*s))/k;float vt=.16+.14*h(i+8.);p.y-=vt*max(0.,s-.35*(1.-ch))*(1.+.35*s);
 p.x+=sin(s*(2.+2.*h(i+9.))+i)*.03*min(1.,s*2.);
 float r=i+s*(2.+5.*h(i+10.)),f=cos(s*(4.+7.*h(i+11.))+i);float z=mix(.7,1.7,h(i+12.));vec2 e=vec2(.0062,.0098)*z;if(h(i+13.)>.88)e=vec2(.0036,.03)*z;
 q*=e;q.y*=max(abs(f),.12);q=mat2(cos(r),-sin(r),sin(r),cos(r))*q;p+=q;
 float m=h(i+14.);c=m<.42?c1:m<.72?c2:m<.88?vec3(.95):vec3(.30,.78,.70);if(ouro>.5&&m>.3)c=mix(vec3(1.,.80,.28),vec3(1.,.93,.62),h(i+15.));
 c*=.62+.42*abs(f)+.25*step(.93,abs(f));al=step(.001,s)*sai*step(p.y,.6);gl_Position=vec4(p.x*2./a,p.y*2.,0.,1.);}`;
const FP="in vec3 c;in float al;out vec4 o;void main(){o=vec4(min(c,1.)*al,al);}";
function css(){if(document.getElementById("elGolC"))return;const s=document.createElement("style");s.id="elGolC";s.textContent=`
.elGol{position:fixed;inset:0;z-index:190;overflow:hidden;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.elGol canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.elGol .pgT{position:absolute;left:16px;right:16px;top:56%;text-align:center;color:#fff;font-family:"Space Grotesk",system-ui}
.elGol .pgT>*{opacity:0;animation:pgE .42s cubic-bezier(.2,1.25,.4,1) forwards}
.elGol .pgA{display:block;font:800 clamp(3.4rem,20vw,6.4rem)/.9 "Space Grotesk",system-ui;letter-spacing:-.02em;word-spacing:.08em;text-shadow:0 5px 0 rgba(5,9,14,.55),0 10px 34px rgba(0,0,0,.65);animation-delay:.42s}
.elGol[data-n="2"] .pgA,.elGol[data-n="3"] .pgA{font-size:clamp(2.5rem,13vw,5.2rem)}
.elGol .pgN{display:block;margin-top:12px;font:700 clamp(1.15rem,5.6vw,1.7rem)/1.15 "Space Grotesk",system-ui;text-shadow:0 2px 12px rgba(0,0,0,.9);animation-delay:.62s;text-wrap:balance}
.elGol .pgH{display:block;margin-top:4px;font:500 .95rem/1.3 "Space Grotesk",system-ui;color:#DCE4EA;text-shadow:0 1px 8px rgba(0,0,0,.95);animation-delay:.7s}
.elGol .pgS{display:inline-flex;align-items:center;gap:14px;margin-top:16px;padding:8px 18px;border-radius:16px;background:rgba(11,14,19,.72);border:1px solid rgba(233,238,243,.2);animation-delay:.8s}
.elGol .pgS b{font:800 2rem/1 "JetBrains Mono",monospace;letter-spacing:.02em;color:#fff;font-variant-numeric:tabular-nums}
.elGol .pgS b i{font-style:normal;color:var(--l)}
.elGol .pgP{position:absolute;right:14px;top:max(14px,calc(env(safe-area-inset-top) + 6px));padding:7px 14px;border-radius:999px;background:rgba(11,14,19,.55);color:#E9EEF3;font:700 .72rem "JetBrains Mono",monospace;letter-spacing:.08em}
.elGol.s .pgA{font-size:clamp(2.3rem,11vw,3.8rem);font-weight:700}
.elGol.s .pgT>*{animation:pgF .4s ease-out forwards}
@keyframes pgE{from{opacity:0;transform:translateY(22px) scale(.86)}to{opacity:1;transform:none}}@keyframes pgF{from{opacity:0}to{opacity:1}}
@media (orientation:landscape){.elGol .pgT{top:44%}.elGol .pgA,.elGol[data-n="2"] .pgA,.elGol[data-n="3"] .pgA{font-size:clamp(2.6rem,16vh,6rem)}.elGol .pgS{margin-top:8px}}`;document.head.appendChild(s)}
function pronto(){if(morto)return false;if(g&&!g.isContextLost())return true;try{cv=document.createElement("canvas");g=cv.getContext("webgl2",{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:"high-performance"});if(!g){morto=true;return false}
  A=PV.prog(g,PV.QUAD,FS);B=PV.prog(g,VP,FP);g.bindVertexArray(g.createVertexArray());g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);return true}catch(e){morto=true;try{console.warn(e);logE(e)}catch(x){}return false}}
PV.golPronto=pronto;
/* virada: guarda por partida se já ficou atrás */
const atras=new WeakSet();
PV.nivel=(e,m)=>{if(!e.us){if(m.sga>m.sgf)atras.add(m);return 0}let f=false;try{f=koFinal()}catch(x){}if(f)return 3;return m.sgf===m.sga||m.sgf===m.sga+1&&atras.has(m)?2:1};
function desenha(o,t){const{w,h,d,n,us,C,L,noite,cheia}=o,sai=1-Math.min(1,Math.max(0,(t-(d-.38))/.38)),f=n===3?1:n===2?.6:.15;g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
  for(const q of[A,B]){if(q===B&&!us)break;g.useProgram(q.p);const u=q.u;g.uniform2f(u("R"),w,h);g.uniform1f(u("t"),t);g.uniform1f(u("forca"),f);g.uniform1f(u("sai"),sai);g.uniform3fv(u("c1"),PV.rgb(C[0]));g.uniform3fv(u("c2"),PV.rgb(C[1]));
   if(q===A){g.uniform1f(u("us"),us?1:0);g.uniform1f(u("noite"),noite);g.uniform1f(u("cheia"),cheia);g.uniform3fv(u("L"),L);g.uniform2f(u("P0"),o.x,.14);g.drawArrays(g.TRIANGLES,0,3)}
   else{g.uniform1f(u("ouro"),n===3?1:0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,o.np)}}}
/* abre a cena; devolve quantos ms ela dura (0 = não abriu). pula = o que fazer no toque */
globalThis.pvGol=function(e,m,pula){try{const n=PV.nivel(e,m);
  if(PV.P.gol==="0"||PV.rm()||document.hidden)return 0;if(typeof scr!=="undefined"&&scr!=="match")return 0;if(!pronto())return 0;fecha(true);css();
  const us=!!e.us,rap=typeof fast!=="undefined"&&fast&&n!==3,cur=PV.P.gol==="k"||rap,d=us?(rap?1.5:cur?1.7:n===3?5:n===2?3.8:3):(rap?.95:cur?1.2:1.7),me=typeof M258!=="undefined"&&M258.meu?M258.meu():typeof meuNome==="function"?meuNome(S):"",op=m.opp&&m.opp.name||"Adversário",C=PV.cores(us?me:op),L=PV.luz(C),lev=PV.leve();
  const cl=PV.clima?PV.clima():"dia";
  el=document.createElement("div");el.className="elGol"+(us?"":" s");el.dataset.n=n;el.setAttribute("role","status");el.style.setProperty("--l","rgb("+L.map(x=>Math.round(x*255))+")");
  const tit=!us?"Gol deles":n===3?"GOL NA FINAL!":n===2?(m.sgf===m.sga?"EMPATOU!":"VIROU!"):"GOL!";
  el.innerHTML=`<div class="pgT"><b class="pgA">${tit}</b><span class="pgN">${esc(e.name||"")}</span>${us&&e.how?`<span class="pgH">${esc(e.how)}</span>`:""}<br><span class="pgS">${escH(me,30)}<b>${us?`<i>${m.sgf}</i> x ${m.sga}`:`${m.sgf} x <i style="color:#FF8A80">${m.sga}</i>`}</b>${escH(op,30)}</span></div>${us?'<span class="pgP">TOQUE PRA PULAR</span>':""}`;
  el.prepend(cv);document.body.appendChild(el);
  const r=el.getBoundingClientRect(),dp=Math.min(lev?1:1.6,devicePixelRatio||1)*(lev?.75:1),w=cv.width=Math.round(r.width*dp),h=cv.height=Math.round(r.height*dp);
  const o={w,h,d,n,us,C,L,noite:cl==="noite"||cl==="chuva"?1:0,cheia:PV.cheia?Math.max(.7,PV.cheia()):.9,x:(PV.rnd()-.5)*.16*Math.min(1.4,w/h*1.6),np:Math.round((n===3?420:n===2?240:130)*(lev?.45:1)*(cur?.7:1))};
  /* 352: a Festa do gol escolhida entra no lugar do papel picado da cena, atrás do placar */
  if(us&&globalThis.FESTA)el._fe=setTimeout(f=>{if(f===el&&FESTA.cena(f,d,o.noite))o.np=0},PV.testeGol?0:280,el);if(us&&globalThis.FESTA&&FESTA.tem())o.np=0;
  let t0=0,ult=0,acc=0,id=0,on=true;const passo=T=>{if(!on)return;if(!t0){t0=ult=T}const dt=T-ult;ult=T;acc+=Math.min(dt,120)/1000;if(acc>=d){fecha();return}try{desenha(o,acc)}catch(x){fecha(true);morto=true;return}if(acc>.3)PV.ritmo(dt);id=requestAnimationFrame(passo)};
  const vis=()=>{if(document.hidden)fecha(true)};document.addEventListener("visibilitychange",vis);
  const este=el,guard=setTimeout(()=>fecha(),d*1000+1500);
  const tx=setTimeout(()=>{const q=este.querySelector(".pgT");if(q){q.style.transition="opacity .3s";q.style.opacity="0"}},d*1000-330);
  fim=()=>{on=false;cancelAnimationFrame(id);clearTimeout(guard);clearTimeout(tx);document.removeEventListener("visibilitychange",vis);este.remove()};
  este.addEventListener("pointerdown",ev=>{ev.preventDefault();ev.stopPropagation()});
  este.addEventListener("click",ev=>{ev.preventDefault();ev.stopPropagation();fecha(true);pula&&pula()});
  if(PV.testeGol){on=false;desenha(o,PV.testeGol)}else id=requestAnimationFrame(passo);
  return d*1000}catch(x){try{logE(x);console.warn(x)}catch(y){}fecha(true);return 0}};
function fecha(){if(fim){const f=fim;fim=null;try{f()}catch(e){}}el=null}PV.golFecha=fecha;
/* saiu da partida com a cena aberta: fecha. Entrou na partida: compila antes, pra não engasgar no primeiro gol */
if(typeof render==="function"){const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(scr!=="match")fecha();else if(!g&&!morto&&PV.P.gol!=="0"&&!PV.rm()){const q=window.requestIdleCallback||(f=>setTimeout(f,300));q(()=>pronto())}}catch(e){}return r}}
})();
