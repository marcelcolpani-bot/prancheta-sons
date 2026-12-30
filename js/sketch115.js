/* sketch 115 (06/dez): faxina de telas (pedido do Marcel).
   - "Salvar e sair" só no Início: nas outras abas some a linha do topo.
   - Clube: o complexo vem primeiro e cada prédio abre ali mesmo as áreas dele, com o botão de melhorar
     (tocar no prédio da imagem também abre). A lista "Estrutura do clube" repetida sai.
   - Seu bolso, Vida do técnico, reputação e rosto viram um bloco só: "Você, técnico".
   - Calendário com cara de calendário: grade do mês, cada dia com a cor da competição.
   - Data de seleção ocupa 2 semanas sem jogo de clube. Pra caber, algumas rodadas vão pro meio de semana.
   - Camisa da temporada desenhada como a da loja. */
try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=
 ".cpD{border-radius:14px;margin:0 0 8px}.cpD>summary{list-style:none;cursor:pointer}.cpD>summary::-webkit-details-marker{display:none}"+
 ".cpD>summary .cpI{margin:0;position:relative;width:100%;box-sizing:border-box}.cpD>summary .cpI:after{content:'';position:absolute;right:14px;top:18px;width:9px;height:9px;border-right:2px solid #2EE6C4;border-bottom:2px solid #2EE6C4;transform:rotate(45deg)}"+
 ".cpD[open]>summary .cpI{border-color:#2EE6C4}.cpD[open]>summary .cpI:after{transform:rotate(-135deg);top:22px}"+
 ".cpA{padding:6px 4px 2px 12px}.cpA .stD{margin:0}.cpx img.cpB{cursor:pointer}"+
 ".tecX .tecXH{display:flex;gap:12px;align-items:center}.tecX .tecXH img{width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid #2EE6C4;background:#E9E4D4}"+
 ".tecX .tecXH b{display:block;font-size:1.15rem}.tecXc{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:12px 0 4px}"+
 ".tecXc div{background:rgba(255,255,255,.05);border-radius:10px;padding:8px}.tecXc small{display:block;color:#8E9AA7;font-size:.68rem;letter-spacing:.06em;text-transform:uppercase}.tecXc b{font-size:1rem}"+
 ".tecX details.fold{margin-top:8px}"+
 ".cgL{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 10px;font-size:.78rem;color:#C9C4B4}.cgL i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px;vertical-align:-1px}"+
 ".cgM{margin:0 0 14px}.cgMn{font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#2EE6C4;font-size:.8rem;margin:0 0 6px}"+
 ".cgG{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}.cgH{font-size:.62rem;color:#7F887F;text-align:center;padding-bottom:2px}"+
 ".cgD{min-height:42px;border-radius:7px;background:rgba(255,255,255,.035);padding:3px 3px 2px;display:flex;flex-direction:column;justify-content:space-between;font-size:.66rem;color:#8E978E}"+
 ".cgD.x{background:transparent}.cgD.sel{background:rgba(159,215,182,.24)}.cgD.past{opacity:.55}"+
 ".cgD i{font-style:normal;font-weight:800;font-size:.62rem;color:#0F1318;border-radius:4px;text-align:center;padding:2px 0;line-height:1.1}"+
 ".cgD.now{outline:2px solid #2EE6C4;outline-offset:-1px;color:#E9EEF3}.cgD b{font-size:.6rem;color:#E9EEF3;text-align:center;font-weight:700}"+
 ".cgNx{background:rgba(46,230,196,.1);border:1px solid rgba(46,230,196,.35);border-radius:12px;padding:10px 12px;margin:0 0 12px;font-size:.9rem}"+
 ".kitHw.kitImg{background-size:contain;background-repeat:no-repeat;background-position:center;position:relative}"+
 ".kitHw.kitImg .kitSp{position:absolute;left:24%;right:24%;top:55%;text-align:center;overflow:hidden;white-space:nowrap;font-size:12px!important;font-family:'Space Grotesk',sans-serif;font-weight:900;font-stretch:70%;letter-spacing:.5px;font-size:15px}"+
 ".kitB .kitIm,.kitE .kitIm{display:block;width:64px;height:64px;margin:0 auto;background-size:contain;background-repeat:no-repeat;background-position:center}";
 document.head.appendChild(st)}}catch(e){}

/* ---------- camisa no estilo da loja ---------- */
const K115B=[0,2,5,6,4];
let kitWait=false;
function kitArt(c){if(typeof shirtBase!=="function")return null;const u=shirtBase(K115B[c[2]||0]||0,[c[0],c[1]||c[0]]);
  if(!u&&!kitWait){kitWait=true;setTimeout(()=>{kitWait=false;try{if(scr==="hub")render()}catch(e){}},700)}return u||null}
function k115Kit(R,car){const card=R.querySelector(".kitC");if(!card)return;
  const hw=card.querySelector(".kitHw"),cur=kitOf(car);
  if(hw){const u=kitArt(cur);if(u){const sp=car.spon?String(car.spon.n).replace(/\s*\(.*\)\s*/,""):"";const ink=colDist(cur[0],"#16181A")<160?"#E9EEF3":"#16181A";
    const svg=hw.querySelector("svg.kitBig");if(svg){const box=document.createElement("div");box.style.cssText="width:100%;aspect-ratio:200/222";svg.replaceWith(box)}
    hw.classList.add("kitImg");hw.style.backgroundImage=`url(${u})`;if(sp){const t=document.createElement("span");t.className="kitSp";t.style.color=ink;t.textContent=sp.toUpperCase();hw.appendChild(t)}}}
  try{const ops=kitOpts(car);[...card.querySelectorAll(".kitO .kitB")].forEach((b,i)=>{const o=ops[i];if(!o)return;const u=kitArt(o);if(!u)return;const s=b.querySelector("svg");if(!s)return;
    const sp=document.createElement("span");sp.className="kitIm";sp.style.backgroundImage=`url(${u})`;(s.closest(".kitS")||s).replaceWith(sp)})}catch(e){}
  try{if(typeof KE!=="undefined"&&KE){const ed=card.querySelector(".kitE");const s=ed&&ed.querySelector("svg");const u=kitArt([KE.c[0],KE.c[1],KE.p]);
    if(s&&u){const sp=document.createElement("span");sp.className="kitIm";sp.style.cssText=`background-image:url(${u});width:96px;height:96px`;(s.closest(".kitS")||s).replaceWith(sp)}}}catch(e){}}

/* ---------- Clube ---------- */
const K115A=[["Estádio"],["Sócio-torcedor","Comercial","Marketing"],["Centro de treinamento","Preparação física","Auxiliar técnico"],["Base","Scouting"],["Departamento médico","Psicólogo"]];
const K115F=["estadio","sede","ct","base","clinica"];
const k115H3=(R,t)=>[...R.querySelectorAll(".card")].find(c=>{const h=c.querySelector(":scope > h3, :scope > summary");return h&&h.textContent.trim().toLowerCase().startsWith(t)});
function k115Clube(R,car){
  const cpx=R.querySelector(".cpxC"),estr=k115H3(R,"estrutura do clube"),tec=R.querySelector(".tecC"),money=[...R.querySelectorAll(".card")].find(c=>c.querySelector(":scope > .tiles4")),
    fin=R.querySelector(".fnC"),bolso=k115H3(R,"seu bolso"),vida=R.querySelector(".vidaC"),kit=R.querySelector(".kitC"),pers=k115H3(R,"personalizar"),regras=k115H3(R,"regras"),hist=k115H3(R,"histórico");
  /* prédios que abrem */
  if(cpx&&estr){const st=[...estr.querySelectorAll("details.stD")],find=n=>st.find(d=>{const s=d.querySelector("summary");return s&&s.textContent.trim().startsWith(n)});
    [...cpx.querySelectorAll(".cpI")].forEach((it,i)=>{const L=(K115A[i]||[]).map(find).filter(Boolean);if(!L.length)return;
      const d=document.createElement("details");d.className="cpD";d.id="cpD"+i;const s=document.createElement("summary");it.replaceWith(d);s.appendChild(it);d.appendChild(s);
      const a=document.createElement("div");a.className="cpA";L.forEach(x=>a.appendChild(x));d.appendChild(a)});
    cpx.querySelectorAll("img.cpB").forEach(im=>{const k=K115F.findIndex(f=>(im.getAttribute("src")||"").includes("/"+f+"-"));if(k<0)return;
      im.setAttribute("onclick",`var d=document.getElementById('cpD${k}');if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'})}`);im.setAttribute("alt",["Estádio","Sede e loja","Centro de treinamento","Base","Clínica"][k])});
    const tip=[...estr.querySelectorAll(":scope > p")].map(p=>p.textContent).find(t=>/nível 1 ao 15/.test(t));
    const ft=cpx.querySelector(":scope > p.small");if(ft)ft.textContent="Toque num prédio pra ver e melhorar as áreas dele. Cada área vai do nível 1 ao 15 e o prédio muda de cara a cada 3 níveis. A estrutura é do clube: se você trocar de time, ela fica.";
    estr.remove()}
  /* online: sem salário, bolso nem reputação. O técnico é só o rosto (22/dez) */
  if(car&&car.ol){[bolso,vida].forEach(n=>n&&n.remove())}
  /* você, técnico */
  let tx=null;
  if(car&&car.ol&&tec){tx=document.createElement("div");tx.className="card tecX";const f0=tec.querySelector("summary .tsp,summary img");tx.innerHTML=`<div class="tecXH">${f0?f0.outerHTML:""}<div><b>Seu técnico</b><span class="muted small">O rosto que aparece na beira do campo</span></div></div>`;const d=document.createElement("details");d.className="fold";d.innerHTML="<summary><b>Trocar o rosto</b></summary>";const G=tec.querySelector(".tecG");if(G)d.appendChild(G);tx.appendChild(d);tec.remove();const rf=money&&[...money.querySelectorAll(":scope > details.fold")].find(d=>/Você, técnico/.test(d.textContent));if(rf)rf.remove()}
  else if(bolso||vida||tec){tx=document.createElement("div");tx.className="card tecX";
    const face=tec&&tec.querySelector("summary img"),repT=money&&[...money.querySelectorAll(".tiles4 > div")].find(d=>/Reputação/.test(d.textContent));
    const rep=repT?(repT.querySelector("b")||repT).textContent.trim():"";
    const vt=vida&&vida.querySelector(".vidaT"),vals=vt?[...vt.children].map(d=>[(d.querySelector("small")||d.firstChild||{}).textContent||"",(d.querySelector("b")||{}).textContent||""]):[];
    tx.innerHTML=`<div class="tecXH">${face?face.outerHTML:""}<div><b>Você, técnico</b><span class="muted small">Reputação ${esc(rep)}</span></div></div>`+(vals.length?`<div class="tecXc">${vals.map(v=>`<div><small>${esc(v[0])}</small><b>${esc(v[1])}</b></div>`).join("")}</div>`:"");
    const fold=(t,sub,nodes)=>{nodes=nodes.filter(Boolean);if(!nodes.length)return;const d=document.createElement("details");d.className="fold";d.innerHTML=`<summary><b>${t}</b>${sub?` <span class="muted small">${sub}</span>`:""}</summary>`;nodes.forEach(n=>d.appendChild(n));tx.appendChild(d)};
    if(bolso){bolso.querySelector(":scope > h3")?.remove();fold("Salário e bolso","quanto entra pra você",[...bolso.childNodes])}
    if(vida){vida.querySelector(":scope > h3")?.remove();vt&&vt.remove();fold("Investir e comprar","casa, carro, jatinho",[...vida.childNodes])}
    const repF=money&&[...money.querySelectorAll(":scope > details.fold")].find(d=>/Você, técnico/.test(d.textContent));
    if(repF){const s=repF.querySelector("summary");fold("Reputação","como sobe e o que libera",[...repF.childNodes].filter(n=>n!==s));repF.remove()}
    if(tec){const s=tec.querySelector("summary");fold("Trocar o rosto","",[...tec.childNodes].filter(n=>n!==s))}
    [bolso,vida,tec].forEach(n=>n&&n.remove())}
  /* ordem */
  const order=[cpx,money,fin,kit,tx,pers,regras,hist].filter(Boolean);if(!order.length)return;
  const first=[...R.querySelectorAll(".card")].find(c=>order.includes(c))||R.querySelector(".saveC");
  const mk=document.createElement("i");if(first&&first.parentNode)first.before(mk);else{const sv=R.querySelector(".saveC");sv?sv.before(mk):R.appendChild(mk)}
  const frag=document.createDocumentFragment();order.forEach(n=>frag.appendChild(n));mk.replaceWith(frag)}

/* ---------- calendário em grade ---------- */
const K115S={liga:null,nac:"CN",est:"EST",sup:"SUP",pra:"PRA",smund:"SM",cont:"CE",mund:"MUN",copa:"COPA",fifa:"SEL"};
calScrH=function(S){const car=S.car,T=S.season;if(!T||!T.cal)return "";if(T.cal.some(e=>!e.t))calDates(S);
  const ev=T.cal.map((e,i)=>[e,i]).filter(([e])=>e.t);if(!ev.length)return "";
  const dayK=t=>{const d=new Date(t);return d.getUTCFullYear()*10000+d.getUTCMonth()*100+d.getUTCDate()};
  const map={},sel={};ev.forEach(([e,i])=>{(map[dayK(e.t)]=map[dayK(e.t)]||[]).push([e,i]);if(e.type==="fifa")for(let k=0;k<14;k++)sel[dayK(addD(new Date(e.t),k).getTime())]=1});
  const opp=e=>{try{if(e.type==="liga"){const o=eventOpp(T,e);return T.tab[o]?T.tab[o].name:""}}catch(x){}return ""};
  const lab=e=>e.type==="liga"?"R"+(e.r+1):(K115S[e.type]||String(e.type).slice(0,3).toUpperCase());
  const col=e=>(CALC[e.type]||CALC.liga)[0];
  const t0=new Date(ev[0][0].t),t1=new Date(ev[ev.length-1][0].t+13*864e5);
  const months=[];for(let y=t0.getUTCFullYear(),m=t0.getUTCMonth();y*12+m<=t1.getUTCFullYear()*12+t1.getUTCMonth();m++){if(m>11){m=0;y++}months.push([y,m])}
  const nowE=T.cal[T.step];
  const nx=nowE&&nowE.t?`<div class="cgNx"><b>Próximo:</b> ${dTxt(nowE.t)} · ${esc(nowE.type==="liga"?"Rodada "+(nowE.r+1)+(opp(nowE)?" contra "+opp(nowE):""):evLabel(nowE))}</div>`:"";
  const types=[...new Set(ev.map(([e])=>e.type))].filter(k=>CALC[k]);
  const grid=([y,m])=>{const first=new Date(Date.UTC(y,m,1)),lead=(first.getUTCDay()+6)%7,days=new Date(Date.UTC(y,m+1,0)).getUTCDate();let cells="";
    for(let k=0;k<lead;k++)cells+=`<div class="cgD x"></div>`;
    for(let d=1;d<=days;d++){const k=y*10000+m*100+d,L=map[k]||[],e=L[0];const now=L.some(([,i])=>i===T.step),past=L.length&&L.every(([,i])=>i<T.step);
      const res=e?((car.calRes||{})[car.year+"-"+e[1]]||""):"";
      const tt=L.map(([x])=>(x.type==="liga"?"Rodada "+(x.r+1)+(opp(x)?" · "+opp(x):""):evLabel(x))).join(" / ");
      cells+=`<div class="cgD${sel[k]?" sel":""}${now?" now":""}${past?" past":""}"${tt?` title="${esc(tt)}"`:""}><span>${d}</span>${e?`<i style="background:${col(e[0])}">${lab(e[0])}</i>`:""}${res?`<b>${esc(res)}</b>`:""}</div>`}
    return `<div class="cgM"><div class="cgMn">${MESF[m]}</div><div class="cgG">${["S","T","Q","Q","S","S","D"].map(x=>`<div class="cgH">${x}</div>`).join("")}${cells}</div></div>`};
  return `<div class="card calC"><h3>Calendário ${CALY0+(car.year||1)}</h3>${nx}<div class="cgL">${types.map(k=>`<span><i style="background:${CALC[k][0]}"></i>${CALC[k][1]}</span>`).join("")}</div>
   ${months.map(grid).join("")}<p class="small muted" style="margin:4px 0 0">R = rodada da liga. Nas semanas de seleção os clubes não jogam. Pausa no meio da temporada: ${BRKW} semanas, pré-temporada: ${PREW}.</p></div>`};

/* ---------- datas: seleção com 2 semanas livres ---------- */
{const _cd=calDates;calDates=function(S){_cd.apply(this,arguments);try{const car=S.car,T=S.season;if(!car||!T||!T.cal)return;
  const lg=T.cal.filter(e=>e.type==="liga"),n=lg.length,nf=T.cal.filter(e=>e.type==="fifa").length;if(!n||!nf)return;
  const F=calFrame(car),half=Math.floor(n/2),free=F.span-F.brk-nf*2,extra=Math.max(0,n-free);
  const ex=Math.min(extra,Math.floor(n/2)),dbl=new Set();for(let i=0;i<n-1;i++)if(Math.floor((i+1)*ex/n)>Math.floor(i*ex/n))dbl.add(i);
  const sun=w=>addD(F.d0,w*7).getTime();let w=0,li=0,last=null,lastWed=false,mid=0;
  T.cal.forEach(e=>{if(e.type==="liga"){if(li===half&&li>0)w+=F.brk;if(dbl.has(li)){e.t=sun(w)-4*864e5;e.wk=w;lastWed=true}else{e.t=sun(w);e.wk=w;w++;lastWed=false}li++;last=e;mid=0;return}
    if(!last)return;
    if(e.type==="fifa"){e.t=lastWed?last.t+864e5:sun(w-1)+4*864e5;e.wk=w;e.fw=2;w+=2;lastWed=false;mid=0;return}
    mid++;e.wk=last.wk;e.t=last.t+(lastWed?mid:3+mid)*864e5});
  T.brkW=half}catch(e){logE(e)}}}

/* ---------- aplica nas telas ---------- */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);if(typeof document==="undefined"||!S||!S.car||S.mode!=="carr")return h;
  try{if(S.season&&S.season.cal&&!S.season.cd115){S.season.cd115=1;calDates(S)}}catch(e){logE(e)}
  try{const tp=document.createElement("template");tp.innerHTML=h;const R=tp.content;
    if(htab!=="jogo"){const e=R.querySelector(".evL");if(e)e.remove()}
    if(htab==="car"){k115Clube(R,S.car);k115Kit(R,S.car)}
    h=tp.innerHTML}catch(e){logE(e)}return h}}
{const _cs=carSeason;carSeason=function(){const r=_cs.apply(this,arguments);try{if(S&&S.season)S.season.cd115=1}catch(e){}return r}}
