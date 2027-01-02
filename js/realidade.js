/* 359 (02/jan/2027, Marcel: "estudar todas as ligas do jogo, os números dos últimos 30 anos, as transações... e aplicar").
   Tudo que foi aprendido nas 15 ligas de verdade fica AQUI, num lugar só. Fonte e método: doc elastico-359 no projeto.
   Só números agregados (médias, porcentagens, idades). Nenhum nome de clube, liga ou jogador real entra no jogo.
   Parte 1: cada liga joga do seu jeito (gols, mando, empates, cartões, suspensão, dono do título). Só no offline. */
var R359={};
(function(){
 if(typeof CT==="undefined"||typeof simLg!=="function"||!window.lgEff)return;
 /* g gols por jogo; h/e/f % de mandante, empate e visitante; r gols do mandante ÷ do visitante (2012 a 2025)
    am/vm amarelos e vermelhos por jogo; su amarelos pra suspensão; rp % de anos em que o líder repetiu (1995 a 2025) */
 const LG=R359.LG={
  BR:{g:2.38,h:48,e:27,f:25,r:1.47,am:4.8,vm:.27,su:3,rp:17},AR:{g:2.24,h:43,e:30,f:27,r:1.31,am:5.0,vm:.21,su:5,rp:25},
  EN:{g:2.80,h:45,e:24,f:32,r:1.23,am:3.6,vm:.12,su:5,rp:34},ES:{g:2.65,h:46,e:25,f:29,r:1.34,am:4.8,vm:.24,su:5,rp:31},
  IT:{g:2.74,h:43,e:26,f:31,r:1.21,am:4.4,vm:.20,su:5,rp:48},DE:{g:3.04,h:45,e:25,f:31,r:1.25,am:3.8,vm:.15,su:5,rp:50},
  FR:{g:2.65,h:44,e:26,f:30,r:1.28,am:3.7,vm:.25,su:5,rp:48},PT:{g:2.59,h:44,e:24,f:31,r:1.26,am:5.1,vm:.29,su:5,rp:50},
  NL:{g:3.09,h:46,e:24,f:31,r:1.29,am:3.0,vm:.17,su:5,rp:41},TR:{g:2.79,h:46,e:25,f:29,r:1.29,am:4.5,vm:.25,su:4,rp:32},
  US:{g:2.89,h:50,e:25,f:25,r:1.44,am:4.2,vm:.17,su:5,rp:14},MX:{g:2.65,h:44,e:27,f:28,r:1.30,am:4.3,vm:.30,su:5,rp:17},
  KS:{g:2.90,h:43,e:24,f:33,r:1.16,am:4.1,vm:.23,su:4,rp:33},QA:{g:3.16,h:40,e:22,f:37,r:1.07,am:3.6,vm:.20,su:3,rp:33},
  MA:{g:2.17,h:43,e:33,f:24,r:1.32,am:4.0,vm:.22,su:4,rp:32}};
 /* calibrado jogando milhares de temporadas até bater com a vida real (/home/claude/el/cal9.js) */
 const CF=R359.CF={ESP:30,RV:[0,9,13],RP:[1,1.08,1.13],AM:2.45,VM:1,GM:3,RES:.24,DL:{EN:2.6,IT:2.3,ES:2.1,DE:2.1,FR:1.8},K:{BR:0.051,AR:0.084,EN:0.078,ES:0.071,IT:0.096,DE:0.129,FR:0.066,PT:0.076,NL:0.135,TR:0.077,US:0.053,MX:0.061,KS:0.1,QA:0.08,MA:0.159},GS:{BR:0.947,AR:0.964,EN:0.914,ES:0.92,IT:0.946,DE:0.938,FR:0.958,PT:0.856,NL:0.906,TR:0.939,US:0.973,MX:0.981,KS:0.912,QA:0.924,MA:0.981},ES:{BR:37.7,AR:41,EN:28.7,ES:30.7,IT:32.1,DE:35.2,FR:44.7,PT:21.6,NL:26.2,TR:32,US:60,MX:58.8,KS:28.7,QA:34.3,MA:43.5},HG:{BR:-0.06,AR:0.41,EN:0.31,ES:0.63,IT:2.11,DE:3.62,FR:3.1,PT:1.89,NL:1.44,TR:0.93,US:-2.11,MX:-1.27,KS:-1.36,QA:0.54,MA:1.49}};
 /* régua: pontos por jogo do campeão, do 4º, do 6º, do último que se salva e do primeiro que cai (2005 a 2025; MX é estimativa) */
 const RG=R359.RG={BR:[2.03,1.68,1.55,1.16,1.1],AR:[2,1.71,1.58,.95,.87],EN:[2.37,1.87,1.66,.97,.89],ES:[2.37,1.79,1.58,1.05,.97],IT:[2.34,1.82,1.63,.97,.89],DE:[2.32,1.76,1.53,1,.94],FR:[2.26,1.74,1.59,1.03,.94],PT:[2.5,1.82,1.47,.97,.88],NL:[2.38,1.85,1.59,.97,.91],TR:[2.26,1.76,1.53,1.05,.97],US:[1.91,1.65,1.53,0,0],MX:[1.97,1.68,1.53,0,0],KS:[2.38,1.76,1.38,1.06,.94],QA:[2.32,1.64,1.36,1,.86],MA:[2.03,1.6,1.4,1,.93]};
 const on=X=>!!(X&&X.car&&!X.car.ol&&X.mode==="carr"&&!X.tut2);R359.on=on;
 const liga=R359.liga=k=>LG[k]||LG.BR,cur=()=>{try{return typeof S!=="undefined"&&on(S)?S:null}catch(e){return null}};
 /* placar entre dois times que não são o seu. d = diferença de força, H = 1 mandante é o primeiro, -1 o segundo, 0 campo neutro */
 const placar=R359.placar=(k,d,H)=>{const l=liga(k),m=l.g*(CF.GS[k]||.97)/2,q=Math.sqrt(l.r),h=H>0?q:H<0?1/q:1,x=Math.exp(d/(CF.ES[k]||CF.ESP));let a=pois(m*h*x),b=pois(m/h/x);
  const z=CF.K[k]||0;if(z>0&&Math.abs(a-b)===1&&Math.random()<z){if(a>b)a=b;else b=a}else if(z<0&&a===b&&Math.random()<-z){const f=(l.h*(H>0?1:H<0?l.f/l.h:1))/(l.h+l.f);if(Math.random()<clamp(f*Math.exp(d/10),.1,.9))a++;else b++}return [a,b]};
 /* dono do título: nas ligas em que um clube manda há décadas, o campeão volta mais forte no ano seguinte */
 const dono=(car,k,n)=>car&&car.hg&&car.hg[k]===n?(CF.HG[k]||0):0;R359.dono=dono;
 /* dificuldade: no Médio e no Difícil, os 3 rivais mais fortes disputam o título de verdade e pontuam mais contra o resto */
 const rival=(X,T,i)=>{const d=X.car.dif||0;if(!d||!i)return 0;if(!T.r9T)T.r9T=T.tab.map((r,q)=>[q,window.lgEff(r)]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);const q=T.r9T.indexOf(i);return q<0?0:CF.RV[d]*[1,.7,.5][q]};R359.rival=rival;
 {const _s=simLg;simLg=function(T,i,j,ev){const X=cur();if(!X||X.season!==T||!ev||ev.type!=="liga"||ev.rl&&ev.rl[i+"-"+j])return _s.apply(this,arguments);
   const r0=_s.apply(this,arguments);/* mantém desfalque, técnico novo e a marca de mando */
   try{const a=T.tab[i],b=T.tab[j],k=X.car.pais||"BR",H=ev.hm&&ev.hm[i+"-"+j]?-1:1,d0=X.car.div!==0?0:rival(X,T,i)-rival(X,T,j)+dono(X.car,k,a.name)-dono(X.car,k,b.name);return placar(k,(window.lgEff(a)-window.lgEff(b))*(CF.DL[k]||1.75)+d0,H)}catch(e){logE(e);return r0}}}
 if(typeof wsRound==="function"){const _w=wsRound;wsRound=function(car,k,d,D,R0){if(!car||car.ol||!LG[k])return _w.apply(this,arguments);
   const ws=wsOf(car),key=k+":"+d,N=D.length;let L=ws.L[key];if(!L)L=ws.L[key]={r:0,t:{}};const i=L.r;
   wsPair(N,i).forEach(([a,b])=>{const A=D[a],B=D[b];if(!A||!B)return;const [ga,gb]=placar(k,(A.r-B.r)*1.35+(d===0?dono(car,k,A.n)-dono(car,k,B.n):0),1);
    [[A,ga,gb],[B,gb,ga]].forEach(([c,f,s])=>{const t=L.t[c.n]=L.t[c.n]||[0,0,0,0,0];t[f>s?0:f===s?1:2]++;t[3]+=f;t[4]+=s});
    if(d===0)try{wsCredit(car,A,ga,gb);wsCredit(car,B,gb,ga)}catch(e){}});L.r++}}
 {const _x=extYear;extYear=function(car){const r=_x.apply(this,arguments);try{if(car&&!car.ol){car.hg=car.hg||{};Object.keys(car.ext||{}).forEach(k=>{if(car.ext[k].champ)car.hg[k]=car.ext[k].champ})}}catch(e){logE(e)}return r}}
 {const _e=carEnd;carEnd=function(X){let c=null;try{if(on(X)&&X.season&&X.car.div===0)c=standing(X.season)[0]}catch(e){}const k=X&&X.car&&(X.car.pais||"BR"),r=_e.apply(this,arguments);try{if(c){X.car.hg=X.car.hg||{};X.car.hg[k]=c.me?"":c.name}}catch(e){logE(e)}return r}}
 /* dentro do seu jogo: gols e cartões no ritmo da liga. O fator vale igual pros dois lados */
 const doJogo=()=>{const X=cur();if(!X||typeof M==="undefined"||!M)return null;return liga(X.car.pais||"BR")};
 R359.xg=()=>{const l=doJogo();return l?l.g/CF.GM:1};
 R359.am=tem=>{const l=doJogo();return l?(tem?.11*Math.min(1.4,Math.sqrt(l.vm/.2))*.62:.11*l.am/CF.AM):.11};
 R359.vd=()=>{const l=doJogo();return l?.003*l.vm/.2*CF.VM:.003};
 if(V.hub){const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(!on(S)||htab!=="tab"||!S.season||S.car.div!==0||!/data-v="liga" aria-pressed="true"/.test(h))return h;const k=S.car.pais||"BR",g=RG[k],T=S.season,N=T.nr,me=T.tab[0],J=me.w+me.d+me.l,x=v=>Math.round(v*N);if(!g)return h;
   const rt=J>=3?me.pts/J:null,fim=rt!=null?Math.round(me.pts+rt*(N-J)):0,li=(n,v)=>`<div><small>${n}</small><b>${v}</b></div>`;
   const c=`<div class="card r9R"><h3>Quantos pontos precisa aqui</h3><div class="r9G">${li("Campeão",Math.min(3*N,x(g[0]*(CF.RP[S.car.dif||0]||1))))}${li("4º lugar",x(g[1]))}${g[3]?li("Não cair",x(g[3])):li("6º lugar",x(g[2]))}</div><p class="small muted" style="margin:8px 0 0">Média real desta liga em ${N} rodadas.${S.car.dif?" Na dificuldade "+(S.car.dif>1?"Difícil":"Média")+", o título custa mais pontos.":""}${rt!=null?` No seu ritmo, você termina com <b>${fim} pontos</b>.`:""}</p></div>`;
   return h.replace(/(<div class="cpK"[\s\S]*?<\/div>)/,(m)=>m+c)}catch(e){logE(e)}return h}}
 try{const st=document.createElement("style");st.textContent=".r9G{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px}.r9G div{padding:10px 8px;border-radius:12px;background:rgba(255,255,255,.05);text-align:center}.r9G small{display:block;color:#B4C0CB;font-size:.8125rem}.r9G b{font-size:1.15rem}.r9V>summary{cursor:pointer;min-height:32px}";document.head.appendChild(st)}catch(e){}
 /* quem marca: nos dados, o reserva faz perto de 1 em cada 4 gols e o meio divide mais do que dividia aqui */
 R359.gols=(row,n)=>{const R=row.team&&row.team.roster;if(!R||!R.slots)return;const pick=L=>{const w=L.map(p=>!p||p.pos[0]==="GOL"?0:Math.pow((p.a.FIN||50)/60,2.2)*({ATA:3.1,PON:1.7,MEI:1.1,VOL:.55,LAT:.35,ZAG:.45}[p.pos[0]]||.5));let q=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){q-=w[i];if(w[i]&&q<=0)return L[i]}};
  const B=(R.bench||[]).filter(p=>p&&p.pos[0]!=="GOL");for(let k=0;k<n;k++){const b=B.length>2&&Math.random()<CF.RES,p=pick(b?B:R.slots);if(!p)continue;p.sg=(p.sg||0)+1;if(b&&typeof ssAdd==="function")ssAdd(p,S.car.year,1,0,7.2)}};
 R359.su=()=>{const X=cur();return X?liga(X.car.pais||"BR").su:2};
})();
/* ================= Parte 2: gente e mercado ================= */
(function(){
 if(!R359.on||typeof plOffer!=="function"||typeof M198==="undefined")return;
 const on=R359.on,CF=R359.CM={ON:.22,OX:4,OP:1.35,VP:.85,VA:.35,VN:8};
 const hs=(n,m)=>{let x=(+n||0)*2654435761+m*40503;x=Math.imul(x^(x>>>15),2246822519);x=Math.imul(x^(x>>>13),3266489917);return ((x^(x>>>16))>>>0)/4294967296};
 const COD=n=>n==null?null:CT[n]?n:typeof ctCode==="function"?ctCode(n):null,casa=car=>car.pais||"BR",TXP=k=>CT[k]?CT[k].n:k;
 /* ---------- nacionalidades: % de estrangeiros e de onde vêm (elencos reais de 2024 a 2026; QA e MA são estimativa) ---------- */
 const PO={Argentina:"HS",Uruguai:"HS",Colômbia:"HS",Paraguai:"HS",Equador:"HS",Chile:"HS",Venezuela:"HS",Brasil:"CR",Portugal:"PT",Espanha:"HS",França:"FR",Itália:"IT",Alemanha:"DE",Holanda:"NL",Inglaterra:"EN",Turquia:"TR",México:"HS","Estados Unidos":"EN",Marrocos:"MG",Argélia:"MG",Bélgica:"NL",Áustria:"DE",Suíça:"DE",Dinamarca:"DK",Croácia:"EE",Sérvia:"EE",Bósnia:"EE",Polônia:"EE","País de Gales":"EN",Irlanda:"EN",Escócia:"EN",Canadá:"EN",Senegal:"AF",Nigéria:"AF","Costa do Marfim":"AF",Camarões:"AF",Gana:"AF",Angola:"AF",Japão:"JP"};
 const GE=R359.GE={BR:[.17,"Argentina 56 Uruguai 39 Colômbia 29 Paraguai 20 Equador 10 Portugal 7 Chile 4 Venezuela 4 Espanha 4 Itália 3"],AR:[.16,"Uruguai 63 Paraguai 52 Colômbia 30 Chile 23 Equador 5"],
  EN:[.60,"França 38 Holanda 37 Brasil 36 País_de_Gales 30 Irlanda 25 Espanha 21 Escócia 20 Portugal 17 Alemanha 16 Argentina 15 Dinamarca 15 Itália 12 Nigéria 12 Senegal 10 Costa_do_Marfim 10 Bélgica 14"],
  ES:[.33,"Argentina 30 França 27 Marrocos 22 Uruguai 16 Brasil 14 Portugal 12 Senegal 10 Nigéria 5 Croácia 5"],IT:[.57,"França 43 Espanha 37 Brasil 23 Holanda 23 Argentina 21 Croácia 18 Alemanha 14 Portugal 12 Sérvia 12 Dinamarca 12 Senegal 12 Marrocos 11 Polônia 10 Uruguai 8"],
  DE:[.52,"Áustria 45 França 32 Dinamarca 22 Suíça 20 Japão 18 Croácia 15 Estados_Unidos 13 Brasil 12 Holanda 11 Portugal 10 Turquia 9"],FR:[.57,"Senegal 50 Marrocos 34 Costa_do_Marfim 32 Argélia 28 Portugal 19 Inglaterra 16 Camarões 14 Brasil 11 Holanda 9"],
  PT:[.63,"Brasil 151 Espanha 63 França 28 Angola 20 Uruguai 14 Colômbia 11 Holanda 10 Argentina 8"],NL:[.42,"Bélgica 45 Marrocos 24 França 16 Alemanha 14 Dinamarca 14 Espanha 9 Turquia 8 Japão 8"],
  TR:[.36,"Brasil 29 Nigéria 22 Portugal 20 Senegal 20 Costa_do_Marfim 16 Bósnia 14 França 11 Alemanha 10"],US:[.57,"Canadá 50 Brasil 42 Argentina 32 Colômbia 27 Gana 18 Espanha 18 Alemanha 17 Inglaterra 17 Uruguai 14 França 13 México 11"],
  MX:[.28,"Argentina 50 Colômbia 29 Uruguai 27 Brasil 26 Equador 16 Estados_Unidos 15 Espanha 14"],KS:[.34,"Brasil 40 França 20 Portugal 15 Espanha 15 Marrocos 15 Argélia 12 Argentina 8 Senegal 8"],QA:[.40,"Brasil 20 Argélia 15 Marrocos 12 Espanha 12 França 10"],MA:[.12,"Senegal 20 Costa_do_Marfim 14 Argélia 6 França 6"]};
 Object.values(GE).forEach(g=>{const a=g[1].split(" "),L=[];for(let i=0;i<a.length;i+=2)L.push([a[i].replace(/_/g," "),+a[i+1]]);g[1]=L;g[2]=L.reduce((t,x)=>t+x[1],0)});
 const sorte=(L,t,u)=>{let v=u*t;for(const x of L){v-=x[1];if(v<=0)return x[0]}return L[0][0]};
 function batiza(p,nat){const pl=PO[nat];p.nat=nat;if(!pl||!POOLS[pl])return;const ps=p.short;p.name=mkName(pl);const w=p.name.split(" ");p.short=w[w.length-1];delete p.full;delete p.nick}
 /* meu = já passou pelo seu clube ou tem história: nunca muda de nome */
 const meu=p=>!!(p.leg||p.gp||p.yrs||p.ap||p.cg||(p.log&&p.log.length));
 function gente(car,k,p,d){if(!p||meu(p))return;const g=GE[k];if(!g)return;if(hs(p.id,3)<g[0]*(d>0?.45:1))batiza(p,sorte(g[1],g[2],hs(p.id,7)));else if(k!=="BR"&&p.nat==="Brasil")p.nat=CT[k].n;else if(p.nat==null&&k==="BR")p.nat="Brasil"}
 function povo(X){const car=X.car;if(!on(X))return;const nova=!car.n9,lim=nova?-1:car.n9;let mx=lim;const ve=(k,p,d,base)=>{if(!p||p.id==null)return;if(p.id>mx)mx=p.id;if(p.id>base)gente(car,k,p,d)};
  Object.keys(car.ext||{}).forEach(k=>car.ext[k].w.forEach((L,d)=>L.forEach(c=>{if(sqOk(c.sq))c.sq.slots.concat(c.sq.bench||[]).forEach(p=>ve(k,p,d,lim))})));
  /* no seu país, carreira que já começou só muda quem aparecer daqui pra frente */
  const cm=(car.year||1)===1&&!(car.played>0),bs=nova&&!cm?1e15:lim,me=casa(car);
  (car.world||[]).forEach((L,d)=>L.forEach(c=>{if(c.n!==car.me&&sqOk(c.sq))c.sq.slots.concat(c.sq.bench||[]).forEach(p=>ve(me,p,d,bs))}));
  if(X.season)X.season.tab.forEach(r=>{if(!r.me&&r.team&&r.team.roster)r.team.roster.slots.concat(r.team.roster.bench||[]).forEach(p=>ve(me,p,car.div,bs))});
  squad(X).forEach(p=>{if(p.id>mx)mx=p.id});car.n9=mx}
 R359.povo=povo;
 /* ---------- pra onde cada liga vende (% das transferências de 2018 a 2026) ---------- */
 const KS=["BR","AR","EN","ES","IT","DE","FR","PT","NL","TR","US","MX","KS","QA","MA"];
 const FL=R359.FL={BR:[0,12,8,6,6,1,4,40,1,5,8,6,3,1,1],AR:[21,0,4,11,10,2,2,7,2,1,18,20,2,1,0],EN:[3,1,0,18,15,14,15,7,9,9,4,1,2,1,0],ES:[4,4,23,0,14,6,9,18,5,4,3,5,3,1,1],IT:[4,3,20,14,0,8,16,8,9,12,1,1,2,0,0],DE:[1,0,27,10,13,0,11,6,17,9,4,0,1,0,0],FR:[2,0,23,11,18,13,0,9,5,10,3,1,3,1,2],PT:[20,3,13,16,9,4,10,0,4,11,4,2,4,2,0],NL:[1,1,24,9,17,21,10,7,0,6,3,1,1,1,1],TR:[6,1,17,7,18,7,12,12,6,0,2,1,9,2,0],US:[15,16,13,9,4,5,5,5,5,4,0,16,3,0,0],MX:[14,35,1,15,4,0,2,4,2,3,19,0,1,0,0],KS:[14,8,3,10,5,2,8,10,1,25,3,4,0,7,2],QA:[15,7,7,20,4,0,2,20,0,17,0,0,9,0,3],MA:[1,0,2,6,4,3,30,10,6,10,1,0,14,13,0]};
 /* craque (negócio grande): quase tudo vai pras cinco ligas ricas */
 const CR=R359.CR={BR:"EN 14 ES 8 PT 5 FR 4 KS 4 IT 2 DE 1",AR:"EN 4 IT 4 DE 2 ES 3 PT 1 KS 1 BR 1",EN:"IT 24 DE 22 ES 18 KS 17 FR 7 BR 3",ES:"EN 45 IT 21 FR 8 PT 7 DE 6 KS 4 BR 2",IT:"EN 46 FR 10 ES 8 DE 6 KS 6 TR 4",DE:"EN 56 IT 10 ES 8 FR 5 KS 4",FR:"EN 56 DE 18 IT 14 ES 14 KS 8",PT:"EN 25 FR 10 ES 9 IT 4 KS 4 DE 3 TR 3",NL:"EN 21 IT 8 DE 6 ES 4 FR 3",TR:"EN 4 IT 3 DE 2 KS 2 ES 1",US:"EN 3 IT 1 DE 1 KS 1 BR 1",MX:"NL 1 ES 1 PT 1 US 1",KS:"DE 1 FR 1 TR 1 BR 1",QA:"KS 1 ES 1",MA:"FR 3 ES 2 KS 1"};
 Object.keys(CR).forEach(k=>{const a=CR[k].split(" "),o={};for(let i=0;i<a.length;i+=2)o[a[i]]=+a[i+1];CR[k]=o});
 /* idade: quanto cada destino puxa veterano (30+) e garoto (até 21), contra a média dele */
 const VET={AR:1.7,BR:1,DE:.5,EN:.5,ES:1,FR:.8,IT:.9,KS:2.3,MX:1.3,NL:.5,PT:.7,QA:3,TR:1.8,US:1,MA:1},JOV={AR:.3,BR:.5,DE:1.5,EN:1.1,ES:1,FR:1.1,IT:1,KS:.6,MX:.4,NL:1.8,PT:1.3,QA:.3,TR:.4,US:1.2,MA:.5};
 const naOnda=(car,k)=>!!(car&&car.onda&&car.onda.k===k&&car.year<=car.onda.a);R359.naOnda=naOnda;
 const pesos=R359.pesos=(car,p,de)=>{const a=p.age||26,row=FL[de]||FL.BR,T0=(CT[de]||CT.BR).T[0],cr=p.ovr>=T0+5&&a<=30,C=CR[de]||{},tc=Object.values(C).reduce((x,y)=>x+y,0)||1,pf=pfOf(p);
  return KS.map((k,i)=>{if(k===de)return [k,0];let w=row[i]/100;if(cr)w=w*.25+(C[k]||0)/tc*.75;w*=a>=30?VET[k]:a<=21?JOV[k]:1;if(CT[k].n===p.nat&&a>=22)w=w*3+.05;const g=lgOf(car,k);
   w*=pf==="M"?Math.pow(g.m,1.3):pf==="A"?Math.pow(g.p/55,1.3):1;if(naOnda(car,k)&&p.ovr>=CT[k].T[0]+2&&a>=24)w=w*CF.OX+.04;return [k,w]})};
 const destino=R359.destino=(car,p)=>{const L=pesos(car,p,casa(car)).filter(x=>x[1]>0&&car.ext&&car.ext[x[0]]);if(!L.length)return null;return sorte(L,L.reduce((t,x)=>t+x[1],0),Math.random())};
 {const _p=plOffer;plOffer=function(car,p,top){if(!car||car.ol)return _p.apply(this,arguments);try{getExt(car);const k=destino(car,p);if(!k)return _p.apply(this,arguments);
   const W=car.ext[k].w[0].slice().sort((a,b)=>b.r-a.r);let L=W.filter(c=>c.r>=p.ovr-8);if(L.length<3)L=W.slice(0,top?3:6);if(top)L=L.slice(0,6);const c=pick(L),g=lgOf(car,k),me=lgOf(car);
   return {club:c.n,pais:k,price:cval(p)*(1.25+Math.random()*.5)*clamp(Math.sqrt(g.m/me.m),.75,1.35)*(naOnda(car,k)?CF.OP:1),onda:naOnda(car,k)?1:undefined}}catch(e){logE(e);return _p.apply(this,arguments)}}}
 {const _m=mkBids;mkBids=function(X){const r=_m.apply(this,arguments);try{if(on(X)&&Array.isArray(r))r.forEach(b=>{const p=b.pais&&squad(X).find(q=>q.id===b.id);if(!p)return;if(CT[b.pais]&&CT[b.pais].n===p.nat){b.why=["jogaria no país dele"].concat(b.why||[]);if(!b.wants&&Math.random()<.35)b.wants=true}if(b.onda)b.why=(b.why||[]).concat(["salário muito acima do mercado"])})}catch(e){logE(e)}return r}}
 /* a transferência faz sentido? usado no mercado do mundo inteiro */
 const SAO=["Uruguai","Colômbia","Paraguai","Chile","Equador","Peru","Bolívia","Venezuela"];
 R359.topa=(car,p,de,pa)=>{try{if(!car||car.ol)return true;const a=COD(de)||(SAO.includes(de)?"AR":casa(car)),b=COD(pa)||(SAO.includes(pa)?"AR":casa(car));if(a===b)return true;const L=pesos(car,p,a),t=L.reduce((x,y)=>x+y[1],0)||1,w=(L.find(x=>x[0]===b)||[0,0])[1]/t;return Math.random()<clamp(w*7,.01,1)}catch(e){return true}};
 worldMoves=function(car){const all=Object.keys(car.ext||{}).flatMap(k=>car.ext[k].w[0].filter(c=>sqOk(c.sq)).map(c=>({c,k}))),news=[];if(all.length<2)return;
  for(let g=0;g<500&&news.length<10;g++){const A=pick(all),B=pick(all),a=A.c,b=B.c;if(a===b||b.r<a.r-3)continue;const x=a.sq.slots.map((p,i)=>({p,i})).filter(y=>y.p.pos[0]!=="GOL").sort((y,z)=>z.p.ovr-y.p.ovr)[Math.floor(Math.random()*4)],sb=mkSlots(b.sq.form,null),j=b.sq.slots.findIndex((q,i)=>sb[i].pos===x.p.pos[0]&&q.ovr<x.p.ovr);if(j<0||!R359.topa(car,x.p,A.k,B.k))continue;
   const sa=mkSlots(a.sq.form,null);b.sq.slots[j]=x.p;a.sq.slots[x.i]=natTag(a,mkRep(a.n,sa[x.i].pos,a.r+R(-3,1),R(20,25),a.pl));const vt=CT[B.k].n===x.p.nat&&A.k!==B.k;news.push(x.p.name+" ("+x.p.ovr+") "+(vt?"voltou pra casa: trocou":"trocou")+" o "+a.n+" pelo "+b.n+(A.k!==B.k?", "+CT[B.k].em:""))}
  car.wnews=news};
 /* ---------- ondas de dinheiro: de tempos em tempos um país entra forte no mercado, e depois esfria ---------- */
 const DO={KS:"da Arábia Saudita",US:"dos Estados Unidos",TR:"da Turquia",QA:"do Catar",MX:"do México",BR:"do Brasil",MA:"do Marrocos"},CAND={KS:4,US:3,TR:2,QA:2,MX:2,BR:2,MA:1};
 function onda(X){const car=X.car;if(!on(X)||car.ondaY===car.year)return;car.ondaY=car.year;car.onda=car.onda||null;const o=car.onda;
  if(o&&car.year===o.a+1){(car.ext[o.k]?car.ext[o.k].w[0]:[]).slice().sort((a,b)=>b.r-a.r).slice(0,4).forEach(c=>c.r=Math.max(CT[o.k].T[0]-4,c.r-2));bibNews(car,"Acabou a festa "+CT[o.k].em+": os clubes de lá cortaram gastos e agora procuram jogador jovem e mais barato")}
  if((!o||car.year>o.a+2)&&(car.year||1)>=2&&Math.random()<CF.ON){const L=Object.entries(CAND).filter(([k])=>k!==casa(car)&&car.ext[k]&&!(o&&o.k===k)),k=sorte(L,L.reduce((t,x)=>t+x[1],0),Math.random());car.onda={k,y:car.year,a:car.year+R(2,3)};
   car.ext[k].w[0].slice().sort((a,b)=>b.r-a.r).slice(0,4).forEach(c=>{c.r=Math.min(CT[k].T[0]+9,c.r+2);if(car.cb&&car.cb[c.n]!=null)car.cb[c.n]*=2.5});bibNews(car,"Dinheiro novo no futebol: os clubes "+DO[k]+" abriram o cofre e vão atrás de craques. Prepare-se pra propostas altas")}}
 R359.ondaNova=onda;
 /* ---------- quem quer voltar pra casa ---------- */
 const quer=R359.quer=(car,p,tit)=>{if(!p||p.nat!==CT[casa(car)].n||p.pos[0]==="GOL"&&(p.age||26)<29)return "";const a=p.age||26,k=casa(car),f=["BR","AR"].includes(k)?.1:.03,q=.07+f+(a>=30?.14:a>=24?.06:-.04)+(tit?0:.13);if(hs(p.id,11+car.year)>q)return "";
  return !tit?"quase não joga lá fora":a>=31?"quer fechar a carreira em casa":hs(p.id,5)<.5?"quer ficar perto da família":"quer voltar ao radar da seleção"};
 function voltas(X){const car=X.car,sh=carShop(car);if(sh.v9)return sh.v9;const r=carClub(car).r,L=[];forClubs(car).forEach(({c,pais})=>{if(!sqOk(c.sq))return;c.sq.slots.concat(c.sq.bench||[]).forEach(p=>{if(!p||p.ovr<r-10||p.ovr>r+6)return;const w=quer(car,p,c.sq.slots.includes(p));if(w)L.push({pais,club:c.n,id:p.id,w,o:p.ovr})})});
  return sh.v9=L.sort((a,b)=>hs(a.id,2)-hs(b.id,2)).slice(0,CF.VN).map(({pais,club,id,w})=>({pais,club,id,w}))}
 const volta=(car,id)=>car&&car.shop&&car.shop.v9?car.shop.v9.find(x=>x.id===id):null;R359.volta=volta;R359.voltas=voltas;
 {const _s=saShop;saShop=function(car){let L=_s.apply(this,arguments);try{if(typeof S!=="undefined"&&on(S)&&S.car===car&&S.season){const V9=voltas(S),tem=new Set((car.shop.sa||[]).map(x=>x.id)),ad=V9.filter(x=>!tem.has(x.id));if(ad.length){car.shop.sa=(car.shop.sa||[]).concat(ad.map(({pais,club,id})=>({pais,club,id})));L=_s.apply(this,arguments)}}}catch(e){logE(e)}return L}}
 {const _m=mkList0;mkList0=function(X,src){const L=_m.apply(this,arguments);try{if(src==="sa"&&on(X))L.forEach(x=>{const v=volta(X.car,x.p.id);if(v&&!x.v9){x.price*=CF.VP;x.v9=v.w}})}catch(e){logE(e)}return L}}
 {const _a=acceptP;acceptP=function(X,src,it){const c=_a.apply(this,arguments);try{if(src==="sa"&&on(X)&&it&&it.p&&volta(X.car,it.p.id))return clamp(Math.max(c+CF.VA,X.car.div===0?.5:X.car.div===1?.3:.12),0,.95)}catch(e){}return c}}
 if(typeof mercH==="function"){const _h=mercH;mercH=function(){let h=_h.apply(this,arguments);try{if(!on(S)||mk.tab!=="buy"||!S.season)return h;const L=mkList(S,"sa").filter(x=>x.v9).sort((a,b)=>b.p.ovr-a.p.ovr);if(!L.length)return h;
   const c=`<details class="card fold r9V"><summary><b>Querem voltar ${esc(CT[casa(S.car)].n==="Brasil"?"pro Brasil":"pra casa")}</b> <span class="muted small">${pl(L.length,"jogador","jogadores")}</span></summary><p class="small muted" style="margin:6px 0 2px">Jogam fora, mas aceitam conversar. Saem mais barato e topam mais fácil.</p>${L.map(x=>`<button class="pkr${mk.sel===x.p.id?" on":""}" data-act="r9V" data-id="${x.p.id}"><b class="pkn">${x.p.ovr}</b><span class="eln"><b>${esc(x.p.name)}</b><small>${x.p.pos.join(" ")}, ${ageTxt(x.p)}, ${esc(x.pais)}. ${esc(x.v9.charAt(0).toUpperCase()+x.v9.slice(1))}.</small></span><span class="pkf"><b class="${S.car.cash<x.price-1e-9?"dn":""}">${money(x.price)}</b></span></button>`).join("")}</details>`;
   const i=h.indexOf('<div class="card"><div class="lb">Buscar pelo nome');return i>=0?h.slice(0,i)+c+h.slice(i):h+c}catch(e){logE(e)}return h}}
 {const _c=clubAct;clubAct=function(a,v,b){if(a==="r9V"&&S&&S.car){Object.assign(mk,{src:"sa",club:"",pais:"",nat:"",pos:"",q:"",age:"",ovr:"",aff:false,pers:"",carr:"",ch:"",fit:"",sel:+b.dataset.id});fmsg="";render();try{toSel()}catch(e){}return true}return _c.apply(this,arguments)}}
 /* ---------- recordes de transferência ---------- */
 const topo9=car=>{let m=0;forClubs(car).forEach(({c})=>{if(sqOk(c.sq))c.sq.slots.forEach(p=>{if(p)m=Math.max(m,cval(p))})});return m*1.05};
 {const _r=rivMov;rivMov=function(X){const r=_r.apply(this,arguments);try{if(on(X)){const car=X.car,L=car.rvLog||[];if(!car.rcd)car.rcd={w:Math.max(topo9(car),...L.map(x=>x.pr||0)),v:0};L.slice(-8).forEach(x=>{if(x.pr>car.rcd.w){car.rcd.w=x.pr;bibNews(car,"Maior transferência da história: "+x.n+" trocou o "+x.s+" pelo "+x.b+" por "+money(x.pr))}})}}catch(e){logE(e)}return r}}
 {const _r=recTx;recTx=function(car,k,p,v){const r=_r.apply(this,arguments);try{if(car&&!car.ol&&car.rcd&&v>car.rcd.w){car.rcd.w=v;bibNews(car,"Maior transferência da história: "+p.name+", por "+money(v)+", e o "+car.me+" está no meio dela")}}catch(e){}return r}}
 /* ---------- lesão com nome (o tempo fora vem dos números reais: desgaste.js) ---------- */
 const TL=[[2,["pancada no tornozelo","desconforto muscular","dor no adutor","contusão na coxa","gripe forte"]],[5,["lesão muscular na coxa","entorse no tornozelo","lesão na panturrilha","lesão no adutor","dor no joelho"]],[10,["lesão muscular grau 2","entorse grave no tornozelo","lesão no ombro","estiramento no joelho"]],[20,["lesão no menisco","fratura no pé","lesão muscular grau 3"]],[99,["ruptura do ligamento do joelho","fratura na perna"]]];
 R359.tipo=(p,n)=>{const L=(TL.find(x=>n<=x[0])||TL[4])[1];return L[Math.floor(hs(p.id+(p.gp||0),n)*L.length)]};
 {const _a=afterMatch;afterMatch=function(X){const J=[];try{if(on(X))squad(X).forEach(p=>{if(p.injN)J.push([p,p.injN])})}catch(e){}const r=_a.apply(this,arguments);try{if(on(X)){J.forEach(([p,n])=>{p.lt=R359.tipo(p,n)});squad(X).forEach(p=>{if(p.lt&&!(p.unav>0))delete p.lt})}}catch(e){logE(e)}return r}}
 if(typeof fichaH==="function"){const _f=fichaH;fichaH=function(p){let h=_f.apply(this,arguments);try{if(!on(S)||!p)return h;const L=[];if(squad(S).includes(p)){if(p.lt&&p.unav>0)L.push(`<b>Lesão:</b> ${esc(p.lt)}. ${pl(p.unav,"jogo","jogos")} fora.`);const su=R359.su();if(p.yc>0)L.push(`<b>Amarelos:</b> ${p.yc} de ${su}${p.yc===su-1?". Está pendurado: mais um e fica fora 1 jogo":""}.`)}else{const v=volta(S.car,p.id);if(v)L.push(`<b>Quer voltar:</b> ${esc(v.w)}.`)}
   if(L.length){const c=L.map(t=>`<div class="kv">${t}</div>`).join(""),k=h.indexOf('<div class="kv">');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}
 {const _s=carSeason;carSeason=function(X){const r=_s.apply(this,arguments);try{if(on(X)){povo(X);onda(X);if(X.car.shop)delete X.car.shop.v9}}catch(e){logE(e)}return r}}
})();
