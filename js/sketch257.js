/* sketch 257 (22/dez, Marcel: "quais são os rankings? temos de bronze a platina? temos que organizar melhor isso" e
   "sim, no supabase, pra todo mundo que logar com o e-mail, participando com o nome do clube online").
   1. Faixas: 6 metais (Bronze, Prata, Ouro, Platina, Diamante com III, II e I; Lenda única), com emblema. O rival cresce
      devagar por metal e a vitória vale mais na tabela quanto mais alto o metal.
   2. Três rankings, um em cada aba: Semana (segunda a domingo), Hoje e Faixas (o mês).
   3. Tabela de verdade: cada dia vai pro Supabase (server/supabase/ranking.sql) com o nome do clube. Bot só completa até 16.
   4. Prêmios: semana e dia por posição, mês pela melhor faixa. No mês novo todo mundo desce um metal.
   Sem conta ou sem internet: o jogo segue, a tabela mostra só você e os bots, e a semana espera a conexão pra premiar. */
var M257={};
(function(){
 if(typeof M256==="undefined"||!M256.CF||typeof rkLoad!=="function")return;
 const MET=["Bronze","Prata","Ouro","Platina","Diamante","Lenda"],GR=[["#E3A873","#8A5226"],["#E8EEF3","#8796A3"],["#FFE08A","#C08A16"],["#B9F3EC","#3E9C95"],["#C9E4FF","#4C7FE0"],["#FF9DE2","#7A35E8"]];
 const CF={MINJ:5,VAGAS:16,DELTA:[0,1,2,3,4,6],
  /* até a posição, moedas, pacotes, item exclusivo */
  SEM:[[1,300,["cra","tit"],"mold-camp"],[2,200,["cra"]],[3,150,["cra"]],[10,100,["tit"]],[25,60,["base"]],[1e9,30,[]]],
  DIA:[50,30,20],
  MES:[[50,[]],[100,["base"]],[200,["tit"]],[300,["cra"]],[450,["cra","tit"]],[700,["cra","cra"],"kit-lenda"]]};
 M257.CF=CF;
 const met=f=>Math.min(5,Math.floor((f||0)/3));M257.met=met;M257.delta=f=>CF.DELTA[met(f)];
 const PN=k=>M256.CF.PK[k].n;
 const pkTx=L=>{const c={};L.forEach(k=>c[k]=(c[k]||0)+1);return Object.keys(c).map(k=>c[k]>1?c[k]+" Pacotes "+PN(k).replace("Pacote ",""):PN(k))};
 const IT={"mold-camp":"moldura Campeão da semana","kit-lenda":"camisa Lenda"};
 const premTx=P=>{const L=pkTx(P[1]||[]).concat(P[0]+" moedas",P[2]?[IT[P[2]]]:[]);return L.length>1?L.slice(0,-1).join(", ")+" e "+L[L.length-1]:L[0]};
 const semP=pos=>{const x=CF.SEM.find(x=>pos<=x[0]);return [x[1],x[2],x[3]]};
 try{LJC.push({id:"mold-camp",k:"mold",n:"Campeão da semana",ev:1,rk:1},{id:"kit-lenda",k:"kit",n:"Lenda do ranking",c:["#12091F","#C77DFF"],ev:1,rk:1})}catch(e){logE(e)}
 function paga(P,why){ljAdd(P[0],why);(P[1]||[]).forEach(k=>M256.fila(k,why));if(P[2]){const L=ljLoad();L.own=L.own||[];if(!L.own.includes(P[2])){L.own.push(P[2]);ljSave()}}}
 /* ---------- dias e semanas (horário de Brasília, segunda a domingo) ---------- */
 const DAY=864e5,wIni=w=>new Date((4+7*w)*DAY).toISOString().slice(0,10),wFim=w=>new Date((10+7*w)*DAY).toISOString().slice(0,10),add=(d,n)=>new Date(Date.parse(d+"T12:00:00Z")+n*DAY).toISOString().slice(0,10);
 M257.wIni=wIni;M257.wFim=wFim;
 /* save antigo: 11 faixas viram 16, e os pontos da semana entram no dia de hoje */
 {const _l=rkLoad;rkLoad=function(){const o=_l.apply(this,arguments);if(o.fv!==2){const mp=f=>f===10?12:f;o.f=mp(o.f||0);if(o.cb!=null)o.cb=mp(o.cb);o.fv=2}
   if(!o.dias){o.dias={};if(o.pts>0&&o.wk===rkWeek()){const n=o.day&&o.day.k===rkDay()?Math.min(RKDIA,o.day.n):0;o.dias[rkDay()]={p:o.pts,j:n,v:Math.min(n,Math.floor(o.pts/3)),gf:0,ga:0}}}
   if(o.dl==null)o.dl=add(rkDay(),-1);
   if((o.ab||0)>(o.abV||0)){const d=dia(o);d.p=Math.max(0,d.p-3*(o.ab-(o.abV||0)));o.abV=o.ab}return o}}
 function dia(o,k){k=k||rkDay();return o.dias[k]=o.dias[k]||{p:0,j:0,v:0,gf:0,ga:0}}
 /* dia antigo não guardava empate: no Bronze o que sobra dos 3 por vitória é empate */
 const emp=d=>d.e!=null?d.e:Math.max(0,Math.min(d.j-d.v,d.p-3*d.v));
 const soma=(o,de,ate)=>Object.keys(o.dias||{}).filter(k=>k>=de&&k<=ate).reduce((a,k)=>{const d=o.dias[k];a.p+=d.p;a.j+=d.j;a.v+=d.v;a.e+=emp(d);a.gf+=d.gf;a.sg+=d.gf-d.ga;return a},{p:0,j:0,v:0,e:0,gf:0,sg:0});
 M257.soma=soma;
 /* ---------- servidor ---------- */
 const srv=()=>typeof window!=="undefined"&&window.KZ&&window.KZ.logado&&typeof window.KZ.rpc==="function";
 let NOME="";const nome=()=>{try{const g=M206.olGet();if(g)NOME=g.S.car.me}catch(e){}return NOME};
 const J=()=>window.KZ.jogo||"prancheta";
 async function envia(){if(!srv())return false;const n=nome();if(!n)return false;const o=rkLoad(),h=rkDay(),y=add(h,-1),L=[h].concat(o.dias[y]&&o.dias[y].j?[y]:[]);
  try{await window.KZ.rpc("kz_rank_envia",{p_jogo:J(),p_clube:lp(n).slice(0,30),p_faixa:o.f||0,p_dias:L.map(k=>Object.assign({d:k},o.dias[k]?Object.assign({},o.dias[k],{e:emp(o.dias[k])}):{p:0,j:0,v:0,e:0,gf:0,ga:0}))});return true}catch(e){return false}}
 M257.envia=envia;
 const CA={};let ERR=false;
 async function puxa(de,ate,max){const k=de+"|"+ate,c=CA[k];if(c&&Date.now()-c.t<(max==null?6e4:max))return c.rows;let r;try{r=await window.KZ.rpc("kz_rank_tabela2",{p_jogo:J(),p_de:de,p_ate:ate});if(!Array.isArray(r))throw 0}catch(e){r=await window.KZ.rpc("kz_rank_tabela",{p_jogo:J(),p_de:de,p_ate:ate})}if(!Array.isArray(r))throw new Error("sem tabela");CA[k]={t:Date.now(),rows:r};return r}
 /* ---------- bots: jogam como gente (a maioria pouco) e são os mesmos pra todo mundo ---------- */
 const BC=RKCLB.concat(["União da Colina","Vila Esperança FC","Esporte Clube Aurora","Atlético Mirante","Portão Velho FC"]);
 function bot(i,de,ate){const t=RKTEC[i],hoje=rkDay(),R={c:BC[i],f:0,p:0,j:0,v:0,e:0,gf:0,sg:0,bot:1};for(let d=de;d<=ate&&d<=hoje;d=add(d,1)){const w=Math.floor((Date.parse(d)/DAY-4)/7),h=hsh(t+"|s|"+w),x=hsh(d+"|"+t),s=((h>>>3)%100)/100,at=.35+((h>>>11)%100)/100*.55;R.f=Math.round(s*7);if((x%100)/100>=at)continue;
   let n=2+((x>>>7)%9);if(d===hoje){const hr=new Date(Date.now()-3*36e5).getUTCHours();n=Math.floor(n*Math.max(0,Math.min(1,(hr-7)/15)))}
   for(let g=0;g<n;g++){const q=hsh(d+"|"+t+"|g"+g),y=q%1000,win=y<180+s*420,emp=!win&&y<430+s*330,b=(q>>>12)%100,ga=(q>>>19)%100,perde=emp?0:ga<55?0:ga<88?1:2;let gf;if(emp){const k=b<35?0:b<82?1:2;R.e++;R.gf+=k;R.p++}else{const dif=b<52?1:b<82?2:3;if(win){R.v++;R.gf+=perde+dif;R.sg+=dif;R.p+=3+met(R.f)}else{R.gf+=perde;R.sg-=dif}}R.j++}}
  return R}
 /* tabela completa: gente do servidor, você (sempre com o número mais novo do aparelho) e bots até 16 */
 const lp=n=>typeof M259!=="undefined"&&M259.limpo?M259.limpo(n):n;
 function monta(o,de,ate,rows){const m=soma(o,de,ate),eu=(rows||[]).find(r=>r.eu),L=(rows||[]).filter(r=>!r.eu).map(r=>({c:lp(r.clube),f:r.faixa,p:+r.pts,j:+r.jogos,v:+r.v,e:r.e==null?null:+r.e,gf:r.gf==null?null:+r.gf,sg:+r.sg}));
  const use=eu&&+eu.jogos>m.j?{p:+eu.pts,j:+eu.jogos,v:+eu.v,e:eu.e==null?null:+eu.e,gf:eu.gf==null?null:+eu.gf,sg:+eu.sg}:m;L.push(Object.assign({c:nome()||"Seu time",f:o.f||0,me:1},use));
  for(let i=0;L.length<CF.VAGAS&&i<15;i++)L.push(bot(i,de,ate));
  return L.sort((a,b)=>b.p-a.p||b.v-a.v||b.sg-a.sg||(b.me?1:0)-(a.me?1:0)||(a.c<b.c?-1:1))}
 M257.monta=monta;
 rkTabela=function(o){const w=+rkWeek(),de=wIni(w),ate=wFim(w),c=CA[de+"|"+ate];return monta(o,de,ate,c&&c.rows).map(x=>({n:x.c,c:"",p:x.p,me:x.me}))};
 /* ---------- fechar a semana e o dia ---------- */
 {const _rc=rkCiclo;rkCiclo=function(o){if(o.wk!==rkWeek()){const w=+o.wk,m=soma(o,wIni(w),wFim(w));if(m.j>=CF.MINJ)o.fs={w,j:m.j};}
   const r=_rc.apply(this,arguments);if(r){o.ciclo="Semana nova: a tabela da semana começou do zero.";return o.ciclo}return r}}
 function daSem(o,rows){const w=o.fs.w,T=monta(o,wIni(w),wFim(w),rows),pos=T.findIndex(x=>x.me)+1,P=semP(pos);paga(P,"Ranking da semana, "+pos+"º lugar");if(pos===1)o.camp=(o.camp||0)+1;o.prz={k:"sem",pos,n:T.length,P};delete o.fs}
 function daDia(o,d,rows){const T=monta(o,d,d,rows),pos=T.findIndex(x=>x.me)+1;o.dl=d;if(pos<=3){const v=CF.DIA[pos-1];ljAdd(v,"Ranking do dia, "+pos+"º lugar");o.pzd={pos,v,d}}}
 let BUSY=false;
 function fecha(){if(BUSY)return;const o=rkLoad(),h=rkDay(),d=Object.keys(o.dias).filter(k=>k<h&&k>o.dl&&o.dias[k].j>=CF.MINJ).sort().pop();if(!o.fs&&!d)return;
  if(!(typeof window!=="undefined"&&window.KZ&&window.KZ.on)){if(d)daDia(o,d,null);if(o.fs)daSem(o,null);limpa(o);rkSave(o);return}
  if(!srv())return;BUSY=true;(async()=>{try{await envia();const rs=o.fs?await puxa(wIni(o.fs.w),wFim(o.fs.w),0):null,rd=d?await puxa(d,d,0):null;const q=rkLoad();if(rd&&q.dl<d)daDia(q,d,rd);if(rs&&q.fs)daSem(q,rs);limpa(q);rkSave(q);if(scr==="rank")render()}catch(e){ERR=true}finally{BUSY=false}})()}
 function limpa(o){const lim=add(rkDay(),-21);Object.keys(o.dias).forEach(k=>{if(k<lim)delete o.dias[k]})}
 M257.fecha=fecha;
 /* ---------- o mês: prêmio pela melhor faixa e todo mundo desce um metal ---------- */
 M257.mes=(o,c)=>{const m=met(Math.max(o.cb||0,o.f||0)),P=CF.MES[m],old=RKF[o.f||0];paga(P,"Melhor faixa do mês, "+MET[m]);o.cyc=c;o.f=Math.max(0,(o.f||0)-3);o.cb=o.f;o.ser={n:0,p:0,h:(o.ser&&o.ser.h)||[]};o.pzm={m,P,f:o.f,old};return "Mês fechado no "+MET[m]+": "+premTx(P)+"."};
 M257.mesTx=o=>premTx(CF.MES[met(Math.max(o.cb||0,o.f||0))]);
 /* ---------- fim de jogo: vitória vale mais no metal alto (só na tabela, a série continua 3 e 1) ---------- */
 {const _de=dlEnd;dlEnd=function(){const op=typeof S!=="undefined"&&S&&S.dlOpp;let c=null;try{if(op&&op.rk&&M){const o=rkLoad();rkDia(o);c={ok:o.day.n<RKDIA,p:o.pts,f:o.f||0,gf:M.gf,ga:M.ga,w:o.wk,win:M.win===true||!!(M.pens&&M.win)}}}catch(e){logE(e)}
  const r=_de.apply(this,arguments);try{if(c&&c.ok){const o=rkLoad(),win=c.win,dp=o.wk===c.w?Math.max(0,o.pts-c.p):win?3:0,bn=win&&dp>0?met(c.f):0,d=dia(o),e1=emp(d);d.p+=dp+bn;d.j=Math.min(RKDIA,d.j+1);if(win)d.v++;d.e=e1+(!win&&c.gf===c.ga?1:0);d.gf+=c.gf;d.ga+=c.ga;o.pts+=bn;rkSave(o);
    if(bn&&typeof rkq!=="undefined")rkq.msg=(rkq.msg||"").replace(/\+(\d+) pontos?\./,(x,a)=>"+"+(+a+bn)+" pontos na tabela (a vitória vale mais no "+MET[met(c.f)]+").");
    const w=+rkWeek();delete CA[wIni(w)+"|"+wFim(w)];delete CA[rkDay()+"|"+rkDay()];envia().then(()=>atualiza());if(typeof scr!=="undefined"&&scr==="rank")render()}}catch(e){logE(e)}return r}}
 /* ---------- telas ---------- */
 let TAB="sem",LOAD=false;
 function atualiza(){if(!srv()||LOAD)return;const w=+rkWeek(),A=[[wIni(w),wFim(w)],[rkDay(),rkDay()]];if(A.every(([a,b])=>CA[a+"|"+b]&&Date.now()-CA[a+"|"+b].t<6e4))return;LOAD=true;
  Promise.all(A.map(([a,b])=>puxa(a,b))).then(()=>{ERR=false}).catch(()=>{ERR=true}).finally(()=>{LOAD=false;if(typeof scr!=="undefined"&&scr==="rank")render()})}
 /* emblemas em 3D (img/rank/0 a 5), feitos por nós; a divisão vai numa plaquinha */
 const NUM=["III","II","I"];
 function emb(f,px,sem){const m=met(f);return `<span class="emb257" style="--e:${px}px"><img src="img/rank/${m}.webp" width="${px}" height="${px}" alt="" decoding="sync">${m===5||sem?"":`<i>${NUM[(f||0)%3]}</i>`}</span>`}
 M257.emb=emb;
 const sgT=v=>(v>0?"+":"")+v,lin2=x=>x.j?`${pl(x.j,"jogo","jogos")} · ${x.e==null?x.v+"V":`${x.v}V ${x.e}E ${Math.max(0,x.j-x.v-x.e)}D`}${x.gf==null?"":" · "+pl(x.gf,"gol","gols")}`:"ainda não jogou";
 const linha=(x,i)=>`<li class="${x.me?"me":""}${i<3?" t"+(i+1):""}"><em>${i+1}</em>${emb(x.f,34)}<div><b><q>${esc(x.c)}</q>${x.bot?'<small>bot</small>':x.me?"<small>você</small>":""}</b><span>${lin2(x)}</span></div><u>${x.j?sgT(x.sg):"0"}</u><i>${x.p}</i></li>`;
 function tabH(T){const k=T.findIndex(x=>x.me);let h=T.slice(0,10).map(linha).join("");if(k>=10){const a=Math.max(10,k-1),b=Math.min(T.length,k+2);h+=(a>10?'<li class="gap">···</li>':"")+T.slice(a,b).map((x,i)=>linha(x,a+i)).join("")}return `<ol class="t257"><li class="cb"><em></em><div></div><u>Saldo</u><i>Pts</i></li>${h}</ol>`}
 const gente=T=>T.filter(x=>!x.bot).length;
 function semH(o){const w=+rkWeek(),de=wIni(w),ate=wFim(w),c=CA[de+"|"+ate],T=monta(o,de,ate,c&&c.rows),pos=T.findIndex(x=>x.me)+1,me=T[pos-1],el=(Date.now()-3*36e5-4*DAY)/DAY%7,dd=Math.ceil(7-el),P=semP(pos),ok=me.j>=CF.MINJ;
  const nm=["1º","2º","3º","4º a 10º","11º a 25º","26º em diante"];
  return `<div class="hd257"><b>${pos}º de ${T.length}</b><span>${dd<=1?"fecha hoje à meia-noite":"fecha domingo, em "+dd+" dias"}</span></div>${tabH(T)}${nota(T)}
   <h4>Prêmios da semana</h4><ul class="p257">${CF.SEM.map((x,i)=>`<li class="${ok&&x[1]===P[0]?"on":""}"><b>${nm[i]}</b><span>${cap(premTx([x[1],x[2],x[3]]))}</span></li>`).join("")}</ul><p class="small muted">${ok?"A linha marcada é a sua, se fechasse agora.":"Jogue pelo menos "+CF.MINJ+" partidas na semana pra ganhar ("+me.j+" de "+CF.MINJ+")."}</p>`}
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 function nota(T){if(!srv())return `<p class="small muted">Entre com o seu e-mail pra aparecer na tabela de todo mundo.</p>`;if(ERR)return `<p class="small muted">Sem conexão com a tabela agora. Os seus pontos estão guardados e entram quando a internet voltar.</p>`;const g=gente(T);return `<p class="small muted">${g===1?"Por enquanto só você de verdade na tabela.":g+" técnicos de verdade na tabela."}${g<CF.VAGAS?" Os bots só completam as "+CF.VAGAS+" vagas e saem quando chega gente.":""}</p>`}
 function hojeH(o){const d=rkDay(),c=CA[d+"|"+d],T=monta(o,d,d,c&&c.rows),pos=T.findIndex(x=>x.me)+1,me=T[pos-1];
  return `<div class="hd257"><b>${pos}º de ${T.length}</b><span>fecha à meia-noite</span></div>${tabH(T)}${nota(T)}<h4>Prêmios do dia</h4><ul class="p257">${CF.DIA.map((v,i)=>`<li class="${me.j>=CF.MINJ&&pos===i+1?"on":""}"><b>${i+1}º</b><span>${v} moedas</span></li>`).join("")}</ul><p class="small muted">Contam as ${RKDIA} primeiras partidas do dia. Precisa de ${CF.MINJ} pra valer (você tem ${me.j}). Contra o mesmo técnico no mesmo dia, a segunda vitória vale 1 ponto a menos e a terceira, 2.</p>`}
 function faixH(o){const m=met(o.f),bm=met(Math.max(o.cb||0,o.f||0)),c=M206.cyc();
  return `<div class="hd257"><b>${esc(RKF[o.f||0])}</b><span>o mês fecha em ${pl(c.left+1,"dia","dias")}</span></div><p class="small">A cada ${M206.SER.SERN} jogos fecha uma série: ${M206.SER.SERUP} pontos ou mais sobe, de ${M206.SER.SERST} a ${M206.SER.SERUP-1} fica, menos cai.</p>
   <ul class="f257">${MET.map((n,i)=>`<li class="${i===m?"on":""}">${emb(i*3,58,true)}<div><b>${n}${i===5?"":" III, II e I"}</b><small>Vitória vale ${3+i} na tabela${CF.DELTA[i]?" · rival +"+CF.DELTA[i]:" · rival do seu nível"}</small>${i===m&&i<5?`<span class="dv257">${NUM.map((q,k)=>`<i class="${k===(o.f||0)%3?"on":k<(o.f||0)%3?"ok":""}">${q}</i>`).join("")}</span>`:""}<small class="pr257">${cap(premTx(CF.MES[i]))}${i===bm?" · garantido este mês":""}</small></div></li>`).reverse().join("")}</ul>
   <p class="small muted">O prêmio sai no fim do mês, pela melhor faixa que você alcançou. No mês novo todo mundo desce um metal e sobe de novo.</p>`}
 function avisos(o){let h="";if(o.prz&&!o.prz.ok)h+=`<div class="card main fx256"><small class="muted">Semana fechada</small><h3>${o.prz.pos===1?"Campeão da semana!":o.prz.pos+"º lugar na semana"}</h3><p class="small" style="margin:0 0 8px">Você ganhou ${esc(premTx(o.prz.P||[o.prz.mo||0,[]]))}.</p><button class="chip on" data-act="rk257ok" data-v="prz">${(o.prz.P&&o.prz.P[1].length)?"Abrir os pacotes":"Entendi"}</button></div>`;
  if(o.pzm&&!o.pzm.ok)h+=`<div class="card main fx256"><small class="muted">Mês fechado</small><h3>Melhor faixa: ${MET[o.pzm.m]}</h3><p class="small" style="margin:0 0 8px">Você ganhou ${esc(premTx(o.pzm.P))}. O mês novo começa no ${esc(RKF[o.pzm.f])}.</p><button class="chip on" data-act="rk257ok" data-v="pzm">${o.pzm.P[1].length?"Abrir os pacotes":"Entendi"}</button></div>`;
  if(o.pzd&&!o.pzd.ok)h+=`<div class="card fx256"><div class="row" style="justify-content:space-between;align-items:center;gap:10px"><div><b>${o.pzd.pos}º no ranking do dia</b><br><small class="muted">+${o.pzd.v} moedas</small></div><button class="chip" data-act="rk257ok" data-v="pzd">Entendi</button></div></div>`;
  if(o.fs)h+=`<div class="card"><p class="small" style="margin:0">A semana fechou. Conferindo a sua posição na tabela${ERR?": sem conexão agora, o prêmio sai quando a internet voltar":"..."}</p></div>`;return h}
 function heroi(o){const s=o.ser||{n:0,p:0},Q=M206.SER,w=+rkWeek(),c=CA[wIni(w)+"|"+wFim(w)],T=monta(o,wIni(w),wFim(w),c&&c.rows),pos=T.findIndex(x=>x.me)+1;rkDia(o);
  return `<div class="card main h257 m${met(o.f)}"><div class="hr257">${emb(o.f,104)}<div><small class="muted">Sua faixa</small><h3>${esc(RKF[o.f||0])}</h3><small>Série: ${s.n} de ${Q.SERN} jogos, ${s.p} pontos</small><div class="b257"><i style="width:${Math.min(100,s.p/Q.SERUP*100)}%"></i></div><small class="muted">${o.f>=RKF.length-1?"Você está no topo.":s.p>=Q.SERUP?"Já garantiu a subida pra "+esc(RKF[o.f+1])+".":"Faltam "+(Q.SERUP-s.p)+" pra subir pra "+esc(RKF[(o.f||0)+1])+"."}</small></div></div>
   <div class="k257"><div><b>${pos}º</b><small>na semana</small></div><div><b>${T[pos-1].p}</b><small>pontos</small></div><div><b>${Math.min(o.day.n,RKDIA)} de ${RKDIA}</b><small>jogos valendo hoje</small></div></div></div>`}
 if(V.rank){const _vr=V.rank;V.rank=function(){try{const o0=rkLoad(),m0=rkCiclo(o0);if(m0)rkSave(o0);fecha();entra();atualiza()}catch(e){logE(e)}let h=_vr.apply(this,arguments);try{const o=rkLoad(),me=rkMe(o);if(!me||me.err)return h;const cut=M208.cutAt;
   let i=h.indexOf('<div class="card"><div class="row" style="gap:12px;align-items:center">');if(i>=0){const h2=cut(h,i);h=h2.slice(0,i)+avisos(o)+heroi(o)+h2.slice(i)}
   i=h.indexOf('<div class="card"><p style="margin:0"><b>Novo ciclo.</b>');if(i>=0)h=cut(h,i);
   i=h.indexOf('<div class="card"><h3>Ranking da faixa');if(i>=0)h=cut(h,i);
   const t=`<div class="card rk257"><div class="tb257" role="tablist">${[["sem","Semana"],["hoje","Hoje"],["faixa","Faixas"]].map(([k,n])=>`<button role="tab" data-act="rk257t" data-v="${k}" aria-selected="${TAB===k}">${n}</button>`).join("")}</div>${TAB==="sem"?semH(o):TAB==="hoje"?hojeH(o):faixH(o)}</div>`;
   i=h.indexOf('<div class="card ptC">');if(i<0)i=h.indexOf('<div class="card"><h3>Últimos jogos</h3>');h=i>=0?h.slice(0,i)+t+h.slice(i):h+t;
   if(o.camp)h=h.replace(/(<div class="card"><h3>)([^<]*)(<\/h3>)(?=[\s\S]{0,400}data-act="rk(?:Go|AI)")/,`$1$2 <small class="sel256">★ ${o.camp}x campeão da semana</small>$3`)}catch(e){logE(e)}return h}}
 const _ca=clubAct;clubAct=function(a,v,b){if(a==="rk257t"){TAB=v;render();return true}
  if(a==="rk257ok"){const o=rkLoad(),x=o[v];let pk=false;if(x){pk=!!(x.P&&x.P[1]&&x.P[1].length);x.ok=1;rkSave(o)}if(pk)return clubAct("pk256","",{dataset:{}});render();return true}
  return _ca.apply(this,arguments)};
 /* ao abrir o jogo: quem tem conta e clube já entra na tabela do dia, mesmo com zero ponto */
 /* a conta carrega depois do jogo: tenta até entrar, e de novo quando a pessoa volta pro jogo */
 let EV=0;function entra(){if(!srv()||!nome()||Date.now()-EV<3e5)return false;EV=Date.now();envia().then(ok=>{if(!ok){EV=0;return}const w=+rkWeek();delete CA[wIni(w)+"|"+wFim(w)];delete CA[rkDay()+"|"+rkDay()];if(typeof scr!=="undefined"&&scr==="rank")atualiza()});return true}
 M257.entra=entra;
 if(typeof window!=="undefined"&&window.setInterval&&typeof document!=="undefined"&&document.addEventListener&&document.body!==undefined){let k=0;const t=window.setInterval(()=>{if(entra()||++k>40)window.clearInterval(t)},3e3);document.addEventListener("visibilitychange",()=>{if(!document.hidden)entra()})}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`
 .fig.cz-mold-camp,.swM.cz-mold-camp{box-shadow:0 0 0 2px #0B0E13,0 0 0 5px #F2C14E,0 0 18px 6px rgba(242,193,78,.55)}
 #app .h257{overflow:hidden}#app .h257.m0{background:linear-gradient(150deg,rgba(227,168,115,.22),transparent 60%),#141B24!important}#app .h257.m1{background:linear-gradient(150deg,rgba(232,238,243,.18),transparent 60%),#141B24!important}#app .h257.m2{background:linear-gradient(150deg,rgba(255,224,138,.22),transparent 60%),#141B24!important}#app .h257.m3{background:linear-gradient(150deg,rgba(130,235,225,.22),transparent 60%),#141B24!important}#app .h257.m4{background:linear-gradient(150deg,rgba(110,160,255,.28),transparent 60%),#141B24!important}#app .h257.m5{background:linear-gradient(150deg,rgba(199,90,255,.32),transparent 60%),#141B24!important}
 #app .hr257{display:flex;gap:14px;align-items:center}#app .hr257>div{flex:1;min-width:0}#app .hr257 h3{margin:0 0 4px;font-size:1.5rem}#app .hr257 small{display:block}
 #app .b257{height:8px;border-radius:6px;background:rgba(255,255,255,.12);margin:6px 0;overflow:hidden}#app .b257 i{display:block;height:100%;border-radius:6px;background:#2EE6C4}
 #app .k257{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}#app .k257>div{background:rgba(255,255,255,.05);border-radius:12px;padding:8px 6px;text-align:center}#app .k257 b{display:block;font-size:1.1rem}#app .k257 small{opacity:.7;font-size:.72rem}
 #app .tb257{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:14px;background:#0B0E13;margin-bottom:12px}#app .tb257 button{font:inherit;font-weight:700;padding:10px 4px;border:0;border-radius:10px;background:transparent;color:#C3CCD5}#app .tb257 button[aria-selected=true]{background:#2EE6C4;color:#0B0E13}
 #app .hd257{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px}#app .hd257 b{font-size:1.15rem}#app .hd257 span{font-size:.82rem;opacity:.7}
 #app .t257{list-style:none;margin:0 -6px 10px;padding:0}#app .t257 li{display:flex;align-items:center;gap:8px;padding:8px 8px;font-size:.95rem;border-radius:0}#app .t257 li+li{border-top:1px solid rgba(255,255,255,.06)}#app .t257 .cb{padding:0 8px 4px;font-size:.72rem;opacity:.6;border:0}#app .t257 .cb+li{border-top:0}
 #app .t257 em{font-style:normal;width:20px;flex:none;text-align:center;opacity:.7;font-weight:800}#app .t257 li>div{flex:1;min-width:0}#app .t257 b{display:flex;align-items:baseline;line-height:1.25}#app .t257 q{quotes:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#app .t257 q::before,#app .t257 q::after{content:none}#app .t257 b small{flex:none}#app .t257 b small{font-weight:500;opacity:.55;margin-left:6px;font-size:.72rem}#app .t257 span:not(.emb257){display:block;opacity:.7;font-size:.76rem;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app .t257 u{text-decoration:none;flex:none;min-width:32px;text-align:right;opacity:.75;font-size:.85rem}#app .t257 li>i{font-style:normal;flex:none;font-weight:800;min-width:30px;text-align:right;font-size:1.05rem}#app .t257 .cb u,#app .t257 .cb i{font-size:.72rem;font-weight:500;opacity:1}
 #app .t257 .t1 em{color:#F2C14E;opacity:1}#app .t257 .t2 em{color:#DDE5EC;opacity:1}#app .t257 .t3 em{color:#E3A873;opacity:1}#app .t257 .me{background:rgba(46,230,196,.14);box-shadow:inset 0 0 0 1px rgba(46,230,196,.5);border-radius:12px}#app .t257 .me+li{border-top-color:transparent}#app .t257 .gap{justify-content:center;opacity:.4;padding:0}
 #app .emb257{position:relative;flex:none;display:inline-block;width:var(--e);height:var(--e)}#app .emb257 img{display:block;width:100%;height:100%;object-fit:contain}#app .emb257 i{position:absolute;left:50%;bottom:calc(var(--e)*-.04);transform:translateX(-50%);font-style:normal;font-weight:800;font-size:max(8px,calc(var(--e)*.15));line-height:1;padding:.22em .5em;border-radius:.45em;background:#0B0E13;color:#E9EEF3;box-shadow:0 0 0 1px rgba(255,255,255,.22);letter-spacing:.04em;min-width:0}
 #app .dv257{display:flex;gap:4px;margin:6px 0 4px}#app .dv257 i{font-style:normal;font-size:.72rem;font-weight:800;padding:3px 9px;border-radius:7px;background:rgba(255,255,255,.08);color:#9AA7B3}#app .f257 .dv257 .ok{background:rgba(46,230,196,.22);color:#9CF3E2}#app .f257 .dv257 .on{background:#2EE6C4;color:#0B0E13;box-shadow:none}
 #app .rk257 h4{margin:14px 0 6px;font-size:.95rem}#app .p257{list-style:none;margin:0;padding:0}#app .p257 li{display:flex;gap:10px;padding:7px 10px;border-radius:10px;font-size:.88rem;line-height:1.3}#app .p257 b{flex:none;width:88px}#app .p257 li:first-child b{color:#F2C14E}#app .p257 .on{background:rgba(46,230,196,.14);box-shadow:inset 0 0 0 1px rgba(46,230,196,.5)}
 #app .f257{list-style:none;margin:8px 0;padding:0}#app .f257 li{display:flex;gap:12px;align-items:center;padding:9px 10px;border-radius:12px}#app .f257 .on{background:rgba(46,230,196,.12);box-shadow:inset 0 0 0 1px rgba(46,230,196,.5)}#app .f257 b,#app .f257 small{display:block}#app .f257 small{opacity:.7;font-size:.8rem;line-height:1.3}#app .f257 .pr257{color:#F2C14E;opacity:1}`;document.head.appendChild(s)}}catch(e){}
})();
