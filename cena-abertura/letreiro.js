/* Letreiro do Elástico FC: letras próprias, geométricas, A sem travessa, com um fio de luz embaixo.
   ELLetreiro.desenhar(g, x, y, largura, o) desenha centrado em x,y. o.t = segundos desde a entrada (sem t = parado, pronto).
   Entrada = drible: a luz corre o traço pra direita e ELÁSTICO entra junto; ela corta de volta e o FC entra pelo outro lado. */
(function(){
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),out=x=>1-Math.pow(1-cl(x),3),ida=.26,dobra=.29,volta=.26;
const F=()=>{const f=ELForma;if(!f.p){f.p=f.L.map(l=>new Path2D(l.d));f.tr=new Path2D(f.t1);if(f.s0==null)Object.assign(f,{q:27,s0:-.075,s1:.855,dy:15,cx:.475,lg:1.12});f.base=u=>100+f.q*Math.pow(1-cl(u),2.1);f.risco=u=>f.base(u)+f.dy+(f.q?7:0)*Math.pow(1-cl((u-f.s0)/(f.s1-f.s0)),2)}return f},esc=(f,l)=>l/(f.W*f.lg);
const mola=s=>Math.exp(-8.5*s)*Math.cos(13*s);
const faixas=[[.20,.31,.10],[.55,.63,.14],[.90,1.04,.10]];
function desenhar(g,x,y,larg,o){o=o||{};const f=F(),W=f.W,e=esc(f,larg),t=o.t,vivo=t!=null;
 g.save();g.translate(x,y);g.scale(e,e);g.translate(-W*f.cx,-f.cy);
 const G=(a,b)=>{const q=g.createLinearGradient(0,-5,0,122);a.forEach((c,i)=>q.addColorStop(b[i],c));return q},nm=G(["#FFFFFF","#F0F6F7","#BFD2D8"],[0,.5,1]),fc=G(["#62F3DD","#1CB9A8"],[0,.85]);
 const cada=fn=>f.p.forEach((p,i)=>{const l=f.L[i],F=i>7;let a=1,dx=0;if(vivo){const s=t-(F?dobra+(9-i)*.03:ida*.92*(l.x+l.w*.4)/W);if(s<=0)return;a=cl(s/.07);dx=(F?64:-54)*mola(s)}
  g.save();g.globalAlpha*=a;if(dx)g.transform(1,0,-dx*.0045,1,dx*1.45,0);fn(p,i,F);g.restore()});
 const h=vivo?out(t/ida):1,traco=c=>{if(h<=0)return;g.save();if(h<1){g.beginPath();g.rect(-W*.1,60,W*(.1+f.s0+(f.s1-f.s0)*h)+(h<1?0:9),200);g.clip()}g.fillStyle=c;g.fill(f.tr);g.restore()};
 g.save();g.shadowColor="rgba(0,8,14,.62)";g.shadowBlur=15*e;g.shadowOffsetY=7*e;g.fillStyle="#0A2F3A";g.translate(.6,3.2);cada(p=>g.fill(p,f.regra||"evenodd"));traco("#0A2F3A");g.restore();
 cada((p,i,F)=>{g.fillStyle=F?fc:nm;g.fill(p,f.regra||"evenodd");g.save();g.clip(p,f.regra||"evenodd");
  const pl=(a,b,c,op)=>{g.globalAlpha=op;g.fillStyle=c;g.beginPath();g.moveTo(a,130);g.lineTo(b,130);g.lineTo(b+88,-40);g.lineTo(a+42,-40);g.fill()};
  if(!F)faixas.forEach(([a,b,op])=>pl(f.N*a,f.N*b,"#2A93A6",op));else{const w=W-f.FX;pl(f.FX+w*.30,f.FX+w*.72,"#0F9C93",.30)}
  g.restore();if(i===2&&f.tri){g.fillStyle="#39E0C8";g.fill(f.ptri=f.ptri||new Path2D(f.tri))}});
 const T=g.createLinearGradient(W*f.s0,0,W*f.s1,0);T.addColorStop(0,"rgba(57,224,200,.25)");T.addColorStop(.35,"#39E0C8");T.addColorStop(1,"#9FF7E8");traco(T);
 if(vivo&&t<.8){const v=out((t-dobra)/volta),u=t<dobra?f.s0+(f.s1-f.s0)*out(t/ida):f.s1-.62*v,X=u*W,Y=f.risco(u),k=1-cl((t-.48)/.30);g.save();g.globalCompositeOperation="lighter";g.translate(X,Y);[[36,.36,"57,224,200"],[12,.95,"235,255,251"]].forEach(([r,op,c])=>{const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(${c},${op*k})`);q.addColorStop(1,`rgba(${c},0)`);g.save();if(f.q)g.rotate(-.05);g.scale(2.2,.5);g.fillStyle=q;g.fillRect(-r,-r,r*2,r*2);g.restore()});g.restore()}
 g.restore()}
window.ELLetreiro={desenhar,inicio:l=>{const f=F(),e=esc(f,l);return[f.W*(f.s0-f.cx)*e,(f.risco(f.s0)-f.cy)*e]}};
})();
