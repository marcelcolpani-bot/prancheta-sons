/* Abertura que toca no jogo (roteiro do Motion 1 aprovado, refeito dentro da cena). Entra depois da Kizukai, em 2,37 s.
   2,37 a 3,50 o elástico no gramado · 3,50 a 4,55 três cenas do jogo · 4,55 a 5,30 o rastro escreve o nome · 5,30 a 8 tudo acende. */
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sv=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},R=.112,Y=R+.014;
const CORTE=[3.5,3.8333,4.1,4.55],BOOM=5.3,TOQUE=2.9,FOTOS=["entrada","gol","mundial"].map(n=>{const i=new Image();i.src="../img/cine/"+n+".webp";return i}),CEN=[.72,.42,.60];
const pronto=Promise.all(FOTOS.map(i=>i.decode()));
/* caminho da bola: vem de fora, para no pé, corta pro outro lado */
function pos(t,V){const l=V?1:1.75,u=cl((t-2.36)/(TOQUE-2.36)),e=1-Math.pow(1-u,2.3);if(t<=TOQUE)return[l*(.95-1.15*e),Y,.95-.93*e];const v=(t-TOQUE)/.34;return[l*(-.20+1.25*Math.pow(v,1.55)),Y,.02-.20*Math.sin(Math.min(v,1)*1.35)]}
const mrot=(ax,az)=>{const cz=Math.cos(az),sz=Math.sin(az),cx=Math.cos(ax),sx=Math.sin(ax);return[cz,-sz*cx,sz*sx,sz,cz*cx,-cz*sx,0,sx,cx]};
function roteiro(t,base,V){
 if(t<CORTE[0]){const e=base(20);const p=pos(t,V),ra=new Float32Array(80),ini=2.36,N=20;for(let i=0;i<N;i++){const q=pos(ini+(t-ini)*Math.pow(i/(N-1),.8),V);ra.set([q[0],q[1]*.9,q[2],(.45+.55*i/(N-1))*sv(0,.12,t-ini)],i*4)}
  const k=sv(2.36,3.5,t),imp=t>TOQUE?Math.exp(-(t-TOQUE)*9):0;e.cam=[.02+.03*Math.sin(t*2)+imp*.006*Math.sin(t*90),.27-.02*k,-1.42+.12*k];
  const B=e.B.slice(),amb=.10+.22*sv(TOQUE,TOQUE+.10,t)*(1-.4*k);for(let i=0;i<6;i++)B[i*4+3]=(i<2?1:.0)*amb*1.4+(i>1&&i<4?sv(TOQUE,TOQUE+.12,t)*.30:0);
  return Object.assign(e,{B,bola:p,rol:mrot(p[2]/R,-p[0]/R),ra,rl:1+.5*imp,exp:2.0,hit:0,amb:.8,dof:1,branco:.92*Math.pow(1-cl((t-2.36)/.30),3.2),chuva:1.1})}
 if(t<CORTE[3]){const i=t<CORTE[1]?0:t<CORTE[2]?1:2,e=base(20),k=(t-CORTE[i])/(CORTE[i+1]-CORTE[i]);return Object.assign(e,{foto:FOTOS[i],k,centro:CEN[i],exp:(1.05+.35*Math.exp(-(t-CORTE[i])*12))*(1-sv(4.46,4.55,t)),hit:0,dof:0,chuva:1.5,rl:0})}
 const e=base(20),B=e.B.slice(),x=t-BOOM,V2=V;let z,y=.38;
 if(x<0){const k=(t-CORTE[3])/(BOOM-CORTE[3]);z=-5.6+1.5*k;for(let i=0;i<6;i++)B[i*4+3]=.0035;Object.assign(e,{exp:1.7*sv(CORTE[3],CORTE[3]+.12,t),hit:0,amb:.55+.3*k})}
 else{z=-4.1+1.05*(1-Math.exp(-x*1.5))+.05*x;for(let i=0;i<6;i++)B[i*4+3]=(1-Math.exp(-x*26))*(1+.75*Math.exp(-x*4.2));Object.assign(e,{exp:1.18+.5*Math.exp(-x*7),hit:.8*Math.exp(-x*4)*cl(x*20),amb:1})}
 const tr=x>0?Math.exp(-x*4.2):0;e.cam=[Math.sin(t*61)*.012*tr,y+Math.sin(t*73)*.012*tr,z];e.M=e.M.slice();const a=(Math.sin(t*83)+Math.sin(t*57))*.0042*tr;[0,1,2].forEach(i=>{const u=e.M[3+i],f=e.M[6+i];e.M[6+i]=f+u*a;e.M[3+i]=u-f*a});
 return Object.assign(e,{B,dof:.8,rl:0,B,chuva:1})}
/* camada do nome, rastro que escreve, papel picado */
const rn=(i,n)=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)};
let mk=null;
function camada(cv,t){const W=cv.width,H=cv.height,V=W<H,g=cv.getContext("2d");g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation="source-over";g.clearRect(0,0,W,H);if(t<CORTE[3])return;
 const A=ELLogo.arte(W,H),cx=W/2,cy=H*(V?.355:.42),x=t-BOOM,e=x<0?0:1-Math.pow(2,-10*Math.min(1,x/.5)),m=Math.min(W,H);
 const papel=fr=>{if(x<0)return;g.save();for(let i=0;i<340;i++){if((rn(i,9)>.72)!==fr)continue;const pr=.45+rn(i,1)*1.1+(fr?.7:0),lado=rn(i,2)>.5?1:-1,x0=W*(.5+lado*(.56+.2*rn(i,3))),y0=H*(.62+.25*rn(i,4)),vx=-lado*W*(.45+1.5*rn(i,5))*(V?1:.8),vy=-H*(.75+.75*rn(i,6)),dr=1.9,s=(1-Math.exp(-dr*x))/dr,px=x0+vx*s+Math.sin(x*(2+3*rn(i,7))+i)*W*.02,py=y0+vy*s+H*.17*pr*x*x*.62+H*.05*x;if(py>H*1.05||py<-H*.05)continue;const a=x*(3+6*rn(i,8))+i,c=Math.cos(a),w=m*.014*pr,h=m*.024*pr;g.setTransform(Math.cos(i+x*1.5),Math.sin(i+x*1.5),-Math.sin(i+x*1.5)*c,Math.cos(i+x*1.5)*c,px,py);g.globalAlpha=(fr?.8:.95)*cl(x*12)*(1-sv(2.3,2.7,x)*.4);if(fr&&pr>1.7)g.globalAlpha*=.7;g.fillStyle=["#2EE6C4","#F4FBFF","#9FD8FF","#17A98F"][i%4];g.fillRect(-w/2,-h/2,w,h);if(c>.75){g.fillStyle="rgba(255,255,255,.55)";g.fillRect(-w/2,-h/2,w,h)}}g.restore()};
 papel(false);
 if(x>=0){g.save();g.globalAlpha=.42*sv(0,.4,x);const r=A.w*.60;g.translate(cx,cy+A.h*.06);g.scale(1,.40);const s=g.createRadialGradient(0,0,0,0,0,r);s.addColorStop(0,"rgba(4,9,14,.92)");s.addColorStop(.55,"rgba(4,9,14,.55)");s.addColorStop(1,"rgba(4,9,14,0)");g.fillStyle=s;g.fillRect(-r,-r,r*2,r*2);g.restore();
  const cla=Math.exp(-x*4.2)*cl(x*20);if(cla>.01){g.save();g.globalCompositeOperation="lighter";g.translate(cx,cy);g.scale(1,.42);const q=g.createRadialGradient(0,0,0,0,0,W*(V?.95:.55));q.addColorStop(0,`rgba(200,255,245,${.85*cla})`);q.addColorStop(.35,`rgba(46,230,196,${.45*cla})`);q.addColorStop(1,"rgba(46,230,196,0)");g.fillStyle=q;g.fillRect(-W,-W,W*2,W*2);g.restore()}
  /* anel da batida */
  const ra=x/.42;if(ra<1){g.save();g.globalCompositeOperation="lighter";g.globalAlpha=(1-ra)**1.4*.8;g.strokeStyle="#BFFFF2";g.lineWidth=m*.012*(1-ra)+1;g.beginPath();g.ellipse(cx,cy,W*(V?.75:.45)*(.2+ra),W*(V?.75:.45)*(.2+ra)*.62,0,0,7);g.stroke();g.restore()}}
 /* nome: antes da batida é escrito pelo rastro, da esquerda pra direita */
 if(!mk||mk.width!==A.c.width){mk=document.createElement("canvas");mk.width=A.c.width;mk.height=A.c.height}
 const q=mk.getContext("2d");q.globalCompositeOperation="source-over";q.clearRect(0,0,mk.width,mk.height);q.drawImage(A.c,0,0);const esc=(x<0?.94:.94+.10*e-.0)*(1+.026*cl(x/2.7))*(x>=0?1+.10*Math.exp(-x*7):1);
 const wp=sv(4.66,5.16,t),hx=-A.w/2+A.w*1.04*wp;
 q.globalCompositeOperation="source-atop";if(x>=0)[[.12,.7,.95],[1.35,2.3,.6]].forEach(([a,b,f])=>{if(x<a||x>b)return;const p=(x-a)/(b-a),X=mk.width*(-.25+1.5*p),l=mk.width*.10,s=q.createLinearGradient(X-l,0,X+l,mk.height*.35);s.addColorStop(0,"rgba(255,255,255,0)");s.addColorStop(.42,`rgba(120,255,226,${.55*f})`);s.addColorStop(.5,`rgba(255,255,255,${f})`);s.addColorStop(.58,`rgba(120,255,226,${.55*f})`);s.addColorStop(1,"rgba(255,255,255,0)");q.fillStyle=s;q.fillRect(0,0,mk.width,mk.height)});
 else{const s=q.createLinearGradient((wp*1.04-.30)*mk.width,0,wp*1.04*mk.width,0);s.addColorStop(0,"rgba(46,230,196,0)");s.addColorStop(1,"rgba(120,255,226,.95)");q.fillStyle=s;q.fillRect(0,0,mk.width,mk.height)}
 if(wp>0){g.save();g.translate(cx,cy);g.scale(esc,esc);g.beginPath();g.rect(-A.w,-A.h,A.w+hx,A.h*2);g.clip();g.globalAlpha=x<0?.92:1;g.drawImage(mk,-A.w/2,-A.h/2);
  if(A.tam&&x>=0){const l=sv(0,.4,x),y=A.y2-A.h/2,x0=A.w2/2+A.t2*.45,len=A.w*.30*l;g.globalAlpha=l;[1,-1].forEach(d=>{const s=g.createLinearGradient(d*x0,0,d*(x0+len),0);s.addColorStop(0,A.cor);s.addColorStop(1,"rgba(46,230,196,0)");g.fillStyle=s;g.shadowColor=A.cor;g.shadowBlur=A.tam*.06;g.fillRect(Math.min(d*x0,d*(x0+len)),y-A.tam*.012,len,A.tam*.024)})}g.restore()}
 /* rastro: sobe da bola, dá a volta e atravessa o nome */
 const f=1-sv(5.12,5.3,t);if(t<5.3){const bx=W*.5,by=H*(V?.556:.60),L=A.w*esc/2,P=[[bx,by],[bx+L*.75,by-H*.004],[bx+L*.95,by-H*.05],[bx,by-H*.075],[bx-L*1.25,by-H*.10],[bx-L*1.45,cy+A.h*.10],[cx-L*1.0,cy+A.h*.02],[cx-L*.5,cy-A.h*.02],[cx+L*.4,cy+A.h*.03],[cx+L*1.35,cy-A.h*.02]];
  const B=(a,b,c,d,u)=>{const v=1-u;return a*v*v*v+3*b*v*v*u+3*c*v*u*u+d*u*u*u},pt=u=>{const s=Math.min(2,Math.floor(cl(u)*3)),k=cl(u)*3-s;return[0,1].map(i=>B(P[s*3][i],P[s*3+1][i],P[s*3+2][i],P[s*3+3][i],k))};
  const h=t<4.66?.667*sv(4.52,4.70,t)*1:.667+.333*sv(4.64,5.16,t),hh=Math.max(.667*sv(4.55,4.72,t),h*sv(4.55,4.72,t)),N=120,cau=.62;g.save();g.globalCompositeOperation="lighter";g.lineCap="butt";for(let j=0;j<N;j++){const u0=hh-cau*(1-j/N),u1=hh-cau*(1-(j+1.04)/N);if(u1<=0)continue;const a=pt(u0),z=pt(u1),o=(j/N)**1.4*f;[[.060,.09,C()],[.022,.36,C()],[.0085,.95,"#EFFFFB"]].forEach(([w,al,c])=>{g.strokeStyle=c;g.globalAlpha=al*o;g.lineWidth=m*w*(.3+.7*j/N);g.beginPath();g.moveTo(...a);g.lineTo(...z);g.stroke()})}g.restore()}
 papel(true)}
const C=()=>window.LOGO.cor;
window.ELJogo={roteiro,camada,pronto,INI:2.3667,CORTE,BOOM};
})();
