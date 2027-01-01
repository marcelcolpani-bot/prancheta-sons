/* 353 (Silvinho pediu, Marcel aprovou em 01/01/2027): as recompensas duram o período inteiro.
   - Patrocínio (354: valendo já, os pontos de quem jogava foram convertidos sem mudar o nível): 220 pontos por nível, 20 por partida e +5 na vitória, simulada vale metade;
     as 5 primeiras do dia valem cheio, da 6ª à 40ª um quinto, depois nada. 
   - Depois do nível 30, já: a Prorrogação (1º tempo, 2º tempo e cinco pênaltis que a pessoa bate) e os acréscimos sem fim.
   - Evento da semana em três marcas. Evento do mês em três marcas e Copa do Elenco semanal (sketch206).
   - Desafio da semana da Carreira paga 15 moedas na primeira vez.
   Ninguém perde o que já ganhou: nada aqui tira nível, prêmio ou item. */
var R353={};
(function(){
 if(typeof ljLoad!=="function"||typeof psSt!=="function"||typeof LJOK==="undefined")return;
 const C=R353.CF={NOVA:2,XP:220,PART:20,VIT:5,SIM:.5,CHEIAS:5,RESTO:.2,TETO:40,
  EXXP:110,SEMINI:"2026-12-28",SEMMO:[10,15,25],MARCAS:[3,8,15],MPOR:{goleada:[2,5,9],diario:[2,4,7]},DIA:3,CHMO:15,GOL:4,DEF:2,REP:5};
 const nT=id=>{const m=/^P(\d+)$/.exec(id||"");return m?+m[1]:0},nova=R353.nova=id=>nT(id||psId())>=C.NOVA;
 const meio=v=>Math.round(v*2)/2;
 /* ---------- itens que só saem na Prorrogação ---------- */
 [["com-taca","Chuva de taças",2,["#F2B92E","#FFE58A","#FFFFFF"],"CHOVE TAÇA!"],["com-disco","Disco voador",3,["#7CF5C0","#9FB0BE","#F2D21F"],"LEVARAM O JUIZ!"],["com-pipa","Pipas no céu",2,["#E5484D","#F2C230","#2F80ED"],"PIPA NO ALTO!"],["com-caram","Caramelo em campo",3,["#D9964A","#F0C187","#2EE6C4"],"INVADIU O CARAMELO!"]]
  .forEach(([id,n,r,c,txt])=>{if(!LJC.some(x=>x.id===id))LJC.push({id,k:"com",n,r,c,txt,pass:1,pror:1,arte:"img/festa/"+id.slice(4)+".webp"})});
 {const _i=itImg;itImg=function(it,g){return it&&it.arte?`<span class="itI itI-${g||"sm"} itWide" style="background-image:url(${it.arte});background-size:cover;background-position:50% 50%"></span>`:_i.apply(this,arguments)}}
 /* 354: as quatro valem já: nível 35, nível 40 e as duas lendárias depois da 5ª cobrança */
 const TEMPO=["com-taca","com-pipa"],FIM=["com-disco","com-caram"];
 /* ---------- pontos ---------- */
 R353.pontos=(k,w,sim)=>{let v=C.PART+(w?C.VIT:0);if(sim)v*=C.SIM;if(k>C.CHEIAS)v*=C.RESTO;return k>C.TETO?0:meio(v)};
 R353.partida=(M2,w)=>{const L=ljLoad(),d=ljDay();if(!L.psD||L.psD.d!==d)L.psD={d,n:0};L.psD.n++;return psXp(10+(w?10:0),R353.pontos(L.psD.n,w,!!(M2&&M2.j3)))};
 R353.xpDe=(id,P)=>nT(id)>2||nT(id)===2&&(!P||P.r)?C.XP:60;
 const MAX=()=>PSN*PSXP;
 psXp=function(n,x){const P=psSt(),a=psNivel(),e=exN(P);if(x==null)x=n;if(P.xp<MAX()){P.xp+=nova(P.id)?x:n;if(nova(P.id)&&P.xp>MAX()){P.px=(P.px||0)+P.xp-MAX();P.xp=MAX()}}else P.px=(P.px||0)+x;
  const acr=Math.max(0,Math.floor((P.px||0)/C.EXXP)-EXT.length),L=ljLoad();if(acr>(L.psRec||0))L.psRec=acr;ljSave();const b=psNivel(),f=exN(P);
  return b>a?"Patrocínio da temporada: nível "+b+(b>=PSN?"! Agora começa a Prorrogação.":"!"):f>e?(f>35-PSN+5?"Pênaltis liberados no Patrocínio: vá bater a sua cobrança "+(f-10)+".":"Prorrogação do Patrocínio: nível "+(PSN+f)+"!"):""};
 /* ---------- Prorrogação: 31 a 35 é o 1º tempo, 36 a 40 o 2º, 41 a 45 os pênaltis ---------- */
 const EXT=R353.EXT=Array.from({length:15},(_,i)=>i===4?{x:0}:i===9?{x:1}:i>9?{pen:i-9}:{mo:3});/* o segundo exclusivo vem depois da 5ª cobrança */
 const exN=R353.n=P=>P.xp>=PSN*R353.xpDe(P.id,P)?Math.min(EXT.length,Math.floor((P.px||0)/C.EXXP)):0;
 const da=(id,why,mudo)=>{const L=ljLoad();if(ljOwn(id)){ljAdd(C.REP,why+", festa repetida");return C.REP+" moedas (você já tinha "+ljItem(id).n+")"}L.own.push(id);ljSave();return ljItem(id).n};
 let MSG="",ULT=null;
 /* pega um prêmio; na cobrança, z é o canto (0, 1, 2) */
 R353.pega=(P,i,z)=>{P.x=P.x||[];P.k=P.k||{};const R=EXT[i];if(!R||i>=exN(P)||P.x.includes(i))return "";const w="prorrogação, nível "+(PSN+1+i);
  if(R.pen){const go=z==null?0:Math.random()<2/3?1:0,gk=z==null?1:go?[0,1,2].filter(c=>c!==z)[Math.random()<.5?0:1]:z;P.x.push(i);P.k[i]=go;const mo=go?C.GOL:C.DEF;ljAdd(mo,"prorrogação, pênalti "+R.pen);ULT={i,z,gk,go};
   let t=(go?"GOOOL! ":"O goleiro pegou. ")+"+"+mo+" moedas.";if([10,11,12,13,14].every(k=>P.x.includes(k))){const g=Object.values(P.k).filter(Boolean).length;t+=" Série fechada: "+g+" de 5. Prêmio final: "+FIM.map(id=>da(id,"prorrogação, prêmio final")).join(" e ")+"."}ljSave();return t}
  P.x.push(i);if(R.mo){ljAdd(R.mo,w);return "+"+R.mo+" moedas."}const t=da(TEMPO[R.x],w);ljSave();return t+" é seu."};
 const pend=P=>{const n=exN(P);let k=0;for(let i=0;i<n;i++)if(!(P.x||[]).includes(i))k++;return k};
 {const _p=psPend168;psPend168=function(){let n=_p.apply(this,arguments);try{n+=pend(psSt())}catch(e){logE(e)}return n}}
 /* virou a temporada: o que foi alcançado e não foi pego entra sozinho; cobrança não batida paga o valor da defesa */
 {const _a=LJOK.acerta;LJOK.acerta=P=>{let r=_a(P);try{if(P&&P.px){const L=ljLoad(),m0=L.mo,o0=L.own.length,n=exN(P);for(let i=0;i<n;i++)R353.pega(P,i);ULT=null;const mo=L.mo-m0,it=L.own.length-o0;if(mo||it)r={mo:(r?r.mo:0)+mo,it:(r?r.it:0)+it}}}catch(e){logE(e)}return r}}
 /* ---------- tela ---------- */
 const num=v=>String(Math.floor(v));
 R353.regra=()=>nova()?`partida ${C.PART}, vitória +${C.VIT}`:"partida 10, vitória +10";
 R353.heroH=(P,nv)=>{if(nv<PSN)return null;const n=exN(P),px=P.px||0,r=px%C.EXXP;
  return n<EXT.length?{t:`Nível ${PSN+n}`,b:r/C.EXXP*100,s:`Prorrogação: ${num(r)} de ${C.EXXP} pontos pro nível ${PSN+n+1}`}:{t:"Completo",b:r/C.EXXP*100,s:`Acréscimos: +${Math.floor(px/C.EXXP)-EXT.length} min · seu recorde: ${ljLoad().psRec||0}`}};
 const gol=(i,P)=>{const k=ULT&&ULT.i===i&&ULT.z!=null?ULT:null;return `<div class="r3G${k?k.go?" go":" df":""}"${k?` style="--z:${k.z-1};--g:${k.gk-1}"`:""}><i class="r3K"></i><i class="r3B"></i>${k?`<b class="r3T">${k.go?"GOL!":"DEFENDEU!"}</b>`:""}</div>`};
 R353.extraH=()=>{const P=psSt(),nv=psNivel(),n=exN(P),ab=nv>=PSN,x=P.x||[],K=P.k||{},px=P.px||0,fim=FIM.map(ljItem);
  const cel=(R,i)=>{const ok=ab&&i<n,got=x.includes(i),it=R.x!=null?ljItem(TEMPO[R.x]):null;return `<div class="ps4Col${ok?" ok":""}${ab&&i===n?" cur":""}"><span class="ps4N">${PSN+1+i}</span><div class="ps4C fr${ok?" ok":""}${got?" got":""}"${it?` data-act="ljVer" data-v="${it.id}"`:""}>${it?itImg(it):`<span class="ps4Mo">${cn173(R.mo)}</span>`}${it?"<small>festa nova</small>":""}${got?'<span class="ps4St ok">Pego</span>':ok?`<button class="ps4Get" data-act="r3Pega" data-v="${i}">Pegar</button>`:""}</div></div>`};
  const prox=[10,11,12,13,14].find(i=>!x.includes(i)),pode=ab&&prox!=null&&prox<n,mos=ULT&&ULT.i>=10?ULT.i:prox;
  const acr=Math.floor(px/C.EXXP)-EXT.length;
  return `<div class="card r3" id="r3X"><div class="row r3Hd"><div><span class="lsK">${ab?"Liberada":"Abre no nível "+PSN}</span><h3>Prorrogação</h3></div><span class="r3Lv">${ab?PSN+n:"31"} <small>a ${PSN+EXT.length}</small></span></div>
   <p class="small" style="margin:0 0 10px">${ab?`A cada ${C.EXXP} pontos, um nível a mais.`:`Chegou ao ${PSN}? O jogo continua: dois tempos de prêmios e cinco pênaltis pra você bater.`} Grátis pra todos.</p>
   <b class="r3S">1º tempo</b><div class="ps4Tr r3Tr">${EXT.slice(0,5).map((R,i)=>cel(R,i)).join("")}</div><b class="r3S">2º tempo</b><div class="ps4Tr r3Tr">${EXT.slice(5,10).map((R,i)=>cel(R,i+5)).join("")}</div>
   <b class="r3S">Pênaltis</b><div class="r3P"><div class="r3D">${[10,11,12,13,14].map(i=>`<i class="${K[i]===1?"g":K[i]===0?"d":""}">${K[i]===1?"●":K[i]===0?"✕":i-9}</i>`).join("")}</div>${gol(mos,P)}
   ${MSG?`<p class="small planst" style="margin:8px 0 0">${esc(MSG)}</p>`:""}
   ${pode?`<p class="small" style="margin:8px 0 6px"><b>Cobrança ${prox-9}.</b> Escolha o canto. Gol vale ${C.GOL} moedas, defesa vale ${C.DEF}.</p><div class="r3Z">${["Esquerda","Meio","Direita"].map((t,z)=>`<button class="btn" data-act="r3Pen" data-v="${prox}:${z}">${t}</button>`).join("")}</div>`:prox!=null?`<p class="small muted" style="margin:8px 0 0">${ab&&n>=10?`Próxima cobrança no nível ${PSN+1+prox}.`:`As cobranças abrem do nível 41 ao 45, uma por nível.`}</p>`:`<p class="small muted" style="margin:8px 0 0">Série completa: ${Object.values(K).filter(Boolean).length} de 5.</p>`}
   ${fim.map((b,i)=>`<button class="r3F${ljOwn(b.id)?" got":""}" data-act="ljVer" data-v="${b.id}">${itImg(b)}<span><small>${i?"E junto com ele":"Prêmio depois da 5ª cobrança"}</small><b>${esc(b.n)}</b></span><em>›</em></button>`).join("")}</div>
   <p class="small muted" style="margin:10px 0 0">${acr>=0&&ab&&n>=EXT.length?`<b>Acréscimos: +${acr} min.</b> Não dá mais prêmio, é pelo recorde. O seu é ${ljLoad().psRec||0}.`:"Depois do 45 vêm os acréscimos: 1 minuto a cada 110 pontos, sem fim, só pelo recorde."}</p></div>`};
 {const _v=V.passe;V.passe=function(){let h=_v.apply(this,arguments);try{const P=psSt(),nv=psNivel(),k=R353.heroH(P,nv);
   if(k&&pend(P)){const s=(P.x||[]),so=[0,1,2,3,4,5,6,7,8,9].every(i=>i>=exN(P)||s.includes(i))&&psPend168()===pend(P);if(so)h=h.replace(/<button class="btn ps4All" data-act="psTudo">[^<]*<\/button>/,'<button class="btn ps4All" data-act="r3Vai">Bater o pênalti</button>')}
   if(k)h=h.replace(/<div class="ps4Lv">[\s\S]*?<\/div><div class="ps4Bar">[\s\S]*?<\/div><small>[\s\S]*?<\/small>/,`<div class="ps4Lv"><b>${PSN+exN(P)}</b><span>de ${PSN+EXT.length}</span></div><div class="ps4Bar"><i style="width:${k.b}%"></i></div><small>${k.s}</small>`);
   else h=h.replace("partida 10, vitória +10",R353.regra());
   const av=nova()?`<p class="small muted r3A">As ${C.CHEIAS} primeiras partidas do dia valem cheio. Depois valem um quinto, até a ${C.TETO}ª. Simulada vale metade.</p>`:"";
   const m=h.search(/<div class="lsPrem ps4Sell">|<details class="card psWhere">/);if(m>=0)h=h.slice(0,m)+av+R353.extraH()+h.slice(m);
   if(nova())h=h.replace('<li><b>Vale só esta temporada,</b>','<li><b>Quanto precisa jogar:</b> o nível 30 pede jogo quase todo dia até a última semana. Uns 20 jogos por dia levam até perto do 23. Você só recebe os itens dos níveis que alcançar.</li><li><b>Vale só esta temporada,</b>')}catch(e){logE(e)}return h}}
 if(typeof ab168H==="function"){const _a=ab168H;ab168H=function(){let h=_a.apply(this,arguments);try{const P=psSt(),k=R353.heroH(P,psNivel());if(k)h=h.replace(new RegExp(`<b>Nível ${PSN} de ${PSN}</b>`),`<b>${k.t} de ${PSN+EXT.length}</b>`).replace("Jogue pra subir: 10 por partida, +10 na vitória",k.s);else if(nova())h=h.replace("10 por partida, +10 na vitória",`${C.PART} por partida, +${C.VIT} na vitória`)}catch(e){logE(e)}return h}}
 {const _c=clubAct;clubAct=function(a,v,b){
  if(a==="r3Vai"){try{document.querySelector(".r3P").scrollIntoView({block:"center",behavior:rmOn()?"auto":"smooth"})}catch(e){}return true}
  if(a==="r3Pega"){MSG="";ULT=null;const P=psSt();lj.msg=R353.pega(P,+v);if(EXT[+v]&&EXT[+v].x!=null&&!/já tinha/.test(lj.msg))lj.ps168=TEMPO[EXT[+v].x];else lj.ps168=null;if(typeof sfxOk==="function")sfxOk();render();return true}
  if(a==="r3Pen"){const[i,z]=String(v).split(":").map(Number),P=psSt();lj.msg="";MSG=R353.pega(P,i,z);try{if(ULT&&ULT.go&&typeof sfxGoal==="function")sfxGoal(true,{});else if(typeof sfxUuuh==="function")sfxUuuh(true)}catch(e){}render();
   try{if(ULT&&ULT.go&&globalThis.FESTA&&[10,11,12,13,14].every(k=>P.x.includes(k)))setTimeout(()=>{if(scr==="passe")FESTA.solta(ljItem(FIM[1]))},900)}catch(e){logE(e)}return true}
  if(a==="psTudo"){const P=psSt(),m0=ljLoad().mo,n=Math.min(10,exN(P));const r=_c.apply(this,arguments);const m1=ljLoad().mo;let it="",q=0;for(let i=0;i<n;i++)if(!(P.x||[]).includes(i)){const t=R353.pega(P,i);q++;if(EXT[i].x!=null)it+=(it?" ":"")+t.replace(" é seu.","")+"|"}const g=ljLoad().mo-m1;if(q){lj.msg=(m1===m0&&/Pegou \./.test(lj.msg||"")?"":(lj.msg||"")+" ")+`Prorrogação: ${[g?"+"+g+" moedas":""].concat(it.split("|").map(x=>x.trim())).filter(Boolean).join(", ")}.`}if(pend(P)&&exN(P)>10)lj.msg=(lj.msg||"").replace("Pegou .","")+" Os pênaltis são com você, logo abaixo.";render();return true}
  if(a==="ljBackL"||a==="psOpen"){MSG="";ULT=null}
  return _c.apply(this,arguments)}}
 /* ---------- Evento da semana em três marcas ---------- */
 const nS=R353.sem=()=>wkKey()>=C.SEMINI,marc=id=>C.MPOR[id]||C.MARCAS;
 /* quem fechou a meta única desta semana já tem a 1ª marca e segue pras outras duas */
 const velho=(E,ev)=>{if(E.done&&E.m==null){E.m=1;E.done=false;E.n=Math.max(E.n,marc(ev.id)[0])}};
 R353.semN=(E,ev,ok)=>{/* soma uma partida que vale; devolve o recado */
  velho(E,ev);const d=ljDay();if(E.d!==d){E.d=d;E.dn=0}if(E.done)return "";if(E.dn>=C.DIA)return ok?ev.n+`: as ${C.DIA} de hoje já contaram. Amanhã tem mais.`:"";if(!ok)return "";E.dn++;E.n++;const K=marc(ev.id),j=E.m||0;if(E.n<K[j])return ev.n+": "+E.n+" de "+K[j]+".";
  const L=ljLoad(),mo=C.SEMMO[j],it=ljItem(ev.it);let t="";E.m=j+1;if(j===0){if(!L.own.includes(ev.it)){L.own.push(ev.it);t=it.n+" e "+mo+" moedas."}else{t=(mo+50)+" moedas (você já tinha "+it.n+").";ljAdd(50,"evento: "+ev.n+", item repetido")}E.got.push(ev.id)}else t=mo+" moedas.";
  ljAdd(mo,"evento: "+ev.n+", marca "+(j+1));if(E.m>=3)E.done=true;return "Marca "+(j+1)+" de 3: "+t};
 R353.semTx=ev=>ev.d.replace(/^Vença \d+ jogos/,"Vença jogos").replace(/^Termine \d+ jogos/,"Termine jogos").replace(/^Jogue \d+ duelos/,"Jogue duelos").replace(/ em \d+ dias diferentes/," em dias diferentes");
 R353.semH=(E,ev)=>{velho(E,ev);const K=marc(ev.id),it=ljItem(ev.it),d=ljDay(),hj=E.d===d?E.dn||0:0;return {d:R353.semTx(ev),b:Math.min(100,E.n/K[2]*100),
  t:`<span class="r3M">${K.map((k,i)=>`<span class="${(E.m||0)>i?"ok":""}"><b>${k}</b>${i?"":esc(it.n)+" e "}${C.SEMMO[i]} moedas</span>`).join("")}</span>${E.done?"Completo nesta semana!":`${E.n} de ${K[E.m||0]}${ev.id==="diario"?"":` · hoje ${hj} de ${C.DIA}`}`}`}};
 /* ---------- Desafio da semana da Carreira: 15 moedas na primeira vez de cada semana ---------- */
 R353.desafio=wk=>{const L=ljLoad();if(L.chS===wk)return 0;L.chS=wk;ljAdd(C.CHMO,"Desafio da semana da Carreira");return C.CHMO};
 R353.desafioOk=wk=>ljLoad().chS===wk;
 try{if(document.head&&document.createElement){const s=document.createElement("style");s.textContent=
  '.r3{background:linear-gradient(180deg,#1A2330,#141B24)}.r3Hd{justify-content:space-between;align-items:flex-start}.r3Hd h3{margin:2px 0 6px}.r3Lv{font:900 2rem/1 "Space Grotesk",sans-serif;color:#2EE6C4}.r3Lv small{font-size:.9rem;color:#C3CCD5}.r3S{display:block;margin:4px 0 2px;font-size:.95rem}.r3Lv{margin-left:auto}.r3 .r3Tr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.5fr);gap:6px;margin:0 0 10px;padding:4px 0 12px;overflow:visible}.r3 .r3Tr .ps4C{width:100%;height:84px;padding:4px 2px}.r3 .r3Tr .ps4C .itI{width:100%;max-width:84px;margin:0;transform:none}.r3 .r3Tr .ps4Mo{height:44px;font-size:.95rem}.r3 .r3Tr .ps4Get{padding:5px 9px}.r3 .r3Tr .ps4St{top:4px;right:3px;padding:2px 5px}'+
  '.r3D{display:flex;gap:8px;justify-content:center;margin:6px 0 10px}.r3D i{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 .9rem "Space Grotesk",sans-serif;background:#1E242C;border:2px solid #2C3845;color:#8E9AA7}.r3D i.g{background:#3DBE74;border-color:#3DBE74;color:#0B0E13}.r3D i.d{background:#3A2226;border-color:#FF8A80;color:#FF8A80}'+
  '.r3G{position:relative;height:118px;border-radius:12px 12px 4px 4px;overflow:hidden;border:5px solid #E9EEF3;border-bottom:0;background:repeating-linear-gradient(45deg,transparent 0 9px,rgba(233,238,243,.16) 9px 10px),repeating-linear-gradient(-45deg,transparent 0 9px,rgba(233,238,243,.16) 9px 10px),linear-gradient(180deg,#0E1620,#123024)}'+
  '.r3K{position:absolute;left:50%;bottom:0;width:26px;height:58px;margin-left:-13px;border-radius:13px 13px 6px 6px;background:radial-gradient(circle at 50% 11px,#E0B08A 0 10px,transparent 10.5px),linear-gradient(180deg,transparent 18px,#F28C28 18px 44px,#181E26 44px)}.r3B{position:absolute;left:50%;bottom:2px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#181E26 0 4px,transparent 4.5px),#fff;box-shadow:0 0 0 1.5px #181E26}'+
  '.r3G.go .r3B,.r3G.df .r3B{animation:r3b .5s .1s ease-out both}.r3G.go .r3K,.r3G.df .r3K{animation:r3k .45s .15s ease-out both}@keyframes r3b{to{transform:translate(calc(var(--z)*96px),-62px) scale(.8)}}@keyframes r3k{to{transform:translate(calc(var(--g)*80px),-14px) rotate(calc(var(--g)*68deg))}}'+
  '.r3T{position:absolute;left:0;right:0;top:34%;text-align:center;font:800 1.7rem/1 "Space Grotesk",sans-serif;color:#fff;text-shadow:0 2px 0 #0B0E13,0 0 14px rgba(0,0,0,.8);animation:r3t .3s .62s both}.r3G.df .r3T{color:#FF8A80}@keyframes r3t{from{opacity:0;transform:scale(.6)}}html[data-rm="1"] .r3 *{animation-duration:.01s!important;animation-delay:0s!important}'+
  '.r3Z{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.r3Z .btn{margin:0;padding-left:4px;padding-right:4px}.r3F{display:flex;align-items:center;gap:12px;width:100%;margin-top:12px;padding:8px 12px 8px 8px;border-radius:14px;border:1px solid #F2C230;background:#10161E;color:inherit;font:inherit;text-align:left}.r3F.got{border-color:#3DBE74}.r3F .itI{flex:0 0 84px;margin:0}.r3F span:not(.itI){flex:1}.r3F b,.r3F small{display:block}.r3F em{font-style:normal;color:#8E9AA7}.r3A{margin:0 2px 12px}'+
  '.r3M{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:6px;margin:6px 0}.r3M>span{background:rgba(255,255,255,.06);border-radius:10px;padding:6px 8px;font-size:.78rem;line-height:1.2}.r3M>span.ok{background:#1E5A3A}.r3M b{display:block;font-size:1rem}';document.head.appendChild(s)}}catch(e){}
 monta();function monta(){try{psSt()}catch(e){logE(e)}}
})();
