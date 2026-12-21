/* ============ SKETCH 57: tela Time, plano com setas, camisa da temporada, clube personalizado, complexo do clube, técnico, sons ============
   Tudo de tela. Regras de jogo não mudam. Dados novos no save, todos opcionais (save antigo abre sem eles):
   car.kit = {c:[cor1,cor2], p:padrão 0-4, y:ano escolhido}   camisa da temporada (troca grátis antes do 1º jogo de cada temporada)
   car.cz  = {f:forma 1-8, sy:"1-5", pt:padrão 0-3, c:[cor1,cor2], nn:nome pendente}   clube personalizado pelo dono
   car.tec = 1 a 12   rosto do técnico (img/tec/NN-F.webp; fase 2 = consagrado, com reputação 10 ou 10 anos de carreira) */

/* ---------- plano de jogo em lousa, com setas que mudam a cada instrução ---------- */
let PBN=0;
function planBoard(){if(!S||!S.slots||!FORMS[S.form])return "";
  const ins=curIns()||{},L=FORMS[S.form],n=L.length,id="pb"+(PBN++),C="#E9EEF3",Y="#2EE6C4";
  const v=k=>Math.round(ins[k]||0);
  const pos=[];L.forEach((ln,li)=>{const sl=S.slots.map((z,i)=>[z,i]).filter(x=>x[0].line===li);
    sl.forEach(([z,i],k)=>{let y=li===n-1?118:22+li*(92/(n-1));if(li<n-1){y-=v("ment")*4;if(ln.includes("ZAG"))y-=v("linha")*7}
      pos.push({z,i,x:8+(k+1)/(sl.length+1)*84,y})})});
  const A=(x1,y1,x2,y2,o={})=>`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} ${o.c?`Q${o.c[0].toFixed(1)} ${o.c[1].toFixed(1)} `:"L"}${x2.toFixed(1)} ${y2.toFixed(1)}" class="pbA${o.d?" d":""}${o.w?" w":""}" marker-end="url(#${id}h)"/>`;
  let g="",t="";
  // zonas do time
  const pr=v("press");if(pr)t+=`<rect x="5" y="${pr>0?6:66}" width="90" height="${pr>0?36:34}" fill="url(#${id}z)" opacity=".55"/><text x="94" y="${pr>0?12:72}" class="pbT" text-anchor="end">${pr>0?"pressão alta":"espera atrás"}</text>`;
  const ld=v("lado");if(ld<0)t+=A(12,82,12,30,{w:1})+A(88,82,88,30,{w:1});else if(ld>0)t+=A(50,86,50,34,{w:1});
  const ar=v("area");if(ar>0)t+=A(14,26,44,14,{c:[24,4],d:1})+A(86,26,56,14,{c:[76,4],d:1});else if(ar<0)t+=A(22,30,40,16,{d:1})+A(78,30,60,16,{d:1});
  const sd=v("saida"),gk=pos.find(p=>p.z.pos==="GOL");if(gk){if(sd>0)t+=A(50,112,50,36,{c:[60,74],d:1});else if(sd<0)t+=`<path d="M50 112 L44 104 L52 98 L45 91" class="pbA d" marker-end="url(#${id}h)"/>`}
  // linha de defesa
  const dl=pos.filter(p=>p.z.pos==="ZAG");if(dl.length){const yy=dl[0].y+5;t+=`<line x1="6" x2="94" y1="${yy.toFixed(1)}" y2="${yy.toFixed(1)}" class="pbL"/>`}
  // setas de cada função
  pos.forEach(({z,x,y})=>{if(!z.p||z.out)return;const r=Math.round(z.role||0),sd=x<50?-1:1;
    if(z.pos==="LAT"){if(r>0)g+=A(x,y-4,x+sd*1,y-34);else if(r===0)g+=A(x,y-4,x,y-15);else g+=`<line x1="${x-5}" x2="${x+5}" y1="${y+6}" y2="${y+6}" class="pbA"/>`}
    else if(z.pos==="PON"){if(r<0)g+=A(x,y-4,clamp(x+sd*12,7,93),y-18);else if(r>0)g+=A(x,y-4,x-sd*16,y-14,{c:[x,y-16]});else g+=A(x,y-4,x,y-12)}
    else if(z.pos==="VOL"){if(r>0)g+=A(x,y-4,x,y-17);else if(r<0)g+=`<circle cx="${x}" cy="${y}" r="7" class="pbA d" fill="none"/>`}
    else if(z.pos==="MEI"){if(r>0)g+=A(x,y-4,(x+50)/2,14);else if(r<0)g+=A(x,y+4,x,y+15)}
    else if(z.pos==="ATA"){if(r>0)g+=A(x,y-4,x,6,{d:1});else if(r<0)g+=A(x,y+4,x,y+12)+`<circle cx="${x}" cy="${y}" r="6.5" class="pbA" fill="none"/>`}
    else if(z.pos==="ZAG"){if(r>0)g+=A(x,y-4,x,y-12);else if(r<0)g+=A(x,y+4,x,y+9)}});
  const dots=pos.map(({z,x,y})=>z.p?`<g class="pbD${z.pos==="GOL"?" gk":""}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6"/><text x="${x.toFixed(1)}" y="${(y+8.6).toFixed(1)}" text-anchor="middle">${esc(String(z.p.short||"").slice(0,10))}</text></g>`:"").join("");
  const nm=k=>{const x=INS.find(q=>q[0]===k);return x?x[2][v(k)+1].toLowerCase():""};
  return `<div class="pbW"><svg class="pb" viewBox="0 0 100 130" role="img" aria-label="Plano de jogo desenhado no campo">
  <defs><filter id="${id}f"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0.7"/></filter>
  <marker id="${id}h" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M1 1 L8 5 L1 9" fill="none" stroke="${Y}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>
  <pattern id="${id}z" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="${C}" stroke-width=".6" opacity=".5"/></pattern></defs>
  <g filter="url(#${id}f)" class="pbF"><rect x="4" y="4" width="92" height="122" rx="1"/><line x1="4" x2="96" y1="65" y2="65"/><circle cx="50" cy="65" r="9"/><rect x="26" y="4" width="48" height="17"/><rect x="38" y="4" width="24" height="7"/><rect x="26" y="109" width="48" height="17"/><rect x="38" y="119" width="24" height="7"/></g>
  <g filter="url(#${id}f)">${t}${g}</g>${dots}</svg>
  <p class="pbC">Postura ${nm("ment")} · linha ${nm("linha")} · ritmo ${nm("ritmo")} · marcação ${nm("marc")} · ataque ${nm("lado")}</p></div>`}

/* ---------- aba Time: escalação fora do jogo ---------- */
function timeTabH(){if(S.base)restoreBase(S);
  const msg=sub!==null?"Agora toque no titular que sai.":swp!==null?"Agora toque em outro titular para trocar os dois de posição, ou num reserva para entrar no lugar.":"Toque num reserva e depois num titular para mudar a escalação. Dois titulares trocam de posição. O que ficar aqui é o time do próximo jogo.";
  const ed=`<div class="card tEd"><h3>Escalação, ${esc(S.form)}</h3><p class="small muted" style="margin:0 0 10px">${msg}</p>${fmsg&&/titular|reserva|posição|escalação/.test(fmsg)?`<p class="small planst">${esc(fmsg)}</p>`:""}${board({act:"subOut",bact:"subIn",benchSel:sub,swp,pick:true})}</div>`;
  const tac=`<div class="card"><h3>Formação e plano de jogo</h3><p class="small muted" style="margin:-4px 0 10px">O que você deixar aqui vale para o próximo jogo. Na preparação dá para ajustar de novo vendo o adversário.</p>${tactic()}</div>`;
  return ed+capCardH()+tac+aulaH()+(S.car?rosterH():`<div class="card">${elencoH()}</div>`)}
/* sketch 65: capitão e vice. Um toque escolhe; o vice assume quando o capitão sai de campo */
function capCardH(){if(typeof capFix!=="function")return "";capFix(S);const c=capP(S),v=capV(S),L=S.slots.filter(z=>z.p).map(z=>z.p);
  const chip=(p,k)=>`<button class="chip" data-act="${k}" data-v="${p.id}" aria-pressed="${(k==="capSet"?S.cap:S.vcap)===p.id}">${esc(p.short||p.name)}${pKnown(p)&&perfOf(p)==="Líder"?" ★":""}</button>`;
  return `<details class="card fold capC"${CAPO?" open":""}><summary><b><i class="armT">C</i> Capitão</b> <span class="muted small">${c?esc(c.short||c.name):"sem capitão"}${v?", vice "+esc(v.short||v.name):""}</span></summary>
  ${c?`<p class="small" style="margin:8px 0">${S.capA?"O jogo escolheu: ":""}<b>${esc(c.name)}</b> (${esc(perfTxt(c).toLowerCase())}, moral ${moralTxt(c.moral||0)}): ${esc(capTxt(c))}.</p>`:""}
  <p class="small muted" style="margin:0 0 8px">O capitão com moral boa puxa o time todo: até 2% se for Líder, até 1% nos outros perfis. Com moral baixa, pesa contra. Capitão Líder também segura a queda de moral do grupo depois de derrota. ★ marca os líderes já conhecidos.</p>
  <div class="lb">Capitão</div><div class="row" style="gap:6px;flex-wrap:wrap;margin:4px 0 10px">${L.map(p=>chip(p,"capSet")).join("")}</div>
  <div class="lb">Vice (assume quando o capitão sai de campo)</div><div class="row" style="gap:6px;flex-wrap:wrap;margin:4px 0 0">${L.filter(p=>p.id!==S.cap).map(p=>chip(p,"vcapSet")).join("")}</div></details>`}
let CAPO=false;
/* dicas curtas, tiradas das próprias regras do motor (COUNTER, WHYP, cansaço, bola na área) */
function aulaH(){const nm=k=>PLANS[k][0].toLowerCase();
  return `<details class="card fold aula"><summary><b><img class="kIc" src="img/i12/dicas.webp" alt="">Como pensar o plano</b> <span class="muted small">dicas rápidas</span></summary>
  <div class="kv"><b>Todo plano tem quem o derrube.</b> O olheiro conta na aba Adversário da preparação qual plano eles mais usam.</div>
  ${Object.keys(COUNTER).map(k=>`<div class="kv">Contra <b>${nm(k)}</b>, rende mais ${COUNTER[k].map(nm).join(" ou ")}: eles ${WHYP[k]}.</div>`).join("")}
  <div class="kv"><b>Fôlego:</b> pressão alta, ritmo vertical e marcação individual cansam mais. Esperar no seu campo poupa o time para o fim.</div>
  <div class="kv"><b>Bola na área:</b> pelo alto rende quando seu centroavante ganha da zaga deles no jogo aéreo; pelo chão, quando a zaga deles é lenta.</div>
  <div class="kv"><b>Funções:</b> lateral que apoia e ponta aberto fortalecem o ataque pelos lados; centroavante de velocidade rende mais no contra-ataque; o pivô rende mais na bola alta.</div>
  <div class="kv"><b>Entrosamento:</b> conta os jogos que os titulares já fizeram pelo clube. Time cheio de recém-chegados rende um pouco menos até pegar rodagem.</div></details>`}
function timeAct(a,i){if(scr!=="hub"||htab!=="elenco")return false;
  if(a==="subIn"){if(!S.bench[i]&&swp===null)return true;
    if(swp!==null&&S.bench[i]){const z=S.slots[swp],o=z.p;z.p=S.bench[i];S.bench[i]=o;swp=null;fmsg="Escalação mudou: "+z.p.name+" entra como titular.";saveBase(S);save();render();return true}
    swp=null;sub=sub===i?null:i;render();return true}
  if(a==="subOut"){const z=S.slots[i];
    if(sub!==null){const inn=S.bench[sub];if(!inn){sub=null;render();return true}const o=z.p;z.p=inn;S.bench[sub]=o||null;sub=null;fmsg="Escalação mudou: "+inn.name+" entra como titular"+(canPlay(inn,z.pos)?".":", improvisado de "+POSN[z.pos].toLowerCase()+".");saveBase(S);save();render();return true}
    if(swp===null){if(!z.p)return true;swp=i;fmsg="";render();return true}
    if(swp!==i){const o=S.slots[swp],tp=o.p;o.p=z.p;z.p=tp;fmsg="Troca de posição feita.";saveBase(S);save()}swp=null;render();return true}
  return false}

/* ---------- camisa: padrão + cores ---------- */
const KITP=["Lisa","Listras","Faixa","Metade","Horizontal","Faixa no peito"];
const KPAL=["#E9EEF3","#16181A","#C8382B","#7A1F2B","#1F8A4C","#0E5C30","#2B4C9B","#7DB7E8","#2EE6C4","#E8792B","#6B3FA0","#8A8F96"];
let SHN=0;
function shirtSvg(c){const a=c[0],b=c[1]||c[0],p=c[2]||0,t=c[3]||b,id="sh"+(SHN++),body="M6.5 2.2 2 5.3l2.2 4 2.3-1.1V18h7V8.2l2.3 1.1 2.2-4-4.5-3.1c-.7 1.6-2 2.4-3.5 2.4s-2.8-.8-3.5-2.4z";
  /* t = 3ª cor (clube tricolor, 21/dez); sem ela, t = 2ª cor e a camisa fica igual era */
  const pat=p===1?`<path d="M7.6 2v17M12.4 2v17" stroke="${b}" stroke-width="1.15"/><path d="M10 2v17" stroke="${t}" stroke-width="1.15"/>`:p===2?`<path d="M3 4 17 18" stroke="${b}" stroke-width="3.2"/>${t!==b?`<path d="M2.2 5.6 15.6 19" stroke="${t}" stroke-width="1.3"/>`:""}`:p===3?`<rect x="10" y="0" width="10" height="20" fill="${b}"/>${t!==b?`<path d="M10 2v17" stroke="${t}" stroke-width="1.1"/>`:""}`:p===4?`<path d="M2 9h16M2 16h16" stroke="${b}" stroke-width="1.5"/><path d="M2 12.5h16" stroke="${t}" stroke-width="1.5"/>`:p===5?`<rect x="0" y="8.2" width="20" height="2" fill="${b}"/><rect x="0" y="10.2" width="20" height="2" fill="${t}"/>`:"";
  return `<svg viewBox="0 0 20 20" aria-hidden="true">${pat?`<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>`:""}<path d="${body}" fill="${a}"/>${pat?`<g clip-path="url(#${id})">${pat}</g>`:""}<path d="${body}" fill="none" stroke="#181E26" stroke-width="1.3" stroke-linejoin="round"/><path d="M2 5.3l2.2 4 2.3-1.1V4.6z M18 5.3l-2.2 4-2.3-1.1V4.6z" fill="${p===3?a:b}" stroke="#181E26" stroke-width="1.1" stroke-linejoin="round"/></svg>`}
function kitOf(car){if(car&&car.kit&&car.kit.c){const k=[car.kit.c[0],car.kit.c[1],car.kit.p||0];if(car.kit.c[2])k.push(car.kit.c[2]);return k}const c=COL[car&&car.me]||["#2EE6C4","#181E26"];return c[2]?[c[0],c[1]||c[0],5,c[2]]:[c[0],c[1]||c[0],0]}
function pitchKits(){const cnt={};S.slots.forEach(z=>{if(z.p)cnt[z.p.country]=(cnt[z.p.country]||0)+1});
  const mine=S.car?S.car.me:Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
  const us=S.car?kitOf(S.car):teamCol(mine,["#2EE6C4","#181E26"]);let th=teamCol(M&&M.opp?(M.opp.key||M.opp.name):"",["#E9EEF3","#181E26"]);
  if(colDist(us[0],th[0])<90){const alt=[th[1],th[0]];th=colDist(us[0],alt[0])>=90?alt:colDist(us[0],"#E9EEF3")>=90?["#E9EEF3",th[0]]:["#181E26",th[0]]}
  return [us,th]}
const kitOpen=S=>!!(S&&S.car&&S.season&&S.season.step===0);
function kitOpts(car){const c=COL[car.me]||["#2EE6C4","#181E26"],a=c[0],b=c[1]||c[0],h=hsh(car.me+"|"+car.year);
  const acc=[b,"#2EE6C4","#E9EEF3","#16181A"].find(x=>colDist(x,a)>90&&colDist(x,b)>60)||"#2EE6C4";
  if(c[2])return [[a,b,5,c[2]],[a,b,1,c[2]],[b,a,4,c[2]]];/* clube tricolor: os 3 modelos usam as 3 cores */
  return [[a,b,1+h%4],[b,a,0],[a,acc,1+(h>>>3)%4]]}
let KE=null; // rascunho do editor de camisa
function kitCardH(car){const cur=kitOf(car),open=kitOpen(S),sw=c=>`<span class="kitS">${shirtSvg(c)}</span>`;
  if(!open)return `<div class="card kitC"><div class="kitR">${sw(cur)}<div><h3 style="margin:0">Camisa da temporada</h3><p class="small muted" style="margin:4px 0 0">${KITP[cur[2]]}, nas cores do clube. Camisa nova só na virada do ano, antes do primeiro jogo.</p></div></div></div>`;
  const ops=kitOpts(car),e=KE||(KE={c:[cur[0],cur[1]].concat(cur[3]?[cur[3]]:[]),p:cur[2]});
  return `<div class="card kitC main"><h3>Camisa da temporada</h3><p class="small muted" style="margin:-4px 0 10px">A diretoria mandou 3 modelos. Escolha um ou monte o seu. A troca é grátis agora, antes do primeiro jogo.</p>
  <div class="kitO">${ops.map((o,j)=>`<button class="kitB${cur.join()===o.join()?" on":""}" data-act="kitPick" data-v="${j}">${sw(o)}<small>${KITP[o[2]]}</small></button>`).join("")}</div>
  <details class="fold"${KE&&KE.open?" open":""}><summary><b>Montar a minha</b></summary><div class="kitE"><div class="kitP">${sw([e.c[0],e.c[1],e.p].concat(e.c[2]?[e.c[2]]:[]))}</div><div>
  <div class="lb">Padrão</div><div class="row">${KITP.map((n,j)=>`<button class="chip" data-act="kitE" data-k="p" data-v="${j}" aria-pressed="${e.p===j}">${n}</button>`).join("")}</div>
  <div class="lb">Cor principal</div><div class="pal">${KPAL.map(x=>`<button class="pc${e.c[0]===x?" on":""}" style="background:${x}" data-act="kitE" data-k="c0" data-v="${x}" aria-label="cor"></button>`).join("")}</div>
  <div class="lb">Segunda cor</div><div class="pal">${KPAL.map(x=>`<button class="pc${e.c[1]===x?" on":""}" style="background:${x}" data-act="kitE" data-k="c1" data-v="${x}" aria-label="cor"></button>`).join("")}</div>
  <div class="lb">Terceira cor (opcional)</div><div class="pal"><button class="pc pcN${e.c[2]?"":" on"}" data-act="kitE" data-k="c2" data-v="" aria-label="sem terceira cor">×</button>${KPAL.map(x=>`<button class="pc${e.c[2]===x?" on":""}" style="background:${x}" data-act="kitE" data-k="c2" data-v="${x}" aria-label="cor"></button>`).join("")}</div>
  <button class="btn alt" data-act="kitSave" style="margin-top:10px">Usar esta camisa</button></div></div></details></div>`}

/* ---------- clube personalizado (só o dono) ---------- */
const ESCX={};
function custApply(car){if(!car||!car.cz)return;const z=car.cz;if(z.c)COL[car.me]=z.c.slice();ESCX[car.me]={f:z.f,sy:z.sy,pt:z.pt}}
/* escH: versão única em ui-escudo.js (sketch 89) */
function czCur(car){const n=car.me,h=hsh(n),X=CLX[n],c=COL[n]||["#2EE6C4","#181E26"],z=car.cz||{};
  return {f:z.f||1+(h>>>3)%8,sy:z.sy||(X&&X.sy)||((h>>>7)%2+1)+"-"+(1+(h>>>9)%16),pt:z.pt!=null?z.pt:(h>>>13)%4,c:z.c||[c[0],c[1]||c[0]],nn:z.nn||""}}
let CZT="esc";
function custCardH(car){if(!isOwner(car))return `<details class="card fold"><summary><b><img class="kIc" src="img/i12/personalizar.webp" alt="">Personalizar o clube</b> <span class="muted small">só para o dono</span></summary><p class="small muted" style="margin:8px 0 0">Nome, escudo e cores do clube mudam quando você for dono dele. Camisa nova e rosto do técnico já dá pra escolher.</p></details>`;
  const z=czCur(car),pv=escH(car.me,64,"big");
  return `<details class="card fold cust"${CZT!=="esc"||fmsg.startsWith("Clube:")?" open":""}><summary><b><img class="kIc" src="img/i12/personalizar.webp" alt="">Personalizar o clube</b> <span class="muted small">nome, escudo e cores</span></summary>
  <div class="czH">${pv}<div><b>${esc(car.me)}</b>${z.nn?`<small class="planst">Vira "${esc(z.nn)}" na próxima temporada.</small>`:""}</div></div>${fmsg.startsWith("Clube:")?`<p class="small planst">${esc(fmsg.slice(7))}</p>`:""}
  <div class="tabs sm">${[["esc","Escudo"],["cor","Cores"],["nome","Nome"]].map(([k,t])=>`<button data-act="czT" data-v="${k}" aria-selected="${CZT===k}">${t}</button>`).join("")}</div>
  ${CZT==="esc"?`<div class="lb">Forma</div><div class="czF czG">${Array.from({length:ESCNF},(_,i)=>i+1).map(f=>{const lk=f>8&&typeof ljOwn==="function"&&!ljOwn("escf-"+f);return `<button class="czB${z.f===f?" on":""}${lk?" lk":""}" data-act="czSet" data-k="f" data-v="${f}" aria-label="forma ${f}">${escTile(z,"f",f)}</button>`}).join("")}</div>
   <div class="lb">Símbolo</div><div class="czS czG">${Array.from({length:ESCNS},(_,r)=>r+1).flatMap(s=>Array.from({length:16},(_,j)=>s+"-"+(j+1))).map(q=>{const lk=+q.split("-")[0]>2&&typeof ljOwn==="function"&&!ljOwn("escs-"+q);return `<button class="czB${z.sy===q?" on":""}${lk?" lk":""}" data-act="czSet" data-k="sy" data-v="${q}" aria-label="símbolo">${escTile(z,"sy",q)}</button>`}).join("")}</div>
   <div class="lb">Desenho</div><div class="czF czG">${ESCPN.map((t,j)=>{const lk=j>3&&typeof ljOwn==="function"&&!ljOwn("escp-"+j);return `<button class="czB${z.pt===j?" on":""}${lk?" lk":""}" data-act="czSet" data-k="pt" data-v="${j}" aria-label="${t}">${escTile(z,"pt",j)}</button>`}).join("")}</div>`:""}
  ${CZT==="cor"?`<div class="lb">Cor principal</div><div class="pal">${KPAL.map(x=>`<button class="pc${z.c[0]===x?" on":""}" style="background:${x}" data-act="czSet" data-k="c0" data-v="${x}" aria-label="cor"></button>`).join("")}</div>
   <div class="lb">Segunda cor</div><div class="pal">${KPAL.map(x=>`<button class="pc${z.c[1]===x?" on":""}" style="background:${x}" data-act="czSet" data-k="c1" data-v="${x}" aria-label="cor"></button>`).join("")}</div>
   <div class="lb">Terceira cor (opcional)</div><div class="pal"><button class="pc pcN${z.c[2]?"":" on"}" data-act="czSet" data-k="c2" data-v="" aria-label="sem terceira cor">×</button>${KPAL.map(x=>`<button class="pc${z.c[2]===x?" on":""}" style="background:${x}" data-act="czSet" data-k="c2" data-v="${x}" aria-label="cor"></button>`).join("")}</div><p class="small muted" style="margin:8px 0 0">As cores valem no escudo, na tabela e no campinho. A camisa da temporada segue a escolhida na virada.</p>`:""}
  ${CZT==="nome"?`<p class="small muted" style="margin:0 0 8px">O nome novo entra na próxima temporada, quando as tabelas e as copas são montadas de novo. O histórico guarda o nome antigo.</p><input id="czN" maxlength="34" value="${esc(z.nn||car.me)}" aria-label="Nome do clube"><button class="btn alt" data-act="czName" style="margin-top:10px">Trocar o nome na virada</button>${z.nn?`<button class="chip" data-act="czName" data-v="" style="margin-top:8px">Desistir da troca</button>`:""}`:""}</details>`}
function czName(car,t){t=String(t==null?"":t).replace(/\s+/g," ").trim();if(!isOwner(car))return "Só o dono muda o nome.";
  if(!t||t===car.me){car.cz=car.cz||{};delete car.cz.nn;return "Troca de nome cancelada."}
  if(t.length<3)return "Nome curto demais.";const all=[].concat(...car.world).map(c=>c.n);if(all.includes(t))return "Já existe um clube com esse nome.";
  car.cz=car.cz||{};car.cz.nn=t;return "Combinado: o clube vira "+t+" na próxima temporada."}
function czRename(car){const z=car&&car.cz;if(!z||!z.nn||!isOwner(car))return;const old=car.me,nn=z.nn,c=carClub(car);if(!c)return;
  c.n=nn;c.sg=sgOf(nn);car.me=nn;car.own.n=nn;if(COL[old])COL[nn]=COL[old];CLX[nn]=Object.assign({},CLX[old]||{},{sg:c.sg});if(ESCX[old])ESCX[nn]=ESCX[old];delete z.nn;z.old=(z.old||[]).concat(old)}

/* ---------- técnico ---------- */
const tecF=car=>((car.rep||0)>=10||(car.year||1)>=10)?2:1;
/* sketch 75: rostos de técnico numa folha só (img/tec/tec.webp, 12 colunas, fase 1 em cima e 2 embaixo). red = avatar redondo (recorta pelo alto) */
function tecSp(k,f,cls,red){const i=(f-1)*12+(k-1),c=i%12,r=Math.floor(i/12);const bs=red?"1344% 200%":"1200% 200%",x=red?(c*1.12+0.06)/(12*1.12-1)*100:c/11*100;return `<span class="tsp ${cls||""}" role="img" aria-label="técnico ${k}" style="background-image:url(img/tec/tec.webp);background-size:${bs};background-position:${x.toFixed(3)}% ${r*100}%"></span>`}
const tecImg=car=>car&&car.tec?`img/tec/${String(car.tec).padStart(2,"0")}-${tecF(car)}.webp`:"";
let TECO=false;
function tecCardH(car){const f=tecF(car);
  return `<details class="card fold tecC"${!car.tec||TECO?" open":""}><summary><b>${car.tec?`${tecSp(car.tec,tecF(car),"tecM",1)}`:""}Você, na beira do campo</b> <span class="muted small">${car.tec?(f===2?"visual de veterano":"visual de início de carreira"):"escolha seu rosto"}</span></summary>
  <p class="small muted" style="margin:8px 0 10px">Escolha o seu técnico. Com reputação 10 ou 10 anos de carreira ele ganha o visual de veterano, mais velho e de terno.</p>
  <div class="tecG">${Array.from({length:12},(_,j)=>j+1).map(k=>`<button class="tecB${car.tec===k?" on":""}" data-act="tecSet" data-v="${k}">${tecSp(k,f,"tecI")}</button>`).join("")}</div></details>`}

/* ---------- complexo do clube crescendo ---------- */
const CPX=[["estadio","Estádio",["est"],49.3,46,42],["sede","Sede e loja",["soc","com","mkt"],23.9,31.1,25],["ct","Centro de treinamento",["ct","fis","aux"],74.3,31.1,25],["base","Base",["base","olh"],25.7,61.8,25],["clinica","Clínica",["med","psi"],72.1,61.5,25]];
const CPXH={"estadio-1":176,"estadio-2":213,"estadio-3":222,"estadio-4":203,"estadio-5":199,"sede-1":175,"sede-2":187,"sede-3":195,"sede-4":241,"sede-5":259,"ct-1":176,"ct-2":175,"ct-3":186,"ct-4":190,"ct-5":199,"base-1":176,"base-2":175,"base-3":192,"base-4":202,"base-5":195,"clinica-1":180,"clinica-2":180,"clinica-3":182,"clinica-4":195,"clinica-5":213};
const cpxLv=(car,ks)=>{const st=stOf(car);return Math.round(ks.reduce((a,k)=>a+(st[k]||1),0)/ks.length)};
const cpxPh=l=>clamp(Math.ceil(l/3),1,5);
let CPXA=null;
function cpxH(car){const now=Date.now(),an=CPXA&&now-CPXA.t<4000?CPXA:null;
  const bl=CPX.slice().sort((a,b)=>a[4]-b[4]).map(([k,nm,ks,x,y,w])=>{const ph=cpxPh(cpxLv(car,ks)),h=CPXH[k+"-"+ph]||190,ty=((h-87)/h*100).toFixed(1),hit=an&&an.k===k;
    const old=hit&&an.up?`<img class="cpB old" src="img/cpx/${k}-${an.from}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%;transform:translate(-50%,-${(((CPXH[k+"-"+an.from]||190)-87)/(CPXH[k+"-"+an.from]||190)*100).toFixed(1)}%)">`:"";
    const fx=hit?`<img class="cpO cr" src="img/cpx/guindaste.webp" alt="" style="left:${x-w*.42}%;top:${y-14}%"><img class="cpO du" src="img/cpx/poeira.webp" alt="" style="left:${x+w*.2}%;top:${y-2}%"><img class="cpO du d2" src="img/cpx/poeira.webp" alt="" style="left:${x-w*.25}%;top:${y+3}%">${an.up?`<img class="cpO fi" src="img/cpx/fita.webp" alt="" style="left:${x}%;top:${y+9}%"><img class="cpO fw" src="img/cpx/fogos.webp" alt="" style="left:${x}%;top:${y-22}%">`:""}`:"";
    return `${old}<img class="cpB${hit?(an.up?" new":" bump"):""}" src="img/cpx/${k}-${ph}.webp" alt="${nm}, fase ${ph}" title="${nm}: fase ${ph} de 5" style="left:${x}%;top:${y}%;width:${w}%;transform:translate(-50%,-${ty}%)">${fx}`}).join("");
  const leg=CPX.map(([k,nm,ks])=>{const l=cpxLv(car,ks);return `<span><b>${nm}</b> fase ${cpxPh(l)}</span>`}).join("");
  return `<div class="card cpxC" id="cpx"><h3>Complexo do clube</h3><div class="cpx"><img class="cpT" src="img/cpx/terreno.webp" alt="">${bl}</div><div class="cpL">${leg}</div><p class="small muted" style="margin:6px 0 0">Cada prédio muda de cara a cada 3 níveis das áreas dele. As obras aparecem quando você compra uma melhoria na Estrutura, logo abaixo.</p></div>`}
function cpxUp(car,k0,before){const b=CPX.find(x=>x[2].includes(k0));if(!b)return;const from=cpxPh(before),to=cpxPh(cpxLv(car,b[2]));CPXA={k:b[0],up:to>from,from,to,t:Date.now()};
  sfxOk();setTimeout(sfxObra,180);if(to>from)setTimeout(()=>{sfxInaug();confete(60)},1300);
  setTimeout(()=>{const el=document.getElementById("cpx");if(el&&el.scrollIntoView)el.scrollIntoView({behavior:rmOn()?"auto":"smooth",block:"center"})},30);
  clearTimeout(cpxUp.t);cpxUp.t=setTimeout(()=>{CPXA=null},4000)}

/* ---------- sons ---------- */
function sfxOk(){if(!sndOn||!ac())return;const t=AC.currentTime;hit(t,{w:"triangle",f:880,d:.14,g:.12});hit(t+.09,{w:"triangle",f:1320,d:.3,g:.1})}
function sfxObra(){if(!sndOn||!ac())return;const t=AC.currentTime;for(let k=0;k<4;k++){hit(t+k*.2,{f:120,f2:55,d:.16,g:.22});hit(t+k*.2+.03,{nz:1,f:1800,d:.05,g:.06})}}
function sfxInaug(){if(!sndOn||!ac())return;const t=AC.currentTime;[523,659,784,1047].forEach((f,i)=>hit(t+i*.11,{w:"triangle",f,d:.45,g:.08}));hit(t,{nz:1,bp:1,f:900,q:.6,d:1.2,g:.08})}
function sfxUuuh(us){if(!sndOn||!ac())return;const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),f2=AC.createBiquadFilter(),g=AC.createGain(),pk=us?.42:.22;
  s.buffer=nzB;f.type="bandpass";f.Q.value=4;f.frequency.setValueAtTime(380,t);f.frequency.linearRampToValueAtTime(620,t+.45);f.frequency.linearRampToValueAtTime(400,t+1.3);
  f2.type="bandpass";f2.Q.value=3;f2.frequency.value=950;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+.25);g.gain.setValueAtTime(pk,t+.55);g.gain.linearRampToValueAtTime(0,t+1.4);
  s.connect(f);s.connect(f2);f.connect(g);f2.connect(g);g.connect(mG);s.start(t,Math.random());s.stop(t+1.5)}
function refWh(lg){if(!M)return;const nw=M.log.slice(0,Math.max(0,M.log.length-lg)).map(l=>l.t||"");
  if(M.done){sfxWhistle(3);return}if(M.paused==="ht"){sfxWhistle(2);return}
  if(nw.some(t=>/^(Amarelo|Expulso)/.test(t)))sfxWhistle(1)}

/* ---------- ações (chamadas no começo do clique, em js/ui-acoes.js) ---------- */
function clubAct(a,v,b){const car=S&&S.car;
  if(a==="dClaim"){fmsg=dlyClaim(S);save();render();return true}
  if(a==="capSet"||a==="vcapSet"){const id=isNaN(+v)?v:+v;if(a==="capSet"){S.cap=id;S.capA=0;if(S.vcap===id)S.vcap=null}else S.vcap=S.vcap===id?null:id;CAPO=true;const p=capAll(S).find(x=>x.id===id);fmsg=p?(a==="capSet"?p.name+" é o novo capitão.":S.vcap===id?p.name+" é o vice.":"Sem vice: sem o capitão em campo, a braçadeira vai pro Líder mais velho."):"";save();render();return true}
  if(scr==="hub"&&htab==="elenco"&&["plan","ins","role","reform"].includes(a)){
    if(a==="plan"){Object.assign(curIns(),planIns(v));setRoles(S)}else if(a==="ins")curIns()[b.dataset.k]=+v;else if(a==="role"){S.slots[+b.dataset.i].role=+v;syncRoles(S)}
    else{if(v===S.form)return true;syncRoles(S);reform(S,v);S.auto={};sub=null;swp=null}
    saveBase(S);save();render();return true}
  if((a==="subIn"||a==="subOut")&&scr==="hub")return timeAct(a,+b.dataset.i);
  if(a==="kitPick"&&car&&kitOpen(S)){const o=kitOpts(car)[+v];car.kit={c:[o[0],o[1]].concat(o[3]?[o[3]]:[]),p:o[2],y:car.year};KE=null;sfxOk();save();render();return true}
  if(a==="kitE"){const k=b.dataset.k,ko=kitOf(car);KE=KE||{c:ko.slice(0,2).concat(ko[3]?[ko[3]]:[]),p:ko[2]};KE.open=true;if(k==="p")KE.p=+v;else if(k==="c2"){if(v)KE.c[2]=v;else KE.c.length=2}else KE.c[k==="c0"?0:1]=v;render();return true}
  if(a==="kitSave"&&car&&kitOpen(S)&&KE){car.kit={c:KE.c.slice(),p:KE.p,y:car.year};KE=null;sfxOk();save();render();return true}
  if(a==="czT"){CZT=v;render();return true}
  if(a==="czSet"&&car&&isOwner(car)){const k=b.dataset.k,keep=car.cz&&car.cz.nn,z=czCur(car);z.c=z.c.slice();
    if(k==="f")z.f=+v;else if(k==="sy")z.sy=v;else if(k==="pt")z.pt=+v;else if(k==="c2"){if(v)z.c[2]=v;else z.c.length=2}else z.c[k==="c0"?0:1]=v;
    car.cz={f:z.f,sy:z.sy,pt:z.pt,c:z.c};if(keep)car.cz.nn=keep;custApply(car);fmsg="Clube: escudo e cores salvos.";save();render();return true}
  if(a==="czName"&&car){const el=document.getElementById("czN"),t=v!=null?v:(el?el.value:"");fmsg="Clube: "+czName(car,t);save();render();return true}
  if(a==="cTec"){setup.ctec=+v;sfxOk();render();return true}
  if(a==="tecSet"&&car){car.tec=+v;TECO=false;sfxOk();save();render();return true}
  return false}

/* ---------- ganchos em funções de outros arquivos ---------- */
{const _cc=carCols;carCols=function(car){if(typeof worldFix==="function")worldFix(car);_cc(car);custApply(car)};
 const _cs=carSeason;carSeason=function(S){if(S&&S.car)czRename(S.car);return _cs.apply(this,arguments)};
 const _su=stUp;stUp=function(S,k){const car=S.car,b=CPX.find(x=>x[2].includes(k)),before=b?cpxLv(car,b[2]):0,er=_su(S,k);if(!er&&b&&typeof document!=="undefined"&&document.getElementById)cpxUp(car,k,before);return er}}
{const _t=tactic;tactic=function(){const h=_t();return h+(scr!=="setup"&&S&&S.slots&&!S.grpView?`<div class="lb" style="margin-top:14px">O plano desenhado no campo</div>`+planBoard():"")}}
function kitHintH(car){return car&&htab==="jogo"&&kitOpen(S)&&!(car.kit&&car.kit.y===car.year)?`<div class="card w kitHint" style="margin:0 0 12px"><div class="kitR"><span class="kitS">${shirtSvg(kitOpts(car)[0])}</span><div><h3 style="margin:0">Camisa nova da temporada</h3><p class="small" style="margin:4px 0 8px">A diretoria mandou 3 modelos. A troca é grátis até o primeiro jogo.</p><button class="chip" data-act="htab" data-v="car">Escolher na aba Clube</button></div></div></div>`:""}
{const _cs2=carSeason;carSeason=function(S){const r=_cs2.apply(this,arguments);if(S&&S.car)squad(S).forEach(p=>{if(p.nra){p.sad=true;delete p.nra}});return r}}

/* sketch 65: card do prêmio do dia na aba Jogo */
function dlyH(){if(!S||!S.car||typeof dlyOf!=="function"||S.car.phase!=="season"||!S.season)return "";const D=dlyOf(S.car),can=dlyCan(S),k=D.n%7;
  const cells=DLYTV.map((x,i)=>`<i class="${i<k||(!can&&i<(D.n%7||7)&&D.n)?"ok":""}${can&&i===k?" now":""}">${i===6?"★":i+1}</i>`).join("");
  return `<div class="card dly"><h3>Prêmio do dia</h3><div class="dRw">${cells}</div>${can?`<p class="small" style="margin:0 0 8px">Hoje: ${money(dlyVal(S,k))} no caixa${k===6?" e moral pro elenco inteiro":""}.</p><button class="btn" data-act="dClaim">Pegar o prêmio</button>`:`<p class="small muted" style="margin:0">Prêmio de hoje já está no caixa. Volte amanhã para o dia ${(D.n%7)+1}${(D.n%7)===6?", o dia da estrela":""}.</p>`}<p class="small muted" style="margin:8px 0 0">Faltou um dia? Nada se perde: a sequência só pausa.</p></div>`}
/* sketch 66: coletiva na súmula e decisão antes de jogo grande (discurso + coletiva) */
function prCard(P,pre){const J=PRJ[P.j],w=pre?1:0,ch=(act,v,lb,on)=>`<button class="chip" data-act="${act}" data-v="${v}" data-w="${w}" aria-pressed="${!!on}">${esc(lb)}</button>`,o=prCred(S);
  const cand=PRTN[P.t]?S.slots.filter(z=>z.p&&!z.abs).map(z=>z.p).sort((a,b)=>(a.nota||6)-(b.nota||6)):[],jog=cand.length?[cand[0],cand[1],cand[cand.length-2],cand[cand.length-1]].filter((p,i,A)=>p&&A.indexOf(p)===i):[];
  return `<div class="card pr${P.done?"":" main"}"><h3>${pre?"Coletiva antes do jogo":"Coletiva"}</h3><p class="small muted" style="margin:-4px 0 6px">${esc(J[0])}, ${esc(J[1])} · sua credibilidade: ${Math.round(o.cred)}</p>
 ${P.res?`<p class="small planst" style="margin:0 0 8px">${esc(P.res)}</p>`:""}
 ${P.cap&&!P.fu?`<p class="small" style="margin:0 0 6px"><i class="armT">C</i> ${esc(P.cap.txt)}</p>`:""}
 ${P.done?"":`<p style="margin:0 0 10px"><b>"${esc(P.q)}"</b></p>
 <div class="lb">Tom</div><div class="row prw">${Object.keys(PRT).map(k=>ch("prT",k,PRT[k],P.t===k)).join("")}</div>
 ${PRTN[P.t]?`<div class="lb">Sobre quem</div><div class="row prw">${Object.keys(PRAL).map(k=>ch("prAl",k,PRAL[k],(P.a||"grupo")===k&&P.a!=="jog")).join("")}${jog.map(p=>ch("prAl","jog_"+p.id,(p.short||p.name)+" ("+f1(p.nota||6)+")",P.a==="jog"&&P.pid===p.id)).join("")}</div>`:""}
 ${P.rs.length?`<div class="lb">Mas... (opcional)</div><div class="row prw">${P.rs.filter(r=>prRsOk(P,r)).map(r=>ch("prR",r,PRR[r].x[0],P.r===r)).join("")}</div>`:""}
 ${P.t?`<p class="small" style="margin:8px 0"><i>"${esc(prSay(S,P))}"</i></p>`:`<p class="small muted" style="margin:8px 0">Escolha o tom. O "mas" puxa pro meio-termo, e o que você afirmar é conferido com o jogo.</p>`}
 <div class="row"><button class="btn" data-act="prGo" data-w="${w}" ${P.t?"":"disabled"}>Responder</button><button class="chip" data-act="prX" data-w="${w}">Sem comentários</button></div>`}</div>`}
let PRON=true;
function prH(){if(!M||!PRON)return "";if(M.pr===undefined){try{M.pr=prMake(S,M,false)}catch(e){M.pr=null}}return M.pr?prCard(M.pr,false):""}
function bigPreH(){if(!M||!isBigM(M)||M.tick)return "";if(PRON&&M.prPre===undefined){try{M.prPre=prMake(S,M,true)}catch(e){M.prPre=null}}
  const d=M.disc,c=typeof capOn==="function"?capOn(S):null;
  return `<div class="card main disc"><h3>Discurso no vestiário</h3>${d?`<p class="small planst" style="margin:0">${esc(M.discTxt||"")}</p>`:`<p class="small muted" style="margin:-4px 0 8px">Jogo grande. O que você fala antes de entrar em campo muda como o time entra.${c&&perfOf(c)==="Líder"?" O capitão "+esc(c.name)+" é Líder: reforça o que você disser.":""}</p>
 ${Object.keys(DISC).map(k=>`<button class="pkr" data-act="disc" data-v="${k}"><b class="pkn">${DISC[k][0][0]}</b><span class="eln"><b>${DISC[k][0]}</b><small>"${esc(DISC[k][1])}"</small></span></button>`).join("")}`}</div>${M.prPre?prCard(M.prPre,true):""}`}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(["prT","prR","prAl","prGo","prX"].includes(a)){const P=b&&b.dataset.w==="1"?M.prPre:M.pr;if(!P||P.done)return true;
    if(a==="prT"){P.t=v;P.vx=null;if(P.r&&!prRsOk(P,P.r))P.r=null;if(!PRTN[v]){P.a=null;P.pid=null}}else if(a==="prR"){P.r=P.r===v?null:v;P.rx=null}
    else if(a==="prAl"){if(v.startsWith("jog_")){P.a="jog";P.pid=+v.slice(4)}else{P.a=v;P.pid=null}P.vx=null}
    else if(a==="prGo"){prGo(S,M,P);save()}else prSkip(S,M,P);render();return true}
  if(a==="disc"){M.discTxt=discApply(S,M,v);M.cur=null;try{M.p0=prof(S)}catch(e){logE(e)}render();return true}
  return _ca(a,v,b)}}