/* sketch 205 (16/dez): Lote 4, Carreira offline.
   1. Dificuldade do próximo jogo de 1 a 5 (força dos dois, mando, fase). Aparece no Início e no pré-jogo.
      A inteligência do rival é a mesma em qualquer nível: isto só lê o jogo, não mexe nele.
   2. Pré-jogo com relatório único (relatório do adversário + pré-jogo do FM): dificuldade, escalação provável deles,
      quem está fora, fase na tabela, conselho do auxiliar, treino da semana e o ajuste de lances.
   3. Toque no lance: Desligado / Só jogos grandes / Sempre (offline padrão "Só jogos grandes", online "Sempre").
      Até 3 lances por jogo; você escolhe como finalizar e o jogador certo pra escolha certa rende mais.
      Vantagem pequena e com teto: certo ×1,18, meio-termo ×1,05, errado ×0,93 só na próxima finalização sua.
   4. Termômetro da torcida: curva da temporada e um ponto por ano da carreira, com o clube de cada ano.
   5. Prêmios do mês: técnico do mês (mais pontos no mês) e craque do mês (mais gols no mês) da sua liga.
      Ganhar dá torcida (+2) e fica no histórico de prêmios (a reputação segue a conta do ano, sem bônus).
   6. Trocar de clube bem visível: vagas de técnico abertas aparecem no Início, com atalho.
   7. Desafio da semana: um save curto à parte (não mexe na carreira). Muda toda semana. */
var M205={};
(function(){
 const offCar=()=>typeof S!=="undefined"&&S&&S.car&&!S.car.ol;
 const sAvg=sl=>{const L=(sl||[]).filter(s=>s&&s.p);return L.length?L.reduce((a,s)=>a+ovrAt(s.p,s.pos),0)/L.length:70};
 const avail=p=>p&&!(p.unav>0)&&!(p.susp>0);
 /* escalação provável: sem lesionado nem suspenso; quem falta conta como desfalque */
 function oppStr(slots){const L=(slots||[]).filter(s=>s&&s.p),ok=L.filter(s=>avail(s.p));return {v:ok.length?ok.reduce((a,s)=>a+ovrAt(s.p,s.pos),0)/ok.length:70,out:L.length-ok.length}}
 const rowStr=r=>{try{if(r&&r.team&&r.team.slots)return oppStr(r.team.slots)}catch(e){}return {v:(r&&r.str)||70,out:0}};
 const ppg=r=>{const n=r?(r.w+r.d+r.l):0;return n?r.pts/n:1.35};
 const DL=["Muito fácil","Fácil","Equilibrado","Difícil","Muito difícil"];
 /* ---------- 1. dificuldade ---------- */
 function diffOf(S,oS,home,oRow){const T=S.season,me=T&&T.tab&&T.tab.find(r=>r.me);if(typeof oS==="number")oS={v:oS,out:0};
  let d=(oS.v-sAvg(S.slots))+(home===true?-2.5:home===false?2.5:0)-1.2*(oS.out||0);
  if(oRow&&me){const n=Math.min(me.w+me.d+me.l,oRow.w+oRow.d+oRow.l);d+=3*(ppg(oRow)-ppg(me))*n/(n+8)}
  const out=squad(S).filter(p=>p.unav>0&&S.slots.some(z=>z.p===p)).length;d+=out*1.2;
  const lv=d<=-6?1:d<=-2?2:d<2?3:d<6?4:5;return {lv,d,txt:DL[lv-1]}}
 function dots(lv){return `<span class="dfD" aria-label="Dificuldade ${lv} de 5">${[1,2,3,4,5].map(i=>`<i class="${i<=lv?"on l"+lv:""}"></i>`).join("")}</span>`}
 function nextH(S){const car=S.car,T=S.season;if(!T||!T.tab)return "";try{const e0=T.cal&&T.cal[T.step];if(e0&&e0.type!=="liga")return ""}catch(e){}/* sketch 216: o próximo jogo de verdade não é da liga (o card grande já mostra): nada de dois "próximos jogos" */let nx=null;try{nx=nextOf139(T,car.me)}catch(e){}if(!nx||!nx.o)return "";
  const D=diffOf(S,rowStr(nx.o),nx.home,nx.o);
  return `<div class="card dfC"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><div><small class="muted">Próximo jogo da liga</small><br><b>${esc(nx.o.name)}</b> <span class="small muted">${nx.home?"em casa":"fora"}</span></div><div style="text-align:right">${dots(D.lv)}<br><small>${D.txt}</small></div></div></div>`}
 M205.diffOf=diffOf;
 /* ---------- 3. toque no lance ---------- */
 const TQK="elastico-lances";
 const tqOl=()=>!!(S&&((S.car&&S.car.ol)||(S.mode==="duel"&&S.dlOpp)));/* 22/dez: o online tem o ajuste dele (liga ou desliga) */
 function tqMode(){let v=null;const ol=tqOl();try{const x=localStorage.getItem(ol?TQK+"-ol":TQK);if(x!=null)v=+x}catch(e){}if(v==null||!(v>=0&&v<=2))v=ol?2:1;return ol&&v===1?2:v}
 function tqSet(v){try{localStorage.setItem(tqOl()?TQK+"-ol":TQK,String(v))}catch(e){}}
 function bigM(M){try{if(typeof isBigM==="function"&&isBigM(M))return true}catch(e){}const l=(M&&M.label||"").toLowerCase();return /final|semi|clássico|decis/.test(l)||!!(M&&(M.big||M.ko))}
 function tqOn(S,M){if(!S||!M||M.done||S.mode==="duel"||!S.car)return false;const m=tqMode();return m===2||(m===1&&bigM(M))}
 const TQO=[["prim","Chutar de primeira","bom pra quem finaliza bem"],["col","Dominar e bater colocado","bom pra quem tem calma e técnica"],["toq","Tocar pra quem chega","bom quando o meio passa bem"]];
 function tqFit(S,sh){const a=sh.p.a||{},mids=S.slots.filter(s=>s.p&&(s.pos==="MEI"||s.pos==="VOL"));const pas=mids.length?mids.reduce((x,s)=>x+((s.p.a||{}).PAS||60),0)/mids.length:60;
  const sc={prim:(a.FIN||60)+((a.FIS||60)-60)*0.3,col:((a.FIN||60)+(a.PAS||60))/2+((sh.p.moral||0)*3),toq:pas};const ord=Object.keys(sc).sort((x,y)=>sc[y]-sc[x]);
  const f={};f[ord[0]]=1;f[ord[1]]=0.3;f[ord[2]]=-0.35;return f}
 /* quem recebe o lance é sorteado com os mesmos pesos do motor (scorer original): o lance não desvia chute pro melhor finalizador */
 function tqShooter(S){try{const R=["dentro","dentro","lado","contra","longa"],z=_sc(S,R[Math.floor(Math.random()*R.length)]);if(z&&z.p&&!z.out&&z.pos!=="GOL"&&!(z.p.unav>0))return z}catch(e){}return tqShooter0(S)}
 function tqShooter0(S){const L=S.slots.filter(s=>s.p&&!s.out&&s.pos!=="GOL"&&!(s.p.unav>0));L.sort((x,y)=>((y.pos==="ATA"||y.pos==="PON")?6:0)+((y.p.a||{}).FIN||0)-(((x.pos==="ATA"||x.pos==="PON")?6:0)+((x.p.a||{}).FIN||0)));return L[0]||null}
 const _st=stepTick;stepTick=function(Sx,Mx){const r=_st.apply(this,arguments);
  try{if(typeof M211==="undefined"&&typeof S!=="undefined"&&Sx===S&&typeof M!=="undefined"&&Mx===M&&tqOn(Sx,Mx)&&!Mx.paused&&Mx.tick>=2&&Mx.tick<=12&&(Mx.tqN||0)<3&&Mx.tick-(Mx.tqT||-9)>=3&&Math.random()<0.2){
     const fast=typeof spdNow==="function"&&spdNow()===2;if(Mx.tq||(fast&&!bigM(Mx))){}else{
    const sh=tqShooter(Sx);if(sh){Mx.tqP={pid:sh.p.id,nm:sh.p.short||sh.p.name,fit:tqFit(Sx,sh),t:Mx.tick};Mx.tqN=(Mx.tqN||0)+1;Mx.tqT=Mx.tick;Mx.paused="tq"}}}
   }catch(e){logE(e)}return r};
 /* o próximo chute do seu time é do jogador do lance (se ele estiver em campo) */
 const _sc=scorer;scorer=function(T,r){try{if(typeof M!=="undefined"&&M&&M.tq&&typeof S!=="undefined"&&T===S){const z=S.slots.find(s=>s.p&&s.p.id===M.tq.pid&&!s.out);if(z)return z}}catch(e){}return _sc.apply(this,arguments)};
 const _vs=vShot;vShot=function(p,r,m){let v=_vs.apply(this,arguments);try{if(typeof M!=="undefined"&&M&&M.tq&&r!=="penalti"&&typeof S!=="undefined"&&S&&S.slots&&S.slots.some(z=>z.p===p)&&(M.tq.pid==null||p.id===M.tq.pid)){
   const f=M.tq.f,k=f>=1?1.18:f>0?1.05:0.93;v*=k;M.tqR=(M.tqR||[]).concat([{k,m,nm:p.short||p.name}]);M.tq=null}}catch(e){}return v};
 /* lance que não saiu porque o jogo acabou: avisa no fim, sem bônus nem castigo */
 const _fin=finish;finish=function(Sx,Mx){try{if(Mx&&Mx.tq){Mx.log.unshift({m:90,t:"O lance escolhido não chegou a sair: o jogo acabou antes."});Mx.tqLost=(Mx.tqLost||0)+1;Mx.tq=null}}catch(e){}return _fin.apply(this,arguments)};
 function tqCardH(){if(!M||M.paused!=="tq"||!M.tqP||!!(globalThis.fxBusy237&&globalThis.fxBusy237()))return "";const P=M.tqP;
  return `<div class="card tqC"><p class="small muted" style="margin:0">Lance! ${M.min||P.t*5}', ${esc(P.nm)} recebe na frente da área</p><h3 style="margin:4px 0 8px">Como ele finaliza?</h3>
   <div class="tqO">${TQO.map(o=>`<button class="btn tqB" data-act="tqGo" data-v="${o[0]}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join("")}</div>
   <button class="chip" data-act="resume" style="margin-top:8px">Deixar no automático</button>
   <p class="small muted" style="margin:6px 0 0">Vale no próximo chute dele. A escolha certa ajuda um pouco; a errada atrapalha um pouco. Olhe quem está com a bola.</p></div>`}
 function tqSetH(){const m=tqMode(),L=tqOl()?[["0","Desligado"],["2","Ligado"]]:[["0","Desligado"],["1","Só jogos grandes"],["2","Sempre"]];
  return `<div class="row tqSet" style="gap:6px;flex-wrap:wrap;align-items:center"><small class="muted">${tqOl()?"Jogar os lances com o dedo:":"Lances no jogo:"}</small>${L.map(x=>`<button class="chip${+x[0]===m?" on":""}" data-act="tqMode" data-v="${x[0]}" aria-pressed="${+x[0]===m}">${x[1]}</button>`).join("")}</div>`}
 M205.tqMode=tqMode;M205.tqSetH=tqSetH;M205.tqFit=tqFit;
 if(typeof V!=="undefined"&&V.match){const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{const c=tqCardH();if(c){const i=h.indexOf('<div class="card');h=i>=0?h.slice(0,i)+c+h.slice(i):h+c}
   if(M&&M.tqR&&M.tqR.length){const x=M.tqR[M.tqR.length-1];if(!x.shown){x.shown=1}}}catch(e){logE(e)}return h}}
 /* ---------- 2. relatório único no pré-jogo ---------- */
 function posG(pos){return pos==="GOL"?0:(pos==="ZAG"||pos==="LAT")?1:(pos==="VOL"||pos==="MEI")?2:3}
 function lineup(O){const sl=(O.slots||[]).filter(s=>s&&s.p),G=[[],[],[],[]];sl.forEach(s=>G[posG(s.pos)].push(s.p.short||s.p.name));
  return ["Gol","Defesa","Meio","Ataque"].map((t,i)=>G[i].length?`<b>${t}:</b> ${G[i].map(esc).join(", ")}`:"").filter(Boolean).join(" · ")}
 function outOf(O){const L=[];try{const R=O.roster?[].concat(O.roster.slots||[],O.roster.bench||[]):[].concat(O.slots||[],O.bench||[]);R.forEach(x=>{const p=x&&x.p?x.p:x;if(p&&(p.unav>0||p.susp>0))L.push(p.short||p.name)})}catch(e){}return L}
 function advice(S,O){try{const us=prof(S),po=prof(O),P=[["a velocidade no ataque",us.atkVEL-po.zagVEL],["a bola aérea no ataque",us.atkAER-po.zagAER],["o meio-campo",us.MID-po.MID],["a saída de bola",us.build-po.fisAll]],N=[["a velocidade deles no ataque",po.atkVEL-us.zagVEL],["o jogo aéreo deles",po.atkAER-us.zagAER]];
   P.sort((a,b)=>b[1]-a[1]);N.sort((a,b)=>b[1]-a[1]);const s1=P[0][1]>2?"Explore "+P[0][0]+": é onde a gente é mais forte.":"Não tem um ponto onde a gente seja muito melhor; paciência pra criar.";
   const s2=N[0][1]>2?" Cuidado com "+N[0][0]+".":" Atrás, dá pra jogar tranquilo.";
   let s3="";try{if(typeof embTxt==="function"&&embTxt(O)){const t=embTxt(O).replace(/\.$/,"").replace(/^Momento normal: /,"");s3=" Momento deles: "+t.charAt(0).toLowerCase()+t.slice(1)+"."}}catch(e){}
   try{const ci=S.car&&typeof coachInfo==="function"?coachInfo(S.car,O.name):null,st=ci&&typeof window!=="undefined"&&typeof window.coachSty==="function"?window.coachSty(ci):null;
    if(ci&&ci.n&&st){const tip={ofensivo:"vai deixar espaço atrás: contra-ataque rende",equilibrado:"não dá brecha fácil: paciência",retranqueiro:"vai se fechar: bola parada e chute de fora ajudam","contra-ataque":"vai esperar você subir: cuidado com a perda de bola no meio"}[st[0]]||"";s3+=" O técnico deles, "+ci.n+", é "+st[0]+" ("+st[1]+")"+(tip?": "+tip:"")+"."}}catch(e){}
   return s1+s2+s3}catch(e){return ""}}
 function axName(S){try{const st=S.car&&S.car.stf;const a=st&&(st.aux||st.ax);if(a&&a.n)return a.n}catch(e){}return "Seu auxiliar"}
 function reportH(S,M){const O=M.opp;if(!O)return "";const T=S.season,row=T&&T.tab?T.tab.find(r=>r.name===O.name):null,st=T&&T.tab?standing(T):[],pos=row?st.findIndex(r=>r.name===O.name)+1:0;
  const D=diffOf(S,oppStr(O.slots),M.home,row),out=outOf(O);
  return `<div class="card rpC"><div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">Relatório do jogo</h3><div style="text-align:right">${dots(D.lv)}<br><small>${D.txt}</small></div></div>
   <p class="small" style="margin:8px 0 0">${M.home===true?"Em casa":M.home===false?"Fora de casa":"Campo neutro"}${pos?` · eles estão em ${pos}º com ${row.pts} pontos`:""}</p>
   <p class="small" style="margin:6px 0 0"><b>${esc(axName(S))}:</b> ${esc(advice(S,O))}</p>
   <details class="rp218"><summary class="small">Escalação provável${out.length?", "+out.length+(out.length>1?" desfalques":" desfalque"):""}${S.trn?" e treino":""}</summary>
   <p class="small" style="margin:6px 0 0"><b>Escalação provável deles</b> (${esc(O.form||"")}): ${lineup(O)||"sem informação"}</p>
   <p class="small" style="margin:6px 0 0"><b>Fora do jogo deles:</b> ${out.length?out.map(esc).join(", "):"ninguém"}</p>
   ${S.trn?`<p class="small" style="margin:6px 0 0"><b>Treino da semana:</b> ${esc(S.trn)}</p>`:""}</details>
   <div style="margin-top:8px">${tqSetH()}</div></div>`}
 if(typeof V!=="undefined"&&V.pre){const _vp=V.pre;V.pre=function(){let h=_vp.apply(this,arguments);try{if(typeof ptab!=="undefined"&&ptab==="adv"&&S&&S.car&&S.mode!=="duel"&&M&&M.opp){const c=reportH(S,M),i=h.indexOf('<div class="card');h=i>=0?h.slice(0,i)+c+h.slice(i):h+c}}catch(e){logE(e)}return h}}
 /* ---------- 4. termômetro da torcida ---------- */
 const _cr=carRec;carRec=function(S2,Mx){const r=_cr.apply(this,arguments);try{const car=S2.car;if(car&&!car.ol&&typeof fanG==="function"){if(car.fanRy!==car.year){car.fanR=[];car.fanRy=car.year}car.fanR.push(Math.round(fanG(car)));if(car.fanR.length>80)car.fanR=car.fanR.slice(-80)}
   if(car&&!car.ol)monthTick(S2)}catch(e){logE(e)}return r};
 function spark(L,w,h){if(!L||L.length<2)return "";const n=L.length,pts=L.map((v,i)=>`${Math.round(i*(w-4)/(n-1))+2},${Math.round(h-2-(v/100)*(h-4))}`).join(" ");
  return `<svg class="fanSp" viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="${w}" y1="${h/2}" y2="${h/2}" stroke="currentColor" stroke-opacity=".2" stroke-dasharray="3 3"/><polyline fill="none" stroke="#2EE6C4" stroke-width="2" points="${pts}"/></svg>`}
 function fanHistH(car){const R=car.fanRy===car.year?car.fanR||[]:[],Y=car.fanY||[];if(R.length<2&&!Y.length)return "";
  return `<div class="fanTm"><p class="small" style="margin:8px 0 2px"><b>Termômetro desta temporada</b></p>${R.length>=2?spark(R,300,46):`<p class="small muted" style="margin:0">A curva aparece depois de 2 jogos.</p>`}
   ${Y.length?`<p class="small" style="margin:8px 0 4px"><b>Ao longo da carreira</b></p><div class="fanYr">${Y.slice(-10).map(x=>`<span title="${esc(x.c)}"><b>${x.v}</b><small>Ano ${x.y} · ${esc(x.c)}</small></span>`).join("")}</div>`:""}</div>`}
 if(typeof fanCardH==="function"){const _fc=fanCardH;fanCardH=function(S2){let h=_fc.apply(this,arguments);try{const x=fanHistH(S2.car);if(x){const k=h.lastIndexOf("</div>");h=h.slice(0,k)+x+h.slice(k)}}catch(e){logE(e)}return h}}
 /* ---------- 5. prêmios do mês ---------- */
 function nextLgT(T){for(let s=T.step;s<T.cal.length;s++){const e=T.cal[s];if(e.type==="liga"&&e.t)return e.t}return null}
 function snap(S2){const T=S2.season,P={},G={};T.tab.forEach(r=>{P[r.name]=r.pts});try{squad(S2).forEach(p=>{G[p.id]=p.sg||0});T.tab.slice(1).forEach(r=>{const R=r.team&&r.team.roster;if(R)[].concat(R.slots||[],R.bench||[]).forEach(p=>{if(p&&p.id!=null)G[p.id]=p.sg||0})})}catch(e){}return {P,G}}
 const MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
 function award(S2,mo){const car=S2.car,T=S2.season,now=snap(S2),sn=mo.s||{P:{},G:{}};
  let best=null;T.tab.forEach(r=>{const d=r.pts-(sn.P[r.name]||0);if(!best||d>best.d||(d===best.d&&r.gf-r.ga>best.sg))best={n:r.name,me:!!r.me,d,sg:r.gf-r.ga}});
  if(!best||best.d<=0)return;
  let cn=null;if(best.me)cn="Você";else{try{const ci=coachInfo(car,best.n);cn=ci&&ci.n||null}catch(e){}if(!cn)try{cn=rvName({n:best.n,pl:"CR"},"tec",0)}catch(e){cn="o técnico"}}
  const all=[];try{squad(S2).forEach(p=>all.push({p,c:car.me,me:true}));T.tab.slice(1).forEach(r=>{const R=r.team&&r.team.roster;if(R)[].concat(R.slots||[],R.bench||[]).forEach(p=>{if(p)all.push({p,c:r.name})})})}catch(e){}
  let cr=null;all.forEach(x=>{const d=(x.p.sg||0)-(sn.G[x.p.id]||0);if(d>0&&(!cr||d>cr.d||(d===cr.d&&x.p.ovr>cr.p.ovr)))cr={p:x.p,c:x.c,me:!!x.me,d}});
  const mn=MES[mo.m%12],A={y:car.year,m:mn,tec:{n:cn,c:best.n,me:best.me,pts:best.d},cra:cr?{n:cr.p.name,c:cr.c,me:cr.me,g:cr.d}:null};
  car.awM=(car.awM||[]).concat([A]).slice(-24);
  const t="Prêmios de "+mn+": técnico do mês "+(best.me?"é você ("+esc(car.me)+")":cn+" ("+best.n+")")+", "+best.d+" pontos no mês"+(cr?"; craque do mês "+cr.p.name+" ("+cr.c+"), "+cr.d+(cr.d===1?" gol":" gols"):"")+".";
  try{bibNews(car,t)}catch(e){}car.note=(car.note?car.note+" ":"")+t;
  if(best.me){try{car.fan=clamp(fanG(car)+2,0,100);if(typeof fanLog==="function")fanLog(car,"Técnico do mês",2)}catch(e){}car.tdm=(car.tdm||0)+1}
  if(cr&&cr.me){try{cr.p.moral=Math.min(3,(cr.p.moral||0)+0.5)}catch(e){}}}
 function monthTick(S2){const car=S2.car,T=S2.season;if(!T||!T.cal)return;const t=nextLgT(T);if(t==null)return;const m=new Date(t).getMonth()+new Date(t).getFullYear()*12;
  if(!car.mo||car.mo.y!==car.year){car.mo={y:car.year,m,s:snap(S2)};return}
  if(m!==car.mo.m){award(S2,car.mo);car.mo={y:car.year,m,s:snap(S2)}}}
 const _ce=carEnd;carEnd=function(S2){const car=S2.car;try{if(car&&!car.ol){if(car.mo&&car.mo.y===car.year)award(S2,car.mo);car.mo=null;
   car.fanY=(car.fanY||[]).concat([{y:car.year,c:car.me,v:Math.round(typeof fanG==="function"?fanG(car):50)}]).slice(-30);
   if(car.ch)chEval(S2)}}catch(e){logE(e)}return _ce.apply(this,arguments)};
 const _cs=carSeason;carSeason=function(S2){const r=_cs.apply(this,arguments);try{const car=S2.car,T=S2.season;if(car&&!car.ol&&T&&T.cal){const t=nextLgT(T);if(t!=null){const d=new Date(t);const s0=snap(S2);Object.keys(s0.P).forEach(k=>{s0.P[k]=0});Object.keys(s0.G).forEach(k=>{s0.G[k]=0});car.mo={y:car.year,m:d.getMonth()+d.getFullYear()*12,s:s0}}}}catch(e){logE(e)}return r};
 M205.award=award;M205.monthTick=monthTick;
 function awH(car){const A=(car.awM||[]).filter(a=>a.y===car.year);if(!A.length)return "";
  return `<div class="card awC"><h3 style="margin:0 0 6px">Prêmios do mês</h3>${A.slice(-4).reverse().map(a=>`<p class="small" style="margin:4px 0"><b>${esc(a.m[0].toUpperCase()+a.m.slice(1))}:</b> técnico ${a.tec.me?"<b>você</b>":esc(a.tec.n)+" ("+esc(a.tec.c)+")"}${a.cra?` · craque ${a.cra.me?"<b>"+esc(a.cra.n)+"</b>":esc(a.cra.n)} (${esc(a.cra.c)}, ${a.cra.g} ${a.cra.g===1?"gol":"gols"})`:""}</p>`).join("")}${car.tdm?`<p class="small muted" style="margin:6px 0 0">Você já foi técnico do mês ${car.tdm} ${car.tdm===1?"vez":"vezes"}.</p>`:""}</div>`}
 /* ---------- 6. vagas visíveis + 7. desafio ---------- */
 function vacH(S2){try{const car=S2.car;if(!car||car.ol||typeof vacList!=="function")return "";const v=vacList(S2);if(!v.length)return "";
   return `<div class="card vcC"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><div><b>${v.length} ${v.length===1?"clube procura":"clubes procuram"} técnico</b><br><small class="muted">${v.slice(0,3).map(x=>esc(x.n)).join(", ")}${v.length>3?"…":""}</small></div><button class="chip" data-act="vcGo">Ver vagas</button></div></div>`}catch(e){return ""}}
 if(typeof V!=="undefined"&&V.hub){const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(offCar()&&S.season&&typeof htab!=="undefined"&&typeof nvTop128==="function"){
   if(htab==="jogo"){h=nvTop128(h,(S.car.ch?chCardH(S):"")+nextH(S)+vacH(S)+awH(S.car))}}}catch(e){logE(e)}return h}}
 /* desafio da semana: isolado da carreira (sem diretoria, vagas, convites nem demissão) */
 if(typeof vacList==="function"){const _vl=vacList;vacList=function(S2){try{if(S2&&S2.car&&S2.car.ch)return []}catch(e){}return _vl.apply(this,arguments)}}
 if(typeof jobOffs==="function"){const _jo=jobOffs;jobOffs=function(S2){try{if(S2&&S2.car&&S2.car.ch)return []}catch(e){}return _jo.apply(this,arguments)}}
 if(typeof fireNow==="function"){const _fn=fireNow;fireNow=function(S2){try{if(S2&&S2.car&&S2.car.ch){S2.car.fire=null;S2.car.ult=null;S2.car.hot=0;return}}catch(e){}return _fn.apply(this,arguments)}}
 const UPN3=()=>typeof UPN==="number"?UPN:3;
 const CH=[
  {id:"queda",t:"Fuja da queda",d:"Faltam 10 rodadas e o time é o mais fraco da 1ª divisão. Termine fora da zona de rebaixamento.",div:0,pick:"last",ok:(pos,n)=>pos<=n-UPN3()},
  {id:"acesso",t:"Acesso com o lanterna",d:"Faltam 10 rodadas com o time mais fraco da 2ª divisão. Termine entre os que sobem.",div:1,pick:"last",ok:pos=>pos<=UPN3()},
  {id:"semgasto",t:"Sem gastar nada",d:"Faltam 10 rodadas com um time do meio da 1ª divisão. Termine entre os 6 primeiros sem contratar ninguém.",div:0,pick:8,ok:(pos,n,car)=>pos<=6&&!(car.chBuy>0)},
  {id:"campeao",t:"Favorito tem que ganhar",d:"Faltam 10 rodadas com o 3º time mais forte da 1ª divisão. Seja campeão.",div:0,pick:3,ok:pos=>pos===1},
  {id:"fortaleza",t:"Fortaleza",d:"Faltam 10 rodadas com o 6º time mais forte da 1ª divisão. Não perca nenhum jogo em casa.",div:0,pick:6,ok:(pos,n,car)=>!(car.chHL>0)},
  {id:"terceira",t:"Subida da 3ª",d:"Faltam 10 rodadas com um time do meio da 3ª divisão. Termine entre os que sobem.",div:2,pick:10,ok:pos=>pos<=UPN3()}];
 /* semana que vira na segunda-feira: conta a partir de uma segunda fixa (1º/jan/2024 foi segunda) */
 function wkNo(){const d=new Date(),m0=new Date(2024,0,1);return Math.floor(Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-m0)/864e5)/7)}
 function chNow(){const w=wkNo();return Object.assign({wk:w},CH[w%CH.length])}
 M205.chNow=chNow;M205.CH=CH;
 let DESP=false;/* mantido por segurança: save() vai pro slot do desafio enquanto ele é criado */
 function chKey(){return SKM("des")}
 function chSave(){try{const X=S,t=Date.now(),str=svStr({S:X,uid:UID,t});mem.des=str;memI.des={t,lb:saveLabel({S:X})};try{SAVEIO.set(chKey(),str)}catch(e){}}catch(e){logE(e)}}
 const _sv=save;save=function(){try{if(typeof S!=="undefined"&&S&&!CS&&((S.car&&S.car.ch)||DESP)){chSave();return}}catch(e){}return _sv.apply(this,arguments)};
 const _cl=clearSave;clearSave=function(){try{if(S&&S.car&&S.car.ch){delete mem.des;delete memI.des;try{SAVEIO.del(chKey())}catch(e){}return}}catch(e){}return _cl.apply(this,arguments)};
 function chStart(){const c=chNow(),keep=JSON.stringify({mode:setup.mode,cpais:setup.cpais,cdiv:setup.cdiv,cclub:setup.cclub,len:setup.len,cdif:setup.cdif}),wk=setup.cworld;setup.mode="carr";setup.ins=Z();setup.cpais="BR";setup.cworld=(typeof MC343!=="undefined"&&MC343.puro?MC343.puro(mkWorld):mkWorld)("BR");carCols({world:setup.cworld});
  const L=setup.cworld[c.div].slice().sort((x,y)=>y.r-x.r),cl=c.pick==="last"?L[L.length-1]:L[Math.min(L.length-1,c.pick-1)];
  setup.cdiv=c.div;setup.cclub=cl.n;setup.len="curta";setup.cdif=1;DESP=true;
  let car=null;M205.chNew=true;try{car=carNew(setup.cworld,setup.cdiv,setup.cclub,"curta",1,"BR")}finally{M205.chNew=false;try{const W=setup.cworld;Object.assign(setup,JSON.parse(keep));setup.cworld=wk}catch(e){}}
  clearTimeout(timer);if(typeof CS!=="undefined")CS=null;M=null;S=newRun(setup.form||"4-4-2",Z(),"carr",car.pool);S.car=car;
  car.ch={id:c.id,wk:c.wk,t:c.t,d:c.d,st:"run"};car.chBuy=0;car.chHL=0;car.midJ={r:CHSKIP,last:10,goal:car.goal};chSave();go("draft")}
 const CHSKIP=20; /* reserva: o número certo sai do tamanho real da liga (midJ.last=10 no sketch 130), pra sempre sobrar 10 rodadas */
 /* depois das 20 rodadas simuladas: o alvo fica a 3-7 pontos (difícil, mas possível) */
 function chRef(c,st,n){const u=UPN3();if(c.id==="queda")return st[n-u-1];if(c.id==="acesso"||c.id==="terceira")return st[u-1];if(c.id==="campeao")return st[0];if(c.id==="semgasto")return st[5];return null}
 function chGap(S2){const car=S2.car,c=CH.find(x=>x.id===car.ch.id),T=S2.season,st=standing(T),me=st.find(r=>r.me),ref=chRef(c,st,st.length);if(!ref||!me||ref===me)return null;return ref.pts-me.pts}
 /* depois das 20 rodadas simuladas, o alvo fica a 3-7 pontos (difícil, mas possível). O ajuste troca resultados de verdade:
    uma derrota sua vira vitória e uma vitória de um rival acima de você vira derrota (os gols trocam junto), então a soma de
    vitórias e derrotas e o saldo da liga continuam batendo. */
 function chFit(S2){const c=CH.find(x=>x.id===S2.car.ch.id);if(c.id==="fortaleza")return true;const g=chGap(S2);return g!=null&&g>=3&&g<=7}
 function flip(win,los){if(!(los.l>0&&win.w>0))return false;los.l--;los.w++;los.pts+=3;win.w--;win.l++;win.pts-=3;los.gf++;win.ga++;if(los.ga>0&&win.gf>0){los.ga--;win.gf--}return true}
 function chTune(S2){const car=S2.car;const c=CH.find(x=>x.id===car.ch.id);if(c.id==="fortaleza")return;const want=3+Math.floor(Math.random()*5);
  for(let k=0;k<40;k++){let g=chGap(S2);const T=S2.season,st=standing(T),me=T.tab.find(r=>r.me),mi=st.findIndex(r=>r.me);
   if(g==null){/* você já é a linha do alvo: desce um pouco pra ter o que buscar */const nx=st[mi+1]||st[mi-1];if(!nx||!flip(me,nx))break;continue}
   if(g>=3&&g<=7&&k>0)break;if(g>=3&&g<=7&&k===0)break;
   if(g>7){const above=st.slice(0,mi).filter(r=>r.w>0);const x=above[Math.floor(Math.random()*above.length)];if(!x||!flip(x,me))break}
   else{const below=st.slice(mi+1).filter(r=>r.l>0);const x=below[Math.floor(Math.random()*below.length)];if(!x||!flip(me,x))break}}}
 M205.chFit=chFit;M205.chTune=chTune;M205.chGap=chGap;
 {const _cs2=carSeason;carSeason=function(S2){const r=_cs2.apply(this,arguments);try{if(S2&&S2.car&&S2.car.ch&&!S2.car.ch.tuned&&S2.season){chTune(S2);S2.car.ch.tuned=1;S2.car.ch.gap=CH.find(x=>x.id===S2.car.ch.id).id==="fortaleza"?null:chGap(S2);chMeta(S2)}}catch(e){logE(e)}return r}}
 /* 24/dez (Silvinho): no desafio só existe uma meta, a do desafio. A manchete, o resumo e o bônus do patrocinador falam dela */
 function chMeta(S2){const car=S2.car,T=S2.season,st=standing(T),pos=st.findIndex(r=>r.me)+1,n=st.length,u=UPN3(),id=car.ch.id,m={queda:n-u,acesso:u,terceira:u,semgasto:6,campeao:1}[id];if(m)car.goal=m;
  const o=car.ch.d.replace(/^Faltam 10 rodadas[^.]*\. */,"");car.ch.o=o;
  T.last=["Desafio da semana: "+car.ch.t+". Você assumiu o "+car.me+" em "+pos+"º, com "+T.tab.find(r=>r.me).pts+" pontos. "+o];
  try{bibNews(car,"Novo técnico no "+car.me+" aceita o desafio: "+car.ch.t)}catch(e){logE(e)}}
 function chEval(S2){const car=S2.car,T=S2.season,st=standing(T),pos=st.findIndex(r=>r.me)+1,c=CH.find(x=>x.id===car.ch.id);if(!c||car.ch.st!=="run")return;
  const ok=!!c.ok(pos,T.tab.length,car);car.ch.st=ok?"ok":"no";car.ch.pos=pos;
  try{const P=lsGet("elastico-desafios",{});P[car.ch.wk+":"+c.id]={ok,pos,t:Date.now()};lsSet("elastico-desafios",P)}catch(e){}
  const mo353=ok&&globalThis.R353&&R353.desafio?R353.desafio(car.ch.wk):0;car.ch.mo=mo353;
  const t=ok?"Desafio cumprido: "+c.t+"! Terminou em "+pos+"º."+(mo353?" +"+mo353+" moedas.":""):"Desafio não cumprido: "+c.t+". Terminou em "+pos+"º.";try{bibNews(car,t)}catch(e){}car.note=(car.note?car.note+" ":"")+t}
 function chCardH(S2){const ch=S2.car.ch;return `<div class="card chC"><small class="muted">Desafio da semana</small><h3 style="margin:2px 0 4px">${esc(ch.t)}</h3><p class="small" style="margin:0">${esc(DICA.rod(ch.d,S2))}</p>${ch.st==="run"&&S2.season?(()=>{const g=chGap(S2);return g==null?"":`<p class="small" style="margin:6px 0 0"><b>${g>0?"Você está a "+g+(g===1?" ponto":" pontos")+" do alvo.":g===0?"Você está empatado com o alvo.":"Você está "+(-g)+(g===-1?" ponto":" pontos")+" à frente do alvo."}</b></p>`})():""}${ch.st!=="run"?`<p class="small planst" style="margin:6px 0 0">${ch.st==="ok"?"Cumprido!":"Não cumprido."} Terminou em ${ch.pos}º.</p>`:""}<p class="small muted" style="margin:6px 0 0">É um save à parte: a sua carreira continua guardada.</p></div>`}
 const _cb=carBuy;carBuy=function(S2,src,id){const n0=S2&&S2.car?squad(S2).length:0,r=_cb.apply(this,arguments);try{if(S2.car&&S2.car.ch&&squad(S2).length>n0)S2.car.chBuy=(S2.car.chBuy||0)+1}catch(e){}return r};
 const _cr2=carRec;carRec=function(S2,Mx){try{const car=S2.car;if(car&&car.ch&&Mx&&Mx.league&&Mx.home===true&&Mx.gf<Mx.ga)car.chHL=(car.chHL||0)+1}catch(e){}return _cr2.apply(this,arguments)};
 function chHomeH(){const c=chNow(),sv=loadSave("des"),cur=sv&&sv.S&&sv.S.car&&sv.S.car.ch,same=cur&&cur.wk===c.wk&&cur.id===c.id;
  let done=null;try{done=lsGet("elastico-desafios",{})[c.wk+":"+c.id]}catch(e){}
  return `<div class="card chHome"><small class="muted">Desafio da semana · muda toda segunda</small><h3 style="margin:2px 0 4px">${esc(c.t)}</h3><p class="small" style="margin:0 0 8px">${esc(same&&cur.st==="run"?DICA.rod(c.d,sv.S):c.d)}</p>
   ${done?`<p class="small planst" style="margin:0 0 6px">${done.ok?"Você cumpriu este desafio (terminou em "+done.pos+"º).":"Você tentou e terminou em "+done.pos+"º. Dá pra tentar de novo."}</p>`:""}
   <div class="row" style="gap:6px;flex-wrap:wrap">${same&&cur.st==="run"?`<button class="btn" data-act="resumeSave" data-v="des">Continuar o desafio</button>`:""}<button class="${same&&cur.st==="run"?"chip":"btn"}" data-act="chGo">${same?"Começar de novo":"Aceitar o desafio"}</button></div>
   <p class="small muted" style="margin:6px 0 0">As 10 últimas rodadas de uma temporada, em save separado. Não mexe na sua carreira.${globalThis.R353&&R353.desafioOk?R353.desafioOk(c.wk)?" As 15 moedas desta semana já são suas.":" Cumpriu pela primeira vez na semana: 15 moedas.":""}</p></div>`}
 /* fim do desafio: tela de resultado, o save do desafio fecha */
 if(typeof V!=="undefined"&&V.cfim){const _vf=V.cfim;V.cfim=function(){try{const ch=S&&S.car&&S.car.ch;if(ch&&ch.st!=="run"){
   return `<div class="top"><h2>Desafio da semana</h2></div><div class="card main chEnd"><h3 style="margin:0 0 6px">${ch.st==="ok"?"Desafio cumprido!":"Não foi desta vez"}</h3><p style="margin:0 0 6px"><b>${esc(ch.t)}</b>: ${esc(ch.d.replace(/^Faltam 10 rodadas/,"Eram 10 rodadas"))}</p><p class="small" style="margin:0">Você terminou em ${ch.pos}º.${ch.mo?` <b>+${ch.mo} moedas</b> pela primeira vez na semana.`:""}</p></div>
    <div class="dock"><button class="btn" data-act="chGo">Tentar de novo</button><button class="btn ghost" data-act="chEnd">Voltar ao início</button></div>`}}catch(e){logE(e)}return _vf.apply(this,arguments)}}
 if(typeof V!=="undefined"&&V.home){const _vh=V.home;V.home=function(){let h=_vh.apply(this,arguments);try{const c=chHomeH(),k=h.indexOf('<div class="modes');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}catch(e){logE(e)}return h}}
 /* ---------- ações ---------- */
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="tqMode"){tqSet(+v);render();return true}
  if(a==="tqGo"&&M&&M.tqP){const f=M.tqP.fit[v];M.tq={k:v,f:f==null?0:f,t:M.tick,pid:M.tqP.pid};M.tqP=null;M.paused=null;M.alert=null;render();if(typeof loop==="function")loop();return true}
  if(a==="resume"&&M&&M.paused==="tq")M.tqP=null;
  if(a==="vcGo"){htab="car";render();return true}
  if(a==="chGo"){chStart();return true}
  if(a==="chEnd"){try{if(S&&S.car&&S.car.ch){delete mem.des;delete memI.des;try{SAVEIO.del(chKey())}catch(e){}}}catch(e){}S=null;M=null;go("home");return true}
  return _ca.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.createElement){const st=document.createElement("style");st.textContent=
  ".dfD{display:inline-flex;gap:3px}.dfD i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.18);display:inline-block}.dfD i.on.l1,.dfD i.on.l2{background:#5CC77A}.dfD i.on.l3{background:#2EE6C4}.dfD i.on.l4,.dfD i.on.l5{background:#E5573F}"+
  ".tqC{border:2px solid #2EE6C4}.tqO{display:flex;flex-direction:column;gap:6px}.tqB{text-align:left;display:flex;flex-direction:column;gap:2px}.tqB small{opacity:.75;font-weight:400}"+
  ".fanSp{display:block;color:inherit}.fanYr{display:flex;gap:6px;overflow-x:auto}.fanYr span{flex:none;min-width:74px;padding:6px 8px;border-radius:10px;background:rgba(255,255,255,.05);display:flex;flex-direction:column}.fanYr small{opacity:.7;font-size:11px}";
  document.head.appendChild(st)}}catch(e){}
})();
