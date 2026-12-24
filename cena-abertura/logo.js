/* Nome do jogo por cima da cena, em camada própria e fundo transparente. Entra na virada (5,0 s). */
(function(){
const F='"Space Grotesk",system-ui,sans-serif',FM='"JetBrains Mono",monospace',C=()=>window.LOGO;let img=null,cache={};
const pronto=(async()=>{try{await Promise.all([document.fonts.load("700 100px "+F,C().nome),document.fonts.load("700 60px "+FM,C().complemento)])}catch(e){}if(C().arquivo){img=new Image();img.src=C().arquivo;await img.decode()}})();
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),exp=x=>x>=1?1:1-Math.pow(2,-10*x),sv=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
function arte(W,H){const k=W+"x"+H+C().nome+C().complemento;if(cache.k===k)return cache;const V=W<H,L=W*(V?.86:.44),c=document.createElement("canvas"),g=c.getContext("2d");
 if(C().letreiro&&window.ELLetreiro){const l=W*(V?.93:.58),h=l*.56;c.width=Math.ceil(l*1.12);c.height=Math.ceil(h*1.5);return cache={k,c,w:c.width,h:c.height,l,let:1}}
 if(img){const h=L*img.naturalHeight/img.naturalWidth;c.width=L;c.height=h;g.drawImage(img,0,0,L,h);return cache={k,c,w:L,h,cy:h/2}}
 g.font="700 200px "+F;const m=g.measureText(C().nome),tam=200*L/m.width;const pad=tam*.12;c.width=Math.ceil(L+pad*2);c.height=Math.ceil(tam*1.62);
 g.font=`700 ${tam}px ${F}`;g.textAlign="center";g.textBaseline="alphabetic";try{g.letterSpacing=(-tam*.012)+"px"}catch(e){}const x=c.width/2,y=tam*.93;
 const gr=g.createLinearGradient(0,y-tam*.78,0,y+tam*.05);gr.addColorStop(0,"#FFFFFF");gr.addColorStop(.45,"#F6FCFF");gr.addColorStop(.72,"#D6EEFA");gr.addColorStop(1,C().gelo);
 g.save();g.shadowColor="rgba(2,6,10,.85)";g.shadowBlur=tam*.09;g.shadowOffsetY=tam*.035;g.fillStyle=gr;g.fillText(C().nome,x,y);g.restore();g.fillStyle=gr;g.fillText(C().nome,x,y);
 const t2=tam*.33,y2=y+tam*.50;g.font=`700 ${t2}px ${FM}`;try{g.letterSpacing=t2*.34+"px"}catch(e){}g.save();g.shadowColor=C().cor;g.shadowBlur=tam*.10;g.fillStyle=C().cor;g.fillText(C().complemento,x+t2*.17,y2);g.restore();
 const w2=g.measureText(C().complemento).width;return cache={k,c,w:c.width,h:c.height,tam,y2:y2-t2*.36,w2,t2,cor:C().cor}}
/* rastro do drible: sai da bola, corta pro lado e sobe até o nome */
function rastro(g,W,H,t,cx,cy){const V=W<H,a=ELCena.VIRADA-.24,b=ELCena.VIRADA+.01;if(t<a||t>b+.45)return;const p=sv(a,b,t),fa=1-sv(b,b+.4,t);const Z=ELCena.bolaTela?ELCena.bolaTela(a+.03):[W*.5,H*(V?.605:.715)],bx=Z[0],by=Z[1];
 const A=arte(W,H),I=A.let?ELLetreiro.inicio(A.l):[-W*(V?.44:.27),H*(V?.035:.075)],xe=cx+I[0],ye=cy+I[1]+(A.let?A.h*.02:0),P=[[bx,by],[bx-W*(V?.16:.09),by-H*.004],[bx-W*(V?.40:.24),by-H*.03],[bx-W*(V?.46:.27),by-H*.10],[bx-W*(V?.52:.30),by-H*(V?.17:.18)],[xe-W*.05,ye+H*.012],[xe,ye]];
 const B=(p0,p1,p2,p3,u)=>{const v=1-u;return p0*v*v*v+3*p1*v*v*u+3*p2*v*u*u+p3*u*u*u},pt=u=>{const s=u<.5?0:3,q=u<.5?u*2:(u-.5)*2;return[0,1].map(i=>B(P[s][i],P[s+1][i],P[s+2][i],P[s+3][i],q))};
 g.save();g.globalCompositeOperation="lighter";g.lineCap="butt";const N=110,cau=.55;for(let j=0;j<N;j++){const u0=p-cau*(1-j/N),u1=p-cau*(1-(j+1.04)/N);if(u1<=0)continue;const A=pt(cl(u0)),Z=pt(cl(u1)),q=(j/N)**1.6*fa;[[.040,.07,C().cor],[.013,.26,C().cor],[.0042,.90,"#EFFFFB"]].forEach(([w,o,c])=>{g.strokeStyle=c;g.globalAlpha=o*q;g.lineWidth=Math.min(W,H)*w*(.35+.65*j/N);g.beginPath();g.moveTo(...A);g.lineTo(...Z);g.stroke()})}g.restore()}
function desenhar(cv,t){const W=cv.width,H=cv.height,V=W<H,g=cv.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);const x=t-ELCena.VIRADA,A=arte(W,H),cx=W/2,cy=H*(V?.352:.365);
 rastro(g,W,H,t,cx,cy);if(x<0)return;papel(g,W,H,x,false);
 const e=exp(x/.42),esc=A.let?1+.03*cl(x/3):(1.42-.42*e)*(1+.028*cl(x/3)),op=A.let?1:cl(x/.09);
 g.save();g.globalAlpha=.42*sv(0,.4,x);const R=A.w*.60;g.translate(cx,cy+A.h*.06);g.scale(1,.40);const s=g.createRadialGradient(0,0,0,0,0,R);s.addColorStop(0,"rgba(4,9,14,.92)");s.addColorStop(.55,"rgba(4,9,14,.55)");s.addColorStop(1,"rgba(4,9,14,0)");g.fillStyle=s;g.fillRect(-R,-R,R*2,R*2);g.restore();
 /* clarão atrás do nome */
 const cla=(A.let?.45:1)*Math.exp(-x*4.5)*cl(x*20);if(cla>.01){g.save();g.globalCompositeOperation="lighter";g.translate(cx,cy);g.scale(1,.30);const q=g.createRadialGradient(0,0,0,0,0,W*(V?.75:.45));q.addColorStop(0,`rgba(190,255,242,${.75*cla})`);q.addColorStop(.35,`rgba(46,230,196,${.38*cla})`);q.addColorStop(1,"rgba(46,230,196,0)");g.fillStyle=q;g.fillRect(-W,-W,W*2,W*2);g.restore()}
 const mk=document.createElement("canvas");mk.width=A.c.width;mk.height=A.c.height;const m=mk.getContext("2d");
 /* o traço vai, dobra e volta: o nome entra na ida e o FC na volta */
 if(A.let)ELLetreiro.desenhar(m,mk.width/2,mk.height*.52,A.l,{t:x,cor:C().cor});else m.drawImage(A.c,0,0);
 /* luz que corre no metal */
 m.globalCompositeOperation="source-atop";(A.let?[[1.5,2.5,.55]]:[[.18,.75,.95],[1.75,2.65,.6]]).forEach(([a,b,f])=>{if(x<a||x>b)return;const p=(x-a)/(b-a),X=mk.width*(-.25+1.5*p),l=mk.width*.10,q=m.createLinearGradient(X-l,0,X+l,mk.height*.35);q.addColorStop(0,"rgba(255,255,255,0)");q.addColorStop(.42,`rgba(120,255,226,${.55*f})`);q.addColorStop(.5,`rgba(255,255,255,${f})`);q.addColorStop(.58,`rgba(120,255,226,${.55*f})`);q.addColorStop(1,"rgba(255,255,255,0)");m.fillStyle=q;m.fillRect(0,0,mk.width,mk.height)});
 g.save();g.translate(cx,cy);g.scale(esc,esc);g.globalAlpha=op;const bl=(1-e)*16*W/1080;if(bl>.4&&!A.let)g.filter=`blur(${bl}px)`;g.drawImage(mk,-A.w/2,-A.h/2);g.filter="none";
 if(A.tam){const l=sv(.18,.62,x),y=A.y2-A.h/2,x0=A.w2/2+A.t2*.45,len=(A.w*.30)*l;g.globalAlpha=op*l;[1,-1].forEach(d=>{const q=g.createLinearGradient(d*x0,0,d*(x0+len),0);q.addColorStop(0,A.cor);q.addColorStop(1,"rgba(46,230,196,0)");g.fillStyle=q;g.shadowColor=A.cor;g.shadowBlur=A.tam*.06;g.fillRect(Math.min(d*x0,d*(x0+len)),y-A.tam*.012,len,A.tam*.024)})}
 g.restore();
 /* faíscas da batida */
 g.save();g.globalCompositeOperation="lighter";for(let i=0;i<46;i++){const r=n=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)},vd=.7+r(4)*1.1;if(x>vd)continue;const an=r(1)*6.283,vel=(.25+r(2)*.75)*W*(V?.62:.36)*(1-Math.exp(-x*2.6)),px=cx+Math.cos(an)*vel,py=cy+Math.sin(an)*vel*.55+x*x*H*.035,s=(1+r(3)*2.2)*Math.min(W,H)/1080*1.5;g.globalAlpha=(1-x/vd)**1.5*.9;g.fillStyle=i%3?C().cor:"#FFFFFF";g.beginPath();g.arc(px,py,s,0,7);g.fill()}g.restore();papel(g,W,H,x,true)}
/* papel picado que sobe dos dois lados na entrada do nome */
const rn=(i,n)=>{const v=Math.sin(i*127.1+n*311.7)*43758.5453;return v-Math.floor(v)};
function papel(g,W,H,x,fr){if(x<0)return;const V=W<H,m=Math.min(W,H);g.save();for(let i=0;i<340;i++){if((rn(i,9)>.72)!==fr)continue;const pr=.45+rn(i,1)*1.1+(fr?.7:0),lado=rn(i,2)>.5?1:-1,x0=W*(.5+lado*(.56+.2*rn(i,3))),y0=H*(.62+.25*rn(i,4)),vx=-lado*W*(.45+1.5*rn(i,5))*(V?1:.8),vy=-H*(.75+.75*rn(i,6)),dr=1.9,s=(1-Math.exp(-dr*x))/dr,px=x0+vx*s+Math.sin(x*(2+3*rn(i,7))+i)*W*.02,py=y0+vy*s+H*.17*pr*x*x*.62+H*.05*x;if(py>H*1.05||py<-H*.05)continue;const a=x*(3+6*rn(i,8))+i,c=Math.cos(a),r=i+x*1.5,w=m*.014*pr,h=m*.024*pr;g.setTransform(Math.cos(r),Math.sin(r),-Math.sin(r)*c,Math.cos(r)*c,px,py);g.globalAlpha=(fr?.8:.95)*cl(x*12);g.fillStyle=(LOGO.papel||["#2EE6C4","#F4FBFF","#9FD8FF","#17A98F"])[i%4];g.fillRect(-w/2,-h/2,w,h);if(c>.75){g.fillStyle="rgba(255,255,255,.5)";g.fillRect(-w/2,-h/2,w,h)}}g.restore()}
window.ELLogo={desenhar,pronto,arte,papel};
})();
