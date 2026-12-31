/* ============ VESTIÁRIO COM PERFIL PSICOLÓGICO (sketch 48) ============
   Toda fala (no intervalo e depois do jogo) vai pro grupo inteiro; quem você escolher recebe uma conversa individual, que substitui a do grupo pra ele.
   Cada jogador tem um perfil (TRAITS, 7 no total) e reage diferente a cada fala (VR). A reação vira moral (p.moral, de -5 a 5) e, em algumas falas, efeito de
   um jogo só: energia do Motivar (p.en), pilha ou calma do Esquentado (p.pil) e salto alto do Vaidoso (p.sa). O time tem um salto alto próprio (S.vs.sa, de 0 a 3).
   O que a moral faz em campo está no motor: rendimento (vMor), lances sob pressão do Sensível, fôlego do Chinelinho, cartão do Esquentado, finalização do Vaidoso,
   bônus do Líder e queda de rendimento de salto alto contra time mais fraco.
   Números pra calibrar: VB (base de cada fala por resultado), VR (reação de cada perfil), VIW (peso das conversas individuais), VREP (discurso repetido),
   VEN (energia do Motivar), VSAK (salto alto), PSIREV (nível do Psicólogo que revela o perfil). */
const VFALAS=[["elogiar","Elogiar"],["apoiar","Apoiar"],["motivar","Motivar"],["cobrar","Cobrar"],["acalmar","Acalmar"],["pe","Pé no chão"]];
const VFN={elogiar:"Elogiar",apoiar:"Apoiar",motivar:"Motivar",cobrar:"Cobrar",acalmar:"Acalmar",pe:"Pé no chão",nada:"Não falar nada"};
/* base da fala pelo resultado: [derrota, empate, vitória] */
const VB={elogiar:[-0.8,0.5,1.5],apoiar:[1.1,0.7,0.3],motivar:[0.5,0.5,0.4],cobrar:[1.3,0.5,-0.8],acalmar:[0.5,0.5,0.4],pe:[0.2,0.3,0.4],nada:[0,0,0]};
/* reação de cada perfil: número multiplica a base; {f:x} troca a base por x (fixo); {w:[d,e,v]} fixo por resultado. en = energia do Motivar. */
const VR={
  "Sensível":{elogiar:{w:[0.6,0.9,2.1]},apoiar:1.6,motivar:1,cobrar:{f:-1.7},acalmar:1.2,pe:0.5,en:1},
  "Chinelinho":{elogiar:{f:-0.7},apoiar:0.3,motivar:0.5,cobrar:{w:[1.9,1.5,1.1]},acalmar:{f:-0.5},pe:1.6,en:0.5},
  "Casca grossa":{elogiar:0.2,apoiar:0.2,motivar:1.5,cobrar:{w:[1.4,0.7,0.2]},acalmar:0.2,pe:0.6,en:1.5},
  "Vaidoso":{elogiar:1.8,apoiar:1,motivar:1.3,cobrar:{f:-1.3},acalmar:0.5,pe:1.4,en:1.3},
  "Esquentado":{elogiar:0.6,apoiar:0.8,motivar:1,cobrar:{w:[1.5,0.9,0.6]},acalmar:{f:1.1},pe:0.6,en:1},
  "Líder":{elogiar:1.2,apoiar:1.2,motivar:1.2,cobrar:{w:[1.6,0.6,-1]},acalmar:1,pe:1.3,en:1.2},
  "Frio":{elogiar:0.5,apoiar:0.5,motivar:0.5,cobrar:0.5,acalmar:0.5,pe:0.5,en:0.5}};
const VK=0.6,VIW=[2,2,1.4,1,0.7,0.5],VIWH=[2,1.4,1,0.7,0.5],VREP=[1,0.75,0.5,0.3],VEN=1.8,VSAK=1.6,PSIREV=6;
/* resumo pra tela de detalhes: ▲▲ sobe bem, ▲ sobe, · quase nada, ▼ cai, ▼▼ cai forte */
const VTAB={"Sensível":["▲▲","▲▲","▲","▼▼","▲","·"],"Chinelinho":["▼","·","·","▲▲","▼","▲"],"Casca grossa":["·","·","▲▲","▲","·","·"],"Vaidoso":["▲▲*","▲","▲","▼ no grupo, ▲ a sós","·","▲"],"Esquentado":["·","▲","▲*","▲*","▲▲*","·"],"Líder":["▲","▲","▲","▲ na derrota, ▼ na vitória","▲","▲"],"Frio":["metade","metade","metade","metade","metade","metade"]};
const VPD={"Sensível":"Responde a elogio e apoio. Cobrança derruba, a não ser que seja justa e a sós. Com moral baixa, erra mais em pênalti e no fim do jogo.",
  "Chinelinho":"Só funciona na cobrança. Elogio e conversa calma fazem ele relaxar. Com moral baixa, cansa mais rápido.",
  "Casca grossa":"Elogio e apoio não mudam nada. Gosta de desafio: Motivar e Cobrar funcionam.",
  "Vaidoso":"Elogio sobe muito, mas pode dar salto alto: aí finaliza pior e tenta jogada sozinho. Cobrança na frente do grupo derruba; a sós, funciona. Pé no chão tira o salto.",
  "Esquentado":"Cobrar e Motivar deixam ele pilhado: ganha mais divididas, mas leva mais cartão. Acalmar sobe a moral e ele joga limpo.",
  "Líder":"Responde bem a quase tudo, mas cobrança depois de vitória irrita. Como capitão, com moral boa, dá até 2% de rendimento pro time todo e segura a queda depois de derrota.",
  "Frio":"Tudo pela metade: nem sobe muito nem cai muito."};
function vHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
/* save antigo: jogador sem perfil ganha um fixo, tirado dele mesmo */
function perfOf(p){if(!p.trait||!VR[p.trait])p.trait=TRAITS[vHash((p.name||"")+":"+(p.id||0))%TRAITS.length];return p.trait}
const psiLv=()=>S&&S.car?stOf(S.car).psi||1:1;
function pKnown(p){return !S||!S.car||!!p.pk||(p.vj||0)>=3||psiLv()>=PSIREV}
const perfTxt=p=>{perfOf(p);return pKnown(p)?p.trait:"a conhecer"};
/* resultado pessoal: atuação muito boa conta como vitória e muito ruim como derrota, quando a conversa é a sós */
function vRes(p,res,ind){if(!ind)return res;const m=p.ms||{};return m.r||(m.er||0)>=1||(p.nota||6)<=5.4?-1:(m.g||0)>=2||(p.nota||6)>=7.5?1:res}
const vJusta=p=>{const m=p.ms||{};return !!(m.r||(m.er||0)>=1||(p.nota||6)<=5.2)};
/* reação de um jogador a uma fala. c = {res, ind, w (peso), rep (fator do discurso repetido), det (sem sorte, pra simulação)} */
function reac(p,k,c){if(!k||k==="nada")return {v:0,en:0,pil:0,sa:0,miss:false};perfOf(p);
  const R=VR[p.trait],r=vRes(p,c.res,c.ind),i=r+1,x=R[k];let v;
  if(k==="cobrar"&&c.ind&&vJusta(p))v=p.trait==="Sensível"?0.5:p.trait==="Frio"?0.6:1.2;
  else if(k==="cobrar"&&c.ind&&p.trait==="Vaidoso")v=Math.max(0.8,Math.abs(VB.cobrar[i]));
  else if(typeof x==="number")v=VB[k][i]*x;else if(x.f!=null)v=x.f;else v=x.w[i];
  if(p.trait==="Frio"&&typeof x!=="number")v*=0.5;
  let miss=false;if(!c.det){v*=0.75+Math.random()*0.5;if(v>0&&Math.random()<0.12){v*=0.2;miss=true}}
  const m=(c.w||1)*(c.rep||1);v*=m*VK; // VK: força geral do vestiário, calibrada por simulaçãoif(c.mg)v=v>0?v*c.mg:v/c.mg; // técnico de nível alto pesa mais
  if(v<0&&S&&S.pm)v*=1-Math.min(0.5,S.pm*0.6); // o Psicólogo amacia as reações ruins
  return {v,en:k==="motivar"?VEN*R.en*m:0,pil:p.trait==="Esquentado"?(k==="acalmar"?-1:k==="cobrar"||k==="motivar"?1:0):0,sa:p.trait==="Vaidoso"&&k==="elogiar"&&r>=0?1:0,miss}}
/* discurso repetido: quantas vezes seguidas a mesma fala pro grupo foi usada antes desta */
function vRep(S,kind,k){const h=(S.vs=S.vs||{sa:0,ws:0})[kind]||{k:"",n:0};return !k||k==="nada"||h.k!==k?1:VREP[Math.min(VREP.length-1,h.n)]}
function vRepSet(S,kind,k){const h=(S.vs=S.vs||{sa:0,ws:0})[kind]||{k:"",n:0};if(!k||k==="nada")S.vs[kind]={k:"",n:0};else S.vs[kind]=h.k===k?{k,n:h.n+1}:{k,n:1}}
const VUP={elogiar:"gostou do elogio",apoiar:"se sentiu apoiado",motivar:"ficou ligado pro próximo jogo",cobrar:"respondeu à cobrança",acalmar:"se acalmou",pe:"ficou com o pé no chão"};
const VDN={elogiar:"relaxou com o elogio",apoiar:"nem ligou pro apoio",motivar:"nem ligou",cobrar:"ficou abatido com a cobrança",acalmar:"se acomodou com a conversa calma",pe:"não gostou do sermão"};
/* aplica as falas de um momento ("pos" depois do jogo, "int" no intervalo). L = quem jogou; k = fala pro grupo; ind = {id: fala} na ordem em que foram escolhidas */
function vApply(S,L,k,ind,res,kind,mg){const rep=vRep(S,kind,k),W=kind==="int"?VIWH:VIW,ids=Object.keys(ind||{}),out=[];
  L.forEach(p=>{const j=ids.indexOf(String(p.id)),f=j>=0?ind[p.id]:k;if(!f||f==="nada")return;
    const o=reac(p,f,{res,ind:j>=0,w:j>=0?W[Math.min(j,W.length-1)]:1,rep:j>=0?1:rep,mg});
    if(j>=0)p.pk=1;p.moral=clamp((p.moral||0)+o.v,-5,5);
    if(kind==="int"){if(o.en)p.en=Math.max(p.en||0,o.en);if(o.pil)p.pil=o.pil}else{if(o.en)p.enN=Math.max(p.enN||0,o.en);if(o.pil)p.pilN=o.pil;if(o.sa)p.saN=1}
    if(f==="pe"){p.saN=0;p.sa=0}
    out.push({p,f,v:o.v,miss:o.miss,ind:j>=0})});
  vRepSet(S,kind,k);return out}
function vLine(x){const nm=x.p.name+(pKnown(x.p)?" ("+x.p.trait+")":"");return x.miss?nm+": a conversa não pegou desta vez.":nm+" "+(x.v>=0?VUP[x.f]:VDN[x.f])+"."}
/* salto alto do time: sobe com goleada, sequência de vitórias e elogio depois de vitória; Pé no chão zera; derrota zera; empate baixa */
function vSalto(S,res,gd,k){const v=S.vs=S.vs||{sa:0,ws:0};v.ws=res>0?(v.ws||0)+1:0;let sa=v.sa||0;
  if(res<0)sa=0;else if(res===0)sa=Math.max(0,sa-1);else{if(gd>=3)sa+=1;if(v.ws>=3)sa+=1;if(k==="elogiar")sa+=0.5}
  if(k==="pe")sa=0;v.sa=Math.min(3,Math.round(sa*2)/2);return v.sa}
/* quem jogou: titulares no fim, quem saiu substituído e quem foi expulso */
function vPlayed(S,M){const L=[],seen=new Set();S.slots.forEach(z=>{if(z.p&&!z.abs&&!seen.has(z.p.id)){seen.add(z.p.id);L.push(z.p)}});
  squad(S).forEach(p=>{if(p.left&&!seen.has(p.id)){seen.add(p.id);L.push(p)}});((M&&M.gone)||[]).forEach(p=>{if(!seen.has(p.id)){seen.add(p.id);L.push(p)}});return L}
/* selos do jogo, pra apontar quem vale conversa */
function vSelos(p,M){const m=p.ms||{},b=[];if(m.r)b.push("expulso");if((m.g||0)>=3)b.push(m.g+" gols, hat-trick");else if((m.g||0)>=2)b.push(m.g+" gols");
  if((m.er||0)>=1&&p.pos[0]==="GOL")b.push("falhou no gol");else if((m.er||0)>=2)b.push("falhou em gols");
  if((p.nota||6)>=8)b.push("grande atuação");else if((p.nota||6)<=5.2&&!m.r)b.push("nota baixa");
  if((p.moral||0)<=-2.5)b.push("moral no chão");if(p.sa)b.push("de salto alto");return b}
/* ---- antes do jogo: salto alto contra time mais fraco, bônus do Líder, energia em jogo grande ---- */
function vPre(S,O,ev){const v=S.vs=S.vs||{sa:0,ws:0},T=S.season,av=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
  const us=av(S.slots.filter(z=>z.p).map(z=>z.p.ovr)),th=av(O.slots.filter(z=>z.p).map(z=>z.p.ovr));
  S.sab=v.sa>0&&us>=th+1.5?-VSAK*v.sa:0;S.vsaw=S.sab<0;
  S.lb=0;capFix(S);
  S.enk=ev&&(ev.type!=="liga"||(T&&ev.r>=T.nr-3))?1.5:1}
/* lances de abertura na narração: quem entra ligado, quem entra de salto alto */
function vKick(S,M){const L=S.slots.filter(z=>z.p).map(z=>z.p),en=L.filter(p=>(p.en||0)>=1).sort((a,b)=>b.en-a.en)[0],sa=L.find(p=>p.sa),pil=L.find(p=>(p.pil||0)>0);
  if(S.vsaw)M.log.unshift({m:0,c:"bad",t:"O time entra de salto alto contra um adversário mais fraco"});
  if(sa)M.log.unshift({m:0,t:sa.name+" entra de salto alto, querendo resolver sozinho"});
  if(pil)M.log.unshift({m:0,t:sa===pil?"":pil.name+" entra pilhado: vai em todas as divididas"});
  if(en)M.log.unshift({m:0,t:en.name+" entra ligado depois da conversa de vestiário"});
  M.log=M.log.filter(x=>x.t)}
/* moral em rendimento: 1% por ponto, e mais forte nos extremos (até 8% com moral 5) */
const vMor=(m,pm)=>{const a=Math.abs(m),e=a+Math.max(0,a-3)*1.5;return (m<0?-e*(1-(pm||0)):e)*0.01};
/* ---- dicas na tela, enquanto o jogador aprende, e avisos que valem sempre ---- */
function vDicas(S,M,L,k,kind){const D=[],res=kind==="int"?Math.sign(M.gf-M.ga):M.league?Math.sign(M.gf-M.ga):(M.win?1:-1),v=S.vs||{};
  const red=L.find(p=>(p.ms||{}).r);if(red)D.push(red.name+" foi expulso. Cobrar só ele funciona com quase todo perfil, porque a cobrança é justa.");
  if(kind==="pos"&&res>0&&((M.gf-M.ga>=3)||(v.ws||0)>=2||(v.sa||0)>=1))D.push("O time está ficando de salto alto"+((v.sa||0)>=1?" (nível "+v.sa+" de 3)":"")+". Elogiar aumenta; Pé no chão corta.");
  if(k&&k!=="nada"&&vRep(S,kind,k)<1)D.push("Você já usou essa fala pro grupo "+(((S.vs||{})[kind]||{}).n>1?"nas últimas vezes":"na última vez")+": discurso repetido vale menos.");
  const sen=L.filter(p=>pKnown(p)&&perfOf(p)==="Sensível").length,chi=L.filter(p=>pKnown(p)&&perfOf(p)==="Chinelinho").length;
  if(k==="cobrar"&&sen)D.push(pl(sen,"sensível jogou","sensíveis jogaram")+". Cobrar o grupo derruba "+(sen>1?"eles":"ele")+": dá pra cobrar o grupo e apoiar a sós.");
  if(k==="elogiar"&&chi)D.push(pl(chi,"chinelinho jogou","chinelinhos jogaram")+". Elogio faz relaxar: cobrar a sós funciona melhor.");
  const learn=!S.car||(S.car.vtc||0)<10;
  if(learn&&!D.length)D.push(res<0?"Derrota: Apoiar levanta quase todo mundo. Cobrar funciona com chinelinho, casca grossa e líder, e derruba o sensível.":res>0?"Vitória: Elogiar sobe a maioria, mas relaxa o chinelinho e pode deixar o vaidoso de salto alto.":"Empate: Motivar dá energia pro próximo jogo; Cobrar ou Apoiar dependem de quem jogou.");
  if(learn&&kind==="pos"&&D.length<2)D.push("Toque num jogador pra falar só com ele. As duas primeiras conversas a sós valem o dobro; depois, cada vez menos.");
  return D.slice(0,2)}
function vTabH(){return `<details class="fold"><summary><b>Como cada perfil reage</b> <span class="muted small">tabela e regras do vestiário</span></summary>
 <div class="vtab"><table><thead><tr><th>Perfil</th>${VFALAS.map(f=>`<th>${f[1]}</th>`).join("")}</tr></thead><tbody>${TRAITS.map(t=>`<tr><th>${t}</th>${VTAB[t].map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
 <p class="small muted" style="margin:6px 0 0">▲▲ sobe bem, ▲ sobe, · quase nada, ▼ cai, ▼▼ cai forte. * tem efeito extra: o vaidoso elogiado pode ficar de salto alto; o esquentado fica pilhado com Cobrar e Motivar e calmo com Acalmar.</p>
 ${TRAITS.map(t=>`<div class="kv small"><b>${t}:</b> ${VPD[t]}</div>`).join("")}
 <div class="kv small"><b>Regras:</b> a fala pro grupo vale pra todos que jogaram. A conversa a sós substitui a do grupo pra aquele jogador, e as duas primeiras valem o dobro (no intervalo, só a primeira); depois, cada vez menos. Cobrança justa (expulsão, erro em gol, nota muito baixa) funciona com quase todo perfil. Usar a mesma fala pro grupo várias vezes seguidas vale menos. Motivar dá energia só pro próximo jogo (ou pro segundo tempo), mais forte em mata-mata e nas últimas rodadas. Salto alto aparece depois de goleada, sequência de vitórias e elogio, e tira rendimento contra time mais fraco. Moral faz o jogador render até 8% a mais ou a menos. Perfil de jogador novo se revela depois de 3 jogos, numa conversa a sós, ou na hora com o Psicólogo a partir do nível ${PSIREV}. Não falar nada não pune ninguém.</div></details>`}
/* tela do vestiário (depois do jogo e no intervalo). V = estado da escolha: {k, ind:{id:fala}, sel} */
function vestCard(S,M,kind){const V=kind==="int"?(M.vi=M.vi||{ind:{}}):(M.vp=M.vp||{ind:{}}),L=kind==="int"?S.slots.filter(z=>z.p).map(z=>z.p):vPlayed(S,M),a=kind==="int"?"vi":"vp";
  const W=kind==="int"?VIWH:VIW,ids=Object.keys(V.ind),done=kind==="int"&&M.talkDone;
  if(done)return `<div class="card"><h3>Conversa de vestiário</h3><p style="margin:0">${esc(M.talkNote||"")}</p></div>`;
  const D=vDicas(S,M,L,V.k,kind),sel=L.find(p=>String(p.id)===String(V.sel));
  const rows=L.map(p=>({p,s:vSelos(p,M)})).sort((x,y)=>(y.s.length?1:0)-(x.s.length?1:0)||(y.p.nota||6)-(x.p.nota||6));
  return `<div class="card main vest"><h3>${kind==="int"?"Conversa de intervalo":"Vestiário"}</h3><p class="small muted" style="margin:-4px 0 8px">A fala pro grupo vale pra todos que jogaram${kind==="int"?" e entra no segundo tempo":""}. Toque num jogador pra falar só com ele.</p>
 ${(c=>c?`<p class="small" style="margin:0 0 8px"><i class="armT">C</i> <b>${esc(c.name)}</b> está com a braçadeira${c.id!==S.cap?" (o capitão saiu)":""}: ${esc(capTxt(c))}.</p>`:"")(capOn(S))} ${D.map(t=>`<p class="small planst" style="margin:0 0 8px"><b>Dica:</b> ${esc(t.replace(/^(Derrota|Vitória|Empate): (.)/,(m,r,c)=>(r==="Empate"?"depois do empate, ":r==="Derrota"?"depois da derrota, ":"depois da vitória, ")+c.toLowerCase()))}</p>`).join("")}
 <div class="grid2 vf">${VFALAS.concat([["nada","Não falar nada"]]).map(([k,n])=>`<button class="chip" data-act="${a}" data-v="${k}" aria-pressed="${(V.k||"nada")===k}">${n}${typeof vRisk==="function"?vRisk(S,M,L,k,kind):""}</button>`).join("")}</div>
 <h4 class="vh">Quem jogou <span class="muted small">${ids.length?pl(ids.length,"conversa a sós","conversas a sós"):""}</span></h4>
 ${(()=>{const rowH=({p,s})=>{const f=V.ind[p.id],j=ids.indexOf(String(p.id));return `<button class="vrow${String(V.sel)===String(p.id)?" on":""}" data-act="${a}p" data-v="${p.id}"><b class="ov">${f1(p.nota||6)}</b><span class="eln"><b>${esc(p.name)}${p.id===S.cap?' <i class="armT">C</i>':p.id===S.vcap?' <i class="armT v">V</i>':""}</b><small>${esc(perfTxt(p))} · moral ${moralTxt(p.moral||0)}${s.length?" · "+s.join(", "):""}</small></span>${f?`<i class="vtag">${VFN[f]}${j>=0&&W[Math.min(j,W.length-1)]<2?" ("+(W[Math.min(j,W.length-1)]>=1?"vale menos":"vale pouco")+")":""}</i>`:""}</button>
 ${sel&&sel.id===p.id?`<div class="vind"><p class="small muted" style="margin:0 0 6px">Conversa a sós com ${esc(p.short||p.name)}${pKnown(p)?" ("+p.trait.toLowerCase()+")":", perfil a conhecer: a conversa revela"}. ${ids.length>=(kind==="int"?1:2)&&!f?"Já teve "+pl(ids.length,"conversa a sós","conversas a sós")+": esta vale menos.":(kind==="int"?"A primeira vale o dobro.":"As duas primeiras valem o dobro.")}</p><div class="grid2 vf">${VFALAS.map(([k,n])=>`<button class="chip" data-act="${a}i" data-v="${k}" aria-pressed="${f===k}">${n}</button>`).join("")}${f?`<button class="chip" data-act="${a}i" data-v="x">Desfazer</button>`:""}</div></div>`:""}`},tk=V.top||(V.top=rows.filter(x=>x.s.length).slice(0,6).map(x=>String(x.p.id))),top=rows.filter(x=>tk.includes(String(x.p.id))),rest=rows.filter(x=>!top.includes(x));
  return `<div class="vlist">${top.map(rowH).join("")}</div>${rest.length?`<details class="fold" ${top.length?"":"open"}><summary><b>${top.length?"Outros "+rest.length+" jogadores":"Todos que jogaram"}</b> <span class="muted small">sem destaque neste jogo</span></summary><div class="vlist" style="margin-top:6px">${rest.map(rowH).join("")}</div></details>`:""}`})()}
 ${vTabH()}</div>`}
/* cliques do vestiário: a = vp|vi (fala do grupo), vpp|vip (escolhe jogador), vpi|vii (fala individual) */
function vClick(a,v){const kind=a[1]==="i"?"int":"pos",V=kind==="int"?(M.vi=M.vi||{ind:{}}):(M.vp=M.vp||{ind:{}});
  if(a.length===2)V.k=v;else if(a.endsWith("p"))V.sel=String(V.sel)===String(v)?null:v;
  else if(V.sel!=null){if(v==="x")delete V.ind[V.sel];else V.ind[V.sel]=v;V.sel=null}}
/* intervalo: aplica quando o jogo volta */
function vIntApply(S,M){const V=M.vi;if(!V||M.talkDone||(!V.k&&!Object.keys(V.ind).length))return;const L=S.slots.filter(z=>z.p).map(z=>z.p),res=Math.sign(M.gf-M.ga);
  const R=vApply(S,L,V.k,V.ind,res,"int"),up=R.filter(x=>x.v>0.05).length,dn=R.filter(x=>x.v<-0.05).length;M.talkDone=true;M.talk=V.k||"ind";
  M.talkNote=(V.k&&V.k!=="nada"?VFN[V.k]+" no intervalo":"A conversa no intervalo")+(up||dn?": "+(up?pl(up,"jogador subiu","jogadores subiram"):"")+(up&&dn?", ":"")+(dn?pl(dn,"caiu","caíram"):"")+".":" não mexeu com ninguém.");
  const big=R.filter(x=>Math.abs(x.v)>=0.6&&pKnown(x.p)).sort((a,b)=>Math.abs(b.v)-Math.abs(a.v)).slice(0,2).map(vLine);
  M.log.unshift({m:M.min,t:"Vestiário: "+M.talkNote+(big.length?" "+big.join(" "):"")})}
/* ---- efeitos no motor ---- */
const vDr=p=>(p.trait==="Chinelinho"?((p.moral||0)<=-1?1.15:(p.moral||0)>=1.5?0.92:1):1)*(1-0.04*(p.en||0)); // fôlego
function vShot(p,r,m){let k=1;if(p.trait==="Sensível"&&(r==="penalti"||m>=80))k*=(p.moral||0)<=-1.5?0.82:(p.moral||0)>=2?1.1:1;if(p.sa&&r!=="penalti")k*=0.85;return k}
const vGk=gk=>gk&&gk.p&&!gk.out&&gk.p.trait==="Sensível"&&(gk.p.moral||0)<=-1.5?1.08:1; // goleiro sensível abatido: mais chance de frango
/* ---- fato novo: uma vez por temporada, depois de uma sequência sem vencer ---- */
const FNJ=5,FNB=4;
const fnN=S=>S.season&&S.season.nr>=25?8:5;
const fnOk=S=>!!(S.car&&S.mode==="carr"&&(S.vs||{}).nw>=fnN(S)&&S.car.fnY!==S.car.year);
function fnGo(S){if(!fnOk(S))return;const k=0.5+Math.random()*0.5,v=S.vs;squad(S).forEach(p=>{p.moral=Math.max(p.moral||0,+(1+2.5*k).toFixed(1))});v.sa=0;S.fn={n:FNJ,k};S.car.fnY=S.car.year;
  S.car.fnMsg=(k>=0.8?"O grupo comprou a ideia. ":k>=0.65?"A maior parte do grupo comprou a ideia. ":"Pegou pela metade: parte do grupo ainda está desconfiada. ")+"A moral do elenco subiu e o time ganha um empurrão que vai sumindo nos próximos "+FNJ+" jogos."}
/* chamada pela carreira depois de cada jogo */
function vPost(S,M,res,mg){const V=M.vp||{ind:{}},k=V.k||"",L=vPlayed(S,M),R=vApply(S,L,k,V.ind,res,"pos",mg),car=S.car,v=S.vs;
  squad(S).forEach(p=>{p.vj=(p.vj||0)+1});vSalto(S,res,M.gf-M.ga,k);v.nw=res>0?0:(v.nw||0)+1;if(S.fn&&S.fn.n>0)S.fn.n--;
  if(k&&k!=="nada"||Object.keys(V.ind).length)car.vtc=(car.vtc||0)+1;
  const big=R.filter(x=>x.ind||Math.abs(x.v)>=0.5||x.miss).sort((a,b)=>(b.ind?1:0)-(a.ind?1:0)||Math.abs(b.v)-Math.abs(a.v)),up=R.filter(x=>x.v>0.05).length,dn=R.filter(x=>x.v<-0.05).length;
  car.vres=R.length?{t:(k&&k!=="nada"?VFN[k]+" pro grupo":"Só conversas a sós")+": "+pl(up,"subiu","subiram")+(dn?", "+pl(dn,"caiu","caíram"):"")+".",L:big.slice(0,6).map(vLine),more:Math.max(0,big.length-6),sa:v.sa}:null}

/* ---- sketch 65: capitão ----
   S.cap e S.vcap guardam o id do capitão e do vice. Sem escolha, o jogo escolhe (Líder mais velho, senão o mais velho) e marca S.capA.
   Bônus pro time todo (entra em mult, no lugar do antigo bônus de qualquer Líder):
   moral baixa (-1,5 ou menos) tira 1%; moral normal (abaixo de 0,5) não dá nada;
   moral boa: Líder 1%, outro perfil 0,5%; moral nas alturas (2,5+) soma 0,5% (0,25% fora do Líder);
   experiência com a braçadeira (p.capj, cheia em CAPX jogos) soma até 0,5% (0,25%). Teto: Líder 2%, outros 1%.
   Fora de campo (substituído, expulso, desfalque), a braçadeira passa pro vice e, sem vice, pro Líder mais velho em campo. */
const CAPX=20,CAPMAX=2;
const capAll=S=>S.slots.map(z=>z.p).concat(S.bench||[],S.res||[]).filter(Boolean);
const capOld=L=>L.slice().sort((a,b)=>((perfOf(b)==="Líder")-(perfOf(a)==="Líder"))||((b.age||0)-(a.age||0))||(b.ovr-a.ovr))[0]||null;
function capFix(S){if(!S||!S.slots)return;const ids=new Set(capAll(S).map(p=>p.id));
  if(S.cap!=null&&!ids.has(S.cap)){S.cap=null}
  if(S.vcap!=null&&(!ids.has(S.vcap)||S.vcap===S.cap))S.vcap=null;
  if(S.cap==null){const c=capOld(S.slots.filter(z=>z.p).map(z=>z.p));if(c){S.cap=c.id;S.capA=1}}}
const capP=S=>S&&S.cap!=null?capAll(S).find(p=>p.id===S.cap)||null:null;
const capV=S=>S&&S.vcap!=null?capAll(S).find(p=>p.id===S.vcap)||null:null;
/* quem está com a braçadeira agora */
function capOn(S){if(!S||S.cap==null)return null;const on=S.slots.filter(z=>z.p&&!z.out&&!z.abs).map(z=>z.p);
  const c=on.find(p=>p.id===S.cap);if(c)return c;const v=on.find(p=>p.id===S.vcap);if(v)return v;return capOld(on)}
function capB(p){if(!p)return 0;const m=p.moral||0,lid=perfOf(p)==="Líder",k=lid?1:0.5;if(m<=-1.5)return -1;if(m<0.5)return 0;
  return Math.min(lid?CAPMAX:CAPMAX/2,k+(m>=2.5?0.5*k:0)+0.5*k*Math.min(1,(p.capj||0)/CAPX))}
function capLb(T){if(!T||T.cap==null)return T&&T.lb||0;return capB(capOn(T))}
function capTxt(p){if(!p)return "";const b=capB(p),lid=perfOf(p)==="Líder",m=p.moral||0;
  return b<0?"moral baixa: a braçadeira pesa e o time rende 1% menos":b===0?"moral normal: por enquanto não muda o rendimento do time":
   "time rende "+String(Math.round(b*10)/10).replace(".",",")+"% a mais"+(b<(lid?CAPMAX:CAPMAX/2)?". "+(pKnown(p)?"Pode chegar a "+(lid?"2%":"1%"):"Pode subir")+" com "+[m<2.5?"a moral nas alturas":"",(p.capj||0)<CAPX?CAPX+" jogos de braçadeira (tem "+(p.capj||0)+")":""].filter(Boolean).join(" e "):", o máximo dele")}
/* a partida começa sempre com capitão definido, em qualquer modo */
{const _sm=startMatch;startMatch=function(S,o){capFix(S);return _sm(S,o)}}
/* depois do jogo: quem usou a braçadeira ganha experiência */
{const _cm=carMoral;carMoral=function(S,M){const r=_cm(S,M),c=capOn(S)||capP(S);if(c&&vPlayed(S,M).includes(c))c.capj=(c.capj||0)+1;return r}}

/* ---- sketch 66: capitão nos pênaltis e na arbitragem ----
   Pênalti: o capitão que bate é afetado pelo perfil (Sensível de moral baixa -6 pontos; Frio e Casca grossa +3; Líder +2),
   e um capitão Líder em campo dá +2 pontos a todos os outros batedores (a calma passa pro grupo). */
function penCapB(S,p){const c=typeof capOn==="function"?capOn(S):null;if(!c)return 0;const t=perfOf(c);
  if(c===p)return t==="Sensível"&&(c.moral||0)<1?-0.06:(t==="Frio"||t==="Casca grossa")?0.03:t==="Líder"?0.02:0;
  return t==="Líder"&&(c.moral||0)>=0.5?0.02:0}
/* Arbitragem: capitão Esquentado reclama quando um companheiro leva cartão (20% de levar amarelo também);
   lance polêmico (cerca de 1 jogo em 6): a reação depende do capitão. Fica em M.pol, que a imprensa usa depois. */
const POLP=0.012,POLT=["o juiz não deu um pênalti claro a nosso favor","o juiz anulou um gol nosso num impedimento duvidoso","o juiz deu falta num lance limpo e o contra-ataque nosso morreu"];
{const _card=card;card=function(T,s,M,isUs,m,direct){const was=s.p;_card(T,s,M,isUs,m,direct);
  if(isUs&&!M._capCard&&typeof capOn==="function"&&T.cap!=null){const c=capOn(T);if(c&&c!==was&&perfOf(c)==="Esquentado"&&Math.random()<0.2){const cs=T.slots.find(z=>z.p===c);if(cs){M._capCard=1;M.log.unshift({m,c:"bad",t:"Capitão "+c.name+" reclamou demais do cartão e também foi advertido"});_card(T,cs,M,true,m,false);M._capCard=0}}}}}
{const _st=stepTick;stepTick=function(S,M){_st(S,M);if(M.pol||M.done||M.tick<3||M.tick>16||Math.random()>POLP*1.2)return;
  const c=capOn(S);if(!c)return;const t=perfOf(c),txt=pick(POLT),m=M.min;M.pol={t:txt,cap:c.name,tr:t};
  if(t==="Líder"){act(S).forEach(z=>{z.p.moral=clamp((z.p.moral||0)+0.2,-5,5)});M.pol.r="lider";M.log.unshift({m,t:"Polêmica: "+txt+". O capitão "+c.name+" conversou com o árbitro e segurou o time"})}
  else if(t==="Esquentado"){M.pol.r="esq";M.log.unshift({m,c:"bad",t:"Polêmica: "+txt+". O capitão "+c.name+" partiu pra cima do árbitro"});const cs=S.slots.find(z=>z.p===c);if(cs&&Math.random()<0.5)card(S,cs,M,true,m,false);else c.pil=Math.max(c.pil||0,1)}
  else{M.pol.r="neutro";M.log.unshift({m,t:"Polêmica: "+txt+". O capitão "+c.name+" reclamou, mas o jogo seguiu"})}}}
/* ---- discurso antes da final (ou semifinal) ----
   Confiança: moral +0,5 pra todos, mas quem já está de salto alto fica mais. Pé no chão: tira o salto alto e dá +0,2.
   Emoção: energia pro jogo (en +1), o Sensível adora e o Frio nem liga. Capitão Líder aumenta tudo em 30%. */
const isBigM=M=>!!M&&/final/i.test(M.label||"");
const DISC={conf:["Confiança","Vocês são melhores. Joguem como quem já é campeão."],chao:["Pé no chão","Ninguém ganhou nada ainda. Respeito, foco e cada bola como a última."],emo:["Emoção","Lembrem de onde a gente veio e de quem está na arquibancada."]};
function discApply(S,M,k){if(!DISC[k]||M.disc)return "";const c=typeof capOn==="function"?capOn(S):null,mx=c&&perfOf(c)==="Líder"?1.3:1,L=S.slots.filter(z=>z.p).map(z=>z.p);
  L.forEach(p=>{const t=perfOf(p);if(k==="conf"){p.moral=clamp((p.moral||0)+0.5*mx,-5,5);if(p.sa)p.sa=Math.min(2,p.sa+1)}
    else if(k==="chao"){p.sa=0;p.moral=clamp((p.moral||0)+0.2*mx,-5,5)}
    else{const e=t==="Frio"?0:t==="Sensível"?1.5:1;p.en=Math.max(p.en||0,e*mx)}});
  if(k==="chao"){S.sab=0;S.vsaw=false}
  M.disc=k;const n=DISC[k][0];M.log.unshift({m:0,t:"Discurso de "+n.toLowerCase()+" no vestiário"+(mx>1?", com o capitão "+c.name+" puxando o grupo":"")});
  return "Discurso de "+n.toLowerCase()+": "+(k==="conf"?"o time entra confiante":k==="chao"?"ninguém entra de salto alto":"o time entra ligado")+(mx>1?". O capitão Líder reforçou a fala.":".")}

/* ---- sketch 66: imprensa ----
   Coletiva depois do jogo (e antes de semifinal ou final). Sempre em jogo grande; no resto, só com assunto e no máximo
   1 a cada PRGAP jogos. Resposta montada: TOM (obrigatório) + "MAS..." (ressalva opcional) + ALVO (quando o tom pede).
   A ressalva que afirma um fato é conferida com o jogo (posse, chances, gol esperado, notas, polêmica): verdade convence,
   mentira derruba a CREDIBILIDADE (car.cred, 0 a 100). A credibilidade multiplica o efeito bom das próximas falas.
   O jornalista rebate (2ª pergunta) quando você mente, desconversa com o sensacionalista ou promete sem crédito.
   Anti-repetição: as últimas PRMEM perguntas usadas não voltam (car.prUsed). */
const PRGAP=3,PRMEM=40,PRJ=[["Rita Couto","setorista do clube, crítica"],["Beto Lins","jornalista amigo do vestiário"],["Gugu Brasa","programa de TV sensacionalista"]];
/* perguntas: PRQ[assunto][jornalista] = 3 variações cada (9 por assunto, 13 assuntos) */
const PRQ={
 gol_f:[[j=>"Goleada de "+j.pl+". O time encaixou ou o "+j.op+" é que estava fraco?",j=>j.pl+" no placar. Dá pra tirar conclusão de um jogo só?",j=>"Vitória larga, mas o "+j.op+" teve chances. Tem coisa pra corrigir?"],
  [j=>"Que noite! "+j.pl+". O que você falou pro grupo antes?",j=>"O vestiário deve estar em festa. Esse é o time que você queria?",j=>"Depois desse "+j.pl+", dá pra dizer que o time chegou no ponto?"],
  [j=>"Show! "+j.pl+" no "+j.op+". Esse time é candidato a tudo?",j=>"Atropelo! Já pode mandar recado pros rivais?",j=>"Massacre! O "+j.op+" deveria pedir desculpa pra torcida?"]],
 gol_c:[[j=>"Levar "+j.pl+" do "+j.op+" é inaceitável. De quem é a culpa?",j=>"Foram "+j.ga+" gols sofridos. O sistema defensivo existe?",j=>"O plano de jogo falhou ou foram os jogadores?"],
  [j=>"Como está o vestiário depois desse "+j.pl+"?",j=>"O que você vai dizer pro grupo amanhã cedo?",j=>"Noite difícil. Dá pra tirar alguma coisa boa?"],
  [j=>"Vexame! "+j.pl+". O seu cargo está ameaçado?",j=>"A torcida saiu xingando. Você ouviu?",j=>"Humilhação! Alguém nesse time merece continuar?"]],
 seq_v:[[j=>j.n+" vitórias seguidas. O que mudou de verdade?",j=>"A sequência é boa, mas os adversários eram fracos. Concorda?",j=>"O time engrenou ou é fase?"],
  [j=>"O grupo está embalado. Dá pra sonhar alto?",j=>j.n+" seguidas! Qual o segredo do vestiário?",j=>"Quem é o motor dessa sequência?"],
  [j=>"Ninguém segura esse time? Já pode comemorar?",j=>"Imbatível! Os rivais estão com medo?",j=>"Já dá pra encomendar a faixa de campeão?"]],
 seq_n:[[j=>j.n+" jogos sem vencer. Qual é a explicação?",j=>"A sequência ruim é tática, física ou cabeça?",j=>"Você ainda tem a resposta do grupo?"],
  [j=>"Como está o ambiente com essa sequência?",j=>"O que falta pra virar a chave?",j=>"Os jogadores ainda acreditam no trabalho?"],
  [j=>"A torcida pede a sua cabeça. Vai pedir pra sair?",j=>"Crise! Alguém vai ser afastado?",j=>"Fim da linha pra esse elenco?"]],
 pol:[[j=>"No lance em que "+j.pol+", o que você achou da arbitragem?",j=>"O lance polêmico mudou o jogo ou é desculpa?",j=>"Dá pra culpar o árbitro pelo resultado?"],
  [j=>"O grupo ficou revoltado com o lance em que "+j.pol+"?",j=>"Como você segurou o time depois da polêmica?",j=>"Você falou com o árbitro no intervalo?"],
  [j=>"Roubado? Depois que "+j.pol+", o jogo mudou?",j=>"Escândalo! O juiz decidiu o jogo?",j=>"Vai pedir o áudio do VAR?"]],
 exp:[[j=>j.pn+" foi expulso e o time sofreu. Ele merece uma conversa dura?",j=>"A expulsão do "+j.pn+" foi falta de cabeça?",j=>"Com um a menos o plano caiu. O "+j.pn+" deve desculpas?"],
  [j=>"Como você vai lidar com a expulsão do "+j.pn+"?",j=>"O "+j.pn+" já falou com você depois do jogo?",j=>"Dá pra proteger o "+j.pn+" num momento desses?"],
  [j=>"Irresponsável? "+j.pn+" deixou vocês com um a menos.",j=>"O "+j.pn+" entregou o jogo?",j=>"Vai multar o "+j.pn+"?"]],
 prom:[[j=>j.pn+", "+j.age+" anos, fez um jogaço. Ele já é titular absoluto?",j=>"Não é cedo pra colocar tanta responsabilidade no "+j.pn+"?",j=>"O "+j.pn+" segura a pressão de jogo grande?"],
  [j=>"A torcida já canta o nome do "+j.pn+". Como segurar o garoto?",j=>"O que você conversa com o "+j.pn+" no dia a dia?",j=>"O "+j.pn+" lembra alguém que você já treinou?"],
  [j=>"Nasceu um craque? "+j.pn+" é o novo fenômeno?",j=>"Já tem clube de fora de olho no "+j.pn+"?",j=>"Seleção já pro "+j.pn+"?"]],
 ass:[[j=>"Clubes de fora querem o "+j.pn+". Ele fica?",j=>"Vender o "+j.pn+" agora não seria vender o projeto?",j=>"O clube precisa do dinheiro do "+j.pn+"?"],
  [j=>"O "+j.pn+" está mexido com as propostas?",j=>"Você já conversou com o "+j.pn+" sobre o futuro?",j=>"O grupo sente a possível saída do "+j.pn+"?"],
  [j=>"Já tem preço o "+j.pn+"? A torcida quer saber!",j=>"Negócio fechado com o "+j.pn+"?",j=>"O "+j.pn+" já arrumou as malas?"]],
 big_pre:[[j=>j.lb+" contra o "+j.op+". O time está pronto?",j=>"Você promete o título pra torcida?",j=>"O "+j.op+" é favorito?"],
  [j=>"Como o grupo está pra "+j.lb.toLowerCase()+"?",j=>"O que vai passar na sua cabeça antes de entrar?",j=>"Qual o recado pra torcida?"],
  [j=>"Já tem lugar na estante pra taça?",j=>"Se perder, a temporada foi um fracasso?",j=>"Vai ter festa ou velório?"]],
 big_pos_w:[[j=>"Classificação contra o "+j.op+". O que essa conquista significa?",j=>"O time sofreu em alguns momentos. Foi merecido?",j=>"Onde o jogo foi decidido?"],
  [j=>"O que você falou pro grupo antes desse jogo?",j=>"Pra quem vai essa vitória?",j=>"Qual foi o momento mais difícil?"],
  [j=>"Histórico! Quem é o herói da noite?",j=>"Já dá pra chamar esse time de esquadrão?",j=>"Os críticos vão ter que engolir?"]],
 big_pos_l:[[j=>"Eliminação contra o "+j.op+". O que faltou?",j=>"O plano estava certo pra um jogo desse tamanho?",j=>"O time sentiu o peso?"],
  [j=>"Como fica o grupo depois dessa queda?",j=>"O que você vai dizer pros jogadores?",j=>"Dá pra levantar o time pro resto da temporada?"],
  [j=>"Fracasso? A torcida queria mais.",j=>"Amarelou na hora H?",j=>"Alguém vai pagar por essa eliminação?"]],
 cob:[[j=>"Você prometeu título e caiu. O que tem a dizer?",j=>"Prometer título foi um erro?",j=>"A promessa pesou nos jogadores?"],
  [j=>"Antes você falou em título. Se arrepende?",j=>"Como o grupo recebeu a cobrança da torcida?",j=>"A promessa ainda vale pra próxima temporada?"],
  [j=>"Promessa não cumprida! E agora?",j=>"Falou demais?",j=>"A torcida não esquece. Vai pedir desculpa?"]],
 cob_prox:[[j=>"Você disse que a resposta vinha neste jogo e ela não veio. E agora?",j=>"Mais um jogo sem a resposta prometida. O que falta?",j=>"Sua palavra ainda vale no vestiário?"],
  [j=>"O grupo sentiu não cumprir o que você prometeu?",j=>"Como fica a confiança depois disso?",j=>"Dá pra prometer de novo?"],
  [j=>"Prometeu e não entregou! Vai prometer outra vez?",j=>"A resposta não veio. Cadê?",j=>"Conversa fiada?"]],
 fica:[[j=>"Você disse que o "+j.pn+" ficava, e ele foi vendido. A torcida se sentiu enganada.",j=>"O que mudou do dia em que você garantiu o "+j.pn+"?",j=>"A venda do "+j.pn+" foi decisão sua?"],
  [j=>"Como explicar a saída do "+j.pn+" depois do que você disse?",j=>"O grupo entendeu a venda do "+j.pn+"?",j=>"Você conversou com o "+j.pn+" antes?"],
  [j=>"Mentira na coletiva? O "+j.pn+" foi embora!",j=>"Vendeu o "+j.pn+" pelas costas da torcida?",j=>"Quanto vale a sua palavra?"]]};
/* abertura de cada jornalista, pra mesma pergunta soar diferente */
const PRPRE=[["","Professor, ","Boa noite. ","Direto ao ponto: "],["","Fala, professor! ","Professor, tudo bem? ","Uma curiosidade: "],["","Ô professor! ","Atenção, torcedor! ","Polêmica no ar: "]];
const PRPOL={gol_f:1,seq_v:1,big_pos_w:1,prom:1,gol_c:-1,seq_n:-1,big_pos_l:-1,exp:-1,cob:-1,cob_prox:-1,fica:-1,pol:0,ass:0,big_pre:0};
/* fatos do jogo, pra conferir o que você afirma */
function prFacts(S,M){const st=M.stats||{},sl=S.slots.filter(z=>z.p&&!z.abs),av=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:6,nt=ps=>av(sl.filter(z=>ps.includes(z.pos)).map(z=>z.p.nota||6));
  return {gf:M.gf||0,ga:M.ga||0,xgf:M.xgf||0,xga:M.xga||0,pos:clamp(50+((st.mid||9)/18-0.5)*130,28,72),bigU:st.bigU||0,bigT:st.bigT||0,shU:st.shU||0,shT:st.shT||0,
   pol:!!M.pol,red:(st.rU||0)>0,nDef:nt(["GOL","ZAG","LAT","VOL"]),nAtk:nt(["PON","ATA","MEI"]),nAll:av(sl.map(z=>z.p.nota||6)),mor:av(sl.map(z=>z.p.moral||0)),win:M.win===true||(M.league&&M.gf>M.ga),nw:(S.vs||{}).nw||0}}
/* ressalvas ("mas..."): t = afirma um fato (conferido) ou null; ok/no = efeito se for verdade / mentira */
const PRR={
 bem:{p:[-1,0],x:["mas o time jogou bem","mas a gente jogou melhor do que o placar mostra","mas o desempenho foi bom"],t:F=>F.xgf>=F.xga||F.pos>=53||F.bigU>F.bigT,ok:{g:0.2,f:0.01},no:{cr:-8,f:-0.01},why:F=>"posse "+Math.round(F.pos)+"%, chances claras "+F.bigU+" x "+F.bigT},
 merec:{p:[-1,0],x:["mas o adversário mereceu","mas temos que reconhecer que eles foram melhores","mas o resultado foi justo"],t:F=>F.xga>=F.xgf+0.4,ok:{cr:3},no:{g:-0.2,cr:-3},why:F=>"chances "+F.bigU+" x "+F.bigT},
 juiz:{p:[-1,0],x:["mas a arbitragem pesou","mas o árbitro interferiu no jogo","mas teve lance que mudou a partida"],t:F=>F.pol||F.red,ok:{f:0.02,g:0.1},no:{cr:-10,f:-0.01},why:F=>F.pol?"teve lance polêmico":F.red?"teve expulsão":"não teve lance polêmico"},
 pont:{p:[-1,0,1],x:["mas faltou pontaria","mas a gente criou e não converteu","mas desperdiçamos chances"],t:F=>F.xgf>=F.gf+0.8,ok:{cr:2,atk:-0.1},no:{cr:-6,atk:-0.3},why:F=>"criou chances pra "+F.xgf.toFixed(1).replace(".",",")+" gols e fez "+F.gf},
 defe:{p:[-1,1],x:["mas a defesa vacilou","mas atrás a gente precisa melhorar","mas a defesa ainda preocupa"],t:F=>F.ga>=1&&F.nDef<6.3,ok:{def:-0.2,cr:2},no:{def:-0.5,cr:-6},why:F=>"nota média da defesa "+F.nDef.toFixed(1).replace(".",",")},
 part:{p:[-1,0,1],x:["mas vou conversar em particular com quem errou","mas o que tiver que ser dito eu digo lá dentro","mas a cobrança fica no vestiário"],t:null,fx:{priv:1,cr:1}},
 torc:{p:[-1],x:["mas a torcida tem razão de cobrar","mas entendo a revolta da torcida","mas o torcedor merecia mais"],t:F=>!F.win,ok:{f:0.02},no:{g:-0.2}},
 prox:{p:[-1,0],x:["mas a resposta vem no próximo jogo","mas no próximo jogo vocês vão ver outro time","mas isso muda já na próxima"],t:null,fx:{mem:"prox",g:0.2,f:0.01}},
 naop:{p:[1,0],x:["mas não prometo nada","mas é cedo pra falar em título","mas ninguém ganhou nada ainda"],t:null,fx:{sa:-1}},
 evol:{p:[1,-1],x:["e o time está evoluindo","mas dá pra ver evolução no trabalho","mas o time cresce jogo a jogo"],t:F=>F.nw<3&&F.nAll>=6,ok:{g:0.2,cr:2},no:{cr:-5},why:F=>"nota média do time "+F.nAll.toFixed(1).replace(".",",")},
 unid:{p:[-1,0],x:["mas o grupo está fechado","mas o vestiário está unido","mas ninguém aqui vai largar a mão de ninguém"],t:F=>F.mor>=0,ok:{g:0.2},no:{cr:-4,g:-0.1},why:F=>"moral média "+(F.mor>=0?"positiva":"negativa")},
 apre:{p:[1],x:["mas ele ainda tem muito a aprender","mas vamos com calma com ele","mas o pé fica no chão"],t:null,fx:{pv:{"Vaidoso":0.3,"Sensível":-0.1,"*":0.1},sa:-1}}};
/* ressalva que não combina com o tom (cobrar em público e dizer que a cobrança fica no vestiário, por exemplo) */
const PRRX={part:["cob"],prox:["desc"],naop:["prom"],apre:["prom"]};
const prRsOk=(P,r)=>!(PRRX[r]||[]).includes(P.t);
const PRRT={gol_f:["naop","defe","pont","part"],gol_c:["bem","merec","juiz","pont","defe","part","torc","prox"],seq_v:["naop","evol","defe","part"],seq_n:["bem","evol","unid","juiz","torc","prox","part"],
 pol:["juiz","bem","merec","part"],exp:["part","juiz","unid","prox"],prom:["apre","naop","part"],ass:["naop","unid","part"],big_pre:["naop","unid","prox"],big_pos_w:["naop","defe","pont","part"],
 big_pos_l:["bem","merec","juiz","pont","defe","torc","unid","prox"],cob:["merec","prox","unid","torc"],cob_prox:["prox","unid","bem","part"],fica:["part","unid","torc"]};
/* tons e alvos */
const PRT={prot:"Proteger",val:"Valorizar",cob:"Cobrar",prov:"Provocar",prom:"Prometer",desc:"Desconversar"};
const PRTN={prot:1,val:1,cob:1};
const PRAL={grupo:"o grupo",def:"a defesa",mei:"o meio-campo",atk:"o ataque",eu:"eu mesmo"};
const PRSEC={def:["GOL","ZAG","LAT","VOL"],mei:["VOL","MEI"],atk:["PON","ATA","MEI"]};
/* começo da fala: PRO[tom][polaridade+1] = 4 variações; {a} = alvo */
const PRO={
 prot:[["Não vou expor {a}. A responsabilidade é de todos","{A} tem o meu apoio total","Quem errou sabe que errou, e {a} vai ter o meu respaldo","Eu protejo {a}. Isso é comigo"],
  ["{A} fez o que eu pedi","Não tenho nada a reclamar de {a}","{A} está do meu lado e eu do lado de {a}","Confio em {a}"],
  ["O mérito é de {a}","{A} merece todo o reconhecimento","Quem brilhou hoje foi {a}","Esse resultado tem a cara de {a}"]],
 /* sketch 96 (sugestão do Silvinho): elogiar o esforço e o trabalho, sem assumir culpa nem prometer nada */
 val:[["Mesmo com o resultado, {a} correu e se entregou até o fim","Não faltou entrega de {a}. O resultado não veio, mas o trabalho está aí","{A} cumpriu o que treinou, e isso eu valorizo","Dá pra ver o empenho de {a} em cada lance","{A} não se escondeu em nenhum momento","O placar não mostra o quanto {a} trabalhou","Eu valorizo a entrega de {a}, mesmo num dia difícil","{A} lutou até o apito final"],
  ["{A} trabalhou muito hoje","Gostei da dedicação de {a}","O compromisso tático de {a} foi muito bom","{A} fez o que a gente treinou durante a semana","Foi um jogo de muito trabalho de {a}","{A} entendeu o que a gente pediu","O esforço de {a} foi o ponto alto hoje","{A} jogou com seriedade do começo ao fim"],
  ["Essa vitória é do trabalho de {a}","{A} se dedicou demais e o resultado veio","Parabéns a {a} pelo esforço e pela disciplina tática","Foi o comprometimento de {a} que fez a diferença","{A} treinou forte a semana toda e colheu hoje","Quero destacar a entrega de {a}","A disciplina de {a} ganhou esse jogo","Vitória construída no suor de {a}"]],
 cob:[["{A} não rendeu o que pode, e eu vou cobrar","Não dá pra aceitar o que {a} fez hoje","{A} precisa de outra postura","Vou ser direto: {a} ficou devendo"],
  ["{A} pode mais, e sabe disso","Espero mais de {a}","Tem coisa pra ajustar em {a}","{A} precisa de mais intensidade"],
  ["Mesmo com a vitória, {a} pode render mais","Gostei, mas {a} ainda deixou espaço","Não vou passar a mão na cabeça de {a}","{A} sabe que dava pra fazer melhor"]],
 prov:[["O {op} comemorou cedo demais","No returno a conversa é outra com o {op}","O {op} que aproveite enquanto pode","Quero ver o {op} repetir isso na nossa casa"],
  ["O {op} sabe quem manda aqui","Quem tem medo da gente não é a gente","Pode avisar o {op} que a gente vai buscar","Eles falam muito e jogam pouco"],
  ["O {op} vai lembrar desse jogo por muito tempo","Hoje ficou claro quem é time grande","Recado dado pro {op}","Alguém avisa os rivais"]],
 prom:[["Eu prometo: isso não se repete","Esse time vai dar a volta, eu garanto","A torcida pode cobrar: a reação vem","Eu assumo o compromisso de mudar isso"],
  ["Nós vamos brigar pelo título","Esse time nasceu pra ganhar","Pode escrever: esse ano é nosso","A taça vem"],
  ["Isso é só o começo","Esse time vai ser campeão","A torcida pode sonhar","Vamos buscar tudo"]],
 desc:[["Prefiro não falar disso agora","Isso fica pra outro momento","Não é hora de entrar nesse assunto","Vou analisar com calma antes de falar"],
  ["Cada jogo é um jogo","Não vou entrar nessa","Próxima pergunta","Sem comentários sobre isso"],
  ["O importante foi o resultado","Não vou ficar falando, vou trabalhar","Deixa a gente curtir","Sem muita conversa, segue o trabalho"]]};
/* reação do jornalista e 2ª pergunta (réplica) */
const PRFU={men:[(j,w)=>"Será? Os números dizem outra coisa: "+w+".",(j,w)=>"Com todo o respeito, "+w+". Dá pra sustentar isso?",(j,w)=>"A torcida viu o mesmo jogo? "+w+"."],
 desc:[()=>"Fugiu da pergunta! O torcedor merece uma resposta.",()=>"Sem comentários? Então o problema é sério.",()=>"Silêncio diz muito, professor."],
 prom:[()=>"Você já prometeu antes. Por que acreditar agora?",()=>"Promessa de novo? O vestiário compra isso?",()=>"Quantas promessas mais até a torcida desistir?"]};
const PRREP={ok:["A fala repercutiu bem.","A imprensa comprou o discurso.","A torcida gostou do que ouviu."],no:["A fala pegou mal.","Ninguém comprou a desculpa.","A imprensa caiu em cima."],neu:["A coletiva passou sem barulho.","Fala protocolar, sem repercussão.","Resposta morna, ninguém deu bola."]};
function prCred(S){const o=S.car||S;if(o.cred==null)o.cred=50;return o}
function prTopic(S,M,pre){const car=S.car,big=isBigM(M),jj={op:M.opp&&M.opp.name||"adversário",lb:(M.label||"").split(",").slice(-1)[0].trim()||"Decisão",gf:M.gf,ga:M.ga};
  if(pre)return big?["big_pre",jj]:null;
  const d=M.gf-M.ga,v=S.vs||{},m=car&&car.prm||{};jj.pl=Math.max(M.gf,M.ga)+" a "+Math.min(M.gf,M.ga);
  if(car&&m.ficaGone)return ["fica",Object.assign(jj,{pn:m.ficaGone})];
  if(car&&m.proxDue&&!(M.gf>M.ga))return ["cob_prox",jj];
  if(car&&m.tit&&big&&M.win===false)return ["cob",jj];
  if(big)return [M.win===false?"big_pos_l":"big_pos_w",jj];
  if(car&&(car.prN||0)<PRGAP)return null;
  if(M.pol)return ["pol",Object.assign(jj,{pol:M.pol.t})];
  if(d>=3)return ["gol_f",jj];if(d<=-3)return ["gol_c",jj];
  if(!car)return null;
  const ex=(M.gone||[])[0];if(ex)return ["exp",Object.assign(jj,{pn:ex.name,pid:ex.id})];
  const pr=S.slots.map(z=>z.p).filter(p=>p&&(p.age||30)<=21&&((p.nota||0)>=8||((p.ms||{}).g||0)>=2))[0];if(pr)return ["prom",Object.assign(jj,{pn:pr.name,pid:pr.id,age:pr.age})];
  const bd=(car.bids||[]).find(b=>b.kind==="fora");if(bd){const p=squad(S).find(x=>x.id===bd.id);if(p)return ["ass",Object.assign(jj,{pn:p.name,pid:p.id})]}
  if((v.ws||0)>=3)return ["seq_v",Object.assign(jj,{n:v.ws})];if((v.nw||0)>=3)return ["seq_n",Object.assign(jj,{n:v.nw})];
  return null}
function prPickQ(S,k){const o=prCred(S),U=o.prUsed=o.prUsed||[],c=[];for(let j=0;j<3;j++)for(let v=0;v<3;v++){const id=k+j+v;if(!U.includes(id))c.push([j,v,id])}
  const x=c.length?pick(c):[R(0,2),R(0,2),k];U.unshift(x[2]);o.prUsed=U.slice(0,PRMEM);return x}
function prMake(S,M,pre){const T=prTopic(S,M,pre);if(S.car&&!pre&&!T)S.car.prN=(S.car.prN||0)+1;if(!T)return null;const [k,jj]=T,[ji,vi]=prPickQ(S,k);
  const c=typeof capOn==="function"?capOn(S)||capP(S):null,ct=c?perfOf(c):"";let cap=null;
  if(c&&Math.random()<0.3&&PRPOL[k]<0){if(ct==="Líder")cap={t:"lider",txt:c.name+", o capitão, falou antes de você: \"A responsabilidade é de todos. A gente sai dessa junto.\""};
    else if(ct==="Esquentado")cap={t:"esq",txt:c.name+", o capitão, se adiantou: \"Tem gente aí fora que não sabe o que fala.\" A imprensa adorou a polêmica."}}
  return {k,jj,j:ji,q:(x=>{const pf=pick(PRPRE[ji]);return pf&&/, $/.test(pf)?pf+x.charAt(0).toLowerCase()+x.slice(1):pf+x})(PRQ[k][ji][vi](jj)),pol:PRPOL[k],rs:PRRT[k]||[],cap,pre:!!pre,t:null,r:null,a:null,pid:null,done:false,fu:0}}
/* texto da fala montada */
function prAlvoTxt(S,P){if(!PRTN[P.t])return "";if(P.a==="jog"){const p=capAll(S).find(x=>x.id===P.pid);return p?p.short||p.name:"o jogador"}return PRAL[P.a||"grupo"]}
function prSay(S,P){if(!P.t)return "";const pi=P.pol+1,L=PRO[P.t][pi],o=L[(P.vx=P.vx!=null?P.vx:R(0,L.length-1))],a=prAlvoTxt(S,P)||"o grupo";
  let t=o.replace(/\{a\}/g,a).replace(/\{A\}/g,a.charAt(0).toUpperCase()+a.slice(1)).replace(/\{op\}/g,P.jj.op);
  if(P.r&&prRsOk(P,P.r)){const R0=PRR[P.r];t+=", "+R0.x[(P.rx=P.rx!=null?P.rx:R(0,R0.x.length-1))]}return t+"."}
/* aplica a fala. Devolve o texto do resultado; pode abrir a réplica (P.fuq) */
function prGo(S,M,P){if(P.done||!P.t)return "";const car=S.car,o=prCred(S),F=prFacts(S,M),k=0.5+o.cred/100,L=S.slots.filter(z=>z.p).map(z=>z.p),out=[];let cr=0,lie=null;
  const mor=(ps,v)=>ps.forEach(p=>{p.moral=clamp((p.moral||0)+v,-5,5)}),grp=v=>mor(L,v>0?v*k:v),fans=v=>{if(car){const mc=carClub(car);if(mc)mc.fans=clamp((mc.fans||1)*(1+(v>0?v*k:v)),.5,2.5)}};
  const tg=P.a==="jog"?capAll(S).filter(x=>x.id===P.pid):P.a&&PRSEC[P.a]?S.slots.filter(z=>z.p&&PRSEC[P.a].includes(z.pos)).map(z=>z.p):P.a==="eu"?[]:L;
  const fair=P.a==="jog"?((tg[0]||{}).nota||6)<6:P.a&&PRSEC[P.a]?(P.a==="def"?F.nDef:F.nAtk)<6.2:F.nAll<6.2;
  if(P.cap&&P.cap.t==="lider"){mor(L,0.2);out.push("o capitão segurou o grupo")}
  if(P.cap&&P.cap.t==="esq"&&car){car.rivB=car.rivB||{};car.rivB[P.jj.op]=1;out.push("o rival vai querer revanche")}
  if(P.t==="prot"){if(P.a==="eu"){grp(0.3);cr+=2;out.push("o grupo viu você assumir")}else{tg.forEach(p=>{const t=perfOf(p);p.moral=clamp((p.moral||0)+(t==="Sensível"?0.5:t==="Chinelinho"?-0.05:0.3)*k,-5,5)});out.push((P.a&&P.a!=="grupo"?prAlvoTxt(S,P):"o grupo")+" sentiu o apoio");if(P.pol<0&&F.gf-F.ga<=-3)fans(-0.005)}}
  if(P.t==="val"){if(P.a==="eu"){cr-=1;out.push("elogiar a si mesmo não pegou bem")}else{tg.forEach(p=>{const t=perfOf(p),v=t==="Vaidoso"?0.4:t==="Sensível"?0.35:t==="Chinelinho"?-0.05:0.25;p.moral=clamp((p.moral||0)+v*k,-5,5)});
    if(!fair||P.pol>=0){cr+=1;out.push((P.a&&P.a!=="grupo"?prAlvoTxt(S,P):"o grupo")+" se sentiu valorizado")}else{cr-=2;out.push("elogio depois de jogo ruim soou vazio, mas "+(P.a&&P.a!=="grupo"?prAlvoTxt(S,P):"o grupo")+" gostou")}}}
  if(P.t==="cob"){if(P.a==="eu"){grp(0.2);cr+=2;out.push("autocrítica bem recebida")}else{tg.forEach(p=>{const t=perfOf(p),v=t==="Sensível"?-0.6:["Casca grossa","Chinelinho","Líder"].includes(t)?0.2:t==="Vaidoso"?-0.3:t==="Esquentado"?-0.1:-0.3;p.moral=clamp((p.moral||0)+v+(fair?0:-0.2),-5,5);if(t==="Esquentado")p.pil=Math.max(p.pil||0,1)});
    if(fair){cr+=2;if(P.pol<0)fans(0.01);out.push("cobrança justa")}else{cr-=4;out.push("cobrança injusta, "+(P.a&&P.a!=="grupo"?prAlvoTxt(S,P):"o grupo")+" não gostou")}}}
  if(P.t==="prov"){fans(0.02);grp(0.1);if(car){car.rivB=car.rivB||{};car.rivB[P.jj.op]=1}out.push("torcida inflamada, e o "+P.jj.op+" vai entrar embalado contra você")}
  if(P.t==="prom"){const pos=car&&S.season?S.season.tab.slice().sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)).findIndex(r=>r===S.season.tab[0])+1:1,crv=pos<=4||P.k==="big_pre";
    if(o.cred<35){cr-=3;P.fuq=pick(PRFU.prom)()}grp(crv?0.3:0.1);fans(crv?0.02:0.005);if(!crv){cr-=3;out.push("pouca gente acreditou")}else out.push("a torcida comprou a promessa");
    if(car){const m=car.prm=car.prm||{};if(P.pol>=0)m.tit=car.year;else m.proxDue=1}}
  if(P.t==="desc"){if(P.j===2&&!P.fu)P.fuq=pick(PRFU.desc)();out.push("nada mudou")}
  if(P.r&&!prRsOk(P,P.r))P.r=null;
  if(P.r){const R0=PRR[P.r];let fx=R0.fx;if(R0.t){const v=!!R0.t(F);fx=v?R0.ok:R0.no;if(!v){lie=R0.why?R0.why(F):"";if(!P.fu)P.fuq=pick(PRFU.men)(P.jj,lie)}else if(R0.why)out.push("e os números confirmam ("+R0.why(F)+")")}
    if(fx.g)grp(fx.g);if(fx.f)fans(fx.f);if(fx.cr)cr+=fx.cr;if(fx.atk)mor(S.slots.filter(z=>z.p&&PRSEC.atk.includes(z.pos)).map(z=>z.p),fx.atk);if(fx.def)mor(S.slots.filter(z=>z.p&&PRSEC.def.includes(z.pos)).map(z=>z.p),fx.def);
    if(fx.sa<0){L.forEach(p=>{p.sa=0});S.sab=0}
    if(fx.priv){const w=L.slice().sort((a,b)=>(a.nota||6)-(b.nota||6))[0];if(w){const t=perfOf(w);w.moral=clamp((w.moral||0)+(t==="Sensível"?-0.1:0.15),-5,5);out.push("cobrança no vestiário, sem expor ninguém")}}
    if(fx.pv&&P.jj.pid!=null){const p=capAll(S).find(x=>x.id===P.jj.pid);if(p){const v=fx.pv[perfOf(p)]!=null?fx.pv[perfOf(p)]:fx.pv["*"];p.moral=clamp((p.moral||0)+v,-5,5)}}
    if(fx.mem==="prox"&&car){(car.prm=car.prm||{}).proxDue=1}}
  if(car&&P.k==="ass"&&P.t==="prom"){(car.prm=car.prm||{}).fica=P.jj.pid}
  if(car&&["fica","cob"].includes(P.k)){const m=car.prm||{};delete m.ficaGone;if(P.k==="cob")delete m.tit}
  if(P.k==="cob_prox"&&car&&car.prm)delete car.prm.proxDue;
  o.cred=clamp(o.cred+cr,0,100);if(car&&!P.pre)car.prN=0;
  const rep=lie!=null?PRREP.no:cr>0||out.some(x=>/apoio|justa|confirmam|assumir|comprou|valorizado/.test(x))?PRREP.ok:PRREP.neu;
  P.res=(P.res?P.res+" ":"")+"Você: \""+prSay(S,P)+"\" "+pick(rep)+" "+out.join(", ").replace(/^./,c=>c.toUpperCase())+(out.length?".":"")+(cr?" Credibilidade "+(cr>0?"+":"")+cr+" (agora "+Math.round(o.cred)+").":"");
  if(P.fuq&&!P.fu){P.fu=1;P.q=P.fuq;P.fuq=null;P.t=null;P.r=null;P.a=null;P.vx=null;P.rx=null;P.rs=[];return P.res}
  P.done=true;return P.res}
/* a promessa "resposta no próximo jogo": vitória cumpre (+4 de credibilidade), o resto vira cobrança na próxima coletiva */
{const _cm2=carMoral;carMoral=function(S,M){const r=_cm2(S,M),car=S.car,m=car&&car.prm;if(m&&m.proxDue&&M.gf>M.ga){delete m.proxDue;prCred(S).cred=clamp(prCred(S).cred+4,0,100)}return r}}
function prSkip(S,M,P){if(!P||P.done)return "";P.done=true;if(S.car&&!P.pre)S.car.prN=0;P.res=(P.res?P.res+" ":"")+"Sem comentários. A coletiva acabou ali.";return P.res}
/* rival embalado pelo que foi dito: +2% no próximo jogo contra ele (entra junto com a dificuldade) */
{const _ch=carHome;carHome=function(S,O,ev){const h=_ch(S,O,ev),rb=S.car&&S.car.rivB;if(rb&&rb[O.name]){O.db=(O.db||0)+2;delete rb[O.name];O.prov=1}return h}}
/* "ele fica" e depois vendeu: a imprensa cobra na próxima coletiva e a torcida encolhe 3% */
{const _cs=carSell;carSell=function(S,id){const car=S.car,m=car&&car.prm,p=squad(S).find(x=>x.id===id),r=_cs(S,id);if(!r&&m&&m.fica===id&&p){m.ficaGone=p.name;const mc=carClub(car);if(mc)mc.fans=clamp((mc.fans||1)*0.97,.5,2.5)}return r}}
{const _ba=bidAns;bidAns=function(S,i,ok){const car=S.car,b=(car.bids||[])[i],m=car.prm,id=b&&b.id,p=id!=null&&squad(S).find(x=>x.id===id),r=_ba(S,i,ok);if(ok&&m&&m.fica===id&&p&&!squad(S).includes(p)){m.ficaGone=p.name;const mc=carClub(car);if(mc)mc.fans=clamp((mc.fans||1)*0.97,.5,2.5)}return r}}
