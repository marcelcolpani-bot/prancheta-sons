/* Elástico FC · cena de abertura (WebGL2, shaders próprios, sem imagem externa).
   Não faz parte do jogo: serve pra gravar vídeo e como fundo dos motions.
   Uso:  const c = ELCena.criar(canvas, {modo:"abertura"|"fundo", cor:[r,g,b]});  c.desenhar(t);   // t em segundos
   Tudo depende só de t: o mesmo t dá sempre o mesmo quadro. */
(function(){
const CAB=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform vec2 uRes;uniform float uT,uFoc,uExp,uHit,uStd,uAmb;uniform vec3 uCam,uCor;uniform mat3 uM;uniform vec4 uB[6];uniform sampler2D uNz;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float nz(vec2 p){return textureLod(uNz,p/256.,0.).r;}
vec2 nz2(vec2 p){return textureLod(uNz,p/256.,0.).rg;}
float fbm(vec2 p){return nz(p)*.5+nz(p*2.03+17.)*.25+nz(p*4.1+31.)*.15+nz(p*8.3+7.)*.1;}
vec3 raio(vec2 fc){vec2 u=(fc-.5*uRes)/uRes.y;return normalize(uM*vec3(u,uFoc));}
`;
const VS=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;

const CENA=CAB+`
out vec4 o;
const vec3 LAMP=vec3(.90,.97,1.);
/* bola: 12 pentágonos e 20 hexágonos, achados pela face mais próxima */
vec2 painel(vec3 n){const float g=1.618034,ig=.618034;float a=-9.,b=-9.,k=0.;
 for(int s=0;s<4;s++){vec2 q=vec2((s&1)==0?1.:-1.,(s&2)==0?1.:-1.);
  vec3 P[3];P[0]=vec3(0.,q.x,q.y*g);P[1]=vec3(q.x,q.y*g,0.);P[2]=vec3(q.y*g,0.,q.x);
  for(int i=0;i<3;i++){float d=dot(n,P[i])*(.525731/2.32744*2.267);if(d>a){b=a;a=d;k=1.;}else b=max(b,d);}
  vec3 H[3];H[0]=vec3(0.,q.x*ig,q.y*g);H[1]=vec3(q.x*ig,q.y*g,0.);H[2]=vec3(q.y*g,0.,q.x*ig);
  for(int i=0;i<3;i++){float d=dot(n,H[i])*.577350;if(d>a){b=a;a=d;k=0.;}else b=max(b,d);}}
 for(int s=0;s<8;s++){vec3 c=vec3((s&1)==0?1.:-1.,(s&2)==0?1.:-1.,(s&4)==0?1.:-1.);float d=dot(n,c)*.577350;if(d>a){b=a;a=d;k=0.;}else b=max(b,d);}
 return vec2(a-b,k);}
float linha(float d,float w,float px){return 1.-smoothstep(w-px,w+px,abs(d));}
/* o que o chão molhado reflete: placas de LED e o brilho médio da arquibancada */
vec3 refl(vec3 ro,vec3 rd,float ru){vec3 c=vec3(0.);
 if(rd.z>.01){float t=(57.-ro.z)/rd.z;vec3 p=ro+rd*t;float w=.35+ru*t*.35;c+=uCor*.42*uAmb*smoothstep(1.05+w,1.05-w*.3,p.y)*smoothstep(-w,w,p.y)*smoothstep(44.,40.,abs(p.x));
  float y=(p.y)/uStd;c+=vec3(.05,.075,.085)*smoothstep(34.,2.,y)*(.3+uAmb);}
 return c;}
vec3 plateia(float u,float y,float L,float dist){ /* u em metros ao longo da arquibancada */
 vec3 col=vec3(0.);float rh=.62;
 for(int k=1;k>=0;k--){float r=floor(y/rh)-float(k);float fy=y-r*rh;float off=h11(r*7.31)*.6;float cx=(u+off)/.56;float ci=floor(cx);
  vec2 id=vec2(ci,r);float hh=h21(id+3.1);if(hh>.955)continue;
  float beat=max(0.,sin(uT*(5.2+h21(id+9.)*1.6)+h21(id)*6.28));float jump=beat*.16*step(.45,h21(id+5.))*uAmb;
  float x=(cx-ci-.5)*.56+(h21(id+1.7)-.5)*.12;float yy=fy-jump-.12-(h21(id+2.2)-.5)*.14;
  float px=dist*.00075;
  float hd=length(vec2(x,yy-.58))-.115;float bd=max(abs(x)-.2+.12*smoothstep(.25,.5,yy),yy-.46);
  float arm=1.;if(h21(id+6.6)>.72){float s=h21(id+8.8)>.5?1.:-1.;arm=max(abs(x-s*(.16+.05*sin(uT*5.+hh*30.)))-.035,abs(yy-.66)-.24);}
  float d=min(min(hd,bd),arm);float m=1.-smoothstep(-px,px,d);
  float tn=h21(id+4.4);vec3 cl=tn<.62?vec3(.020,.026,.034):tn<.80?uCor*.085:tn<.90?vec3(.13,.15,.17):vec3(.045,.06,.09);
  vec3 sk=mix(vec3(.040,.028,.022),vec3(.105,.072,.054),h21(id+7.7));
  vec3 c=mix(cl,sk,1.-smoothstep(-px,px,min(hd,arm)));c*=.35+.95*smoothstep(-.1,.75,yy);c+=vec3(.05,.07,.08)*smoothstep(-px*2.6,0.,d)*smoothstep(.2,.6,yy);
  col=mix(col,c*L,m);}
 return col;}
void main(){
 vec3 ro=uCam,rd=raio(gl_FragCoord.xy);vec3 col=vec3(0.);float T=400.;float px=1./(uRes.y*uFoc);
 /* céu */
 {float e=max(rd.y,0.);float cl=fbm(rd.xz/(e+.25)*26.+uT*.4);float P=0.;for(int i=0;i<6;i++)P+=uB[i].w;P/=6.;
  col=mix(vec3(.010,.017,.027),vec3(.002,.004,.009),smoothstep(0.,.6,e));col+=vec3(.020,.032,.040)*cl*cl*(.25+1.5*P)*smoothstep(.75,.1,e);}
 float pw=0.;for(int i=0;i<6;i++)pw+=uB[i].w;pw/=6.;
 /* arquibancada: cilindro elíptico em volta do campo */
 {vec2 ab=vec2(76.,84.);vec2 o2=ro.xz/ab,d2=rd.xz/ab;float A=dot(d2,d2),B=dot(o2,d2),C=dot(o2,o2)-1.;float t=(-B+sqrt(B*B-A*C))/A;vec3 p=ro+rd*t;float y=p.y/uStd;float u=atan(p.x/ab.x,p.z/ab.y)*80.;
  if(y<36.){T=t;vec3 c=vec3(.004,.006,.008);float L=.05+1.25*pw;
   float sec=abs(fract(u/17.)-.5)*17.;float esc=smoothstep(.55,.7,sec); /* escadas */
   if(y>2.6&&y<15.5)c=plateia(u,p.y,L*(.75+.35*smoothstep(15.,4.,y)),t)*esc+vec3(.012,.016,.018)*L*(1.-esc);
   else if(y>18.4&&y<30.5)c=plateia(u+300.,p.y,L*.72*(.35+.75*smoothstep(31.,19.,y)),t)*esc+vec3(.010,.013,.015)*L*(1.-esc);
   else if(y>=15.5&&y<=18.4){float f=smoothstep(.0,.12,y-16.6)*smoothstep(17.75,17.6,y);float mv=.55+.45*sin(u*.35-uT*1.6);c=vec3(.006,.009,.011)*(1.+4.*pw)+uCor*f*(.16+.55*mv*mv)*(.35+.65*uAmb);}
   else if(y>=30.5){c=mix(vec3(.004,.006,.008),vec3(.015,.021,.026),step(y,31.2))*(1.+2.*pw);float rib=smoothstep(.1,.0,abs(fract(u/5.)-.5)-.44);c*=.7+.6*rib;}
   /* luzes de celular na plateia, acendendo devagar */
   {vec2 g=vec2(u/2.1,p.y/1.9);vec2 id=floor(g);float r=h21(id+77.);if(r>.80&&((y>3.&&y<15.)||(y>19.&&y<29.))){vec2 q=(fract(g)-.5-(h22(id)-.5)*.6)*vec2(2.1,1.9);float tw=.5+.5*sin(uT*(.7+r)+r*90.);c+=vec3(.8,.92,1.)*(1.-.45*pw)*2.1*tw*exp(-dot(q,q)*60.);}}
   /* bandeiras */
   for(int i=0;i<6;i++){float fi=float(i);if(i==2||i==3||i==5)continue;vec2 q=vec2(u-(-31.+fi*12.4+h11(fi+3.)*5.+(i==1?-7.:i==4?8.:0.)),p.y-uStd*(7.+h11(fi+9.)*5.+(i>3?13.:0.)));{float bal=.22*sin(uT*2.3+fi*2.);q-=vec2(0.,-4.);q=mat2(cos(bal),sin(bal),-sin(bal),cos(bal))*q;q+=vec2(0.,-4.);}if(abs(q.x)<4.&&abs(q.y)<6.){c=mix(c,vec3(.02,.025,.03)+.05*L,smoothstep(.10,.05,abs(q.x+2.6))*step(-5.2,q.y)*step(q.y,1.5));float wv=sin(q.x*1.7-uT*4.6+fi)*.28*(q.x+2.6)*.32;float yy=q.y+wv;float m=smoothstep(1.35,1.25,abs(yy))*smoothstep(2.6,2.5,abs(q.x));float sh=.82+.20*cos(q.x*1.7-uT*4.6+fi);vec3 fc=(i%3==0)?uCor*.75:(i%3==1)?mix(vec3(.75),uCor*.7,step(0.,yy)):mix(vec3(.04,.05,.06),vec3(.7),smoothstep(.52,.45,abs(yy)));c=mix(c,fc*sh*L*.52,m*.96);}}
   col=c;}}
 /* refletores: cada um é uma grade de lâmpadas num painel com mastro */
 for(int i=0;i<6;i++){vec4 b=uB[i];float t=(b.z-ro.z)/rd.z;if(t<0.)continue;vec2 q=(ro+rd*t).xy-b.xy;q.y-=q.x*.0;
  if(abs(q.x)<.32&&q.y<-1.9&&q.y>-9.)col=mix(col,vec3(.006,.009,.011)*(1.+2.*pw)*(1.+step(.18,abs(q.x))),.95);
  if(abs(q.x)<4.4&&abs(q.y)<2.05){float fr=step(4.15,abs(q.x))+step(1.82,abs(q.y));vec3 c=vec3(.012,.016,.019)*(1.+fr*2.);vec2 g=vec2(q.x/1.15,q.y/1.15);vec2 id=floor(g+.5);if(abs(id.x)<3.5&&abs(id.y)<1.5){float r=length(g-id);float on=b.w*(.82+.36*h21(id+float(i)*9.));c=mix(c,vec3(.03)+LAMP*on*(3.2+44.*smoothstep(.34,.02,r)),smoothstep(.41,.33,r));}
   col=c;T=min(T,t);}}
 /* placas de LED em volta do campo */
 {float t=(57.-ro.z)/rd.z;vec3 p=ro+rd*t;if(t>0.&&p.y>0.&&p.y<1.05&&abs(p.x)<43.){float s=p.x*.9+p.y*.9*sign(sin(p.x*.074+.3));float ch=smoothstep(.42,.5,abs(fract(s*.16-uT*.34)-.5)*1.05);vec3 c=uCor*(.35+1.5*ch)*(.25+.75*uAmb);c=mix(c,vec3(.02),step(.97,p.y));col=c;T=min(T,t);}}
 /* gol do fundo */
 {float t=(52.5-ro.z)/rd.z;vec3 p=ro+rd*t;if(t>0.&&p.y<2.7&&abs(p.x)<3.9){float w=.06,a=t*px*.9;float post=max(1.-smoothstep(w-a,w+a,abs(abs(p.x)-3.66)),(1.-smoothstep(w-a,w+a,abs(p.y-2.44)))*step(abs(p.x),3.7));post*=step(p.y,2.5);float net=0.;if(abs(p.x)<3.6&&p.y<2.4){vec2 g=abs(fract(p.xy/.3)-.5);net=.10*smoothstep(.38,.5,max(g.x,g.y));}col=mix(col,vec3(.75,.82,.86)*(.06+1.05*pw),max(post*min(1.,w/a*1.2),net));}}
 /* bola no centro do campo */
 const float R=.112;vec3 bc=vec3(0.,R+.014,0.);float tb=1e5;{vec3 oc=ro-bc;float b=dot(oc,rd),c=dot(oc,oc)-R*R,h=b*b-c;if(h>0.)tb=-b-sqrt(h);}
 /* gramado */
 float tg=rd.y<0.?-ro.y/rd.y:1e5;
 if(tg<120.){vec3 p=ro+rd*tg;float fp=tg*tg*px/max(ro.y,.1);
  float stripe=smoothstep(-.12,.12,sin(p.z*3.14159/5.6));
  float n1=fbm(p.xz*2.2),n2=nz(p.xz*vec2(21.,13.));
  vec3 g1=vec3(.016,.070,.020),g2=vec3(.040,.140,.030);
  vec3 alb=mix(g1,g2,stripe*.85+.15*n1);alb*=.62+.76*n1;alb=mix(alb,alb*(.55+.9*n2),smoothstep(24.,3.,tg));
  /* linhas pintadas */
  float rr=length(p.xz);float e=.012+nz(p.xz*40.)*.02;float ax=max(tg*px*1.2,.004)+e,az=fp*.6+e;
  float ln=max(linha(p.z,.06,az)*min(1.,.06/az*1.3),linha(rr-9.15,.06,mix(ax,az,abs(p.z)/max(rr,.01)))*min(1.,.12/az));
  ln=max(ln,(1.-smoothstep(.10-e,.10+e,rr))*.9);
  float bx=max(abs(p.x)-20.16,abs(p.z-44.25)-8.25);ln=max(ln,linha(bx,.06,az)*min(1.,.06/az*1.5));ln=max(ln,linha(p.z-52.5,.06,az)*min(1.,.06/az));
  /* lâminas de grama perto da câmera: camadas finas de cima pra baixo */
  float tip=.5,occ=1.;float near=smoothstep(6.5,2.2,tg);
  if(near>0.){const int N=46;float H=.034;float jt=h21(gl_FragCoord.xy);bool hit=false;for(int i=0;i<N;i++){float y=H*(1.-(float(i)+jt)/float(N));float t=(y-ro.y)/rd.y;vec3 q=ro+rd*t;if(t>tb)break;
    vec2 w=vec2(nz(q.xz*7.)-.5,nz(q.xz*7.+90.)-.5)*.03*(y/H);vec2 g=mat2(.86,.51,-.51,.86)*(q.xz+w)*104.;vec2 id=floor(g);vec2 rn=h22(id);vec2 f=fract(g)-.5-(rn-.5)*.72;float hh=H*(.30+.75*rn.x+.25*nz(id*.31));
    float rad=.36*(1.-y/hh);bool a1=y<hh&&dot(f,f)<rad*rad;
    g=mat2(.36,-.93,.93,.36)*(q.xz-w*.8+.37)*83.;id=floor(g)+211.;rn=h22(id);f=fract(g)-.5-(rn-.5)*.72;hh=H*(.35+.80*rn.y);rad=.33*(1.-y/hh);
    if(a1||(y<hh&&dot(f,f)<rad*rad)){tip=y/H;p=q;tg=mix(tg,t,near);hit=true;break;}}
   if(!hit)tip=.06;alb*=mix(1.,.30+1.55*tip,near);ln*=mix(1.,.55+.6*tip,near);}
  else if(false)occ=1.;
  alb=mix(alb,vec3(.62,.67,.66),clamp(ln,0.,1.)*.80);
  /* luz direta e brilho molhado, refletor por refletor */
  vec3 V=-rd;vec2 nn=(nz2(p.xz*vec2(9.,6.)+3.)-.5)*.10+(nz2(p.xz*vec2(38.,30.))-.5)*.20*smoothstep(26.,2.,tg)+(nz2(p.xz*1.1)-.5)*.05;
  float poca=smoothstep(.50,.66,fbm(p.xz*vec2(.55,.8)+40.));nn*=mix(1.,.42,poca);
  vec3 N=normalize(vec3(nn.x,1.,nn.y));vec3 dif=vec3(0.),sp=vec3(0.);
  float shin=mix(190.,640.,poca);
  for(int i=0;i<6;i++){if(uB[i].w<.001)continue;vec3 l=uB[i].xyz-p;float d2=dot(l,l);l/=sqrt(d2);float I=uB[i].w*5200./d2;
   float sh=1.;{vec3 oc=p-bc;float b=dot(oc,l),c=dot(oc,oc)-R*R;if(b<0.){float dd=sqrt(max(dot(oc,oc)-b*b,0.));sh=smoothstep(R*.75,R*1.25,dd);}}
   dif+=I*max(l.y+.12,0.)*sh*(.8+.7*pow(max(dot(-V,l),0.),3.));
   vec3 hv=normalize(l+V);float nh=max(dot(N,hv),0.);float fr=.035+.965*pow(1.-max(dot(V,hv),0.),5.);sp+=I*sh*fr*pow(nh,shin)*(shin*.030);}
  float luzp=.42+.58*exp(-dot((p.xz-vec2(0.,3.))/vec2(15.,17.),(p.xz-vec2(0.,3.))/vec2(15.,17.)))+.28*smoothstep(.45,.7,fbm(p.xz*.35+9.));float aob=1.-.75*exp(-max(length(p.xz)-.03,0.)*13.);
  float cint=nz(p.xz*vec2(61.,47.));float gl=mix(1.,.15+1.5*tip*tip,near)*(.10+3.4*cint*cint*cint*cint)*(1.-.45*clamp(ln,0.,1.));
  vec3 rf=refl(p,reflect(rd,normalize(vec3(nn.x*.7,1.,nn.y*.7))),.5)*(.05+.95*pow(1.-max(dot(N,V),0.),5.));
  col=alb*(dif*LAMP*.62*luzp+vec3(.018,.028,.040)*.8)*aob+sp*vec3(.72,.92,1.)*gl*mix(.95,.17,near)*aob+rf*.55*gl;
  /* pingos batendo no chão */
  if(tg<16.){vec2 g=p.xz*3.2;vec2 id=floor(g);float k=floor(uT*3.1+h21(id)*9.);float ph=fract(uT*3.1+h21(id)*9.);vec2 c=h22(id+k*13.7);vec2 q=(fract(g)-c)/3.2;float d=length(q*vec2(1.,.8));float ring=smoothstep(.012,.0,abs(d-ph*.055))*(1.-ph)*(1.-ph);float dr=smoothstep(.010,.0,d)*smoothstep(.25,.0,ph);col+=LAMP*(ring*.30+dr*.35)*(.03+pw)*step(.45,h21(id+k))*smoothstep(16.,4.,tg);}
  T=min(tg,T);}
 if(tb<1e4&&tb<tg){vec3 p=ro+rd*tb;vec3 n=(p-bc)/R;float ca=.83,sa=.56;vec3 m=vec3(n.x*.93+n.z*.36,n.y,-n.x*.36+n.z*.93);m=vec3(m.x,m.y*ca-m.z*sa,m.y*sa+m.z*ca);
  vec2 pn=painel(m);float seam=smoothstep(.0,.016,pn.x);vec3 alb=mix(vec3(.74,.77,.78),vec3(.018,.024,.030),pn.y);alb*=.94+.12*fbm(m.xy*60.+m.z*40.);alb=mix(alb*.18,alb,seam);
  vec2 dn=(h22(floor(m.xy*46.+m.z*31.))-.5);float drop=0.;{vec2 g=vec2(atan(n.x,-n.z)*9.,n.y*11.);vec2 id=floor(g);vec2 q=fract(g)-.5-(h22(id)-.5)*.5;float rs=.10+.18*h21(id+4.);drop=smoothstep(rs,rs*.5,length(q))*step(.45,h21(id+8.));n=normalize(n+vec3(q.x,q.y,0.)*drop*1.6);}
  vec3 c=vec3(0.);vec3 V=-rd;for(int i=0;i<6;i++){vec3 l=normalize(uB[i].xyz-p);float I=uB[i].w*1.05;float nl=dot(n,l);c+=alb*LAMP*I*max(nl*.70+.30,0.)*.62;vec3 hv=normalize(l+V);float nh=max(dot(n,hv),0.);float fr=.04+.96*pow(1.-max(dot(V,hv),0.),5.);c+=LAMP*I*fr*(pow(nh,700.)*190.+pow(nh,70.)*2.6);}
  float fr=pow(1.-max(dot(n,V),0.),4.);c+=alb*vec3(.030,.055,.050)*(.25+pw)*(1.-n.y*.4);c+=refl(p,reflect(rd,n),.15)*(.06+.7*fr);c+=vec3(.55,.7,.75)*fr*pw*.35;c+=alb*vec3(.05,.13,.06)*pw*max(-n.y*.6+.35,0.);c*=.42+.58*smoothstep(-1.,-.2,n.y);
  c+=alb*vec3(.02,.03,.04);col=c;T=tb;}
 o=vec4(max(col,0.),T);}`;

/* névoa e fumaça iluminadas (1/4 da resolução) */
const NEVOA=CAB+`
uniform sampler2D uA;out vec4 o;
void main(){vec2 fc=gl_FragCoord.xy*4.;vec3 ro=uCam,rd=raio(fc);float T=min(texture(uA,fc/uRes).a,118.);
 vec3 s=vec3(0.);float tr=1.;float j=h21(gl_FragCoord.xy+floor(uT*60.)*.0);const int N=22;
 for(int i=0;i<N;i++){float a=(float(i)+j)/float(N);float t=T*a*a;float dt=T*2.*a/float(N);vec3 p=ro+rd*t;
  vec2 w=vec2(uT*1.1,uT*.35);float n=fbm(p.xz*.55+vec2(p.y*.9,-p.y*.6)+w*1.6)*.62+nz(p.xy*1.6+p.z*.21-w*2.2)*.38;
  float baixo=exp(-max(p.y,0.)*.42);float d=.0016+.0068*smoothstep(.42,.80,n)*(.35+1.25*exp(-max(p.y-2.,0.)*.07))+.095*baixo*smoothstep(.44,.72,n)*smoothstep(4.,18.,t);
  vec3 L=vec3(.010,.018,.026);
  for(int k=0;k<6;k++){float P=uB[k].w;if(P<.001)continue;vec3 l=p-uB[k].xyz;float dd=length(l);l/=dd;vec3 ax=normalize(vec3(-uB[k].x*.35,0.,-6.+float(k%3)*9.)-uB[k].xyz);float c=max(dot(l,ax),0.);float cone=smoothstep(.80,.990,c);
   L+=vec3(.50,.80,1.)*P*(.007+.30*cone*cone*cone)*(1500./(dd*dd+90.));}
  L+=uCor*.035*uAmb*exp(-max(p.y,0.)*.5)*smoothstep(26.,57.,p.z);
  float e=exp(-d*dt);s+=tr*L*(1.-e);tr*=e;}
 o=vec4(s,tr);}`;
const BORRA=`#version 300 es
precision highp float;uniform sampler2D uA;uniform vec2 uD;uniform float uLim;out vec4 o;
void main(){vec2 r=1./vec2(textureSize(uA,0));vec2 u=gl_FragCoord.xy*uD.x*r;vec4 s=vec4(0.);float w=0.;
 for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/(uLim<0.?4.:14.));vec2 d=(uD.y>.5?vec2(0.,1.):vec2(1.,0.))*float(i)*r*max(uD.x*.5,1.);vec4 c=texture(uA,u+d);if(uLim>0.){float l=max(c.r,max(c.g,c.b));c.rgb*=smoothstep(uLim,uLim*3.,l);c.rgb=min(c.rgb,vec3(30.));}s+=c*g;w+=g;}o=s/w;}`;
const FIM=CAB+`
uniform sampler2D uA,uV,uG1,uG2,uG3,uF;uniform float uDof;uniform float uChuva,uSat;out vec4 o;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float chuva(vec2 u,float esc,float vel,float s){u.x+=u.y*.085;vec2 g=u*vec2(esc*5.2,esc*.62);float c=floor(g.x);float r=h11(c*1.7+s*31.);g.y+=uT*vel*(.85+.3*r)+r*40.;float k=floor(g.y);vec2 f=vec2(fract(g.x)-.5-(h11(c+k*7.3+s)-.5)*.6,fract(g.y));float on=step(.60,h21(vec2(c,k)+s));float px=esc*5.2/uRes.y;return on*smoothstep(.030+px*.75,.0,abs(f.x))*smoothstep(0.,.08,f.y)*smoothstep(.50,.08,f.y)*(.35+.65*h11(c*3.1+k));}
void main(){vec2 u=gl_FragCoord.xy/uRes;vec4 a=texture(uA,u);vec4 v=texture(uV,u);float df=smoothstep(26.,70.,a.a)*uDof;vec3 c=mix(a.rgb,texture(uF,u).rgb,df)*v.a+v.rgb;
 vec3 g1=texture(uG1,u).rgb,g2=texture(uG2,u).rgb,g3=texture(uG3,u).rgb;c+=g1*.10+g2*.13+g3*vec3(.55,.85,1.)*.055;
 vec2 q=(gl_FragCoord.xy-.5*uRes)/uRes.y;float luz=dot(v.rgb+g2*.12,vec3(.33))+.012;
 float ch=chuva(q,15.,4.2,1.)*.55+chuva(q+3.,9.5,3.5,2.)*.7+chuva(q+7.,6.,2.8,3.)*.55;
 c+=vec3(.82,.94,1.)*ch*uChuva*(.030+1.5*min(luz,.6));
 c*=uExp*(1.+.35*uHit);
 float vg=1.-.62*dot((u-.5)*vec2(1.1,1.),(u-.5)*vec2(1.1,1.))*2.;c*=vg;
 c=aces(c);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,uSat);
 c=mix(c,c*c*(3.-2.*c),.55);c+=vec3(-.003,.004,.010)*(1.-l);
 c=pow(max(c,0.),vec3(1./2.2));
 c+=(h21(gl_FragCoord.xy+fract(uT*7.13)*311.)-.5)*.022;
 o=vec4(c,1.);}`;

const suave=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function semente(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* batidas do pré-jogo (0,615 s): um refletor por batida e o nome na virada, em 5,0 s */
const BAT=.615,VIRADA=5.0,LIGA=[1,2,3,4,5,6].map(k=>VIRADA-BAT*(8-k));

function criar(cv,o){o=Object.assign({modo:"abertura",cor:[.18,.90,.77],chuva:1,sat:1.12},o||{});
 const gl=cv.getContext("webgl2",{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:"high-performance"});if(!gl)throw new Error("sem WebGL2");
 if(!gl.getExtension("EXT_color_buffer_float"))throw new Error("sem alvo em ponto flutuante");gl.getExtension("OES_texture_float_linear");
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const prog=fs=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const L={};return{p,u:n=>n in L?L[n]:(L[n]=gl.getUniformLocation(p,n))}};
 const P={cena:prog(CENA),nev:prog(NEVOA),bor:prog(BORRA),fim:prog(FIM)};gl.bindVertexArray(gl.createVertexArray());
 const rnd=semente(20261222),D=new Uint8Array(256*256*4);for(let i=0;i<D.length;i++)D[i]=rnd()*256;
 const nzT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,nzT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,D);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));
 let W=0,H=0,A={};const alvo=(w,h)=>{w=Math.max(1,w|0);h=Math.max(1,h|0);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
 const mata=()=>Object.values(A).forEach(a=>{gl.deleteTexture(a.t);gl.deleteFramebuffer(a.f)});
 function medir(){if(cv.width===W&&cv.height===H)return;mata();W=cv.width;H=cv.height;A={a:alvo(W,H),v:alvo(W/4,H/4),v2:alvo(W/4,H/4),g1:alvo(W/4,H/4),g1b:alvo(W/4,H/4),fo:alvo(W/2,H/2),fob:alvo(W/2,H/2),g2:alvo(W/16,H/16),g2b:alvo(W/16,H/16),g3:alvo(W/8,H/8),g3b:alvo(W/8,H/8)}}
 const tex=(pr,n,i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(pr.u(n),i)};
 /* estado da cena num instante */
 function estado(t){const V=W/H<1,fundo=o.modo==="fundo";
  const pos=V?[[-27,42,70],[27,42,70],[-16.5,37,78],[16.5,37,78],[-6.2,34,82],[6.2,34,82]]:[[-50,27,58],[50,27,58],[-30,24.5,72],[30,24.5,72],[-11,23,80],[11,23,80]];
  const ord=[0,1,2,3,4,5];
  const pw=pos.map((p,i)=>{if(fundo)return 1;const t0=LIGA[ord.indexOf(i)],x=t-t0;if(x<0)return 0;const a=1-Math.exp(-x*16),ov=1+.55*Math.exp(-x*5.5),esq=.55+.45*suave(.05,.9,x);return a*ov*esq});
  const k=fundo?1:suave(0,1,Math.pow(Math.min(1,Math.max(0,t/6.1)),.92));
  let z=-31+(31-3.05)*k,y=.62-.24*k+.05*Math.sin(k*3.1);if(fundo){z=-3.05-.25*Math.sin(t*.39);y=.40}
  else z+=.10*Math.max(0,t-6.1);
  let hit=fundo||t<VIRADA?0:Math.exp(-(t-VIRADA)*3.2)*Math.min(1,(t-VIRADA)*14);
  /* tremida curta em cada refletor e na virada */
  let tr=0;if(!fundo){LIGA.forEach(q=>{if(t>=q)tr+=.35*Math.exp(-(t-q)*9)});if(t>=VIRADA)tr+=1.5*Math.exp(-(t-VIRADA)*6)}
  const sx=(Math.sin(t*71)+Math.sin(t*47+1))*.0016*tr,sy=(Math.sin(t*63+2)+Math.sin(t*89))*.0020*tr;
  const mao=.0016,yaw=Math.sin(t*.9)*mao+sx,rol=Math.sin(t*.7+1)*mao*.8,arf=(V?.035:.085)+(V?.01:-.012)*k+Math.sin(t*1.1+2)*mao+sy;
  const cy=Math.cos(yaw),sY=Math.sin(yaw),cp=Math.cos(arf),sp=Math.sin(arf),cr=Math.cos(rol),sr=Math.sin(rol);
  const f=[sY*cp,sp,cy*cp],r0=[cy,0,-sY],u0=[-sY*sp,cp,-cy*sp],r=r0.map((v,i)=>v*cr+u0[i]*sr),u=u0.map((v,i)=>v*cr-r0[i]*sr);
  const soma=pw.reduce((a,b)=>a+b,0)/6;
  return{B:pos.flatMap((p,i)=>[...p,pw[i]]),cam:[Math.sin(t*.5)*.02+.0,y,z],M:[...r,...u,...f],foc:V?.86:1.42,dof:fundo?.8:.30+.5*k,exp:1.9-.72*Math.min(1,soma),hit,std:V?1.12:.74,amb:fundo?1:.35+.65*suave(LIGA[0],VIRADA,t),soma}}
 function comum(p,e,w,h){gl.useProgram(p.p);gl.uniform2f(p.u("uRes"),W,H);gl.uniform1f(p.u("uT"),e.t);gl.uniform1f(p.u("uFoc"),e.foc);gl.uniform1f(p.u("uExp"),e.exp);gl.uniform1f(p.u("uHit"),e.hit);gl.uniform1f(p.u("uStd"),e.std);gl.uniform1f(p.u("uAmb"),e.amb);gl.uniform3fv(p.u("uCam"),e.cam);gl.uniform3fv(p.u("uCor"),o.cor);gl.uniformMatrix3fv(p.u("uM"),false,e.M);gl.uniform4fv(p.u("uB"),e.B);tex(p,"uNz",7,nzT)}
 const vai=a=>{gl.bindFramebuffer(gl.FRAMEBUFFER,a?a.f:null);gl.viewport(0,0,a?a.w:W,a?a.h:H);gl.drawArrays(gl.TRIANGLES,0,3)};
 const passa=(src,dst,ex,dir,lim)=>{const p=P.bor;gl.useProgram(p.p);tex(p,"uA",0,src.t);gl.uniform2f(p.u("uD"),ex,dir);gl.uniform1f(p.u("uLim"),lim||0);gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f);gl.viewport(0,0,dst.w,dst.h);gl.drawArrays(gl.TRIANGLES,0,3)};
 function desenhar(t){medir();const e=estado(t);e.t=t;gl.disable(gl.BLEND);
  comum(P.cena,e);vai(A.a);comum(P.nev,e);tex(P.nev,"uA",0,A.a.t);vai(A.v);passa(A.v,A.v2,1,0);passa(A.v2,A.v,1,1);
  passa(A.a,A.fob,2,0,-1);passa(A.fob,A.fo,1,1,-1);passa(A.a,A.g1b,4,0,1.1);passa(A.g1b,A.g1,1,1);passa(A.g1,A.g2b,4,0);passa(A.g2b,A.g2,1,1);passa(A.g2,A.g2b,1,0);passa(A.g2b,A.g2,1,1);
  passa(A.g1,A.g3,2,0);for(let i=0;i<3;i++){passa(A.g3,A.g3b,1,0);passa(A.g3b,A.g3,1,0)}
  const p=P.fim;comum(p,e);tex(p,"uA",0,A.a.t);tex(p,"uV",1,A.v.t);tex(p,"uG1",2,A.g1.t);tex(p,"uG2",3,A.g2.t);tex(p,"uG3",4,A.g3.t);tex(p,"uF",5,A.fo.t);gl.uniform1f(p.u("uDof"),e.dof);gl.uniform1f(p.u("uChuva"),o.chuva);gl.uniform1f(p.u("uSat"),o.sat);vai(null);return e}
 return{desenhar,estado,gl,opcoes:o,destruir(){mata();const x=gl.getExtension("WEBGL_lose_context");x&&x.loseContext()}}}
window.ELCena={criar,VIRADA,BAT,LIGA,DUR:8};
})();
