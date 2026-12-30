/* 339b (30/dez, Marcel: "tá mecânico", "meu time fica muito acima do nada"; "faz todos de uma vez").
   Medido com um robô que joga bem por 8 anos: moral, entrosamento, capitão e casa somavam de 13% a 18% só pro seu time (o rival fica em 5%).
   Dava pra subir três divisões seguidas com elenco pior. Aqui:
   1. FREIO: esses bônus passivos continuam valendo, mas acima de 6% rendem metade. O que decide é elenco e escolha de jogo.
   2. ALVO: quem lidera ou emenda vitórias enfrenta rival mais ligado.
   3. O TÉCNICO RIVAL ESTUDA: repetiu o mesmo plano, ele vem preparado (e você fica sabendo antes). Mudou pra outro que o time sabe: surpresa.
   4. MANIAS: cada técnico do mundo tem duas. Olheiro bom ou jogo contra ele revela; na partida, vira uma brecha com aviso.
   5. TORCIDA: em casa, uma vez por jogo, dá pra chamar a torcida. Jogo grande pesa mais. Torcida brava pode vaiar.
   Só na Carreira offline. Números em E341.CF. */
var E341={};
(function(){
 if(typeof startMatch!=="function"||typeof mult!=="function"||typeof E339==="undefined"||!E339.plano)return;
 const CF=E341.CF={LIM:1.06,FR:.5,FRF:.8,FRD:.8,JAN:8,MIN:4,REP:.6,P:[.3,.55,.65],SUR:.045,SURT:5,ALVO:[0,.012,.025,.04],TB:.03,TF:.05,TG:1.4,TT:3,VAIA:.03,O1:4,O2:9};
 const car=X=>!!(X&&X.car&&!X.car.ol&&!X.tut2),real=()=>typeof S!=="undefined"&&car(S)&&typeof M!=="undefined"&&M&&!M.done&&M.opp,nm=k=>PLANS[k][0].toLowerCase(),lv=()=>Math.max(0,Math.min(2,S.car.dif||0));
 /* 1. freio */
 E341.freia=(B,T)=>typeof S!=="undefined"&&T===S&&car(S)&&B>CF.LIM?CF.LIM+(B-CF.LIM)*([CF.FRF,CF.FR,CF.FRD][S.car.dif==null?1:S.car.dif]):B;
 /* 2 e 3. antes do jogo */
 const linha=()=>{try{return S.season.tab.find(r=>r.me)}catch(e){return null}};
 function alvo(){const r=linha();if(!r||!(S.season.tab.length>4))return {n:0};const f=r.fm||[];let w=0;for(let i=f.length-1;i>=0&&f[i]>0;i--)w++;let ps=99;try{if((S.car.played||0)>=6)ps=standing(S.season).findIndex(x=>x.me)+1}catch(e){}
  const n=Math.min(3,(ps===1?1:0)+(w>=3?1:0)+(w>=5?1:0));return {n,ps,w}}
 function habito(){const L=(S.car.mm||[]).slice(-CF.JAN);if(L.length<CF.MIN)return null;const c={};L.forEach(k=>{c[k]=(c[k]||0)+1});const k=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];return c[k]/L.length>=CF.REP?{k,n:c[k],de:L.length}:null}
 E341.habito=()=>car(S)?habito():null;
 {const _s=startMatch;startMatch=function(X,O){const m=_s.apply(this,arguments);try{if(m&&m.opp&&car(X)&&X===S&&!m._resumed){const o=m.opp;m.al=alvo();const h=habito();
   if(h&&(vHash(o.name+":"+X.car.year+":"+(X.car.played||0)+":est")%1000)/1000<CF.P[lv()]){const c=(COUNTER[h.k]||[]).filter(k=>planFits(k,o.form));if(c.length){o.bluff=null;if(!c.includes(o.plan)){o.plan=c[vHash(o.name+X.car.year)%c.length];o.ins=planIns(o.plan);setRoles(o)}m.est=h}}
   m.tec=tecnico(o.name)}}catch(e){logE(e)}return m}}
 /* 4. manias: [nome, quando (d = saldo deles), efeito por setor deles, o que aparece no lance a lance, dica] */
 const MN={trem:["Começa a mil","Aperta nos primeiros 20 minutos e perde perna no fim.",(t,d)=>t<=4?{ATK:.06}:t>=15?{ATK:-.05,MID:-.05,DEF:-.05}:null,"começa a mil, do jeito que gosta","Segura o começo. No fim eles cansam."],
  abre:["Perdendo, abre tudo","Atrás no placar no segundo tempo, manda todo mundo pra frente.",(t,d)=>t>=11&&d<0?{ATK:.05,DEF:-.09}:null,"abriu o time pra buscar o empate","Eles estão abertos atrás: velocidade na frente machuca."],
  fecha:["Ganhando, se encolhe","Na frente no placar, recua e chama o adversário.",(t,d)=>t>=9&&d>0?{DEF:.04,ATK:-.09}:null,"recuou pra segurar a vantagem","Eles não querem mais jogar: dá pra subir o time sem medo."],
  abala:["Sente o gol","Depois de levar gol, o time dele fica perdido por uns 15 minutos.",(t,d,x)=>x.gol!=null&&t-x.gol<3?{DEF:-.08,MID:-.05}:null,"está perdido depois do gol","Eles sentiram o gol. É hora de apertar."],
  empata:["Gosta do empate","Com o placar igual no fim, esfria o jogo.",(t,d)=>t>=13&&d===0?{DEF:.05,ATK:-.09}:null,"esfriou o jogo: o empate serve","O empate é bom pra eles. Arrisca: atrás eles não vão te castigar."],
  chuva:["Chuveirinho no fim","Nos últimos minutos, manda bola na área sem parar.",(t,d)=>t>=16&&d<=0?{ATK:.1,MID:-.08}:null,"mandou todo mundo pra área","Vem bola alta. Zagueiro bom no alto resolve."]};
 E341.MN=MN;
 function tecnico(n){let t=null;try{t=typeof coachInfo==="function"?coachInfo(S.car,n):null}catch(e){}const q=t?t.n:n,K=Object.keys(MN),h=vHash(q+":mania"),a=K[h%K.length],R=K.filter(k=>k!==a&&!(a==="fecha"&&k==="empata")&&!(a==="empata"&&k==="fecha")),b=R[Math.floor(h/7)%R.length];return {id:q,n:t?t.n:"",m:[a,b]}}
 E341.tecnico=tecnico;
 function sabidas(t){const L=((S.car.mnk||{})[t.id]||[]).slice();let o=1;try{o=stOf(S.car).olh||1}catch(e){}if(o>=CF.O1&&!L.includes(t.m[0]))L.push(t.m[0]);if(o>=CF.O2&&!L.includes(t.m[1]))L.push(t.m[1]);return L}
 E341.sabidas=sabidas;
 const aprende=(t,k)=>{const X=S.car.mnk=S.car.mnk||{},L=X[t.id]=X[t.id]||[];if(L.includes(k))return false;L.push(k);const Q=Object.keys(X);if(Q.length>160)delete X[Q[0]];return true};
 /* ---------- na partida ---------- */
 {const _st=stepTick;stepTick=function(X,Mx){let q=null;try{if(real()&&X===S&&Mx===M){q=M;const O=M.opp,t=M.tick+1,d=M.ga-M.gf;M.x9=M.x9||{v:{}};
   if(M.tick===0){const k=E339.plano();S.car.mmN=k;if(M.est&&k!==M.est.k&&E339.kp(k)>=70){M.sur=k==="equil"?.5:1;M.log.unshift({m:0,c:"good",t:"Surpresa: eles se prepararam pra "+nm(M.est.k)+" e você veio "+(k==="equil"?"no ":"com ")+nm(k)})}
     else if(M.est&&k===M.est.k)M.log.unshift({m:0,c:"opp",t:"Eles estudaram seu time e vieram prontos pra "+nm(k)});
     if(M.al&&M.al.n&&lv())M.log.unshift({m:0,c:"opp",t:O.name+" entra ligado: ganhar de você virou o jogo do ano"})}
   const tc=M.tec||(M.tec=tecnico(O.name)),e={};tc.m.forEach(k=>{const f=MN[k][2](t,d,M.x9);if(!f)return;for(const s in f)e[s]=(e[s]||0)+f[s];if(!M.x9.v[k]){M.x9.v[k]=t;const nova=aprende(tc,k);M.log.unshift({m:M.min,c:"opp",t:"O técnico do "+O.name+" "+MN[k][3]+(nova?". Anotado: é mania dele":"")})}});M.x9.e=e}}catch(x){try{logE(x)}catch(y){}}
  const g0=q?q.gf:0,r=_st.apply(this,arguments);
  try{if(q&&q.gf>g0)q.x9.gol=q.tick;if(q&&q.done&&S.car&&S.car.mmN){(S.car.mm=S.car.mm||[]).push(S.car.mmN);S.car.mm=S.car.mm.slice(-CF.JAN);S.car.mmN=null}}catch(x){}return r}}
 {const _m=mult;mult=function(T,s){let v=_m.apply(this,arguments);try{if(real()&&s.pos!=="GOL"){const k=SECTOR[s.pos];
   if(T===M.opp){if(M.x9&&M.x9.e&&M.x9.e[k])v*=1+M.x9.e[k];if(M.sur&&M.tick<=CF.SURT)v*=1-CF.SUR*M.sur;if(M.al&&M.al.n&&lv())v*=1+CF.ALVO[M.al.n]*(lv()===2?1.25:1)}
   else if(T===S&&M.tcd&&M.tick<=M.tcd.u&&k!=="DEF")v*=1+M.tcd.b}}catch(e){}return v}}
 /* ---------- 5. torcida ---------- */
 const fa=()=>{try{return fanOf(S.car)}catch(e){return 50}},grande=()=>{try{if(prClas(S,M))return true}catch(e){}if(!M.league)return true;try{const T=standing(S.season),a=T.findIndex(x=>x.me),b=T.findIndex(x=>x.name===M.opp.name);return (S.car.played||0)>=8&&a<4&&b<4}catch(e){return false}};
 const forca=()=>(CF.TB+CF.TF*fa()/100)*(grande()?CF.TG:1),risco=()=>fa()>=45?0:Math.round((45-fa())*1.6+(M.gf<M.ga?15:0));
 E341.torcida=()=>({forca:forca(),risco:risco(),grande:grande()});
 const PZ=["p1","ht","p2","red"];
 function cartT(){if(!real()||M.home!==true||!PZ.includes(M.paused))return "";const x=M.tcd;if(x)return `<div class="shS e1T"><div class="shT"><b>Torcida</b><span>${x.b>0?(M.tick<x.u?"Você chamou e o estádio respondeu. Vale por 15 minutos.":"Você já chamou a torcida neste jogo."):"Você chamou e veio vaia. O time sentiu por 15 minutos."}</span></div></div>`;
  const f=fa(),r=risco();return `<div class="shS e1T"><div class="shT"><b>Torcida</b><span>Uma vez por jogo, só em casa.</span></div><button class="shG e1B" data-act="e1tor"><b>Chamar a torcida${grande()?' <i>jogo grande</i>':""}</b><small>${esc(fanTxt(f))}. Meio e ataque rendem ${String((forca()*100).toFixed(1)).replace(".",",")}% mais por 15 minutos.${r?` Risco de vaia: ${r}%.`:""}</small></button></div>`}
 {const _c=clubAct;clubAct=function(a){if(a==="e1tor"){if(real()&&M.home===true&&!M.tcd&&PZ.includes(M.paused)){const v=Math.random()*100<risco();M.tcd={b:v?-CF.VAIA:forca(),u:M.tick+CF.TT};M.log.unshift({m:M.min,c:v?"bad":"good",t:v?"Você chamou a torcida e veio vaia":"Você chamou a torcida e o estádio veio junto"});try{if(typeof beep==="function"&&!v)beep("gol")}catch(e){}render()}return true}return _c.apply(this,arguments)}}
 if(typeof shS134==="function"){const _s=shS134;shS134=function(){let h=_s.apply(this,arguments);try{h+=cartT()}catch(e){logE(e)}return h}}
 /* ---------- telas ---------- */
 function cartPre(){const L=[],t=M.tec||tecnico(M.opp.name),sb=sabidas(t);
  if(M.est)L.push(`<p class="e1L no"><b>Eles estudaram você.</b> Esperam ${esc(nm(M.est.k))}: foi o seu plano em ${M.est.n} dos últimos ${M.est.de} jogos. Se vier com outro plano que o time já treinou, pega eles de surpresa.</p>`);
  else{const h=habito();if(h)L.push(`<p class="e1L"><b>Cuidado com a repetição.</b> Você usou ${esc(nm(h.k))} em ${h.n} dos últimos ${h.de} jogos. Os rivais começam a vir prontos pra isso.</p>`)}
  if(M.al&&M.al.n&&lv())L.push(`<p class="e1L no"><b>Você é o alvo.</b> ${M.al.ps===1?"É o líder":"Vem de "+M.al.w+" vitórias seguidas"}${M.al.ps===1&&M.al.w>=3?" e vem de "+M.al.w+" vitórias seguidas":""}. Eles entram mais ligados.</p>`);
  L.push(`<p class="e1L">${sb.length?`<b>${t.n?"Manias de "+esc(t.n):"Manias dele"}</b>`:`<b>${t.n?esc(t.n):"Manias dele"}</b>: ainda não descobrimos nenhuma mania.`}</p>${sb.map(k=>`<p class="e1M"><b>${MN[k][0]}.</b> ${MN[k][1]}</p>`).join("")}${sb.length<2?`<p class="small muted">${sb.length?"Falta descobrir mais uma.":""} Você descobre jogando contra ele, ou com Olheiros nível ${sb.length?CF.O2:CF.O1}.</p>`:""}`);
  return `<div class="card e1P"><h3>O técnico deles</h3>${L.join("")}</div>`}
 if(V.pre){const _p=V.pre;V.pre=function(){let h=_p.apply(this,arguments);try{if(real()&&ptab==="adv"){const c=cartPre(),j=h.indexOf('<div class="card d3C">'),i=j>=0?j:h.lastIndexOf('<div class="dock">');h=i>=0?h.slice(0,i)+c+h.slice(i):h+c}}catch(e){logE(e)}return h}}
 if(V.match){const _v=V.match;V.match=function(){let h=_v.apply(this,arguments);try{if(real()&&PZ.includes(M.paused)&&tab==="aux"&&M.x9){const t=M.tec,d=M.ga-M.gf,L=t.m.filter(k=>MN[k][2](M.tick+1,d,M.x9)&&((S.car.mnk||{})[t.id]||[]).concat(sabidas(t)).includes(k));if(L.length)h=h.replace(/(<h3>O que o auxiliar está vendo<\/h3>)/,m=>m+L.map(k=>`<p class="e1L ok"><b>Brecha.</b> ${MN[k][4]}</p>`).join(""))}}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`.e1P p{margin:0 0 8px}.e1P p:last-child{margin:0}.e1L.no b{color:#FF8A7A}.e1L.ok b{color:#2EE6C4}.e1M{padding-left:12px;border-left:3px solid #F2C94C}.e1T{margin-top:10px}.e1B{width:100%;margin-top:8px}`;document.head.appendChild(st)}}catch(e){}
})();
