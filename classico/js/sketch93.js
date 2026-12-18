/* sketch 93 (25/nov): tutorial novo, do roteiro do Marcel (doc "Prancheta, roteiro do tutorial", 25/nov).
   Ordem: situações de jogo (capitão, paradas e auxiliar, vestiário, personalidade, moral e entrosamento), uma partida inteira,
   tour da tela inicial e jogo livre com dicas contextuais (cada uma uma vez só).
   Tudo roda num time de demonstração separado do save: nada entra na carreira. Os números mostrados são os do motor (capB, reac, VREP, entros).
   Nada é garantido: o tutorial não facilita partida nem dá bônus. */
const TU2K="prancheta.tut2.v1";
function tu2Load(){const o=lsGet(TU2K,null);return o&&o.v===1?o:{v:1,st:"",tips:{}}}
function tu2Save(o){lsSet(TU2K,o)}
let TU2=null; /* estado da sessão de tutorial em andamento */
const TU2CAND=[["Líder",3,"um Líder com a moral lá em cima"],["Sensível",1,"um Sensível com a moral boa"],["Esquentado",-2,"um Esquentado com a moral baixa"]];
function tu2Fim(st){const o=tu2Load();o.st=st;tu2Save(o);try{const t=tutSt();t.off=true;tutSave(t)}catch(e){logE(e)}TU2=null;S=null;M=null}
function tu2Novo(){const me=teamRead(teamCode(botTeam(["Prancheta FC",74,"equil","4-3-3","Prancheta FC"])));if(me.err)return false;
  S=sOfTeam(me.o);S.tut2=1;S.cap=null;S.vcap=null;const L=S.slots.filter(z=>z.p&&z.pos!=="GOL").map(z=>z.p);
  TU2CAND.forEach((c,i)=>{const p=L[i*3+1]||L[i];p.trait=c[0];p.moral=c[1];p.pk=1});
  const ps=[L[2],L[5]];ps[0].trait="Sensível";ps[1].trait="Chinelinho";ps.forEach(p=>{p.pk=1;p.moral=0});
  TU2={step:"s0",cands:TU2CAND.map((c,i)=>(L[i*3+1]||L[i]).id),pers:ps.map(p=>p.id),pick:null,fala:null,ab:null,trecho:0,chg:0,full:null};return true}
const tu2P=id=>S&&S.slots.concat(S.bench.map(p=>({p}))).map(z=>z.p).find(p=>p&&p.id===id);
function tu2Opp(n){return oppOfTeam(teamRead(teamCode(botTeam(n===1?["Unidos do Teste",73,"pressao","4-4-2","Unidos do Teste"]:["Atlético Demonstração",74,"posse","4-2-3-1","Atlético Demonstração"]))).o)}
function tu2Jogo(n){const O=tu2Opp(n);S.dlOpp={h:"tut",n:O.name,bot:1,tut2:n};M=startMatch(S,O);M.label=n===1?"Tutorial: trecho de jogo":"Tutorial: partida inteira";M.tu2=n;TU2.p0=planOf(S.ins,S,true);go("pre")}
const tu2Skip=`<button class="chip" data-act="tu2Pular">Pular tutorial</button>`;
const tu2Card=(t,extra)=>`<div class="card tut tu2"><div class="tutH"><b>Tutorial</b>${tu2Skip}</div><p style="margin:6px 0 ${extra?"10px":"0"}">${t}</p>${extra||""}</div>`;
const tf2=v=>(v>=0?"+":"")+String(Math.round(v*100)/100).replace(".",",");
V.tut2=function(){if(!TU2||!S)return `<div class="card"><p>Tutorial encerrado.</p><button class="btn" data-act="go" data-to="home">Voltar</button></div>`;const st=TU2.step;
  const top=`<div class="top"><h2>Tutorial</h2>${tu2Skip}</div>`;
  if(st==="s0")return top+`<div class="card main" style="margin-top:0"><p style="margin:0 0 12px;font-size:1.05rem">Aqui o resultado vem das suas decisões: elenco, conversa, dinheiro e tática. Vamos te mostrar jogando.</p><p class="small muted" style="margin:0 0 12px">Leva uns 5 minutos, com um time de demonstração. Nada daqui entra no seu jogo.</p><button class="btn" data-act="tu2Go" data-v="s1">Começar</button></div>`;
  if(st==="s1"){const C=TU2.cands.map(tu2P).filter(Boolean),pk=TU2.pick!=null?tu2P(TU2.pick):null;
    return top+`<div class="card"><h3>O capitão</h3><p class="small" style="margin:-4px 0 10px">O capitão influencia o time. Escolha com critério.</p>
     ${C.map(p=>`<button class="card tu2C${pk&&pk.id===p.id?" on":""}" data-act="tu2Cap" data-v="${p.id}"><b>${esc(p.name)}</b><span class="small">${esc(p.trait)} · moral ${tf2(p.moral||0)}</span></button>`).join("")}
     ${pk?`<p style="margin:10px 0 6px"><b>Com ${esc(pk.name)} de capitão:</b> ${esc(capTxt(pk))}.</p><p class="small muted" style="margin:0 0 10px">${C.filter(p=>p.id!==pk.id).map(p=>"Com "+esc(p.name)+": "+esc(capTxt(p))+".").join(" ")}</p>
      <p class="small muted" style="margin:0 0 10px">Esses números são do próprio jogo. A braçadeira depende do perfil e da moral de quem usa.</p><button class="btn" data-act="tu2Go" data-v="trecho">Ir pro jogo</button>`:""}</div>`}
  if(st==="s3"){const k=TU2.fala,L=S.slots.filter(z=>z.p).map(z=>z.p),av=rep=>L.reduce((a,p)=>a+reac(p,k,{res:0,det:true,rep}).v,0)/L.length;
    const a1=av(1),a2=av(VREP[1]),a3=av(VREP[2]);
    return top+`<div class="card"><h3>Vestiário</h3><p class="small" style="margin:-4px 0 10px">A conversa certa muda o time. Repetir a mesma fala toda hora pode perder o efeito.</p>
     ${k&&k!=="nada"?`<p style="margin:0 0 6px">Você falou <b>${esc(VFN[k])}</b>. ${esc(TU2.note||"")}</p>
     <p class="small" style="margin:0 0 4px">Moral média que essa fala dá ao time, na conta do jogo:</p>
     <ul class="small" style="margin:0 0 10px;padding-left:18px"><li>na primeira vez: ${tf2(a1)}</li><li>repetida no jogo seguinte: ${tf2(a2)}</li><li>na terceira vez seguida: ${tf2(a3)}</li></ul>`
     :`<p style="margin:0 0 10px">Você não falou com o time no intervalo. Tudo bem: falar nada também é uma escolha, e o time não muda.</p>`}
     <button class="btn" data-act="tu2Go" data-v="s4">Seguir</button></div>`}
  if(st==="s4"){const P=TU2.pers.map(tu2P).filter(Boolean),k=TU2.ab;
    return top+`<div class="card"><h3>Cada jogador tem um jeito</h3><p class="small" style="margin:-4px 0 10px">A fala que motiva um pode não funcionar com outro. Escolha uma conversa a sós:</p>
     <div class="row" style="gap:6px;flex-wrap:wrap">${["elogiar","apoiar","cobrar"].map(x=>`<button class="chip${k===x?" on":""}" data-act="tu2Ab" data-v="${x}">${VFN[x]}</button>`).join("")}</div>
     ${k?`<div style="margin-top:10px">${P.map(p=>{const v=reac(p,k,{res:0,det:true,ind:true,w:1}).v;return `<p style="margin:0 0 6px"><b>${esc(p.name)}</b> (${esc(p.trait)}): moral ${tf2(v)}. <span class="small muted">${esc(VPD[p.trait]||"")}</span></p>`}).join("")}
      <p class="small muted" style="margin:0 0 10px">No jogo de verdade você descobre o perfil conversando e com o Psicólogo do clube.</p><button class="btn" data-act="tu2Go" data-v="s5">Seguir</button></div>`:""}</div>`}
  if(st==="s5"){const L=S.slots.filter(z=>z.p).map(z=>z.p),m=L.reduce((a,p)=>a+(p.moral||0),0)/L.length,ent=entros(S);
    return top+`<div class="card"><h3>Moral e entrosamento</h3><p class="small" style="margin:-4px 0 10px">Moral e entrosamento também entram na conta. É aqui que você acompanha.</p>
     <p style="margin:0 0 6px"><b>Moral média:</b> ${tf2(m)} <span class="small muted">(de −5 a +5; sobe e cai com resultado e conversa)</span></p>
     <p style="margin:0 0 10px"><b>Entrosamento:</b> +${String(ent).replace(".",",")}% <span class="small muted">(cresce com jogos juntos)</span></p>
     <div class="tu2M">${L.slice(0,11).map(p=>`<span>${esc(p.name.split(" ").slice(-1)[0])}<i class="${(p.moral||0)>0.3?"up":(p.moral||0)<-0.3?"dn":""}">${tf2(p.moral||0)}</i></span>`).join("")}</div>
     <button class="btn" data-act="tu2Go" data-v="full" style="margin-top:12px">Jogar uma partida inteira</button></div>`}
  if(st==="fecho"){const F=TU2.full||{};
    return top+`<div class="card"><h3>${F.gf} x ${F.ga} contra ${esc(F.op||"")}</h3><p style="margin:0 0 10px">Suas decisões pesaram nesse resultado. Agora você conhece o resto da casa.</p>
     <ul class="small" style="margin:0 0 12px;padding-left:18px"><li><b>Capitão:</b> ${F.cap?esc(F.cap):"sem capitão"}.</li><li><b>Paradas:</b> ${F.chg?"você mudou o plano "+pl(F.chg,"vez","vezes"):"você não mexeu no plano"}${F.subs?" e fez "+pl(F.subs,"troca","trocas"):""}.</li>
      <li><b>Vestiário:</b> ${F.talk?esc(F.talk):"nenhuma fala"}.</li><li><b>Moral média no fim:</b> ${tf2(F.mor||0)}. <b>Entrosamento:</b> +${String(F.ent||0).replace(".",",")}%.</li></ul>
     <p class="small muted" style="margin:0 0 12px">Esses são os valores que o jogo registrou nesta partida. Eles somam com a qualidade dos jogadores; nenhum deles garante resultado.</p>
     <button class="btn" data-act="tu2Tour">Conhecer a tela inicial</button></div>`}
  return top};
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="tu2Start"){if(tu2Novo())go("tut2");return true}
  if(a==="tu2Pular"){tu2Fim("pulado");fmsg="";go("home");return true}
  if(a==="tu2Cap"&&TU2){TU2.pick=+v;S.cap=+v;render();return true}
  if(a==="tu2Ab"&&TU2){TU2.ab=v;render();return true}
  if(a==="tu2Go"&&TU2){if(v==="trecho"){tu2Jogo(1);return true}if(v==="full"){tu2Jogo(2);return true}TU2.step=v;go("tut2");return true}
  if(a==="tu2Trecho"&&TU2&&M){try{vIntApply(S,M)}catch(e){logE(e)}TU2.fala=M.talk&&M.talk!=="ind"?M.talk:(M.vi&&M.vi.k)||null;TU2.note=M.talkNote||"";TU2.step="s3";M=null;S.dlOpp=null;go("tut2");return true}
  if(a==="tu2Tour"){TU2T=0;const k=TU2;tu2Fim("feito");go("home");return true}
  if(a==="tu2TNext"){TU2T++;if(TU2T>=TU2TOUR.length){TU2T=null;fmsg="Agora é com você, técnico. Boa temporada."}render();return true}
  if(a==="tu2Rev"){go("tut2rev");return true}
  if(a==="tu2Tip"){const o=tu2Load();o.tips[v]=Date.now();tu2Save(o);render();return true}
  return _ca(a,v,b)}}
/* banners do tutorial nas telas de jogo de verdade (pré, partida) */
{const _vp=V.pre;V.pre=function(){const h=_vp.apply(this,arguments);if(!TU2||!M||!M.tu2)return h;
  const t=M.tu2===1?"Antes do jogo você vê o adversário e ajusta o time. Toque em começar: na primeira parada a gente mexe na tática.":"Agora uma partida inteira, sem interrupção do tutorial. Use o que viu: paradas, plano e vestiário.";
  const m=h.match(/^\s*<div class="top"[\s\S]*?<\/div>/);const c=tu2Card(esc(t));return m?h.replace(m[0],m[0]+c):c+h}}
{const _vm=V.match;V.match=function(){const h=_vm.apply(this,arguments);if(!TU2||!M||M.tu2!==1)return h;let c="";
  if(M.paused==="p1")c=tu2Card("Você pode parar e mexer na tática durante o jogo. Seu auxiliar aconselha; quem decide é você. Troque o plano aqui embaixo e volte pro jogo.");
  else if(M.paused==="ht")c=tu2Card("Intervalo. Abra a aba do vestiário e escolha uma fala pro time. Depois toque em seguir.",`<button class="btn alt" data-act="tu2Trecho">Seguir o tutorial</button>`);
  else if(M.paused==="p2"||M.paused==="red")c="";
  if(!c)return h;const m=h.match(/^\s*<div class="top"[\s\S]*?<\/div>/);return m?h.replace(m[0],m[0]+c):c+h}}
/* conta as mudanças de plano feitas nas paradas */
{const _st=stepTick;stepTick=function(S,M){try{if(TU2&&M&&M.tu2&&!M.paused){const p=planOf(S.ins,S,true);if(TU2.p0&&p!==TU2.p0){TU2.chg++;M.tu2chg=(M.tu2chg||0)+1}TU2.p0=p}}catch(e){logE(e)}return _st.apply(this,arguments)}}
/* o trecho só vai até o intervalo; a partida inteira termina na súmula e vai pro fechamento */
{const _de=dlEnd;dlEnd=function(){const op=S&&S.dlOpp;if(!op||!op.tut2)return _de.apply(this,arguments);
  const L=S.slots.filter(z=>z.p).map(z=>z.p),c=capOn(S);
  TU2.full={gf:M.gf,ga:M.ga,op:op.n,cap:c?c.name+" ("+capTxt(c)+")":"",chg:M.tu2chg||0,subs:M.subs||0,talk:[M.talkNote,M.vp&&M.vp.k?VFN[M.vp.k]+" depois do jogo":""].filter(Boolean).join(" "),mor:L.reduce((a,p)=>a+(p.moral||0),0)/L.length,ent:entros(S)};
  M=null;S.dlOpp=null;TU2.step="fecho";go("tut2")}}

{const _cta=cta;cta=function(){if(S&&S.tut2&&S.dlOpp&&S.dlOpp.tut2)return `<button class="btn" data-act="dlEnd">Ver o resumo do tutorial</button>`;return _cta()}}
/* ===== tour da tela inicial ===== */
let TU2T=null;
const TU2TOUR=[['[data-act="mode"][data-v="carr"]',"Essa é a sua casa. A Carreira é o coração do jogo: clube, mercado e anos de história."],
 ['.olMode',"No Campeonato online todo mundo começa igual e joga uma rodada por dia."],
 ['[data-act="ljOpen"]',"A loja fica aqui: camisas, escudos e o pacote grátis do dia. Nada que compre vitória."],
 ['[data-act="tu2Rev"]',"Se precisar, as dicas ficam aqui para rever."]];
{const _vh=V.home;V.home=function(){let h=_vh.apply(this,arguments);const o=tu2Load();
  const rev=`<button class="chip" data-act="tu2Rev" style="margin:4px 0 12px">Rever as dicas do tutorial</button>`;
  h=h.replace(/<button class="chip" data-act="tutOn"[^>]*>[^<]*<\/button>/g,"");h=h.replace(/(<h3 class="sec">Online e desafios<\/h3>)/,rev+"$1");
  if(TU2T!=null){const s=TU2TOUR[TU2T];h+=`<div class="tu2Tour"><p style="margin:0 0 8px">${esc(s[1])}</p><div class="row" style="gap:8px"><button class="btn" data-act="tu2TNext">${TU2T===TU2TOUR.length-1?"Começar a jogar":"Próximo"}</button></div></div>`}
  else if(!o.st)h=h.replace(/(<\/div>)/,`$1<div class="card main tu2Ofe"><p style="margin:0 0 10px"><b>Primeira vez aqui?</b> Faça o tutorial: 5 minutos jogando com um time de demonstração.</p><div class="row" style="gap:8px"><button class="btn" data-act="tu2Start">Fazer o tutorial</button><button class="btn alt" data-act="tu2Pular">Agora não</button></div></div>`);
  return h}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(scr==="home"&&TU2T!=null&&typeof document!=="undefined"){const e=document.querySelector(TU2TOUR[TU2T][0]);if(e){e.classList.add("tHi");e.scrollIntoView({block:"center"})}}}catch(e){logE(e)}return r}}
/* ===== rever as dicas ===== */
const TU2LIC=[["Capitão","O capitão influencia o time. A braçadeira depende do perfil e da moral de quem usa."],["Paradas e auxiliar","O jogo para algumas vezes: dá pra trocar jogador e plano. O auxiliar aconselha; quem decide é você."],
 ["Vestiário","A conversa certa muda o time. Repetir a mesma fala toda hora perde efeito."],["Personalidade","Cada jogador tem um perfil. A fala que motiva um pode não funcionar com outro."],["Moral e entrosamento","Os dois entram na conta do resultado. Acompanhe no elenco."]];
const TU2TIPS={prom:"Jovens promissores evoluem jogando. Considere dar minutos a eles.",empr:"Sem espaço no time? Emprestar é uma forma de dar minutos a quem precisa jogar. O retorno depende de como ele joga.",
 bid:"Chegou proposta. Compare o valor com a importância e o potencial do jogador antes de decidir.",fim:"Fim de temporada é hora de avaliar o elenco: quem fica, quem sai, e o que o clube precisa.",
 caixa:"O caixa pode virar estrutura. Veja o que cada área melhora e o que aumenta a receita do clube.",sobe:"O nível subiu. Avalie se o elenco, titulares e reservas, aguenta a nova divisão.",
 dono:"Agora você é dono. As decisões de dinheiro são suas, e com um grupo dá pra cuidar de mais de um clube. Decida quanta atenção cada um recebe.",mund:"Você está no Mundial. Confira o chaveamento antes dos jogos.",
 bk:"Sua carreira pode ser guardada em arquivo: é o \"Baixar o backup\". Guarde um de vez em quando."};
V.tut2rev=function(){const o=tu2Load();return `<div class="top"><h2>Dicas do tutorial</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>
 <div class="card"><h3>Lições</h3>${TU2LIC.map(x=>`<p style="margin:0 0 8px"><b>${x[0]}:</b> ${x[1]}</p>`).join("")}<button class="btn alt" data-act="tu2Start">Fazer o tutorial de novo</button></div>
 <div class="card"><h3>Dicas que já apareceram</h3>${Object.keys(TU2TIPS).filter(k=>o.tips[k]).map(k=>`<p class="small" style="margin:0 0 8px">${esc(TU2TIPS[k])}</p>`).join("")||`<p class="small muted">Elas aparecem durante a carreira, cada uma uma vez só.</p>`}</div>`};
/* ===== dicas contextuais na Carreira (cada uma uma vez só) ===== */
function tu2Gat(S){const car=S&&S.car;if(!car||isOL(S))return null;const o=tu2Load(),T=o.tips,sq=squad(S);
  const tests=[["prom",()=>sq.some(p=>isProm(p))],["empr",()=>sq.length>=25&&sq.some(p=>isProm(p)&&!S.slots.some(z=>z.p&&z.p.id===p.id))],
   ["bid",()=>{const top=sq.slice().sort((a,b)=>b.ovr-a.ovr).slice(0,3).map(p=>p.id);return (car.bids||[]).some(b=>top.includes(b.id))}],
   ["caixa",()=>{try{const c=Math.min(...Object.keys(stOf(car)).map(k=>stCost(car,k)).filter(x=>x!=null));return car.year>=2&&(car.wal||0)>=3*c}catch(e){return false}}],
   ["sobe",()=>(car.hist||[]).length&&car.div<car.hist[0].d&&car.hist.slice(-1)[0].up],["dono",()=>isOwner(car)],
   ["mund",()=>S.season&&S.season.cal.some(e=>e.type==="mund")],["bk",()=>{const b=bkLoad()[S.mode];return !b&&typeof ljLoad==="function"&&ljLoad().ads.m>=3}]];
  for(const [k,f] of tests){if(T[k])continue;try{if(f())return k}catch(e){logE(e)}}return null}
const tu2TipH=k=>`<div class="card tut tu2T"><p style="margin:0 0 8px">${esc(TU2TIPS[k])}</p><button class="chip" data-act="tu2Tip" data-v="${k}">Entendi</button></div>`;
{const _hub=V.hub;V.hub=function(){const h=_hub.apply(this,arguments);if(tu2Load().st===""&&!(S&&S.car&&S.car.year>1))return h;const k=tu2Gat(S);if(!k)return h;
  const m=h.match(/^\s*<div class="(top|heroArt)[\s\S]*?<\/div>(\s*<\/div>)?/);return m?h.replace(m[0],m[0]+tu2TipH(k)):tu2TipH(k)+h}}
{const _vc=V.cfim;V.cfim=function(){const h=_vc.apply(this,arguments);if(tu2Load().tips.fim)return h;const m=h.match(/^\s*<div class="top"[\s\S]*?<\/div>/);return m?h.replace(m[0],m[0]+tu2TipH("fim")):tu2TipH("fim")+h}}
/* sketch 94: a abertura automática agora é a da Taça (sketch94.js) */
