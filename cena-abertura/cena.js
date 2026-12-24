/* Elástico FC · cena de abertura (WebGL2, shaders próprios, sem imagem externa).
   Não faz parte do jogo: serve pra gravar vídeo e como fundo dos motions.
   Uso:  const c = ELCena.criar(canvas, {modo:"abertura"|"fundo", cor:[r,g,b]});  c.desenhar(t);   // t em segundos
   Tudo depende só de t: o mesmo t dá sempre o mesmo quadro. */
(function(){
const CAB=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform vec2 uRes;uniform float uT,uFoc,uExp,uHit,uStd,uAmb;uniform vec3 uCam,uCor;uniform mat3 uM;uniform vec4 uB[6];uniform vec3 uBola;uniform mat3 uRol;uniform vec4 uRa[20];uniform float uRL,uDia,uMolh;uniform vec3 uSol;uniform sampler2D uNz;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float nz(vec2 p){return textureLod(uNz,p/256.,0.).r;}
vec2 nz2(vec2 p){return textureLod(uNz,p/256.,0.).rg;}
float fbm(vec2 p){return nz(p)*.5+nz(p*2.03+17.)*.25+nz(p*4.1+31.)*.15+nz(p*8.3+7.)*.1;}
const vec3 SOLC=vec3(1.,.90,.70);
/* o sol passa por cima da arquibancada? (sombra que corre pelo gramado) */
float solEm(vec3 p){vec2 ab=vec2(76.,84.);vec2 o2=p.xz/ab,d2=uSol.xz/ab;float A=dot(d2,d2),B=dot(o2,d2),C=min(dot(o2,o2)-1.,-.001);float t=(-B+sqrt(B*B-A*C))/A;float y=p.y+uSol.y*t;return smoothstep(-.9,.9,y-36.*uStd-1.2*sin(p.x*.16));}
vec3 ceu(vec3 rd,vec3 ro){float e=max(rd.y,0.);vec3 c=mix(vec3(.34,.62,.92),vec3(.016,.115,.46),pow(smoothstep(.12,.66,e),.55));float sd=max(dot(rd,uSol),0.);vec2 q=rd.xz/(e+.16)*13.+vec2(uT*.35,0.);float n=fbm(q)*.62+fbm(q*2.7+9.)*.38;float m=smoothstep(.535,.66,n)*smoothstep(.02,.20,e);float n2=fbm(q+uSol.xz*2.2);float lu=clamp(.62+(n-n2)*2.4,0.,1.);c=mix(c,mix(vec3(.62,.70,.80),vec3(1.25,1.21,1.14),lu)+SOLC*.6*pow(sd,24.),m*.92);
 c+=SOLC*(.16*pow(sd,18.)+.9*pow(sd,220.))*(1.-.4*m)+SOLC*60.*smoothstep(.99945,.99985,sd)*(1.-.7*m);return c;}
vec4 morros(vec3 rd,vec3 ro){float a=atan(rd.x,rd.z)*57.3,e=asin(clamp(rd.y,-1.,1.))*57.3;float b=uStd>1.?20.5+(ro.z+31.)*.19:13.3+(ro.z+31.)*.12;float k=uStd>1.?1.:.72;
 float h1=b+k*(-.4+1.9*exp(-pow((a+15.)/10.,2.))+1.6*exp(-pow((a-24.)/9.,2.)))+k*.5*(nz(vec2(a*1.7,3.))-.5);
 float h=h1;vec3 cor=mix(vec3(.018,.085,.035),vec3(.060,.19,.065),fbm(vec2(a*5.,e*7.)));cor=mix(cor*(.75+.5*smoothstep(b-1.,b+7.,e)),vec3(.20,.42,.66),.16);return vec4(cor,smoothstep(.10,-.10,e-h));}
float palma(vec2 p,float s,float f){p/=s;float bl=.05*sin(uT*1.3+f*3.);p.x-=(.12*p.y*p.y*.12+bl*p.y*.12)*(f-.5)*2.;float d=abs(p.x)-(.07+.02*(5.-p.y)*.2);d=max(d,max(p.y-5.,-p.y));float m=smoothstep(.03,-.03,d);vec2 q=p-vec2(0.,5.);for(int i=0;i<9;i++){float an=float(i)*.40-1.60+3.14159*.5+(h11(float(i)+f*7.)-.5)*.2;float len=2.3+.5*h11(float(i)+f);vec2 dr=vec2(cos(an),sin(an));float u=dot(q,dr);float v=q.x*dr.y-q.y*dr.x;float cai=.16*u*u*(dr.x>0.?1.:-1.);v-=cai;float w=.26*sin(clamp(u/len,0.,1.)*3.14159)*(.6+.4*abs(sin(u*17.)));if(u>0.&&u<len)m=max(m,smoothstep(.04,-.02,abs(v)-w));}return m;}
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
 vec3 col=vec3(0.);float rh=.62;{float z=1.+.42*uDia;u*=z;y*=z;dist*=z;}
 for(int k=1;k>=0;k--){float r=floor(y/rh)-float(k);float fy=y-r*rh;float off=h11(r*7.31)*.6;float cx=(u+off)/.56;float ci=floor(cx);
  vec2 id=vec2(ci,r);float hh=h21(id+3.1);if(hh>.955)continue;
  float beat=max(0.,sin(uT*(5.2+h21(id+9.)*1.6)+h21(id)*6.28));float jump=beat*.16*step(.45,h21(id+5.))*uAmb;
  float x=(cx-ci-.5)*.56+(h21(id+1.7)-.5)*.12;float yy=fy-jump-.12-(h21(id+2.2)-.5)*.14;
  float px=dist*.00075;
  float hd=length(vec2(x,yy-.58))-.115;float bd=max(abs(x)-.2+.12*smoothstep(.25,.5,yy),yy-.46);
  float arm=1.;if(h21(id+6.6)>.72){float s=h21(id+8.8)>.5?1.:-1.;arm=max(abs(x-s*(.16+.05*sin(uT*5.+hh*30.)))-.035,abs(yy-.66)-.24);}
  float d=min(min(hd,bd),arm);float m=1.-smoothstep(-px,px,d);
  float tn=h21(id+4.4);vec3 cl=tn<.62?vec3(.020,.026,.034):tn<.80?uCor*.085:tn<.90?vec3(.13,.15,.17):vec3(.045,.06,.09);
  if(uDia>0.){float k=h21(id+12.4);vec3 cd=k<.30?vec3(.62,.46,.03):k<.46?vec3(.03,.24,.09):k<.60?vec3(.50,.52,.52):k<.72?uCor*.42:k<.82?vec3(.04,.10,.32):k<.90?vec3(.38,.07,.05):vec3(.05,.055,.065);float bloco=smoothstep(.40,.62,nz(vec2(u*.055+3.,y*.10)*4.));cd=mix(cd,k<.34?vec3(.60,.62,.62):k<.72?uCor*.42:vec3(.03,.045,.05),bloco*.75);cl=mix(cl,cd*.62,uDia);}vec3 sk=mix(vec3(.040,.028,.022),vec3(.105,.072,.054),h21(id+7.7));
  vec3 c=mix(cl,sk,1.-smoothstep(-px,px,min(hd,arm)));c*=.35+.95*smoothstep(-.1,.75,yy);c+=vec3(.05,.07,.08)*smoothstep(-px*2.6,0.,d)*smoothstep(.2,.6,yy);
  col=mix(col,c*L,m);}
 return col;}
/* rastro: distância do raio a cada trecho; devolve brilho e distância */
vec2 rastro(vec3 ro,vec3 rd,float px){float g=0.,T=1e5;for(int i=0;i<19;i++){vec3 a=uRa[i].xyz,b=uRa[i+1].xyz,ab=b-a,ao=a-ro;float L=dot(ab,ab);if(L<1e-7)continue;float d=dot(ab,rd),e=dot(ao,rd),c=dot(ab,ao);float k=clamp((d*e-c)/max(L-d*d,1e-6),0.,1.);vec3 q=ao+ab*k;float t=dot(q,rd);if(t<.05)continue;float r=length(q-rd*t);float w=mix(uRa[i].w,uRa[i+1].w,k);float s=.0062*(.35+.65*w);float v=w*(smoothstep(s+px*t,s-px*t,r)*2.4+.34*exp(-r*r/(s*s*14.)));if(v>g){g=v;T=t;}}return vec2(g,T);}
vec3 rastroLuz(vec3 p,vec3 n){if(uRL<.001)return vec3(0.);float s=0.;for(int i=0;i<19;i++){vec3 a=uRa[i].xyz,ab=uRa[i+1].xyz-a;float k=clamp(dot(p-a,ab)/max(dot(ab,ab),1e-6),0.,1.);vec3 q=a+ab*k-p;float d2=dot(q,q);float w=mix(uRa[i].w,uRa[i+1].w,k);s=max(s,w*(max(dot(n,q)/sqrt(d2+1e-5),0.)*.8+.2)/(1.+d2*42.));}return uCor*s*uRL;}
void main(){
 vec3 ro=uCam,rd=raio(gl_FragCoord.xy);vec3 col=vec3(0.);float T=400.;float px=1./(uRes.y*uFoc);
 /* céu */
 {float e=max(rd.y,0.);float cl=fbm(rd.xz/(e+.25)*26.+uT*.4);float P=0.;for(int i=0;i<6;i++)P+=uB[i].w;P/=6.;
  col=mix(vec3(.010,.017,.027),vec3(.002,.004,.009),smoothstep(0.,.6,e));col+=vec3(.020,.032,.040)*cl*cl*(.25+1.5*P)*smoothstep(.75,.1,e);}
 float pw=0.;for(int i=0;i<6;i++)pw+=uB[i].w;pw/=6.;if(uDia>0.&&rd.y>.15){vec3 cd=ceu(rd,ro)*1.15;vec4 mo=morros(rd,ro);cd=mix(cd,mo.rgb,mo.a);float t=(97.-ro.z)/max(rd.z,.01);vec2 q=(ro+rd*t).xy;float pm=0.;for(int i=0;i<3;i++){float fi=float(i);vec2 c=vec2(i==0?-24.:i==1?-19.5:31.,35.*uStd-5.);pm=max(pm,palma(q-c,1.35+.45*h11(fi+5.),h11(fi*3.7)));}cd=mix(cd,vec3(.018,.060,.026)+SOLC*.05*h11(floor(q.x*3.)),pm);col=mix(col,cd,uDia);}
 /* arquibancada: cilindro elíptico em volta do campo */
 {vec2 ab=vec2(76.,84.);vec2 o2=ro.xz/ab,d2=rd.xz/ab;float A=dot(d2,d2),B=dot(o2,d2),C=dot(o2,o2)-1.;float t=(-B+sqrt(B*B-A*C))/A;vec3 p=ro+rd*t;float y=p.y/uStd;float u=atan(p.x/ab.x,p.z/ab.y)*80.;
  if(y<36.){T=t;vec3 c=vec3(.004,.006,.008);float L=.05+1.25*pw+uDia*(2.05+.45*smoothstep(3.,30.,y));
   float sec=abs(fract(u/17.)-.5)*17.;float esc=smoothstep(.55,.7,sec); /* escadas */
   if(y>2.6&&y<15.5)c=plateia(u,p.y,L*(.75+.35*smoothstep(15.,4.,y)),t)*esc+vec3(.012,.016,.018)*L*(1.-esc);
   else if(y>18.4&&y<30.5)c=plateia(u+300.,p.y,L*.72*(.35+.75*smoothstep(31.,19.,y)),t)*esc+vec3(.010,.013,.015)*L*(1.-esc);
   else if(y>=15.5&&y<=18.4){float f=smoothstep(.0,.12,y-16.6)*smoothstep(17.75,17.6,y);float mv=.55+.45*sin(u*.35-uT*1.6);c=vec3(.006,.009,.011)*(1.+4.*pw+16.*uDia)+uCor*f*(.16+.55*mv*mv)*(.35+.65*uAmb);}
   else if(y>=30.5){c=mix(vec3(.004,.006,.008),vec3(.015,.021,.026),step(y,31.2))*(1.+2.*pw);float rib=smoothstep(.1,.0,abs(fract(u/5.)-.5)-.44);c*=.7+.6*rib;c=mix(c,vec3(.20,.24,.28)*(.7+.6*rib)+SOLC*.5*smoothstep(35.2,36.,y),uDia);}
   /* luzes de celular na plateia, acendendo devagar */
   {vec2 g=vec2(u/2.1,p.y/1.9);vec2 id=floor(g);float r=h21(id+77.);if(r>.80&&((y>3.&&y<15.)||(y>19.&&y<29.))){vec2 q=(fract(g)-.5-(h22(id)-.5)*.6)*vec2(2.1,1.9);float tw=.5+.5*sin(uT*(.7+r)+r*90.);c+=vec3(.8,.92,1.)*(1.-.45*pw)*(1.-uDia)*2.1*tw*exp(-dot(q,q)*60.);}}
   /* bandeiras */
   for(int i=0;i<6;i++){float fi=float(i);if(i==2||i==3||i==5)continue;vec2 q=vec2(u-(-31.+fi*12.4+h11(fi+3.)*5.+(i==1?-7.:i==4?8.:0.)),p.y-uStd*(7.+h11(fi+9.)*5.+(i>3?13.:0.)));{float bal=.22*sin(uT*2.3+fi*2.);q-=vec2(0.,-4.);q=mat2(cos(bal),sin(bal),-sin(bal),cos(bal))*q;q+=vec2(0.,-4.);}if(abs(q.x)<4.&&abs(q.y)<6.){c=mix(c,vec3(.02,.025,.03)+.05*L,smoothstep(.10,.05,abs(q.x+2.6))*step(-5.2,q.y)*step(q.y,1.5));float wv=sin(q.x*1.7-uT*4.6+fi)*.28*(q.x+2.6)*.32;float yy=q.y+wv;float m=smoothstep(1.35,1.25,abs(yy))*smoothstep(2.6,2.5,abs(q.x));float sh=.82+.20*cos(q.x*1.7-uT*4.6+fi);float gz=(1.+uDia*1.5);vec3 fc=(i%3==0)?uCor*.75:(i%3==1)?mix(vec3(.75),uCor*.7,step(0.,yy)):mix(vec3(.04,.05,.06),vec3(.7),smoothstep(.52,.45,abs(yy)));c=mix(c,fc*sh*L*mix(.52,.30,uDia)*gz,m*.96);}}
   col=c;}}
 /* refletores: cada um é uma grade de lâmpadas num painel com mastro */
 for(int i=0;i<6;i++){vec4 b=uB[i];float t=(b.z-ro.z)/rd.z;if(t<0.)continue;vec2 q=(ro+rd*t).xy-b.xy;q.y-=q.x*.0;
  if(abs(q.x)<.32&&q.y<-1.9&&q.y>-9.)col=mix(col,vec3(.006,.009,.011)*(1.+2.*pw+9.*uDia)*(1.+step(.18,abs(q.x))),.95);
  if(abs(q.x)<4.4&&abs(q.y)<2.05){float fr=step(4.15,abs(q.x))+step(1.82,abs(q.y));vec3 c=vec3(.012,.016,.019)*(1.+fr*2.+uDia*7.);vec2 g=vec2(q.x/1.15,q.y/1.15);vec2 id=floor(g+.5);if(abs(id.x)<3.5&&abs(id.y)<1.5){float r=length(g-id);float on=b.w*(.82+.36*h21(id+float(i)*9.));c=mix(c,vec3(.03)+vec3(.20,.24,.28)*uDia+LAMP*on*(3.2+44.*smoothstep(.34,.02,r)),smoothstep(.41,.33,r));}
   col=c;T=min(T,t);}}
 /* placas de LED em volta do campo */
 {float t=(57.-ro.z)/rd.z;vec3 p=ro+rd*t;if(t>0.&&p.y>0.&&p.y<1.05&&abs(p.x)<43.){float s=p.x*.9+p.y*.9*sign(sin(p.x*.074+.3));float ch=smoothstep(.42,.5,abs(fract(s*.16-uT*.34)-.5)*1.05);vec3 c=uCor*(.35+1.5*ch)*(.25+.75*uAmb);c=mix(c,vec3(.02),step(.97,p.y));col=c;T=min(T,t);}}
 /* gol do fundo */
 {float t=(52.5-ro.z)/rd.z;vec3 p=ro+rd*t;if(t>0.&&p.y<2.7&&abs(p.x)<3.9){float w=.06,a=t*px*.9;float post=max(1.-smoothstep(w-a,w+a,abs(abs(p.x)-3.66)),(1.-smoothstep(w-a,w+a,abs(p.y-2.44)))*step(abs(p.x),3.7));post*=step(p.y,2.5);float net=0.;if(abs(p.x)<3.6&&p.y<2.4){vec2 g=abs(fract(p.xy/.3)-.5);net=.10*smoothstep(.38,.5,max(g.x,g.y));}col=mix(col,vec3(.75,.82,.86)*(.06+1.05*pw+.95*uDia),max(post*min(1.,w/a*1.2),net));}}
 /* bola no centro do campo */
 const float R=.112;vec3 bc=uBola;float tb=1e5;{vec3 oc=ro-bc;float b=dot(oc,rd),c=dot(oc,oc)-R*R,h=b*b-c;if(h>0.)tb=-b-sqrt(h);}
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
  float luzp=.42+.58*exp(-dot((p.xz-vec2(0.,3.))/vec2(15.,17.),(p.xz-vec2(0.,3.))/vec2(15.,17.)))+.28*smoothstep(.45,.7,fbm(p.xz*.35+9.));float aob=1.-.75*exp(-max(length(p.xz-bc.xz)-.03,0.)*13.);
  vec3 solL=vec3(0.),solS=vec3(0.);if(uDia>0.){float so=solEm(p);vec3 oc=p-bc;float b=dot(oc,uSol),c2=dot(oc,oc)-R*R;if(b<0.){float dd=sqrt(max(dot(oc,oc)-b*b,0.));so*=smoothstep(R*.90,R*1.06,dd);}float tras=pow(max(dot(rd,uSol),0.),2.)*1.3;solL=uDia*(SOLC*so*(2.7*uSol.y+1.5*tras+.7)*(.75+.35*n1)*1.12+vec3(.40,.60,.80)*1.25);vec3 hv=normalize(uSol+V);solS=uDia*SOLC*so*vec3(.75,1.,.45)*pow(max(dot(N,hv),0.),70.)*.10*(.2+tip);}float cint=nz(p.xz*vec2(61.,47.));float gl=mix(1.,.15+1.5*tip*tip,near)*(.10+3.4*cint*cint*cint*cint)*(1.-.45*clamp(ln,0.,1.));
  vec3 rf=refl(p,reflect(rd,normalize(vec3(nn.x*.7,1.,nn.y*.7))),.5)*(.05+.95*pow(1.-max(dot(N,V),0.),5.));
  col=alb*(dif*LAMP*.62*luzp+solL*(.45+.75*tip*near+.45*(1.-near))+rastroLuz(p,vec3(0.,1.,0.))*4.2+vec3(.018,.028,.040)*.8)*aob+sp*vec3(.72,.92,1.)*gl*mix(.95,.17,near)*aob*mix(.16,1.,uMolh)+solS*aob+rf*.55*gl*mix(.25,1.,uMolh);
  /* pingos batendo no chão */
  if(tg<16.&&uMolh>.5){vec2 g=p.xz*3.2;vec2 id=floor(g);float k=floor(uT*3.1+h21(id)*9.);float ph=fract(uT*3.1+h21(id)*9.);vec2 c=h22(id+k*13.7);vec2 q=(fract(g)-c)/3.2;float d=length(q*vec2(1.,.8));float ring=smoothstep(.012,.0,abs(d-ph*.055))*(1.-ph)*(1.-ph);float dr=smoothstep(.010,.0,d)*smoothstep(.25,.0,ph);col+=LAMP*(ring*.30+dr*.35)*(.03+pw)*step(.45,h21(id+k))*smoothstep(16.,4.,tg);}
  T=min(tg,T);}
 if(tb<1e4&&tb<tg){vec3 p=ro+rd*tb;vec3 n=(p-bc)/R;float ca=.83,sa=.56;vec3 n0=uRol*n;vec3 m=vec3(n0.x*.93+n0.z*.36,n0.y,-n0.x*.36+n0.z*.93);m=vec3(m.x,m.y*ca-m.z*sa,m.y*sa+m.z*ca);
  vec2 pn=painel(m);float seam=smoothstep(.0,.016,pn.x);vec3 alb=mix(vec3(.74,.77,.78),vec3(.018,.024,.030),pn.y);alb*=.94+.12*fbm(m.xy*60.+m.z*40.);alb=mix(alb*.18,alb,seam);float seco=1.-uMolh;
  vec2 dn=(h22(floor(m.xy*46.+m.z*31.))-.5);float drop=0.;{vec2 g=vec2(atan(n.x,-n.z)*9.,n.y*11.);vec2 id=floor(g);vec2 q=fract(g)-.5-(h22(id)-.5)*.5;float rs=.10+.18*h21(id+4.);drop=smoothstep(rs,rs*.5,length(q))*step(.45,h21(id+8.))*uMolh;n=normalize(n+vec3(q.x,q.y,0.)*drop*1.6);}
  vec3 c=vec3(0.);vec3 V=-rd;if(uDia>0.){float so=solEm(p);float nl=max(dot(n,uSol),0.);vec3 hv=normalize(uSol+V);c+=uDia*(alb*(SOLC*so*2.5*nl+mix(vec3(.10,.24,.07)*(.3+.9*so),vec3(.42,.56,.74),n.y*.5+.5)*.80)+SOLC*so*(pow(max(dot(n,hv),0.),220.)*3.+.5*pow(1.-max(dot(n,V),0.),3.)*smoothstep(-.1,.5,dot(n,uSol))));}for(int i=0;i<6;i++){vec3 l=normalize(uB[i].xyz-p);float I=uB[i].w*1.05;float nl=dot(n,l);c+=alb*LAMP*I*max(nl*.70+.30,0.)*.62;vec3 hv=normalize(l+V);float nh=max(dot(n,hv),0.);float fr=.04+.96*pow(1.-max(dot(V,hv),0.),5.);c+=LAMP*I*fr*(pow(nh,700.)*190.+pow(nh,70.)*2.6);}
  float fr=pow(1.-max(dot(n,V),0.),4.);c+=alb*vec3(.030,.055,.050)*(.25+pw)*(1.-n.y*.4);c+=refl(p,reflect(rd,n),.15)*(.06+.7*fr);c+=vec3(.55,.7,.75)*fr*pw*.35;c+=alb*vec3(.05,.13,.06)*pw*max(-n.y*.6+.35,0.);c*=.42+.58*smoothstep(-1.,-.2,n.y);
  c+=alb*vec3(.02,.03,.04);c+=(alb*.5+.03)*rastroLuz(p,n);col=c;T=tb;}
 if(uRL>.001){vec2 r=rastro(ro,rd,px);if(r.y<T+.05)col+=mix(uCor,vec3(.85,1.,.97),smoothstep(1.,2.4,r.x))*r.x*1.7*uRL;}
 o=vec4(max(col,0.),T);}`;

/* névoa e fumaça iluminadas (1/4 da resolução) */
const NEVOA=CAB+`
uniform sampler2D uA;out vec4 o;
void main(){vec2 fc=gl_FragCoord.xy*4.;vec3 ro=uCam,rd=raio(fc);float T=min(texture(uA,fc/uRes).a,118.);
 vec3 s=vec3(0.);float tr=1.;float j=h21(gl_FragCoord.xy+floor(uT*60.)*.0);const int N=22;
 for(int i=0;i<N;i++){float a=(float(i)+j)/float(N);float t=T*a*a;float dt=T*2.*a/float(N);vec3 p=ro+rd*t;
  vec2 w=vec2(uT*1.1,uT*.35);float n=fbm(p.xz*.55+vec2(p.y*.9,-p.y*.6)+w*1.6)*.62+nz(p.xy*1.6+p.z*.21-w*2.2)*.38;
  float baixo=exp(-max(p.y,0.)*.42);float d=.0016+.0068*smoothstep(.42,.80,n)*(.35+1.25*exp(-max(p.y-2.,0.)*.07))+.095*baixo*smoothstep(.44,.72,n)*smoothstep(4.,18.,t);
  d=mix(d,.0005+.0008*smoothstep(.40,.8,n)+.0012*baixo,uDia);vec3 L=vec3(.010,.018,.026);if(uDia>0.){float ph=.10+1.5*pow(max(dot(rd,uSol),0.),7.);L+=uDia*(vec3(.34,.56,.86)*.55+SOLC*ph*1.25*solEm(p));}
  for(int k=0;k<6;k++){float P=uB[k].w;if(P<.001)continue;vec3 l=p-uB[k].xyz;float dd=length(l);l/=dd;vec3 ax=normalize(vec3(-uB[k].x*.35,0.,-6.+float(k%3)*9.)-uB[k].xyz);float c=max(dot(l,ax),0.);float cone=smoothstep(.80,.990,c);
   L+=vec3(.50,.80,1.)*P*(.007+.30*cone*cone*cone)*(1500./(dd*dd+90.));}
  L+=uCor*.035*uAmb*exp(-max(p.y,0.)*.5)*smoothstep(26.,57.,p.z);
  float e=exp(-d*dt);s+=tr*L*(1.-e);tr*=e;}
 o=vec4(s,tr);}`;
const FOTO=CAB+`
uniform sampler2D uImg;uniform vec2 uIm;uniform float uK,uCentro;out vec4 o;
void main(){vec2 u=gl_FragCoord.xy/uRes;u.y=1.-u.y;float rs=uRes.x/uRes.y,ri=uIm.x/uIm.y;vec2 e=rs<ri?vec2(rs/ri,1.):vec2(1.,ri/rs);vec2 q=(u-.5)*e/(1.05+.16*uK);q.y+=(uCentro-.5)*(1.-e.y);
 vec3 c=pow(texture(uImg,q+.5).rgb,vec3(2.2));float l=dot(c,vec3(.33));c*=1.45+3.2*smoothstep(.55,.95,l);
 float n=fbm(gl_FragCoord.xy/uRes.y*7.+vec2(uT*2.2,uT*.6))*.7+nz(gl_FragCoord.xy/uRes.y*19.-uT*3.)*.3;c=mix(c,vec3(.10,.22,.26),smoothstep(.45,.8,n)*smoothstep(.35,1.,u.y)*.55);
 float a=(u.x-.5)*.9+(u.y)*.55;float f=exp(-pow((a-(-.5+1.7*uK))*5.5,2.));c+=uCor*f*(1.-u.y*.7)*.17;o=vec4(c,8.);}`;
const BORRA=`#version 300 es
precision highp float;uniform sampler2D uA;uniform vec2 uD;uniform float uLim;out vec4 o;
void main(){vec2 r=1./vec2(textureSize(uA,0));vec2 u=gl_FragCoord.xy*uD.x*r;vec4 s=vec4(0.);float w=0.;
 for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/(uLim<0.?4.:14.));vec2 d=(uD.y>.5?vec2(0.,1.):vec2(1.,0.))*float(i)*r*max(uD.x*.5,1.);vec4 c=texture(uA,u+d);if(uLim>0.){float l=max(c.r,max(c.g,c.b));c.rgb*=smoothstep(uLim,uLim*3.,l);c.rgb=min(c.rgb,vec3(30.));}s+=c*g;w+=g;}o=s/w;}`;
const FIM=CAB+`
uniform sampler2D uA,uV,uG1,uG2,uG3,uF;uniform float uDof;uniform float uChuva,uSat,uBranco;out vec4 o;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float chuva(vec2 u,float esc,float vel,float s){u.x+=u.y*.085;vec2 g=u*vec2(esc*5.2,esc*.62);float c=floor(g.x);float r=h11(c*1.7+s*31.);g.y+=uT*vel*(.85+.3*r)+r*40.;float k=floor(g.y);vec2 f=vec2(fract(g.x)-.5-(h11(c+k*7.3+s)-.5)*.6,fract(g.y));float on=step(.60,h21(vec2(c,k)+s));float px=esc*5.2/uRes.y;return on*smoothstep(.030+px*.75,.0,abs(f.x))*smoothstep(0.,.08,f.y)*smoothstep(.50,.08,f.y)*(.35+.65*h11(c*3.1+k));}
void main(){vec2 u=gl_FragCoord.xy/uRes;vec4 a=texture(uA,u);vec4 v=texture(uV,u);float df=smoothstep(26.,70.,a.a)*uDof;vec3 c=mix(a.rgb,texture(uF,u).rgb,df)*v.a+v.rgb;
 vec3 g1=texture(uG1,u).rgb,g2=texture(uG2,u).rgb,g3=texture(uG3,u).rgb;c+=g1*.10+g2*.13+g3*vec3(.55,.85,1.)*.055;
 vec2 q=(gl_FragCoord.xy-.5*uRes)/uRes.y;float luz=dot(v.rgb+g2*.12,vec3(.33))+.012;
 float ch=chuva(q,15.,4.2,1.)*.55+chuva(q+3.,9.5,3.5,2.)*.7+chuva(q+7.,6.,2.8,3.)*.55;
 c+=vec3(.82,.94,1.)*ch*uChuva*(.030+1.5*min(luz,.6));
 c*=uExp*(1.+.35*uHit);c=mix(c,vec3(3.2,3.9,4.2),uBranco);
 float vg=1.-mix(.62,.34,uDia)*dot((u-.5)*vec2(1.1,1.),(u-.5)*vec2(1.1,1.))*2.;c*=vg;
 c=aces(c);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,uSat);
 c=mix(c,c*c*(3.-2.*c),.55);c+=mix(vec3(-.003,.004,.010),vec3(.002,.004,.006),uDia)*(1.-l);
 c=pow(max(c,0.),vec3(1./2.2));
 c+=(h21(gl_FragCoord.xy+fract(uT*7.13)*311.)-.5)*.022;
 o=vec4(c,1.);}`;

const suave=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function semente(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* batidas do pré-jogo (0,615 s): um refletor por batida e o nome na virada, em 5,0 s */
/* o drible: a bola sai de leve pra direita, quase para, e volta estalando pra esquerda. Assenta no centro */
const MOLA=(x,a,b)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const bolaX=t=>{const sai=MOLA(t,4.22,4.62),v=Math.min(1,Math.max(0,(t-4.68)/.24)),volta=v*v*(3-2*v),as=t>4.92?1-Math.exp(-(t-4.92)*3.4):0;return .56*sai-.90*volta+.34*as};
const bolaRol=x=>{const a=x/.112,c=Math.cos(a),s=Math.sin(a);return[c,-s,0,s,c,0,0,0,1]};
const BAT=.615,VIRADA=5.0,LIGA=[1,2,3,4,5,6].map(k=>VIRADA-BAT*(8-k));

const ZR=new Float32Array(80);
function criar(cv,o){o=Object.assign({modo:"abertura",cor:[.18,.90,.77],chuva:1,sat:1.12},o||{});
 const gl=cv.getContext("webgl2",{antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:"high-performance"});if(!gl)throw new Error("sem WebGL2");
 if(!gl.getExtension("EXT_color_buffer_float"))throw new Error("sem alvo em ponto flutuante");gl.getExtension("OES_texture_float_linear");
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const prog=fs=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const L={};return{p,u:n=>n in L?L[n]:(L[n]=gl.getUniformLocation(p,n))}};
 const P={cena:prog(CENA),nev:prog(NEVOA),bor:prog(BORRA),fim:prog(FIM),foto:prog(FOTO)};gl.bindVertexArray(gl.createVertexArray());
 const rnd=semente(20261222),D=new Uint8Array(256*256*4);for(let i=0;i<D.length;i++)D[i]=rnd()*256;
 const nzT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,nzT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,D);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));
 let W=0,H=0,A={};const alvo=(w,h)=>{w=Math.max(1,w|0);h=Math.max(1,h|0);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
 const mata=()=>Object.values(A).forEach(a=>{gl.deleteTexture(a.t);gl.deleteFramebuffer(a.f)});
 function medir(){if(cv.width===W&&cv.height===H)return;mata();W=cv.width;H=cv.height;A={a:alvo(W,H),v:alvo(W/4,H/4),v2:alvo(W/4,H/4),g1:alvo(W/4,H/4),g1b:alvo(W/4,H/4),fo:alvo(W/2,H/2),fob:alvo(W/2,H/2),g2:alvo(W/16,H/16),g2b:alvo(W/16,H/16),g3:alvo(W/8,H/8),g3b:alvo(W/8,H/8)}}
 const tex=(pr,n,i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(pr.u(n),i)};
 /* estado da cena num instante */
 function estado(t){const V=W/H<1,fundo=o.modo==="fundo",dia=o.luz==="dia";
  const pos=V?[[-27,42,70],[27,42,70],[-16.5,37,78],[16.5,37,78],[-6.2,34,82],[6.2,34,82]]:[[-50,27,58],[50,27,58],[-30,24.5,72],[30,24.5,72],[-11,23,80],[11,23,80]];
  const ord=[0,1,2,3,4,5];
  const pw=pos.map((p,i)=>{if(dia)return 0;if(fundo)return 1;const t0=LIGA[ord.indexOf(i)],x=t-t0;if(x<0)return 0;const a=1-Math.exp(-x*16),ov=1+.55*Math.exp(-x*5.5),esq=.55+.45*suave(.05,.9,x);return a*ov*esq});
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
  /* sol: nasce atrás da arquibancada e passa da borda na virada */
  const se=((V?17:13.5)+((V?29.5:23.5)-(V?17:13.5))*(fundo?1:suave(1.2,VIRADA+.5,t)))*Math.PI/180,sa=(V?.085:.20),sol=[Math.sin(sa)*Math.cos(se),Math.sin(se),Math.cos(sa)*Math.cos(se)];
  const soma=pw.reduce((a,b)=>a+b,0)/6;
  const bola={};if(!fundo&&o.drible!==false&&t>4.0){const x=bolaX(t),ra=[];for(let i=0;i<20;i++){const q=t-.30*(1-i/19);ra.push(bolaX(q),.05,-.02,Math.pow(i/19,1.4))}bola.bola=[x,.126,0];bola.rol=bolaRol(x);bola.ra=ra;const vel=Math.abs(bolaX(t+.01)-bolaX(t-.01))/.02;bola.rl=Math.min(1.5,vel*.75)}else if(!fundo&&o.drible!==false){bola.bola=[bolaX(0),.126,0];bola.rol=bolaRol(bolaX(0))}
  return{...bola,B:pos.flatMap((p,i)=>[...p,pw[i]]),cam:[Math.sin(t*.5)*.02+.0,y,z],M:[...r,...u,...f],foc:V?.86:1.42,dof:fundo?.8:.30+.5*k,exp:1.9-.72*Math.min(1,soma),hit,std:V?1.12:.74,amb:fundo?1:.35+.65*suave(LIGA[0],VIRADA,t),soma,...(dia?{dia:1,sol,sat:1.22,exp:(fundo?1.0:.95+.05*suave(3.4,VIRADA+.3,t))*(1+.35*hit),amb:1,dof:fundo?.6:.38+.24*k}:{})}}
 function comum(p,e,w,h){gl.useProgram(p.p);gl.uniform2f(p.u("uRes"),W,H);gl.uniform1f(p.u("uT"),e.t);gl.uniform1f(p.u("uFoc"),e.foc);gl.uniform1f(p.u("uExp"),e.exp);gl.uniform1f(p.u("uHit"),e.hit);gl.uniform1f(p.u("uStd"),e.std);gl.uniform1f(p.u("uAmb"),e.amb);gl.uniform3fv(p.u("uCam"),e.cam);gl.uniform3fv(p.u("uCor"),o.cor);gl.uniformMatrix3fv(p.u("uM"),false,e.M);gl.uniform4fv(p.u("uB"),e.B);gl.uniform3fv(p.u("uBola"),e.bola||[0,.126,0]);gl.uniformMatrix3fv(p.u("uRol"),false,e.rol||[1,0,0,0,1,0,0,0,1]);gl.uniform4fv(p.u("uRa"),e.ra||ZR);gl.uniform1f(p.u("uRL"),e.rl||0);gl.uniform1f(p.u("uDia"),e.dia||0);gl.uniform1f(p.u("uMolh"),e.chuva==null?(o.chuva>0?1:0):(e.chuva>0?1:0));gl.uniform3fv(p.u("uSol"),e.sol||[0,.5,.866]);tex(p,"uNz",7,nzT)}
 const TX=new Map(),textura=im=>{if(!TX.has(im)){const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,...q));TX.set(im,x)}return TX.get(im)};
 const vai=a=>{gl.bindFramebuffer(gl.FRAMEBUFFER,a?a.f:null);gl.viewport(0,0,a?a.w:W,a?a.h:H);gl.drawArrays(gl.TRIANGLES,0,3)};
 const passa=(src,dst,ex,dir,lim)=>{const p=P.bor;gl.useProgram(p.p);tex(p,"uA",0,src.t);gl.uniform2f(p.u("uD"),ex,dir);gl.uniform1f(p.u("uLim"),lim||0);gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f);gl.viewport(0,0,dst.w,dst.h);gl.drawArrays(gl.TRIANGLES,0,3)};
 function desenhar(t){medir();const e=o.roteiro?o.roteiro(t,estado,W/H<1):estado(t);e.t=t;gl.disable(gl.BLEND);
  if(e.foto){const p=P.foto;comum(p,e);tex(p,"uImg",0,textura(e.foto));gl.uniform2f(p.u("uIm"),e.foto.naturalWidth,e.foto.naturalHeight);gl.uniform1f(p.u("uK"),e.k);gl.uniform1f(p.u("uCentro"),e.centro==null?.5:e.centro);vai(A.a);gl.bindFramebuffer(gl.FRAMEBUFFER,A.v.f);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT)}
  else{comum(P.cena,e);vai(A.a);comum(P.nev,e);tex(P.nev,"uA",0,A.a.t);vai(A.v);passa(A.v,A.v2,1,0);passa(A.v2,A.v,1,1)}
  passa(A.a,A.fob,2,0,-1);passa(A.fob,A.fo,1,1,-1);if(e.dia){passa(A.fo,A.fob,1,0,0);passa(A.fob,A.fo,1,1,0)}passa(A.a,A.g1b,4,0,1.1);passa(A.g1b,A.g1,1,1);passa(A.g1,A.g2b,4,0);passa(A.g2b,A.g2,1,1);passa(A.g2,A.g2b,1,0);passa(A.g2b,A.g2,1,1);
  passa(A.g1,A.g3,2,0);for(let i=0;i<3;i++){passa(A.g3,A.g3b,1,0);passa(A.g3b,A.g3,1,0)}
  const p=P.fim;comum(p,e);tex(p,"uA",0,A.a.t);tex(p,"uV",1,A.v.t);tex(p,"uG1",2,A.g1.t);tex(p,"uG2",3,A.g2.t);tex(p,"uG3",4,A.g3.t);tex(p,"uF",5,A.fo.t);gl.uniform1f(p.u("uDof"),e.dof);gl.uniform1f(p.u("uChuva"),e.chuva==null?o.chuva:e.chuva);gl.uniform1f(p.u("uBranco"),e.branco||0);gl.uniform1f(p.u("uSat"),e.sat||o.sat);vai(null);return e}
 /* onde a bola está na tela, em pixels */
 ELCena.bolaTela=t=>{const e=estado(t),b=e.bola||[0,.126,0],d=b.map((v,i)=>v-e.cam[i]),q=k=>d[0]*e.M[k]+d[1]*e.M[k+1]+d[2]*e.M[k+2],z=q(6);return[W/2+H*e.foc*q(0)/z,H/2-H*e.foc*q(3)/z]};
 return{desenhar,estado,gl,opcoes:o,destruir(){mata();const x=gl.getExtension("WEBGL_lose_context");x&&x.loseContext()}}}
window.ELCena={criar,bolaX,VIRADA,BAT,LIGA,DUR:8};
})();
