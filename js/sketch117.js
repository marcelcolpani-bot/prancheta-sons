/* sketch 117 (07/dez): pedidos do Marcel.
   1. Auxiliar técnico com nome e rosto, botão "O que está errado?": olha o time e aponta até 3 problemas, cada um com atalho.
      Abre sozinho depois de 3 derrotas seguidas.
   2. Deixar com o auxiliar: treino, renovações, coletiva e escalação nas copas menores.
   7. Comparar 2 jogadores lado a lado no mercado.
   8. Funcionários com nome e rosto (auxiliar, olheiro, preparador, médico, psicólogo, coordenador da base). Conversar com cada um.
   9. Dia da base: a garotada chega com um momento próprio.
   +  Tutorial da 1ª pré-temporada da Carreira: uma lição por semana, sobre coisas que o tutorial inicial não cobre. */
try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=
 ".axC{padding:12px 14px!important}.axH{display:flex;align-items:center;gap:10px}.axH .tsp{width:44px;height:44px;border-radius:50%;flex:none;border:2px solid #2EE6C4;background-color:#E9E4D4}"+
 ".axH div{flex:1;min-width:0}.axH b{display:block}.axH small{color:#8E9AA7}.axH .btn{width:auto;margin:0;padding:8px 12px;font-size:.92rem}"+
 ".axL{margin:10px 0 0;display:flex;flex-direction:column;gap:8px}.axI{background:rgba(255,255,255,.05);border-radius:10px;padding:9px 10px;border-left:3px solid #2EE6C4}"+
 ".axI.s3{border-left-color:#E2786B}.axI.s1{border-left-color:#6FD39A}.axI p{margin:0 0 6px;font-size:.92rem}.axI .chip{font-size:.82rem}"+
 ".axD{margin-top:10px}.axD summary{cursor:pointer}.axT{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}"+
 ".tuP{border:1px solid rgba(46,230,196,.45)!important;background:linear-gradient(180deg,rgba(46,230,196,.10),rgba(46,230,196,.03))!important}"+
 ".tuP small{color:#2EE6C4;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.72rem}.tuP h3{margin:4px 0 6px}.tuP .row{gap:6px;margin-top:8px}"+
 ".cmpC table{width:100%;border-collapse:collapse;font-size:.86rem}.cmpC td{padding:5px 2px;vertical-align:middle}.cmpC td.n{width:46px;font-size:.8rem;text-align:center;font-weight:800}"+
 ".cmpC .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.08);position:relative;overflow:hidden}.cmpC .bar i{position:absolute;top:0;bottom:0;border-radius:4px}"+
 ".cmpC .L i{right:0;background:#7DB7E8}.cmpC .Rr i{left:0;background:#2EE6C4}.cmpC .lb2{text-align:center;color:#8E9AA7;font-size:.72rem;letter-spacing:.04em}.cmpC td.w{color:#6FD39A}"+
 ".stfR{display:flex;align-items:center;gap:10px;margin:8px 0 2px;padding:8px;border-radius:10px;background:rgba(255,255,255,.04)}.stfR .tsp{width:38px;height:38px;border-radius:50%;flex:none;background-color:#E9E4D4}"+
 ".stfR div{flex:1;min-width:0}.stfR small{color:#8E9AA7;display:block}.stfQ{margin:6px 0 0;font-size:.88rem;background:rgba(46,230,196,.08);border-radius:8px;padding:8px}"+
 ".bdH{text-align:center;padding:18px 14px!important;background:radial-gradient(circle at 50% 0,rgba(46,230,196,.25),transparent 70%),#171D24!important}"+
 ".bdH>small{color:#2EE6C4;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.bdH h2{margin:6px 0 4px;font-size:1.9rem}.bdH .stfR{text-align:left;margin-top:12px}"+
 ".bdIn .plist>*{animation:bdUp .55s ease both}.bdIn .plist>*:nth-child(2){animation-delay:.12s}.bdIn .plist>*:nth-child(3){animation-delay:.24s}.bdIn .plist>*:nth-child(4){animation-delay:.36s}.bdIn .plist>*:nth-child(5){animation-delay:.48s}"+
 "@keyframes bdUp{from{opacity:0;transform:translateY(24px) scale(.92)}to{opacity:1;transform:none}}";document.head.appendChild(st)}}catch(e){}

/* ================= funcionários ================= */
const STF17={aux:["Auxiliar técnico","aux"],olh:["Olheiro-chefe","olh"],fis:["Preparador físico","fis"],med:["Médico","med"],psi:["Psicólogo","psi"],base:["Coordenador da base","base"]};
function stf17(car,k){car.staff=car.staff||{};const lv=(()=>{try{return stOf(car)[STF17[k][1]]||1}catch(e){return 1}})();let s=car.staff[k];
  if(!s||s.club!==car.me){let used=new Set(Object.values(car.staff).map(x=>x&&x.n));let n;try{n=mkName("BR",used)}catch(e){n="Carlos Souza"}
    const f=1+((hsh(car.me+k+(car.year||1))>>>0)%12);car.staff[k]=s={n,f:f===car.tec?(f%12)+1:f,lv,club:car.me}}
  else if(lv>s.lv){const old=s.n;let n;try{n=mkName("BR",new Set([old]))}catch(e){n=old}s.n=n;s.f=(s.f%12)+1;s.lv=lv;car.stfNews=(car.stfNews||[]).concat([STF17[k][0]+": chegou "+n+", mais experiente, no lugar de "+old+"."])}
  return s}
const stfFace=(s,cls)=>typeof tecSp==="function"?tecSp(s.f,2,cls||""):"";

/* ================= 1. o que está errado ================= */
const jg17=S=>{try{const T=S.season;return T.cal.slice(0,T.step).filter(e=>e.type==="liga").length}catch(e){return 0}};
const SEC17={GOL:"goleiro",ZAG:"zagueiro",LAT:"lateral",VOL:"volante",MEI:"meia",PON:"ponta",ATA:"atacante"};
function ax17(S){const car=S.car,F=[],xi=S.slots.filter(z=>z.p),P=xi.map(z=>z.p),bench=(S.bench||[]).filter(Boolean),nm=p=>p.short||p.name;
  const add=(sev,txt,btn)=>F.push({sev,txt,btn});
  /* lesionado escalado */
  const inj=xi.filter(z=>z.p.unav>0);if(inj.length)add(3,`${nm(inj[0].p)} está machucado e está na escalação.`,["Arrumar a escalação","axXI"]);
  /* fora de posição */
  const fp=xi.filter(z=>z.pos&&!canPlay(z.p,z.pos)&&!(z.p.unav>0));fp.slice(0,1).forEach(z=>add(3,`${nm(z.p)} está fora de posição: joga de ${SEC17[z.pos]||z.pos} mas é ${SEC17[z.p.pos[0]]||z.p.pos[0]}.`,["Arrumar a escalação","axXI"]));
  /* melhor no banco */
  if(!fp.length){const sc=(p,pos)=>(p.unav>0?-999:0)+ovrAt(p,pos)*(0.72+0.28*(p.sta==null?100:p.sta)/100)+(canPlay(p,pos)?8:0);
    for(const z of xi){const b=bench.filter(q=>canPlay(q,z.pos)&&!(q.unav>0)).sort((a,c)=>sc(c,z.pos)-sc(a,z.pos))[0];if(b&&sc(b,z.pos)>sc(z.p,z.pos)+6){add(2,`${nm(b)} está no banco e hoje rende mais que ${nm(z.p)} de ${SEC17[z.pos]}.`,["Escalar o melhor time","axXI"]);break}}}
  /* capitão */
  try{const c=capP(S);if(c&&(c.moral||0)<=-1.5)add(3,`Seu capitão, ${nm(c)}, está com a moral baixa e puxa o grupo pra baixo. Troque a braçadeira ou levante ele.`,["Ver o capitão","axTab","elenco"]);
    else if(c&&perfOf(c)!=="Líder"){const l=P.find(p=>pKnown(p)&&perfOf(p)==="Líder"&&(p.moral||0)>=0);if(l)add(1,`${nm(l)} é Líder e está bem. Com a braçadeira ele segura o grupo melhor que ${nm(c)}.`,["Ver o capitão","axTab","elenco"])}}catch(e){}
  /* moral do grupo */
  const mm=P.length?P.reduce((a,p)=>a+(p.moral||0),0)/P.length:0;if(mm<=-1)add(3,`O grupo está pra baixo (moral média ${f1(mm)}). Depois do jogo, apoiar ou acalmar funciona melhor que cobrar.`,["Ver o elenco","axTab","elenco"]);
  /* última fala no vestiário */
  const vl=car.vlast;if(vl&&vl.k==="cobrar"&&vl.res>0)add(2,"Você cobrou o grupo depois de uma vitória. Quem se dedicou sente injustiça.",null);
  else if(vl&&vl.k==="elogiar"&&vl.res<0&&vl.mg<=-2)add(2,"Você elogiou o time depois de uma derrota feia. O grupo relaxa.",null);
  if((car.vtk||[]).length>=3&&car.vtk.slice(-3).every(k=>k&&k===car.vtk[car.vtk.length-1])&&car.vtk[car.vtk.length-1]!=="nada")add(2,`Você repetiu "${VFN[car.vtk[car.vtk.length-1]]}" nos últimos 3 jogos. A mesma fala toda hora perde efeito.`,null);
  /* cansaço */
  const tir=P.filter(p=>(p.sta||100)<72);if(tir.length>=3)add(2,`${tir.length} titulares chegam cansados (abaixo de 72% de fôlego). Poupe alguém ou faça treino físico.`,["Ver o treino","axTab","elenco"]);
  /* gols */
  try{const st=standing(S.season),me=st.find(c=>c.me),j=jg17(S);if(me&&j>=4){const ga=(me.ga||0)/j,gf=(me.gf||0)/j;
    if(ga>=1.8&&car.train!=="df")add(2,`O time toma ${f1(ga)} gols por jogo. Um treino defensivo e um plano mais fechado ajudam.`,["Ver o treino","axTab","elenco"]);
    else if(gf<=0.8&&car.train!=="fin"&&car.train!=="of")add(2,`O time faz só ${f1(gf)} gol por jogo. Treino de finalização ou ofensivo ajuda.`,["Ver o treino","axTab","elenco"])}}catch(e){}
  /* insatisfeitos */
  const sad=squad(S).filter(p=>p.sad||(p.prom&&p.prom.b>=3));if(sad.length)add(1,`${nm(sad[0])} está insatisfeito${sad.length>1?" (e mais "+(sad.length-1)+")":""}. Jogador chateado rende menos.`,["Ver o elenco","axTab","elenco"]);
  /* ponto fraco */
  try{const avg=P.reduce((a,p)=>a+p.ovr,0)/Math.max(1,P.length),w=xi.slice().sort((a,b)=>ovrAt(a.p,a.pos)-ovrAt(b.p,b.pos))[0];
    if(w&&ovrAt(w.p,w.pos)<avg-7)add(1,`O ponto mais fraco é o ${SEC17[w.pos]} (${Math.round(ovrAt(w.p,w.pos))}), bem abaixo da média do time (${Math.round(avg)}). Vale olhar o mercado.`,["Procurar "+SEC17[w.pos],"askGo",w.pos])}catch(e){}
  F.sort((a,b)=>b.sev-a.sev);
  if(!F.length){let t="Não vejo nada errado no time.";try{const L=(car.world[car.div]||[]),r=L.length?L.reduce((a,c)=>a+(c.r||0),0)/L.length:0,av=P.reduce((a,p)=>a+p.ovr,0)/Math.max(1,P.length);
    t+=r&&av<r-1?` O elenco (média ${Math.round(av)}) está abaixo da média da divisão (${Math.round(r)}): o caminho é reforçar no mercado e dar tempo pros garotos.`:" Às vezes é fase: mantenha o plano e confira o adversário antes de cada jogo."}catch(e){}
    F.push({sev:1,txt:t,btn:null})}
  return F.slice(0,3)}
let AX17=false;
function axCardH(S){const car=S.car,s=stf17(car,"aux"),open=AX17||car.axAuto===car.played;const F=open?ax17(S):[];const D=car.dlg||{};
  const tg=(k,n)=>`<button class="chip" data-act="dlgT" data-v="${k}" aria-pressed="${!!D[k]}">${n}</button>`;
  return `<div class="card axC"><div class="axH">${stfFace(s)}<div><b>${esc(s.n)}</b><small>seu auxiliar técnico</small></div>${open?`<button class="chip" data-act="axX">Fechar</button>`:`<button class="btn" data-act="axGo">O que está errado?</button>`}</div>
   ${open?`<div class="axL">${car.axAuto===car.played&&!AX17?`<p class="small" style="margin:0">Três derrotas seguidas. Olhei os jogos:</p>`:""}${F.map(f=>`<div class="axI s${f.sev}"><p>${esc(f.txt)}</p>${f.btn?`<button class="chip" data-act="${f.btn[1]}" data-v="${esc(f.btn[2]||"")}">${esc(f.btn[0])}</button>`:""}</div>`).join("")}</div>`:""}
   <details class="axD"${Object.values(D).some(Boolean)?"":""}><summary class="small"><b>Deixar com o auxiliar</b> <span class="muted">${Object.values(D).filter(Boolean).length?Object.values(D).filter(Boolean).length+" ligado(s)":"você cuida de tudo"}</span></summary>
    <div class="axT">${tg("trn","Treino da semana")}${tg("ren","Renovações")}${tg("pr","Coletiva")}${tg("cup","Escalação nas copas menores")}</div>
    <p class="small muted" style="margin:8px 0 0">Ligado, ele decide por você. Dá pra desligar quando quiser.</p></details></div>`}

/* ================= tutorial da 1ª pré-temporada ================= */
const TUP17=[["Treino da semana","Toda semana você escolhe o foco do treino na aba Time. Físico recupera o fôlego, Tático melhora o entrosamento, Finalização ajuda quem não faz gol. Quer pensar menos nisso? O auxiliar pode cuidar.","Ver o treino","elenco"],
 ["Contratar é negociar","Contratar tem 2 conversas: primeiro com o clube (o preço), depois com o jogador (salário e papel no time). O olheiro mostra a faixa que o clube aceita. Prometeu que ele seria titular e não cumpriu? Ele cobra.","Abrir o mercado","merc"],
 ["Contratos e vendas","Jogador no último ano de contrato pode sair de graça no fim. Renove quem importa e venda quem não joga. As propostas pelos seus jogadores chegam enquanto a janela está aberta.","Ver propostas","merc"],
 ["Dinheiro e estrutura","O caixa paga a folha de salários. Estádio, sócio-torcedor e comercial trazem receita; CT, departamento médico e base melhoram o time. Toque nos prédios do complexo pra ver cada um.","Abrir o clube","car"],
 ["Calendário","A temporada tem liga, copas e estadual. Nas datas de seleção os clubes param 2 semanas. Nas copas menores, rodar o elenco poupa os titulares pra liga.","Ver o calendário","cal"],
 ["Seu auxiliar","Se o time não engrenar, toque em \"O que está errado?\" no card do auxiliar: ele olha os jogos e aponta o problema. Ele também pode cuidar do treino, das renovações, da coletiva e da escalação nas copas menores.",null,null]];
function tuP17(S){const car=S.car;if(!car||car.year!==1||car.ol)return null;const t=car.tutP||{n:0};if(t.off||t.n>=TUP17.length)return null;
  if(!(typeof preOf==="function"&&preOf(car,S.season))&&(car.played||0)>8)return null;return t.n}
function tuPH(S){const i=tuP17(S);if(i==null)return "";const L=TUP17[i];
  return `<div class="card tuP"><small>Pré-temporada · lição ${i+1} de ${TUP17.length}</small><h3>${L[0]}</h3><p class="small" style="margin:0">${L[1]}</p>
   <div class="row">${L[2]?`<button class="chip" data-act="tuPGo" data-v="${L[3]}">${L[2]}</button>`:""}<button class="chip" data-act="tuPOk">Entendi</button><button class="chip" data-act="tuPOff">Já sei jogar</button></div></div>`}

/* ================= 7. comparar ================= */
let CMP17=null;
const ATL17=[["VEL","Velocidade"],["PAS","Passe"],["FIN","Finalização"],["MAR","Marcação"],["FIS","Físico"],["AER","Jogo aéreo"]];
function cmpH(S,sel){const p=sel.p,pos=p.pos[0],mine=squad(S).filter(q=>q.pos.includes(pos)).sort((a,b)=>ovrAt(b,pos)-ovrAt(a,pos)).slice(0,4);if(!mine.length)return "";
  const q=mine.find(x=>x.id===CMP17)||mine[0],rows=pos==="GOL"?[["GOL","Goleiro"]]:ATL17;
  const line=(lab,a,b,fmt)=>{const mx=Math.max(a,b,1);return `<tr><td class="n${a>b&&!fmt?" w":""}">${fmt?fmt(a):Math.round(a)}</td><td><div class="bar L"><i style="width:${Math.round(a/mx*100)}%"></i></div></td><td class="lb2">${lab}</td><td><div class="bar Rr"><i style="width:${Math.round(b/mx*100)}%"></i></div></td><td class="n${b>a&&!fmt?" w":""}">${fmt?fmt(b):Math.round(b)}</td></tr>`};
  return `<div class="card cmpC"><h3>Comparar com o seu</h3><div class="row" style="gap:6px;flex-wrap:wrap;margin:0 0 8px">${mine.map(x=>`<button class="chip" data-act="cmpP" data-v="${x.id}" aria-pressed="${x.id===q.id}">${esc(x.short||x.name)} ${x.ovr}</button>`).join("")}</div>
   <table><tr><td class="n" colspan="2" style="text-align:left;color:#7DB7E8">${esc(q.short||q.name)}</td><td></td><td class="n" colspan="2" style="text-align:right;color:#2EE6C4">${esc(p.short||p.name)}</td></tr>
   ${line("Nível na posição",ovrAt(q,pos),ovrAt(p,pos))}${line("Idade",q.age||0,p.age||0)}${pKnown(p)||true?line("Potencial",q.pot||q.ovr,p.pot||p.ovr):""}
   ${rows.map(([k,n])=>line(n,(q.a||{})[k]||0,(p.a||{})[k]||0)).join("")}
   ${line("Salário por ano",wage(q),wage(p),v=>money(v))}</table></div>`}

/* ================= 8. funcionários no complexo ================= */
let STQ17=null;
function stfQ(S,k){const car=S.car,sq=squad(S),xi=S.slots.filter(z=>z.p).map(z=>z.p),nm=p=>p.short||p.name;
  if(k==="aux"){const f=ax17(S)[0];return f?f.txt:"Tudo certo por aqui."}
  if(k==="fis"){const t=xi.filter(p=>(p.sta||100)<75);return t.length?`${t.length} titulares abaixo de 75% de fôlego: ${t.slice(0,3).map(nm).join(", ")}.`:"O time está descansado. Dá pra apertar no treino."}
  if(k==="med"){const t=sq.filter(p=>p.unav>0);return t.length?t.slice(0,3).map(p=>`${nm(p)}: ${pl(p.unav,"jogo","jogos")} fora`).join("; ")+".":"Ninguém no departamento médico."}
  if(k==="psi"){const t=sq.slice().sort((a,b)=>(a.moral||0)-(b.moral||0)).slice(0,2);return t.length?t.map(p=>`${nm(p)} (${pKnown(p)?perfOf(p):"perfil ainda escondido"}, moral ${f1(p.moral||0)})`).join(" e ")+" precisam de atenção.":"Grupo tranquilo."}
  if(k==="olh"){const pos=Object.keys(SEC17).map(ps=>[ps,Math.max(0,...xi.filter(p=>p.pos.includes(ps)).map(p=>p.ovr))]).filter(x=>x[1]>0).sort((a,b)=>a[1]-b[1])[0];return pos?`Se for contratar, eu começaria pelo ${SEC17[pos[0]]}: o melhor que temos ali é ${pos[1]}.`:"Elenco equilibrado."}
  if(k==="base"){const p=sq.filter(isProm).sort((a,b)=>(b.pot-b.ovr)-(a.pot-a.ovr))[0];return p?`${nm(p)}, ${p.age} anos, pode chegar a ${p.pot}. Precisa de minutos.`:"Nenhum garoto pronto pra subir agora."}
  return ""}
const STB17=[["est"],["sede"],["ct","fis","aux"],["base","olh"],["med","psi"]];
function stfRowH(S,k){const s=stf17(S.car,k);const open=STQ17===k;
  return `<div class="stfR">${stfFace(s)}<div><b>${esc(s.n)}</b><small>${STF17[k][0]}, nível ${s.lv}</small></div><button class="chip" data-act="stfQ" data-v="${k}">${open?"Fechar":"Conversar"}</button></div>${open?`<p class="stfQ">${esc(stfQ(S,k))}</p>`:""}`}

/* ================= 9. dia da base ================= */
let BD17=null;
function bdHeroH(S){const car=S.car,w=car.win,pk=w&&w.packs[w.i];if(!pk||pk.k!=="base")return "";const s=stf17(car,"base"),best=pk.pl.slice().sort((a,b)=>(b.pot||b.ovr)-(a.pot||a.ovr))[0];
  const line=best?`O ${esc(best.short||best.name)}, ${best.age} anos, é o que mais me chamou atenção: pode chegar a ${best.pot||best.ovr}.`:"Turma esforçada este ano.";
  return `<div class="card bdH"><small>Dia da base · ano ${car.year}</small><h2>A garotada chegou</h2><p class="small" style="margin:0">${pk.pl.length} garotos da base do ${esc(car.me)} se apresentam hoje.</p>
   <div class="stfR">${stfFace(s)}<div><b>${esc(s.n)}</b><small>coordenador da base</small><p class="small" style="margin:4px 0 0">"${line}"</p></div></div></div>`}

/* ================= ganchos ================= */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);if(typeof document==="undefined"||!S||!S.car||S.mode!=="carr"||S.car.ol)return h;
  try{const tp=document.createElement("template");tp.innerHTML=h;const R=tp.content,car=S.car;let ch=false;
    if(htab==="jogo"){const anchor=R.querySelector(".evL")||R.querySelector(".hdStrip")||R.querySelector(".clubH");const box=document.createElement("div");box.innerHTML=tuPH(S)+axCardH(S);
      if(car.stfNews&&car.stfNews.length){box.insertAdjacentHTML("afterbegin",`<div class="card"><small class="muted">Comissão técnica</small>${car.stfNews.map(t=>`<p class="small" style="margin:4px 0 0">${esc(t)}</p>`).join("")}</div>`);car.stfNews=[]}
      if(anchor&&anchor.parentNode){anchor.after(...box.childNodes);ch=true}}
    if(htab==="car"){STB17.forEach((ks,i)=>{const d=R.querySelector("#cpD"+i+" .cpA");if(!d)return;ks.filter(k=>STF17[k]).forEach(k=>d.insertAdjacentHTML("afterbegin",stfRowH(S,k)));ch=true})}
    if(htab==="merc"&&typeof mk!=="undefined"&&mk.sel!=null&&mk.tab==="buy"){const f=R.querySelector("#selF");if(f){let sel=null;try{sel=mkList(S,mk.src).find(x=>x.p.id===mk.sel)}catch(e){}if(sel){f.insertAdjacentHTML("afterend",cmpH(S,sel));ch=true}}}
    if(ch)h=tp.innerHTML}catch(e){logE(e)}return h}}
{const _vj=V.janela;V.janela=function(){let h=_vj.apply(this,arguments);try{const car=S.car,w=car.win,pk=w&&w.packs[w.i];if(!pk||pk.k!=="base"||typeof document==="undefined")return h;
  const k=car.year+":"+w.i,first=BD17!==k;BD17=k;const hero=bdHeroH(S);
  h=h.replace(/(<div class="top">[\s\S]*?<\/div>\s*<div class="prog">[\s\S]*?<\/div>)/,"$1"+hero);if(first)h=h.replace('<div class="pack">','<div class="pack bdIn">')}catch(e){logE(e)}return h}}
/* vestiário: guarda a última fala pra o auxiliar avaliar */
{const _vp=vPost;vPost=function(S,M,res,mg){const r=_vp.apply(this,arguments);try{const car=S.car,k=(M.vp||{}).k||"";car.vlast={k,res,mg:(M.gf||0)-(M.ga||0)};car.vtk=(car.vtk||[]).concat([k]).slice(-5)}catch(e){}return r}}
/* 3 derrotas seguidas: o auxiliar aparece aberto */
{const _cr=carRec;carRec=function(S,M){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(car&&(car.fxS||0)<=-3&&car.axY!==car.year+":"+Math.floor((car.played||0)/3))car.axAuto=car.played}catch(e){}return r}}

/* ---- delegar ---- */
function dlgTrain(S){const car=S.car,xi=S.slots.filter(z=>z.p).map(z=>z.p),sta=xi.reduce((a,p)=>a+(p.sta||100),0)/Math.max(1,xi.length);let k="eq";
  try{const me=standing(S.season).find(c=>c.me),j=jg17(S);if(sta<80)k="fis";else if(j>=3&&me.ga/j>=1.6)k="df";else if(j>=3&&me.gf/j<=0.9)k="fin";else if(j>=3)k="tat"}catch(e){if(sta<80)k="fis"}car.train=k}
const CUPMIN17=ev=>ev&&(ev.type==="est"||ev.type==="sup"||(ev.type==="nac"&&(ev.stage||0)<=1));
function dlgCup(S){const xi=S.slots.filter(z=>z.p),bench=S.bench||[];let n=0;
  xi.forEach(z=>{const p=z.p;if((p.sta||100)>=78||n>=4)return;let bi=-1,bv=-1e9;bench.forEach((q,i)=>{if(!q||q.unav>0||!canPlay(q,z.pos)||(q.sta||100)<88)return;const v=ovrAt(q,z.pos);if(v>bv){bv=v;bi=i}});
    if(bi>=0&&bv>=ovrAt(p,z.pos)-8){const q=bench[bi];bench[bi]=p;z.p=q;n++}});return n}
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;
  if(a==="axGo"){AX17=true;render();return true}
  if(a==="axX"){AX17=false;if(car){car.axAuto=null;car.axY=car.year+":"+Math.floor((car.played||0)/3)}render();return true}
  if(a==="axTab"){htab=v||"elenco";render();try{window.scrollTo(0,0)}catch(e){}return true}
  if(a==="axXI"){try{bestXI(S);S.ent=entros(S);fmsg="O auxiliar escalou o melhor time disponível."}catch(e){logE(e)}AX17=false;save();htab="elenco";render();return true}
  if(a==="dlgT"&&car){car.dlg=car.dlg||{};car.dlg[v]=!car.dlg[v];save();render();return true}
  if(a==="tuPOk"&&car){car.tutP=car.tutP||{n:0};car.tutP.n++;save();render();return true}
  if(a==="tuPOff"&&car){car.tutP=car.tutP||{n:0};car.tutP.off=true;save();render();return true}
  if(a==="tuPGo"&&car){car.tutP=car.tutP||{n:0};car.tutP.n++;save();htab=v;if(v==="merc"&&typeof mk!=="undefined")mk.tab=car.tutP.n===3?"bids":"buy";render();try{window.scrollTo(0,0)}catch(e){}return true}
  if(a==="cmpP"){CMP17=+v||v;render();return true}
  if(a==="stfQ"){STQ17=STQ17===v?null:v;render();return true}
  if(a==="prep"&&car&&car.dlg){try{if(car.dlg.trn)dlgTrain(S);const T=S.season,ev=seasonEvent(T,S);if(car.dlg.cup&&CUPMIN17(ev)){const n=dlgCup(S);if(n)car.dlgNote="O auxiliar poupou "+pl(n,"titular cansado","titulares cansados")+" nesta copa."}}catch(e){logE(e)}}
  return _c.apply(this,arguments)}}
/* coletiva: o auxiliar responde */
{const _ph=prH;prH=function(){try{const car=S&&S.car;if(car&&car.dlg&&car.dlg.pr&&M){if(M.pr===undefined){try{M.pr=prMake(S,M,false)}catch(e){M.pr=null}}
  const P=M.pr;if(P&&!P.done){P.t="desc";P.a=null;P.pid=null;prGo(S,M,P);P.res="O auxiliar foi à coletiva por você. "+(P.res||"");save()}}}catch(e){logE(e)}return _ph.apply(this,arguments)}}
/* renovações: o auxiliar resolve e segue */
{const _go=go;go=function(t){const r=_go.apply(this,arguments);try{const car=S&&S.car;if(t==="renov"&&car&&car.dlg&&car.dlg.ren){const L=renList(S),sq=squad(S),avg=sq.reduce((a,p)=>a+p.ovr,0)/Math.max(1,sq.length);let k=0,o=0;
  L.forEach(y=>{const p=y.p,keep=(p.age||25)<=30&&p.ovr>=avg-4||isProm(p)||p.ovr>=avg+2;renAns(S,p.id,keep);keep?k++:o++});
  if(!renList(S).length){carWin(S);wsel=null;fmsg="O auxiliar cuidou das renovações: "+pl(k,"renovado","renovados")+(o?", "+pl(o,"liberado","liberados"):"")+".";save();return _go("janela")}}}catch(e){logE(e)}return r}}
/* aviso do auxiliar na preparação */
{const _vp=V.pre;if(_vp)V.pre=function(){let h=_vp.apply(this,arguments);try{const car=S&&S.car;if(car&&car.dlgNote){h=h.replace(/(<div class="top">[\s\S]*?<\/div>)/,`$1<div class="card"><p class="small" style="margin:0">${esc(car.dlgNote)}</p></div>`);car.dlgNote=null}}catch(e){}return h}}
