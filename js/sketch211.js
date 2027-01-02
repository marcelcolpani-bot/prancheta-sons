/* sketch 211: LANCE JOGÁVEL (decisão do Marcel, 17/dez). Pegada New Star Manager.
   O jogo roda como sempre. Quando o seu time cria uma chance de bola rolando, o jogo congela, aparece o campinho
   e você arrasta o dedo: soltou no gol, é chute (perto da linha = colocado, no fundo da rede = forte); soltou num
   companheiro, é passe (zagueiro no caminho pode cortar). Sem limite de lances por jogo.
   Ajuste "Lances no jogo": Desligado / Só jogos grandes / Sempre, offline e online. "Automático" sempre disponível.
   Peso no resultado: pequeno e com teto. Mira boa leva a chance até +25%; ruim até -20%; chutar pra fora é fora.
   Direção (aprendizados Disney): fundo apaga, um ponto de luz (a bola), entrada com antecipação, bola e goleiro com
   aceleração e freio, torcida sobe no lance, "uuuh" no erro e a festa do gol de sempre no acerto. */
var M211={};
(function(){
 const GX0=42,GX1=58; // traves
 const TQMIN=0.06; /* sketch 237: só chance boa vira lance. SEM limite de lances por jogo (decisão do Marcel, 17/dez e 20/dez): time dominando cria mais chance boa e ganha mais lances */
 function tqMode211(){try{if(typeof M205!=="undefined"&&M205.tqMode)return M205.tqMode()}catch(e){}return 1}
 function big211(M){try{if(typeof isBigM==="function"&&isBigM(M))return true}catch(e){}const l=(M&&M.label||"").toLowerCase();return /final|semi|clássico|decis/.test(l)||!!(M&&(M.big||M.ko))}
 function on211(Sx,Mx){if(typeof S==="undefined"||typeof M==="undefined"||Sx!==S||Mx!==M)return false;if(!Sx||!Mx||Mx.done)return false;
   /* 21/dez (Marcel): o tutorial ensina o lance. No 1º jogo da Taça vem UM lance guiado depois dos 72'; nos jogos seguintes da Taça vale a opção de lances normal
      (a Taça roda no formato de duelo contra bot, por isso vem antes da regra do duelo) */
   if(Sx.tut2&&Mx.tu2){if(Mx.tu2===1)return Mx.min>=72&&!Mx.tutL;return tqMode211()!==0}
   if(Sx.mode==="duel"?!Sx.dlOpp:!Sx.car)return false;/* 22/dez (Marcel): ranking, duelo e desafio também têm lance */
   const m=tqMode211();return m===2||(m===1&&big211(Mx))}
 M211.on=on211;
 /* attack com o rabo separado: a chance do seu time pode esperar o seu dedo */
 function tqTail(A,D,pa,pd,M,us,m,r,sp,tk,sh,xg,gk,K,crO,roll){
  const st=A.st[r];st.n++;st.xg+=xg;if(us)M.xgf+=xg;else M.xga+=xg;
  M.stats["sh"+K]++;if(xg>0.24)M.stats["big"+K]++;
  sh.p.ms.sh++;const cr=crO!==undefined?crO:(sp?(sp!=="fkd"&&tk!==sh?tk:null):creatorOf(A,r,sh));if(cr)cr.p.ms.kp++;
  if((roll!=null?roll:Math.random())<xg){
    st.g++;sh.p.nota+=1;sh.p.ms.g++;if(cr){cr.p.nota+=0.5;cr.p.ms.a++}
    const c=culprit(D,r);if(c){c.p.nota-=0.5;c.p.ms.er++}if(gk.p&&!gk.out)gk.p.nota-=0.3;
    M.stats["on"+K]++;M.goals.push({min:m,us,name:sh.p.name,ast:cr?cr.p.short:"",how:sp==="ck"?"escanteio":sp==="fkd"?"falta direta":sp==="fk"?"falta":RN[r]});if(sp)A.sp[sp==="ck"?"ck":"fk"].g++;
    M.ev.push({us,goal:true,name:sh.p.name,pid:sh.p.id,how:r==="penalti"?"pênalti":sp==="ck"?"escanteio":sp?"falta":RN[r],pen:r==="penalti"});
    if(us){M.gf++;M.log.unshift({m,c:"g",t:sp==="ck"?"Escanteio de "+tk.p.short+" e gol de "+sh.p.name:sp==="fkd"?"Falta direta no gol: "+sh.p.name:sp==="fk"?"Falta levantada por "+tk.p.short+" e gol de "+sh.p.name:(r==="lado"?GOALLADO[((A.ins&&A.ins.area)||0)+1]:GOALUS[r])+sh.p.name+(cr?" (passe de "+cr.p.short+")":"")})}
    else{M.ga++;M.log.unshift({m,c:"g bad",t:"Gol deles ("+sh.p.name+"): "+(sp==="ck"?"escanteio":sp==="fkd"?"falta direta":sp==="fk"?"falta levantada na área":GOALTH[r](c?c.p.name:""))})}
  }else{
    if(Math.random()<0.3+xg)M.stats["on"+K]++;
    const df=defenderOf(D,r);
    if(xg>0.24){
      M.ev.push({us,goal:false,name:sh.p.name,pid:sh.p.id,how:r==="penalti"?"pênalti":sp==="ck"?"escanteio":sp?"falta":RN[r],pen:r==="penalti",gk:gk.p?gk.p.short:""});
      if(gk.p&&!gk.out){gk.p.nota+=0.4;gk.p.ms.sv++}
      if(us){sh.p.nota-=0.2;M.log.unshift({m,t:sh.p.name+(r==="penalti"?" desperdiça o pênalti":" perde chance clara "+(sp==="ck"?"no escanteio":sp?"na falta":r==="roubada"?"depois de roubada":r==="contra"?"no contra-ataque":r==="longa"?"na bola longa":RN[r])+(sh.p.sa&&r!=="penalti"?", querendo resolver sozinho":""))})}
      else if(gk.p&&!gk.out)M.log.unshift({m,t:"Defesaça de "+gk.p.name+" ("+(sp==="ck"?"escanteio":sp?"falta":RN[r])+")"});
    }else if(df){df.p.nota+=0.15;df.p.ms.df++}
    if(!sp&&r!=="penalti"&&Math.random()<0.45)corner(A,D,pa,pd,M,us,m);
  }
 }
 M211.tail=tqTail;
 attack=function(A,D,pa,pd,M,us,m,forced){
  const a=A.ins,d=D.ins,K=us?"U":"T";let r="parada",sp=forced||"",tk=null;
  if(!forced){
    const p=clamp(0.30*Math.pow((0.5*pa.ATK+0.5*pa.MIDm)/(0.5*pd.DEF+0.5*pd.MIDm),2.2)*(1+(d.linha>0?(a.ritmo>0?0.22:a.ritmo===0?0.07:0):0))*(1+0.12*a.ment)*(1+0.06*d.ment)*(1+0.08*a.ritmo)*(d.ritmo<0?1-TB.cadVol-(a.linha<0?TB.lowCad:0):1+0.05*d.ritmo)*(a.saida>0&&d.linha>0?1+TB.longHi:1)*(a.press>0&&d.saida<=0?1+TB.prVol:1),0.04,0.6);
    if(Math.random()>=p)return;
    const w=routeW(a,d,pa);let t=0;ROUTES.forEach(x=>t+=w[x]);let q=Math.random()*t;r="dentro";for(const k of ROUTES){if(q<w[k]){r=k;break}q-=w[k]}
  }
  let xg=clamp((0.09+Math.random()*0.2)*RB[r]*Math.pow(routeQ(r,a,d,pa,pd),1.8)*(pa.fin/pd.gk)*(A.tf||1),0.02,0.75);
  let sh=scorer(A,r);const gk=D.slots.find(s=>s.pos==="GOL");
  if(!forced&&Math.random()<0.045){r="penalti";sh=taker(A,"pk");xg=clamp(0.76+(pa.pkFIN-85)/90-(pd.gk-85)/150,0.5,0.93);
    const c=culprit(D,"dentro");M.stats["f"+(us?"T":"U")]++;if(c){c.p.ms.f++;if(Math.random()<0.3)card(D,c,M,!us,m)}}
  if(sp){tk=taker(A,sp);
    if(sp==="fk"&&Math.random()<0.3){sp="fkd";sh=tk;xg=clamp((0.05+Math.random()*0.1)*Math.pow(pa.fkFIN/pd.gk,2.5),0.02,0.4)}
    else xg=clamp(xg*Math.pow((sp==="ck"?pa.setCK:pa.setFK)/((pa.setFK+pa.setCK)/2),0.5),0.02,0.75);
    A.sp[sp==="ck"?"ck":"fk"].n++}
  if(!sh||!sh.p)return; // sketch 89: time sem ninguém em condição de chutar (raro): o lance morre
  xg=clamp(xg*vShot(sh.p,r,m)*vGk(gk)*(r!=="penalti"&&typeof R359!=="undefined"&&R359.xg?R359.xg():1),0.02,0.95); // sketch 48: perfil e moral nos lances (js/vestiario.js)
  if(us&&!forced&&r==="penalti"&&M.tick<18&&!M.tqC&&!M.pkC&&typeof M230!=="undefined"&&M230.on&&M230.on(A,M)){/* sketch 230: pênalti no jogo, você bate */
   M.pkC={A,D,pa,pd,us,m,r,sp,tk,sh,xg,gk,K};return}
  if(!us&&!forced&&r==="penalti"&&M.tick<18&&!M.tqC&&!M.pkC&&typeof M230!=="undefined"&&M230.onD&&M230.onD(D,M)){/* 23/dez: pênalti contra, você escolhe o canto do goleiro */
   M.pkC={A,D,pa,pd,us,m,r,sp,tk,sh,xg,gk,K};return}
  if(us&&sp==="fkd"&&!A.tut2&&!M.tu2&&M.tick<18&&!M.tqC&&!M.pkC&&typeof F342!=="undefined"&&F342.arma&&M230.on&&M230.on(A,M)){/* 342: falta direta, você bate (js/falta.js) */
   M.pkC=F342.arma({A,D,pa,pd,us,m,r,sp,tk,sh,xg,gk,K});return}
  if(us&&!forced&&!sp&&r!=="penalti"&&M.tick<18&&!M.tqC&&xg>=(M.tu2===1?0.02:TQMIN)&&on211(A,M)){
   M.tqC={A,D,pa,pd,us,m,r,sp,tk,sh,xg:M.tu2===1?Math.max(xg,0.2):xg,gk,K,n:0};M.tq211n=(M.tq211n||0)+1;if(M.tu2===1)M.tutL=1;return}
  const crO=undefined,roll=null;
  const st=A.st[r];st.n++;st.xg+=xg;if(us)M.xgf+=xg;else M.xga+=xg;
  M.stats["sh"+K]++;if(xg>0.24)M.stats["big"+K]++;
  sh.p.ms.sh++;const cr=crO!==undefined?crO:(sp?(sp!=="fkd"&&tk!==sh?tk:null):creatorOf(A,r,sh));if(cr)cr.p.ms.kp++;
  if((roll!=null?roll:Math.random())<xg){
    st.g++;sh.p.nota+=1;sh.p.ms.g++;if(cr){cr.p.nota+=0.5;cr.p.ms.a++}
    const c=culprit(D,r);if(c){c.p.nota-=0.5;c.p.ms.er++}if(gk.p&&!gk.out)gk.p.nota-=0.3;
    M.stats["on"+K]++;M.goals.push({min:m,us,name:sh.p.name,ast:cr?cr.p.short:"",how:sp==="ck"?"escanteio":sp==="fkd"?"falta direta":sp==="fk"?"falta":RN[r]});if(sp)A.sp[sp==="ck"?"ck":"fk"].g++;
    M.ev.push({us,goal:true,name:sh.p.name,pid:sh.p.id,how:r==="penalti"?"pênalti":sp==="ck"?"escanteio":sp?"falta":RN[r],pen:r==="penalti"});
    if(us){M.gf++;M.log.unshift({m,c:"g",t:sp==="ck"?"Escanteio de "+tk.p.short+" e gol de "+sh.p.name:sp==="fkd"?"Falta direta no gol: "+sh.p.name:sp==="fk"?"Falta levantada por "+tk.p.short+" e gol de "+sh.p.name:(r==="lado"?GOALLADO[((A.ins&&A.ins.area)||0)+1]:GOALUS[r])+sh.p.name+(cr?" (passe de "+cr.p.short+")":"")})}
    else{M.ga++;M.log.unshift({m,c:"g bad",t:"Gol deles ("+sh.p.name+"): "+(sp==="ck"?"escanteio":sp==="fkd"?"falta direta":sp==="fk"?"falta levantada na área":GOALTH[r](c?c.p.name:""))})}
  }else{
    if(Math.random()<0.3+xg)M.stats["on"+K]++;
    const df=defenderOf(D,r);
    if(xg>0.24){
      M.ev.push({us,goal:false,name:sh.p.name,pid:sh.p.id,how:r==="penalti"?"pênalti":sp==="ck"?"escanteio":sp?"falta":RN[r],pen:r==="penalti",gk:gk.p?gk.p.short:""});
      if(gk.p&&!gk.out){gk.p.nota+=0.4;gk.p.ms.sv++}
      if(us){sh.p.nota-=0.2;M.log.unshift({m,t:sh.p.name+(r==="penalti"?" desperdiça o pênalti":" perde chance clara "+(sp==="ck"?"no escanteio":sp?"na falta":r==="roubada"?"depois de roubada":r==="contra"?"no contra-ataque":r==="longa"?"na bola longa":RN[r])+(sh.p.sa&&r!=="penalti"?", querendo resolver sozinho":""))})}
      else if(gk.p&&!gk.out)M.log.unshift({m,t:"Defesaça de "+gk.p.name+" ("+(sp==="ck"?"escanteio":sp?"falta":RN[r])+")"});
    }else if(df){df.p.nota+=0.15;df.p.ms.df++}
    if(!sp&&r!=="penalti"&&Math.random()<0.45)corner(A,D,pa,pd,M,us,m);
  }
 };
 /* o lance não pode ser atropelado pelo bloqueio velho (sketch 205) nem pelas paradas do mesmo minuto */
 const _st=stepTick;stepTick=function(Sx,Mx){try{if(Mx)Mx.tqN=99}catch(e){}const r=_st.apply(this,arguments);
  /* tutorial (21/dez): o lance guiado tem que vir. Se até os 80' o time não criou nenhum, o motor gera um ataque nosso agora */
  try{if(Mx&&Sx===S&&Sx.tut2&&Mx.tu2===1&&!Mx.tutL&&!Mx.tqC&&!Mx.done&&!Mx.paused&&Mx.min>=80&&Mx.tick<18&&Mx.opp){const p0=Mx.pkC;for(let k=0;k<60&&!Mx.tqC;k++){attack(Sx,Mx.opp,prof(Sx),prof(Mx.opp),Mx,true,Mx.min);if(Mx.pkC&&!p0)Mx.pkC=null}}}catch(e){logE(e)}
  try{if(Mx&&Mx.tqC&&(Mx.done||!Mx.tqC.sh||!Mx.tqC.sh.p||Mx.tqC.sh.out)){Mx.tqC=null}/* quem ia chutar foi expulso no mesmo minuto: o lance morre */
   if(Mx&&Mx.tqC&&!Mx.done){if(Mx.paused&&Mx.paused!=="tq")Mx.tqNext=Mx.paused;Mx.paused="tq";if(!Mx.tqC.geo)Mx.tqC.geo=geo211(Mx.tqC);Mx.tqC.xgCur=Mx.tqC.xg}}catch(e){logE(e)}return r};
 const R2=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 function tqBase(c){const x0=c.xg||0.03,x1=c.xgCur!=null?c.xgCur:x0;return cl(0.08+1.5*(x0+x1)/2,0.1,0.45)/* passe melhora a chance, mas pela metade: o chute ainda é o que decide */}
 M211.base=tqBase;
 function af(p){const y=Math.max(1.5,p.y);return Math.abs(Math.atan2(GX1-p.x,y)-Math.atan2(GX0-p.x,y))}
 function geo211(c){const S0=c.A,hs=c.sh,r=c.r,side=Math.random()<0.5?-1:1;
  const st={dentro:[50+R2(-10,10),30],lado:[50+side*R2(22,28),R2(12,17)],contra:[50+R2(-8,8),44],longa:[50+R2(-6,6),R2(14,18)],roubada:[50+R2(-12,12),30]}[r]||[50,28];
  const h={x:st[0],y:st[1]},sg=h.x>=50?1:-1;
  const mates=act(S0).filter(s=>s!==hs&&s.p&&!s.out&&s.pos!=="GOL"&&s.pos!=="ZAG").sort((a,b)=>({ATA:0,PON:1,MEI:2,LAT:3,VOL:4}[a.pos]||5)-({ATA:0,PON:1,MEI:2,LAT:3,VOL:4}[b.pos]||5)).slice(0,2);
  const mp=[{x:cl(50-sg*R2(16,24),16,84),y:R2(10,16)},{x:cl(50+sg*R2(2,10),20,80),y:R2(22,34)}];
  const T=mates.map((s,i)=>({s,x:mp[i].x,y:mp[i].y}));
  T.forEach((t,i)=>{[h].concat(T.slice(0,i)).forEach(o=>{const dx=t.x-o.x,dy=t.y-o.y,dd=Math.hypot(dx,dy);if(dd<13){const k=(13-dd)/(dd||1),ux=Math.abs(dx)<1?(o.x<50?1:-1):dx;t.x=cl(t.x+ux*k*1.2,16,84);t.y=cl(t.y+dy*k*0.6,8,40)}})});
  const D=[{x:h.x*0.65+50*0.35+R2(-2,2),y:h.y*0.55},{x:(T[0]?T[0].x:40)+R2(-3,3)*1+(T[0]&&T[0].x<50?3:-3),y:(T[0]?T[0].y:14)-R2(2,4)},{x:50+R2(-6,6),y:R2(7,10)}];
  const ours=[h].concat(T);D.forEach(d=>{for(let it=0;it<6;it++){ours.forEach(o=>{const dx=d.x-o.x,dy=d.y-o.y,dd=Math.hypot(dx,dy);if(dd<5.5){const k=(5.5-dd)/(dd||1);d.x+=dx*k||1.5;d.y+=dy*k}})}d.x=cl(d.x,12,88);d.y=cl(d.y,4,48)});
  if(r==="lado"&&T.length){/* sketch 225: cruzamento de verdade, da linha de fundo */h.x=50+side*R2(29,33);h.y=R2(4,9);
   T[0].x=50-side*R2(0,6);T[0].y=R2(7,11);if(T[1]){T[1].x=50+side*R2(5,10);T[1].y=R2(13,18)}
   D.length=0;D.push({x:h.x-side*R2(3,5),y:h.y+R2(3,5)},{x:T[0].x+R2(-2,2),y:T[0].y-R2(2,3)},{x:(T[1]?T[1].x:50)+R2(-2,2),y:(T[1]?T[1].y:15)-R2(2,3)})}
  return {h,T,D,k:{x:50+(h.x-50)*(r==="lado"?0.18:0.12),y:2},hold:-1,passes:0,cross:r==="lado"}}
 M211.geo=geo211;
 function holderOf(c){const g=c.geo;return g.hold<0?{s:c.sh,x:g.h.x,y:g.h.y}:g.T[g.hold]}
 /* ---------- cena ---------- */
 function nm(s){return esc((s.p.short||s.p.name||"").split(" ")[0])}
 function svg211(c){const g=c.geo,H=holderOf(c),others=[{s:c.sh,x:g.h.x,y:g.h.y,i:-1}].concat(g.T.map((t,i)=>Object.assign({i},t))).filter(o=>o.i!==g.hold);
  const ALL=[{x:H.x,y:H.y}].concat(others,g.D);const up=o=>ALL.some(q=>q!==o&&Math.abs(q.x-o.x)<9&&q.y>o.y&&q.y-o.y<7);
  const B=typeof BON!=="undefined"&&BON.fig?BON:null;/* 338: bonequinhos (js/bonecos.js); sem eles, volta a bolinha */
  const pl=(o,cls,d,pp)=>`<g class="tp ${cls}" style="animation-delay:${d}s">${B?B.fig(o,cls,pp||(o.s&&o.s.p)):`<circle cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="2.6"/>`}</g>`,lb=o=>o.s?`<text x="${o.x.toFixed(1)}" y="${(up(o)&&!B?o.y-3.8:o.y+5.6).toFixed(1)}">${nm(o.s)}</text>`:"";
  return `<svg id="tq211" viewBox="6 -16 88 68" preserveAspectRatio="xMidYMid meet">
   <defs><linearGradient id="tqG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5c37"/><stop offset="1" stop-color="#123a24"/></linearGradient>
   <radialGradient id="tqL" cx="${(H.x).toFixed(1)}%" cy="${((H.y+16)/68*100).toFixed(1)}%" r="45%"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
   <filter id="tqGlow" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="1.1"/></filter>
   <pattern id="tqNet" width="2" height="2" patternUnits="userSpaceOnUse"><path d="M0 0L2 2M2 0L0 2" stroke="#fff" stroke-opacity=".22" stroke-width=".18"/></pattern></defs>
   ${B?B.fundo():""}<rect x="0" y="0" width="100" height="60" fill="url(#tqG)"/>${[0,1,2,3,4,5].map(i=>i%2?`<rect x="0" y="${i*10}" width="100" height="10" fill="#fff" fill-opacity=".025"/>`:"").join("")}
   <rect x="0" y="0" width="100" height="60" fill="url(#tqL)"/>
   <g fill="none" stroke="#fff" stroke-opacity=".38" stroke-width=".35"><line x1="0" y1="0" x2="100" y2="0"/><rect x="18" y="0" width="64" height="24"/><rect x="34" y="0" width="32" height="8"/><path d="M40 24 A11 11 0 0 0 60 24"/></g>
   <circle cx="50" cy="16" r=".5" fill="#fff" fill-opacity=".5"/>
   <rect id="tqGoal" x="${GX0}" y="-6" width="${GX1-GX0}" height="6" fill="url(#tqNet)" stroke="#fff" stroke-width=".6"/>
   <rect id="tqZone" x="${GX0-6}" y="-15" width="${GX1-GX0+12}" height="16" fill="#2EE6C4" fill-opacity="0" rx="1.5"/>
   <line id="tqAim" x1="0" y1="0" x2="0" y2="0" stroke="#2EE6C4" stroke-width=".7" stroke-dasharray="1.6 1.2" stroke-linecap="round" opacity="0"/>
   <ellipse id="tqTgt" cx="0" cy="0" rx="2.4" ry="2.4" fill="#2EE6C4" fill-opacity=".16" stroke="#2EE6C4" stroke-width=".5" opacity="0"/>
   ${(()=>{const Z=(c.D&&c.D.slots||[]).filter(s=>s.p&&!s.out&&s.pos!=="GOL").reverse();return g.D.map((d,i)=>[d,i]).sort((a,b)=>a[0].y-b[0].y).map(([d,i])=>pl(d,"th",0.15*i,Z[i]&&Z[i].p)).join("")})()}
   <g class="tp gk" style="animation-delay:.4s">${B?B.gol(g.k,c.gk&&c.gk.p):`<rect id="tqK" x="${(g.k.x-2.6).toFixed(1)}" y="${(g.k.y-1.4).toFixed(1)}" width="5.2" height="2.8" rx="1.3"/>`}</g>
   ${others.map((o,i)=>pl(o,"us"+(g.passes>=2?" off":""),0.1+0.12*i)).join("")}
   <g class="tp us hold">${B?B.fig(H,"us hold",H.s.p):`<circle cx="${H.x.toFixed(1)}" cy="${H.y.toFixed(1)}" r="2.6"/>`}</g>
   <g class="tp">${others.map(lb).join("")}<text x="${H.x.toFixed(1)}" y="${(H.y+5.6).toFixed(1)}">${nm(H.s)}</text></g>
   <circle class="tqRing" cx="${H.x.toFixed(1)}" cy="${(H.y-3).toFixed(1)}" r="2.2" fill="none" stroke="#2EE6C4" stroke-width=".4"/>
   <circle cx="${H.x.toFixed(1)}" cy="${(H.y-3).toFixed(1)}" r="1.6" fill="#fff" filter="url(#tqGlow)" opacity=".8"/>
   <circle id="tqBall" cx="${H.x.toFixed(1)}" cy="${(H.y-3).toFixed(1)}" r="1.15" fill="#fff"/>
  </svg>`}
 function hintN(){try{return +(localStorage.getItem("elastico-tqh")||0)}catch(e){return 9}}
 function hintUp(){try{localStorage.setItem("elastico-tqh",String(hintN()+1))}catch(e){}}
 function ovH(){const c=M.tqC,H=holderOf(c),g=c.geo;
  return `<div class="tq211${c.fresh?" fr":""}" id="tqOv"><div class="tqSc"><span>${esc(typeof S!=="undefined"&&S&&S.car&&S.car.me?S.car.me:typeof M258!=="undefined"&&M258.meu?M258.meu():"Você")}</span><b>${M.gf} x ${M.ga}</b><span>${esc(M.opp&&M.opp.name||"")}</span></div><div class="tqHd">${typeof BON!=="undefined"&&BON.rosto?BON.rosto(H.s.p):""}<span class="tqMin">${c.m}'</span><b class="tqTit">${c.fresh?"Chute já!":g.passes?"Lance!":({lado:"Cruzamento!",contra:"Contra-ataque!",longa:"Bola longa!",roubada:"Roubada!"}[c.r]||"Lance!")}</b><span class="tqSub">${esc(H.s.p.name)} ${g.cross&&!g.passes?"na linha de fundo":"com a bola"}${g.cross&&!g.passes?"":", "+(c.fresh&&c.head?"jogo aéreo ":"finalização ")+Math.round(forca(c))}</span></div>
   <div class="tqPitch">${svg211(c)}<div class="tqLbl" id="tqLbl"></div><div class="tqRes" id="tqRes"></div></div>
   <p class="tqHint">${g.cross&&!g.passes?`Arraste até um ponto da <b>área</b> pra cruzar. Quem estiver perto cabeceia ou chuta de primeira.`:c.fresh?`<b>Goleiro fora do lugar!</b> Quanto antes chutar, mais gol aberto. Mira no lado que ele deixou.`:hintN()<2?`Arraste até o <b>gol</b> pra chutar (a bola cai dentro do <b>círculo</b>: quanto melhor o chutador, menor ele é)${g.passes<2?" ou até um <b>companheiro</b> pra passar":""}. Solte pra executar.`:`Arraste até o gol ou até um companheiro e solte.`}</p>
   <button class="tqAuto" data-act="tqGo" data-v="auto">Deixar no automático</button></div>`}
 if(typeof V!=="undefined"&&V.match){const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{if(M&&M.paused==="tq"&&M.tqC&&M.tqC.geo&&!(globalThis.fxBusy237&&globalThis.fxBusy237()))h+=ovH()}catch(e){logE(e)}return h}}
 /* ---------- toque ---------- */
 function pt(svg,e){const P=svg.createSVGPoint();P.x=e.clientX;P.y=e.clientY;const m=svg.getScreenCTM();return m?P.matrixTransform(m.inverse()):{x:0,y:0}}
 function readAim(c,T){const g=c.geo,H=holderOf(c);
  if(g.cross&&!g.passes&&T.y>1.2&&T.x>=18&&T.x<=82&&T.y<=24)return {k:"cross",T};
  if(T.y<=1.2){const dy=H.y-T.y,x0=dy>0.5?H.x+(T.x-H.x)*(H.y-0)/dy:T.x,pw=cl(-T.y/13,0,1);return {k:"shot",x0,pw,T}}
  if(g.passes<2){let best=null,bd=9;g.T.forEach((t,i)=>{if(i===g.hold)return;const d=Math.hypot(t.x-T.x,t.y-T.y);if(d<bd){bd=d;best=i}});
   if(g.hold>=0&&Math.hypot(g.h.x-T.x,g.h.y-T.y)<bd){best=-2;bd=Math.hypot(g.h.x-T.x,g.h.y-T.y)}
   if(best!=null)return {k:"pass",i:best,T}}
  return {k:"none",T}}
 function mateAt(c,i){const g=c.geo;return i===-2?{s:c.sh,x:g.h.x,y:g.h.y}:g.T[i]}
 function lblFor(c,a){if(a.k==="shot"){const inside=a.x0>=GX0&&a.x0<=GX1;if(!inside)return ["Fora do gol","bad"];
   const kx=c.geo.k.x,side=a.x0<kx?"no canto esquerdo":"no canto direito",far=Math.abs(a.x0-kx)>4.5,R=raio(c);if(a.x0-R*.75<GX0||a.x0+R*.75>GX1)return ["Arriscado: pode ir pra fora","warn"];if(a.pw+R*RY*.75/13>1)return ["Arriscado: pode ir por cima","warn"];return [(a.pw>0.85?"Bomba ":a.pw<0.6?"Chute colocado ":"Chute forte ")+(far?side:Math.abs(a.x0-kx)>2.6?"perto do goleiro":"em cima do goleiro"),a.pw>0.85?"warn":far?"good":"warn"]}
  if(a.k==="cross"){let bi=-1,bd=9;c.geo.T.forEach((t,i)=>{const d=Math.hypot(t.x-a.T.x,t.y-a.T.y);if(d<bd){bd=d;bi=i}});return bi>=0?["Cruzamento pra "+(c.geo.T[bi].s.p.short||c.geo.T[bi].s.p.name),"good"]:["Cruzamento sem ninguém por perto","warn"]}
  if(a.k==="pass")return ["Passe pra "+(mateAt(c,a.i).s.p.short||mateAt(c,a.i).s.p.name),"good"];return ["Solte no gol ou num companheiro",""]}
 function mount(){const ov=document.getElementById("tqOv"),svg=document.getElementById("tq211");if(!ov||!svg||svg.dataset.on)return;svg.dataset.on=1;const c=M.tqC;if(!c)return;
  if(!c.amb){c.amb=1;try{if(typeof crowdSet==="function")crowdSet(.55,.5)}catch(e){}try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}}
  const aim=svg.querySelector("#tqAim"),tg=svg.querySelector("#tqTgt"),zone=svg.querySelector("#tqZone"),lbl=document.getElementById("tqLbl");let down=false,last=null;
  const show=a=>{const H=holderOf(c);aim.setAttribute("x1",H.x);aim.setAttribute("y1",H.y-3);aim.setAttribute("x2",a.T.x);aim.setAttribute("y2",a.T.y);aim.setAttribute("opacity",a.k==="none"?.35:1);
   tg.setAttribute("cx",a.T.x);tg.setAttribute("cy",a.T.y);tg.setAttribute("opacity",a.k==="none"?0:1);{const R=a.k==="shot"?raio(c):2.4;tg.setAttribute("rx",R.toFixed(2));tg.setAttribute("ry",(a.k==="shot"?R*RY:R).toFixed(2))}zone.setAttribute("fill-opacity",a.k==="shot"?.1:.04);
   const L=lblFor(c,a);lbl.textContent=L[0];lbl.className="tqLbl on "+L[1]};
  /* 20/dez (Marcel): mira fina no gol. Quando o dedo entra no gol, a mira passa a andar 2,3x mais devagar que o dedo
     (atravessar o gol vira ~150px de dedo em vez de ~68) e aparece uma lupa do gol em cima do campo com o goleiro e a bola. */
  const ZM=2.3;let fine=null;
  const pit=ov.querySelector(".tqPitch");let lupa=document.getElementById("tqLupa");
  if(pit&&!lupa){pit.insertAdjacentHTML("beforeend",`<div class="tqLupa" id="tqLupa"><div class="lG"><i class="lM"></i><i class="lK${typeof BON!=="undefined"&&BON.golLupa?" bnL":""}" id="tqLK">${typeof BON!=="undefined"&&BON.golLupa?BON.golLupa(c.gk&&c.gk.p):""}</i><i class="lR" id="tqLR"></i><i class="lB" id="tqLB"></i></div><small>a bola cai dentro do círculo</small></div>`);lupa=document.getElementById("tqLupa")}
  const gxP=x=>((x-GX0)/(GX1-GX0)*100).toFixed(1)+"%";
  const aimPt=e=>{const P=pt(svg,e);
   if(!fine&&P.y<=1.2)fine={r:{x:P.x,y:P.y},a:{x:P.x,y:P.y}};else if(fine&&P.y>4)fine=null;
   if(!fine)return P;return {x:cl(fine.a.x+(P.x-fine.r.x)/ZM,GX0-4,GX1+4),y:cl(fine.a.y+(P.y-fine.r.y)/ZM,-14,1.2)}};
  const lupaShow=a=>{if(!lupa)return;const on=!!fine&&a&&a.k==="shot";lupa.classList.toggle("on",on);if(!on)return;
   const B=document.getElementById("tqLB"),K=document.getElementById("tqLK");if(K)K.style.left=gxP(c.geo.k.x);
   if(B){B.style.left=gxP(cl(a.x0,GX0-1.5,GX1+1.5));B.style.top=(cl(-a.T.y/13,0,1.08)*-100+100).toFixed(1)+"%";const L=lblFor(c,a);B.className="lB "+L[1];const Q=document.getElementById("tqLR"),R=raio(c);if(Q){Q.style.left=B.style.left;Q.style.top=B.style.top;Q.style.width=(R*2/(GX1-GX0)*100).toFixed(1)+"%";Q.style.height=(R*RY*2/13*100).toFixed(1)+"%";Q.className="lR "+L[1]}}};
  svg.addEventListener("pointerdown",e=>{if(c.busy)return;down=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}fine=null;last=readAim(c,aimPt(e));show(last);lupaShow(last);e.preventDefault()});
  svg.addEventListener("pointermove",e=>{if(!down||c.busy)return;last=readAim(c,aimPt(e));show(last);lupaShow(last);e.preventDefault()});
  const up=e=>{if(!down||c.busy)return;down=false;fine=null;lupaShow(null);const a=last;last=null;if(!a||a.k==="none"){aim.setAttribute("opacity",0);tg.setAttribute("opacity",0);zone.setAttribute("fill-opacity",0);lbl.className="tqLbl on shake";lbl.textContent="Solte no gol ou num companheiro";return}
   aim.setAttribute("opacity",0);tg.setAttribute("opacity",0);lbl.className="tqLbl";exec(c,a)};
  svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",()=>{down=false;fine=null;lupaShow(null)})}
 M211.mount=mount;
 /* ---------- física simples e resultado (decidido na hora de soltar; a animação só mostra) ---------- */
 /* 28/dez (Silvinho + Marcel): a qualidade de quem chuta aparece na mira. A bola cai em algum ponto do círculo, sorteado por igual;
    craque tem círculo pequeno, perna de pau tem círculo grande. O que se vê é o que vale: não há mais sorteio escondido de trave ou por cima.
    Cabeceio usa o jogo aéreo. De primeira abre um pouco. A dificuldade da Carreira mexe no tamanho; online e desafios usam o tamanho normal. */
 const DIFM=[0.8,1,1.2],RY=1.6;
 function forca(c){const p=holderOf(c).s.p.a||{};return (c.fresh&&c.head?p.AER:p.FIN)||60}
 function raio(c){const q=cl((forca(c)-45)/54,0,1),d=typeof S!=="undefined"&&S&&S.car&&!S.car.ol?DIFM[S.car.dif||0]||1:1;return (R0M-(R0M-R1M)*q)*d*(c.fresh?1.15:1)}
 const R0M=3.4,R1M=0.9;
 M211.raio=raio;M211.forca=forca;
 const eo=t=>1-Math.pow(1-t,3);
 function anim(dur,fn,done){if(typeof requestAnimationFrame!=="function"){fn(1);done();return}const t0=performance.now();const f=now=>{const t=cl((now-t0)/dur,0,1);fn(t);if(t<1)requestAnimationFrame(f);else done()};requestAnimationFrame(f)}
 function sndKick(strong){try{if(typeof sndOn!=="undefined"&&sndOn&&typeof ac==="function"&&ac()){const t=AC.currentTime;hit(t,{f:strong?170:130,f2:55,d:.13,g:strong?.32:.22});hit(t,{nz:1,f:2400,d:.04,g:.06})}}catch(e){}}
 function shotCalc(c,a){const kx=c.geo.k.x,R=raio(c),an=Math.random()*6.2832,rr=Math.sqrt(Math.random())*R;
  a=Object.assign({},a,{x0:a.x0+Math.cos(an)*rr,pw:Math.max(0,a.pw+Math.sin(an)*rr*RY/13)});if(c.fresh&&c.head)a.pw=Math.min(a.pw,0.8);
  const P={x:a.x0,pw:a.pw};
  if(Math.min(Math.abs(a.x0-GX0),Math.abs(a.x0-GX1))<0.35&&a.pw<=1)return Object.assign({res:"trave",xg:c.xgCur,roll:1,k:0},P);
  if(a.x0<GX0||a.x0>GX1)return Object.assign({res:"fora",xg:c.xgCur,roll:1,k:0},P);
  if(a.pw>1)return Object.assign({res:"cima",xg:c.xgCur,roll:1,k:0},P);
  const pl=cl(Math.abs(a.x0-kx)/7,0,1),pw=a.pw;
  /* goleiro lê o canto: três chutes seguidos no mesmo lado e ele já sai pra lá */
  const side=a.x0<50?"e":"d",hist=(M&&M.tqSide)||[],read=hist.length>=2&&hist.slice(-2).every(x=>x===side);if(M){M.tqSide=hist.concat([side]).slice(-3)}
  const plR=read?pl*0.35:pl;
  /* sketch 237 (20/dez, Marcel: "erro a maioria"): o lance agora é uma chance de verdade e a mira decide.
     Base pela qualidade da chance; canto longe do goleiro com força boa ~dobra; em cima do goleiro cai pra menos da metade. */
  const q=plR*(0.88+0.25*Math.min(pw,0.85))/* 20/dez: perto da linha = colocado (instrução da tela), não castiga mais como 'fraco' */,base=tqBase(c),xg=cl(base*(0.3+1.25*q)*(0.76+0.44*cl((forca(c)-45)/54,0,1))/* batida: o goleiro pega mais o chute do ruim */,0.03,0.6),k=xg/Math.max(0.02,c.xgCur||c.xg||0.05);
  const roll=Math.random();return Object.assign({res:roll<xg?"gol":"defesa",xg,roll,k},P)}
 function segD(p,a,b){const vx=b.x-a.x,vy=b.y-a.y,L=vx*vx+vy*vy||1,t=cl(((p.x-a.x)*vx+(p.y-a.y)*vy)/L,0,1);return Math.hypot(a.x+t*vx-p.x,a.y+t*vy-p.y)}
 function passCalc(c,a){const H=holderOf(c),R0=mateAt(c,a.i),pas=((H.s.p.a||{}).PAS||60)/100;let p=0.04;
  c.geo.D.forEach(d=>{const dd=segD(d,H,R0);p=Math.max(p,dd<2.5?0.7:dd<5?0.3:0.04)});p*=(1.25-pas);if(Math.hypot(R0.x-H.x,R0.y-H.y)>35)p+=0.08;return {cut:Math.random()<cl(p,0.02,0.85),R0,H}}
 const FRP=900,FRT=2000;/* de primeira: goleiro parado, depois correndo */
 function fresh(c,kNew){const now=typeof performance!=="undefined"?performance.now():Date.now();c.fresh=now;c.kOld=c.geo.k.x;const kn=kNew!=null?kNew:50+(holderOf(c).x-50)*0.12;
  /* 28/dez (Silvinho, com razão): aqui havia um render() aos 1,5 s. Ele redesenhava o lance e derrubava a mira de quem já estava com o dedo na tela.
     Agora o goleiro CORRE até o lugar à vista de todos, sem redesenhar nada: parado no canto velho por 0,9 s, chega em 2 s.
     O chute vale contra a posição em que ele estiver na hora de soltar. */
  const x0=c.kOld,fim=()=>{c.geo.k.x=kn;c.fresh=0;try{const o=document.getElementById("tqOv");if(o){o.classList.remove("fr");const t=o.querySelector(".tqTit"),h=o.querySelector(".tqHint");if(t)t.textContent="Lance!";if(h)h.textContent="O goleiro se ajeitou. Escolha bem o canto."}}catch(e){}};
  if(typeof requestAnimationFrame!=="function"){setTimeout(()=>{if(M&&M.tqC===c&&!c.busy&&c.fresh===now)fim()},FRT);return}
  const passo=()=>{try{if(!M||M.tqC!==c||c.busy||c.fresh!==now)return;const t=performance.now()-now,k=cl((t-FRP)/(FRT-FRP),0,1),x=x0+(kn-x0)*(k<.5?2*k*k:1-Math.pow(2-2*k,2)/2);c.geo.k.x=x;
    const K=document.getElementById("tqK"),L=document.getElementById("tqLK");if(K)K.setAttribute("x",(x-2.6).toFixed(2));if(L)L.style.left=((x-GX0)/(GX1-GX0)*100).toFixed(1)+"%";
    if(k>=1){fim();return}requestAnimationFrame(passo)}catch(e){logE(e)}};requestAnimationFrame(passo)}
 function exec(c,a){c.busy=true;const svg=document.getElementById("tq211"),ball=svg&&svg.querySelector("#tqBall"),kp=svg&&svg.querySelector("#tqK"),H=holderOf(c);
  const bx=+ball.getAttribute("cx"),by=+ball.getAttribute("cy");
  if(a.k==="cross"){const g=c.geo;let bi=-1,bd=9;g.T.forEach((t,i)=>{const d=Math.hypot(t.x-a.T.x,t.y-a.T.y);if(d<bd){bd=d;bi=i}});
   let dd=99;g.D.forEach(d=>{dd=Math.min(dd,Math.hypot(d.x-a.T.x,d.y-a.T.y))});const R0=bi>=0?g.T[bi]:null,aer=R0?((R0.s.p.a||{}).AER||60):0,cr=((H.s.p.a||{}).PAS||60);
   const pCut=bi<0?1:cl(0.12+(dd<4?0.3:dd<7?0.12:0)+bd/9*0.2-(aer-60)/220-(cr-60)/300,0.05,0.75),cut=Math.random()<pCut;sndKick(false);
   anim(620,t=>{const e=eo(t);ball.setAttribute("cx",bx+(a.T.x-bx)*e);ball.setAttribute("cy",by+(a.T.y-3-by)*e);ball.setAttribute("r",(1.15+Math.sin(Math.PI*t)*1.3).toFixed(2))},()=>{ball.setAttribute("r",1.15);
    if(cut){result(c,"cortado",{who:H.s,cross:1});return}
    const nw=R0;nw.x=a.T.x;nw.y=a.T.y;c.xgCur=cl(c.xgCur*cl(Math.pow(af(nw)/Math.max(0.05,af(H)),0.5),0.8,1.5)*Math.pow(aer/((H.s.p.a||{}).FIN||60),0.5),0.03,0.85);c.crO=H.s;g.hold=bi;g.passes++;
    c.head=a.T.y<=13;fresh(c);c.busy=false;render()});return}
  if(a.k==="pass"){const P=passCalc(c,a);sndKick(false);try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}
   const end=P.cut?(()=>{let best=c.geo.D[0],bd=99;c.geo.D.forEach(d=>{const dd=segD(d,P.H,P.R0);if(dd<bd){bd=dd;best=d}});return {x:best.x,y:best.y-2}})():{x:P.R0.x,y:P.R0.y-3};
   anim(P.cut?330:420,t=>{const e=eo(t);ball.setAttribute("cx",bx+(end.x-bx)*e);ball.setAttribute("cy",by+(end.y-by)*e)},()=>{
    if(P.cut){result(c,"cortado",{who:H.s});return}
    const old=H,nw=P.R0,f0=((old.s.p.a||{}).FIN||60),f1=((nw.s.p.a||{}).FIN||60);
    c.xgCur=cl(c.xgCur*cl(Math.pow(af(nw)/af(old),0.7),0.6,1.6)*Math.pow(f1/f0,0.8),0.03,0.85);c.crO=old.s;
    if(a.i===-2)c.geo.hold=-1;else{c.geo.hold=a.i}c.geo.passes++;
    const D=c.geo.D;let ni=0,nd=99;D.forEach((d,i)=>{const dd=Math.hypot(d.x-nw.x,d.y-nw.y);if(dd<nd){nd=dd;ni=i}});{const dx=nw.x-D[ni].x,dy=nw.y-2-D[ni].y,dd=Math.hypot(dx,dy);if(dd>5){D[ni].x+=dx*(1-5/dd)*0.5;D[ni].y+=dy*(1-5/dd)*0.5}}c.head=false;fresh(c,50+(nw.x-50)*0.12);
    c.busy=false;render()});return}
  const r=shotCalc(c,a);c.out=r;sndKick(a.pw>0.6);try{navigator.vibrate&&navigator.vibrate(a.pw>0.85?35:20)}catch(e){}
  const tx=r.res==="fora"?r.x+(r.x<50?-2:2):r.res==="trave"?(r.x<50?GX0:GX1):r.x,ty=r.res==="cima"?-15:r.res==="defesa"?1:r.res==="gol"?-4.5:r.res==="trave"?0:-8;
  const k0=+kp.getAttribute("x")+2.6,kt=r.res==="defesa"?tx:r.res==="gol"?k0+(tx-k0)*0.55:k0+(tx-k0)*0.3;if(typeof BON!=="undefined"&&BON.pula)setTimeout(()=>BON.pula(kp,kt-k0,r.res==="defesa"),70);
  anim(a.pw>0.85?300:a.pw<0.3?620:430,t=>{const e=eo(t);ball.setAttribute("cx",bx+(tx-bx)*e);ball.setAttribute("cy",by+(ty-by)*e);if(r.res==="cima")ball.setAttribute("r",1.15+e*0.9);
    const kd=eo(cl((t-0.12)/0.88,0,1));kp.setAttribute("x",(k0+(kt-k0)*kd-2.6).toFixed(2))},()=>{
    if(r.res==="gol"){const n=svg.querySelector("#tqGoal");n&&n.classList.add("hit");try{const t=AC&&AC.currentTime;if(t!=null&&sndOn)hit(t,{nz:1,f:700,d:.35,g:.12})}catch(e){}}
    if(r.res==="trave"){try{if(sndOn&&ac()){const t=AC.currentTime;hit(t,{w:"triangle",f:1900,d:.5,g:.09})}}catch(e){}}
    result(c,r.res,{who:H.s})})}
 const RTX={gol:["GOL!","g"],defesa:["Defesa do goleiro","n"],fora:["Pra fora","b"],cima:["Por cima","b"],trave:["Na trave!","b"],cortado:["A zaga cortou","b"]};
 function result(c,res,o){const el=document.getElementById("tqRes");if(el){el.textContent=RTX[res][0];el.className="tqRes on "+RTX[res][1]}
  if(res!=="gol"){try{if(typeof sfxUuuh==="function")sfxUuuh(true)}catch(e){}}
  setTimeout(()=>close211(c,res,o),res==="gol"?650:1100)}
 /* aplica no motor e devolve o jogo */
 function close211(c,res,o){try{return close211x(c,res,o)}catch(e){try{logE(e)}catch(x){}try{if(M&&M.tqC===c){M.tqC=null;M.paused=M.tqNext||null;M.tqNext=null;if(typeof loop==="function")loop()}}catch(x){}}}
 function close211x(c,res,o){if(!c.hc){c.hc=1;hintUp()}const Mx=M;if(!Mx||Mx.tqC!==c)return;const H=holderOf(c),nm0=H.s.p.name;
  Mx.sgf=Mx.gf;Mx.sga=Mx.ga;const gn=Mx.goals.length,e0=(Mx.ev=Mx.ev||[]).length;
  if(res==="cortado"){Mx.log.unshift({m:c.m,t:"Lance: o passe de "+nm0+" foi cortado"})}
  else if(res==="auto"){tqTail(c.A,c.D,c.pa,c.pd,Mx,true,c.m,c.r,c.sp,c.tk,H.s,c.xgCur,c.gk,c.K,c.crO,undefined)}
  else{const r=c.out;tqTail(c.A,c.D,c.pa,c.pd,Mx,true,c.m,c.r,c.sp,c.tk,H.s,r.xg,c.gk,c.K,c.crO,r.roll);
   if(res==="defesa"&&!(r.xg>0.24))Mx.log.unshift({m:c.m,t:"Lance: defesa do goleiro no chute de "+nm0});
   if(res==="fora"||res==="cima"||res==="trave")Mx.log.unshift({m:c.m,t:"Lance: "+nm0+(res==="fora"?" mandou pra fora":res==="cima"?" isolou por cima":" acertou a trave")});
   (Mx.tqR=Mx.tqR||[]).push({res,k:r.k,m:c.m,nm:H.s.p.short||nm0})}
  Mx.tqC=null;Mx.paused=Mx.tqNext||null;Mx.tqNext=null;
  const ng=Mx.goals.slice(gn);ng.forEach(g=>{g.hid=true});let gi=0;const q=Mx.ev.slice(e0).filter(e=>e.goal).map(e=>Object.assign({},e,{g:ng[gi++]||null}));Mx.ev=[];
  try{if(typeof crowdSet==="function")crowdSet(.3,.8)}catch(e){}
  const after=()=>{try{if(Mx.paused){loop();return}render();loop()}catch(e){logE(e)}};
  if(q.length&&typeof playFx==="function"&&typeof timer!=="undefined"){/* gol do lance: festa direto, sem o "Chance!" repetido */
   const e=q[0];let pv=0;const fimG=()=>{try{fx=null;Mx.sgf=Mx.gf;Mx.sga=Mx.ga}catch(x){}after()};try{fx={ev:e,ph:"res"};if(typeof sfxGoal==="function")sfxGoal(true,e);Mx.sgf++;if(e.g)e.g.hid=false;render();{pv=typeof pvGol==="function"?pvGol(e,Mx,()=>{clearTimeout(timer);timer=setTimeout(fimG,350)}):0;if(!pv&&!fast){if(typeof fxShake==="function")fxShake(true);if(typeof confete==="function")confete(70)}}}catch(x){}
   clearTimeout(timer);timer=setTimeout(fimG,fast?(pv?pv+120:400):Math.max(pv?pv+1100:0,typeof rmOn==="function"&&rmOn()?1800:3000))}
  else if(q.length&&typeof playFx==="function")playFx(q,after);else{try{if(typeof fx!=="undefined")fx=null}catch(e){}after()}}
 /* simulação sem tela (testes e calibragem): mira boa, mira ruim ou automático */
 M211.sim=function(X,mode){const c0=X.tqC;if(c0&&mode==="pass"){if(!c0.geo)c0.geo=geo211(c0);if(c0.xgCur==null)c0.xgCur=c0.xg;const g=c0.geo,H=holderOf(c0);let bi=-1,bv=0;g.T.forEach((t,i)=>{const v=af(t)/af(H);if(v>bv){bv=v;bi=i}});
   if(bi>=0&&bv>1){const P=passCalc(c0,{i:bi});if(P.cut){X.tqC=null;X.paused=X.tqNext||null;(X.tqR=X.tqR||[]).push({res:"cortado",k:0.8});return {res:"cortado"}}
    const nw=P.R0,f0=((H.s.p.a||{}).FIN||60),f1=((nw.s.p.a||{}).FIN||60);c0.xgCur=cl(c0.xgCur*cl(Math.pow(af(nw)/af(H),0.7),0.6,1.6)*Math.pow(f1/f0,0.8),0.03,0.85);c0.crO=H.s;g.hold=bi;g.passes++}mode="best"}
  const c=X.tqC;if(!c)return null;if(!c.sh||!c.sh.p){X.tqC=null;X.paused=X.tqNext||null;return null}if(!c.geo)c.geo=geo211(c);if(c.xgCur==null)c.xgCur=c.xg;const H=holderOf(c);let out={res:"auto",k:1};
  if(mode==="auto")tqTail(c.A,c.D,c.pa,c.pd,X,true,c.m,c.r,c.sp,c.tk,H.s,c.xgCur,c.gk,c.K,c.crO,undefined);
  else{const kx=c.geo.k.x,last=(X.tqSide||[]).slice(-1)[0],far=kx<50?GX1-1.6:GX0+1.6,alt=last==="d"?GX0+1.6:last==="e"?GX1-1.6:far,esq=(Math.abs(alt-kx)>=4?alt:far)<50,Ra=raio(c),a=mode==="olho"?{x0:cl(esq?GX0+Math.min(Ra*.8+1.2,5)+.2:GX1-Math.min(Ra*.8+1.2,5)-.2,GX0,GX1)+(Math.random()-0.5)*3,pw:cl(.55+(Math.random()-.5)*.3,.2,1)}:mode==="best"?{x0:(Math.abs(alt-kx)>=4?alt:far),pw:0.7}:mode==="human"?{x0:cl((Math.abs(alt-kx)>=4?alt:far)+(Math.random()-0.5)*6,GX0-1,GX1+1),pw:cl(0.45+Math.random()*0.45,0.2,1)}:{x0:kx,pw:0.2};/* human: mira no canto com erro de dedo, pra medir *//* mira boa troca de canto (o goleiro lê quem repete) */const r=shotCalc(c,a);tqTail(c.A,c.D,c.pa,c.pd,X,true,c.m,c.r,c.sp,c.tk,H.s,r.xg,c.gk,c.K,c.crO,r.roll);out=r;(X.tqR=X.tqR||[]).push({res:r.res,k:r.k,m:c.m})}
  X.tqC=null;X.paused=X.tqNext||null;X.tqNext=null;return out};

 M211.close=close211;
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"&&document.getElementById&&typeof M!=="undefined"&&M&&M.tqC&&M.paused==="tq")mount()}catch(e){logE(e)}return r}}
 {const _c=clubAct;clubAct=function(a,v,b){if(a==="tqGo"&&typeof M!=="undefined"&&M&&M.tqC){const c=M.tqC;if(c.busy)return true;c.busy=true;close211(c,"auto");return true}
   if(a==="resume"&&typeof M!=="undefined"&&M&&M.tqC&&M.paused==="tq"){const c=M.tqC;if(!c.busy){c.busy=true;close211(c,"auto")}return true}
   return _c.apply(this,arguments)}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .tq211{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px 14px calc(18px + env(safe-area-inset-bottom));
  background:radial-gradient(120% 80% at 50% 45%,rgba(6,20,12,.97),rgba(2,6,4,.99));-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:tqFade .25s ease-out both}
 .tq211 .tqSc{display:flex;align-items:center;justify-content:center;gap:12px;font-size:13px;opacity:.85;max-width:430px;width:100%}.tq211 .tqSc span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tq211 .tqSc span:first-child{text-align:right}.tq211 .tqSc b{font-size:18px;color:#fff}
 .tq211 .tqHd{text-align:center;animation:tqPop .45s cubic-bezier(.2,.9,.3,1.35) both}
 .tq211 .tqMin{display:inline-block;font-size:12px;opacity:.6;letter-spacing:.08em;margin-right:6px}
 .tq211 .tqTit{font-size:30px;letter-spacing:.02em;color:#2EE6C4;text-shadow:0 0 18px rgba(46,230,196,.45)}
 .tq211 .tqSub{display:block;font-size:14px;opacity:.8;margin-top:2px}
 .tq211 .tqLupa{position:absolute;left:50%;top:46px;width:78%;max-width:320px;transform:translateX(-50%) scale(.9);opacity:0;transition:opacity .15s,transform .15s;pointer-events:none;z-index:5;
  background:rgba(8,14,12,.9);border:1px solid rgba(46,230,196,.45);border-radius:14px;padding:10px 22px 6px;box-shadow:0 10px 30px rgba(0,0,0,.55);text-align:center}
 .tq211 .tqLupa.on{opacity:1;transform:translateX(-50%) scale(1)}
 .tq211 .tqLupa small{display:block;margin-top:6px;font-size:10px;letter-spacing:.04em;opacity:.6}
 .tq211 .tqLupa .lG{position:relative;height:58px;border:3px solid #E9EEF3;border-bottom:0;border-radius:3px 3px 0 0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.07) 0 2px,transparent 2px 8px);box-shadow:inset 0 -2px 0 rgba(255,255,255,.5)}
 .tq211 .tqLupa .lM{position:absolute;left:50%;top:0;bottom:0;border-left:1px dashed rgba(255,255,255,.14)}
 .tq211 .tqLupa .lK{position:absolute;bottom:0;width:20%;height:46%;margin-left:-10%;border-radius:8px 8px 3px 3px;background:#FF9F45;opacity:.95}
 .tq211 .tqLupa .lB{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;border:3px solid #2EE6C4;box-shadow:0 0 10px rgba(255,255,255,.7)}
 .tq211 .tqLupa .lR{position:absolute;transform:translate(-50%,-50%);border-radius:50%;border:2px solid #2EE6C4;background:rgba(46,230,196,.22)}.tq211 .tqLupa .lR.warn{border-color:#FFC24D;background:rgba(255,194,77,.2)}.tq211 .tqLupa .lR.bad{border-color:#FF6B5E;background:rgba(255,107,94,.18)}
 .tq211 .tqLupa .lB.warn{border-color:#FFC24D}.tq211 .tqLupa .lB.bad{border-color:#FF6B5E}
 .tq211 .tqPitch{position:relative;width:100%;max-width:430px;border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.06);animation:tqZoom .5s cubic-bezier(.2,.8,.25,1) both}
 .tq211 svg{display:block;width:100%;height:auto;touch-action:none;user-select:none;-webkit-user-select:none;background:#0d2a1a}
 .tq211 .tp circle{stroke:rgba(0,0,0,.55);stroke-width:.45}
 .tq211 .tp{animation:tqBob 2.2s ease-in-out infinite alternate}
 .tq211 .tp.us circle{fill:#dfe9e4}.tq211 .tp.us.off{opacity:.45}.tq211 .tp.hold circle{fill:#fff}
 .tq211 .tp.th circle{fill:#b8473f}.tq211 .tp.gk rect{fill:#e08b3a;stroke:rgba(0,0,0,.5);stroke-width:.4}
 .tq211 .tp text{font-size:3.1px;fill:#fff;fill-opacity:.82;text-anchor:middle;font-weight:700;paint-order:stroke;stroke:rgba(0,0,0,.6);stroke-width:.5}
 .tq211.fr .tqRing{stroke:#8fe3a8;animation:tqFr 2s linear both}@keyframes tqFr{from{opacity:1;transform:scale(1.9)}to{opacity:.2;transform:scale(.8)}}
 .tq211.fr .tqTit{color:#FFC24D;text-shadow:0 0 18px rgba(255,194,77,.45)}.tq211.fr .tp.gk rect{stroke:#FFC24D;stroke-width:.9}.tq211.fr .tqHint{opacity:1;font-size:14px}.tq211.fr .tqHint b{color:#FFC24D}
 .tq211.fr,.tq211.fr .tqHd,.tq211.fr .tqPitch{animation:none}
 .tq211 .tqRing{transform-box:fill-box;transform-origin:center;animation:tqRing 1.2s ease-out infinite}
 .tq211 #tqGoal.hit{animation:tqNet .5s ease-out}
 .tq211 .tqLbl{position:absolute;left:50%;top:10px;transform:translateX(-50%) translateY(-6px);opacity:0;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.6);font-size:13px;font-weight:700;white-space:nowrap;transition:opacity .15s,transform .2s cubic-bezier(.2,.9,.3,1.3)}
 .tq211 .tqLbl.on{opacity:1;transform:translateX(-50%) translateY(0)}.tq211 .tqLbl.good{color:#8fe3a8}.tq211 .tqLbl.warn{color:#2EE6C4}.tq211 .tqLbl.bad{color:#ff8a7a}
 .tq211 .tqLbl.shake{animation:tqShake .35s}
 .tq211 .tqRes{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;opacity:0;pointer-events:none;text-shadow:0 4px 20px rgba(0,0,0,.8)}
 .tq211 .tqRes.on{animation:tqRes .5s cubic-bezier(.2,.9,.3,1.45) both}.tq211 .tqRes.g{color:#2EE6C4;font-size:52px}.tq211 .tqRes.n{color:#fff}.tq211 .tqRes.b{color:#ffb1a6}
 .tq211 .tqHint{max-width:430px;text-align:center;font-size:13px;line-height:1.4;opacity:.75;margin:0;min-height:40px}
 .tq211 .tqAuto{background:transparent;border:1px solid rgba(255,255,255,.18);color:inherit;opacity:.8;border-radius:999px;padding:10px 18px;font:inherit;font-size:14px}
 .tq211 .tqAuto:active{transform:scale(.96)}
 @keyframes tqFade{from{opacity:0}to{opacity:1}}
 @keyframes tqPop{0%{opacity:0;transform:scale(.6) translateY(8px)}100%{opacity:1;transform:none}}
 @keyframes tqZoom{0%{opacity:0;transform:scale(1.12)}100%{opacity:1;transform:none}}
 @keyframes tqBob{from{transform:translateY(0)}to{transform:translateY(.7px)}}
 @keyframes tqRing{0%{opacity:.9;transform:scale(.7)}100%{opacity:0;transform:scale(1.9)}}
 @keyframes tqNet{0%{transform:translateY(0)}30%{transform:translateY(-1.2px)}60%{transform:translateY(.4px)}100%{transform:none}}
 @keyframes tqRes{0%{opacity:0;transform:scale(.4)}100%{opacity:1;transform:none}}
 @keyframes tqShake{0%,100%{transform:translateX(-50%)}25%{transform:translateX(calc(-50% - 6px))}75%{transform:translateX(calc(-50% + 6px))}}
 @media (prefers-reduced-motion:reduce){.tq211 *{animation:none!important}}`;document.head.appendChild(st)}}catch(e){}
})();
