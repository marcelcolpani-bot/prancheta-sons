/* sketch 129 (08/dez): mundo mais vivo e telas que conectam.
   1) Rivais vivos: técnico balança e cai, presidente renuncia, crise de gestão, clube investe em estrutura.
      Tudo mexe um pouco na força do clube (no máximo 3 pontos pra cima ou pra baixo do que ele era).
   2) Manchetes: faixa curta no Início no lugar do cartão grande do Jornal do Mundo.
   3) Sorteio ao vivo das copas em mata-mata, a cada fase.
   4) "Nesta semana": depois de avançar, o Início mostra o que mudou, com atalho pra cada coisa.
   5) Planejador de elenco (aba Time): posição por posição, idade, contrato e quem vem da base.
   6) Imprensa mais esperta: eliminação honrosa contra time bem mais forte vira assunto de orgulho, não de cobrança. */

/* ---------- nomes de técnico e presidente (fixos por clube e por troca) ---------- */
function rvName(c,kind,g){const pl=POOLS[c.pl]?c.pl:"CR",P=POOLS[pl],h=h128(kind+"|"+c.n+"|"+(g||0));return P[0][h%P[0].length]+" "+P[1][(h>>>8)%P[1].length]}
function rvOf(car,c){car.rv=car.rv||{};return car.rv[c.n]=car.rv[c.n]||{g:0,pg:0,p:0}}
const rvCoach=(car,c)=>rvName(c,"tec",((car.rv||{})[c.n]||{}).g||0);
const rvPres=(car,c)=>rvName(c,"pres",((car.rv||{})[c.n]||{}).pg||0);
function rvR(c,d){try{const car=S&&S.car;if(car&&(c.n===car.me||(car.grp&&(car.grp.clubs||[]).some(G=>G.n===c.n))))return}catch(e){}if(c.r0==null)c.r0=c.r;const nr=c.r+d;if(d>0&&nr>c.r0+3||d<0&&nr<c.r0-3)return;c.r=nr}
const RVHDL={
 risk:[(t,c)=>"Cadeira quente: "+t+" balança no "+c,(t,c)=>"Diretoria do "+c+" dá ultimato a "+t,(t,c)=>"Torcida do "+c+" pede a saída de "+t],
 fire:[(t,c,n)=>"Caiu! O "+c+" demite "+t+". "+n+" assume",(t,c,n)=>"Fim da linha pra "+t+" no "+c+". "+n+" é o novo técnico",(t,c,n)=>c+" manda "+t+" embora e aposta em "+n],
 crise:[(p,c,n)=>"Crise no "+c+": o presidente "+p+" renuncia e "+n+" assume o clube",(p,c,n)=>"Racha na diretoria do "+c+". "+p+" sai, "+n+" promete arrumar a casa"],
 inv:[c=>c+" inaugura CT novo e promete brigar lá em cima",c=>c+" reforma o estádio e dobra a área de sócios",c=>"Dinheiro novo: "+c+" investe pesado na base"],
 keep:[(t,c)=>t+" renova com o "+c+" depois do título",(t,c)=>c+" campeão: "+t+" ganha contrato longo"],
 drop:[(t,c,n)=>"Rebaixado, o "+c+" troca de técnico: sai "+t+", entra "+n]};
let RVS=1;const rvRnd=()=>{RVS=Math.imul(RVS^(RVS>>>15),2246822507)>>>0;RVS=(RVS+0x6D2B79F5)>>>0;return (RVS%100000)/100000};const rvPick=a=>a[Math.floor(rvRnd()*a.length)];
const rvH=(k,...a)=>rvPick(RVHDL[k])(...a);
function rvTick(S,T){const car=S.car;if(!car||car.ol||!T||!T.cal)return;RVS=h128(car.me+"|"+car.year+"|"+T.step);const f=T.step/Math.max(1,T.cal.length);if(f<0.18||f>0.92)return;
  const W=car.world&&car.world[car.div];if(!W)return;const st=standing(T),n=st.length;
  const rk=W.slice().sort((a,b)=>b.r-a.r).map(c=>c.n);let news=0;
  st.forEach((row,i)=>{if(row.me||news>=2)return;const c=W.find(x=>x.n===row.name);if(!c)return;const x=rvOf(car,c),exp=rk.indexOf(c.n);
    if(i>=n-2||i-exp>=6)x.p++;else x.p=Math.max(0,x.p-1);
    if(x.p===4){bibNews(car,rvH("risk",rvCoach(car,c),c.n));news++}
    else if(x.p>=6&&rvRnd()<0.45){const t=rvCoach(car,c);x.g++;x.p=0;x.fy=car.year;bibNews(car,rvH("fire",t,c.n,rvCoach(car,c)));rvR(c,(rvRnd()<.5?0:1));news++
      if(exp<=4&&rvRnd()<0.3){const p=rvPres(car,c);x.pg++;rvR(c,-1);bibNews(car,rvH("crise",p,c.n,rvPres(car,c)))}}});
  if(news<2&&rvRnd()<0.05){const L=(car.world[0]||[]).concat(car.world[1]||[]).filter(c=>c.n!==car.me),c=rvPick(L);if(c&&(c.r0==null||c.r<c.r0+3)){rvR(c,1);bibNews(car,rvH("inv",c.n))}}
  /* outros países: um técnico cai de vez em quando nas primeiras divisões simuladas */
  if(news<2&&rvRnd()<0.12){try{const o=bibWorlds(car).filter(([k])=>k!==(car.pais||"BR"));const w=rvPick(o);if(w){const L=w[1][0]||[],c=rvPick(L.slice(-8));if(c){const x=rvOf(car,c),t=rvCoach(car,c);x.g++;bibNews(car,rvH("fire",t,c.n,rvCoach(car,c))+" ("+(CT[w[0]]?CT[w[0]].n:w[0])+")")}}}catch(e){}}}
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{if(ev&&ev.type==="liga")rvTick(S,T)}catch(e){logE(e)}return r}}
{const _ce=carEnd;carEnd=function(S){let top=null,bot=[];try{const car=S.car,T=S.season;if(car&&T&&!car.ol){const st=standing(T).filter(r=>!r.me),W=car.world[car.div]||[];top=W.find(c=>c.n===(standing(T)[0]||{}).name);bot=st.slice(-2).map(r=>W.find(c=>c.n===r.name)).filter(Boolean)}}catch(e){}
  const r=_ce.apply(this,arguments);try{const car=S.car;if(car&&!car.ol){RVS=h128(car.me+"|fim|"+car.year);if(top&&top.n!==car.me)bibNews(car,rvH("keep",rvCoach(car,top),top.n));bot.forEach(c=>{if(rvRnd()<0.6){const x=rvOf(car,c),t=rvCoach(car,c);x.g++;x.p=0;bibNews(car,rvH("drop",t,c.n,rvCoach(car,c)))}})}}catch(e){logE(e)}return r}}

/* ---------- sorteio ao vivo ---------- */
{const _ka=koAdvance;koAdvance=function(K,me,myWin){const r=_ka.apply(this,arguments);try{if(K&&!K.done&&K.br&&K.br.length>=4&&!K.grp){RVS=h128(K.br.map(e=>e.n).join("|"));const a=K.br;for(let i=a.length-1;i>0;i--){const j=Math.floor(rvRnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}}catch(e){logE(e)}return r}}
const PHN=n=>n<=2?"Final":n<=4?"Semifinal":n<=8?"Quartas de final":n<=16?"Oitavas de final":"Fase de "+n;
function drawPend(S){const car=S.car,T=S.season;if(!car||!T||!T.ko||car.ol)return null;const DS=car.drawS||{};
  for(const k in T.ko){const K=T.ko[k];if(k==="fifa"||!K||K.dummy||!K.br||K.done||K.grp&&!K.grp.done||K.alive===false)continue;const i=K.br.findIndex(e=>e.n===car.me);if(i<0||K.br.length<2)continue;
    const sig=car.year+":"+k+":"+K.br.length;if(DS[sig])continue;return {k,sig,K,i}}return null}
function drawH(S,d){const car=S.car,K=d.K,nm=(KN[d.k]||[d.k])[0],P=[];for(let j=0;j<K.br.length;j+=2)P.push([K.br[j],K.br[j+1]]);
  const mine=P.findIndex(p=>p.some(e=>e&&e.n===car.me)),o=P[mine],op=o?(o[0].n===car.me?o[1]:o[0]):null;
  const rest=P.filter((p,i)=>i!==mine).slice(0,15);
  return `<div class="drwO"><div class="drwB"><div class="drwT">${typeof TIT!=="undefined"&&TIT.img?TIT.img(TIT.taca(nm)):""}Sorteio · ${esc(nm)}</div><div class="drwF">${PHN(K.br.length)}</div>
   <div class="drwPot">${[0,1,2,3,4,5].map(i=>`<span class="drwBall" style="animation-delay:${i*0.12}s"></span>`).join("")}</div>
   ${op?`<div class="drwMe" style="animation-delay:.9s"><b>${esc(car.me)}</b><i>x</i><b>${esc(op.n)}</b></div>`:""}
   <div class="drwL">${rest.map((p,i)=>`<div class="drwP" style="animation-delay:${1.3+i*0.12}s">${esc(p[0].n)} <i>x</i> ${p[1]?esc(p[1].n):"passa direto"}</div>`).join("")}${P.length-1>rest.length?`<div class="drwP muted" style="animation-delay:${1.3+rest.length*0.12}s">e mais ${P.length-1-rest.length} confrontos</div>`:""}</div>
   <button class="btn" data-act="drawOk" data-v="${esc(d.sig)}">Fechar o sorteio</button></div></div>`}

/* ---------- nesta semana ---------- */
function wkSnap(S){const car=S.car,T=S.season,st=standing(T),pos=st.findIndex(r=>r.me)+1;
  return {k:car.year+":"+T.step,bids:(car.bids||[]).length,lof:(car.lof||[]).length,out:squad(S).filter(p=>p.unav>0).map(p=>p.id),bn:(car.bibN||[]).length?car.bibN[0]:"",fan:Math.round(fanG(car)),pos,hab:(car.habNew||[]).length,cash:car.cash}}
function wkDiff(S,a,b){const car=S.car,L=[];if(b.bids>a.bids)L.push({tone:"urg",t:pl(b.bids-a.bids,"proposta nova","propostas novas")+" pelos seus jogadores",v:"merc"});
  if(b.lof>a.lof)L.push({tone:"urg",t:pl(b.lof-a.lof,"proposta de empréstimo","propostas de empréstimo"),v:"merc"});
  squad(S).filter(p=>p.unav>0&&!a.out.includes(p.id)).slice(0,3).forEach(p=>L.push({tone:"bad",t:p.name+" fora por "+(p.why||"desfalque")+", "+pl(p.unav,"jogo","jogos"),v:"elenco"}));
  (car.habNew||[]).slice(a.hab).forEach(t=>L.push({tone:"good",t,v:"elenco"}));
  if(a.pos&&b.pos&&a.pos!==b.pos)L.push({tone:b.pos<a.pos?"good":"bad",t:(b.pos<a.pos?"Subiu":"Caiu")+" pra "+b.pos+"º na tabela",v:"tab"});
  if(Math.abs(b.fan-a.fan)>=3)L.push({tone:b.fan>a.fan?"good":"bad",t:"Torcida "+(b.fan>a.fan?"subiu":"caiu")+" pra "+b.fan,v:"car"});
  return L.slice(0,6)}
function wkTrack(S){return null}
function wkNow(S){const car=S.car,T=S.season;if(!car||!T||car.ol||!car.wk0||car.wkSeen===car.wk0.k)return null;const s=wkSnap(S);if(s.k===car.wk0.k)return null;const L=wkDiff(S,car.wk0,s);return L.length?L:null}
{const _cr=carRound;carRound=function(S,T,M,ev){try{if(S&&S.car&&!S.car.ol&&S.season){const car=S.car;if(!car.wk0||car.wkSeen===car.wk0.k||car.wk0.y!==car.year)car.wk0=Object.assign(wkSnap(S),{y:car.year})}}catch(e){logE(e)}return _cr.apply(this,arguments)}}
function wkH(S){const L=wkNow(S);if(!L)return "";return `<section class="nvSec wkS"><h2 class="nvH">Nesta semana</h2><div class="nvNeeds">${L.map(x=>`<button class="nvNd ${x.tone==="urg"?"urg":x.tone==="bad"?"warn":"ok"}" data-act="wkGo" data-v="${x.v}"><span>${esc(x.t)}</span></button>`).join("")}</div><button class="chip xs" data-act="wkOk" style="margin-top:6px">Visto</button></section>`}

/* ---------- manchetes ---------- */
let MCHO=false;
function mchH(S){const car=S.car,N=car.bibN||[];if(!N.length)return "";const nw=car.bibNew||0;
  return `<div class="mchS${MCHO?" on":""}"><button class="mchT" data-act="mchT"><span class="mchK">${nw?"Manchete":"Mundo"}</span><span class="mchX">${esc(N[0])}</span><span class="mchN">${nw>10?"9+":nw>1?"+"+(nw-1):"›"}</span></button>
   ${MCHO?`<div class="mchL">${N.slice(0,8).map((t,i)=>`<p class="${i<nw?"nw":""}">${esc(t)}</p>`).join("")}</div>`:""}</div>`}

/* ---------- planejador de elenco ---------- */
function planH(S){const car=S.car,sq=squad(S),kids=(typeof s17Of==="function"&&s17Of(car)?s17Of(car).kids:[])||[];
  const out=sq.filter(p=>p.ct!=null&&p.ct<=1),vet=sq.filter(p=>(p.age||0)>=32);
  const rows=POSO.map(pos=>{const L=sq.filter(p=>p.pos[0]===pos).sort((a,b)=>b.ovr-a.ovr),K=kids.filter(k=>k.pos[0]===pos).sort((a,b)=>b.ovr-a.ovr).slice(0,2),need=pos==="GOL"?2:pos==="ATA"||pos==="MEI"||pos==="VOL"?2:pos==="ZAG"?3:2;
    const al=[];if(L.length<need)al.push("falta reposição");if(L.length&&L.every(p=>(p.age||0)>=30))al.push("setor envelhecendo");if(L.filter(p=>p.ct!=null&&p.ct<=1).length)al.push(pl(L.filter(p=>p.ct!=null&&p.ct<=1).length,"contrato acabando","contratos acabando"));
    return `<div class="plnR"><div class="plnH"><b>${POSN[pos]}</b>${al.length?`<span class="plnA">${al.join(" · ")}</span>`:`<span class="plnOk">ok</span>`}</div>
     ${L.map(p=>`<div class="plnP"><b>${p.ovr}</b><span>${esc(p.name)}<small>${p.age} anos · ${p.ct==null?"contrato a definir":p.ct<=1?"contrato acaba no fim do ano":"contrato por mais "+p.ct+" anos"}${habOf(p).length?" · "+habOf(p).map(k=>HAB[k].n).join(", "):""}</small></span><span class="fitP ${fitCls(fitOf(p))} xs">${fitOf(p)}</span></div>`).join("")||`<p class="small muted">ninguém</p>`}
     ${K.map(k=>`<div class="plnP kid"><b>${k.ovr}</b><span>${esc(k.name)}<small>sub-17, ${k.age} anos, pode chegar a ${k.pot||"?"}</small></span></div>`).join("")}</div>`}).join("");
  return `<div class="card"><h3 style="margin:0 0 6px">Planejador de elenco</h3><p class="small muted" style="margin:0 0 6px">${sq.length} no elenco. No fim do ano: ${pl(out.length,"contrato acaba","contratos acabam")}, ${pl(vet.length,"veterano de 32+","veteranos de 32+")}. O número da direita é o encaixe no seu plano.</p></div>${rows}`}

/* ---------- imprensa: eliminação honrosa ---------- */
function divOf129(car,n){try{const x=bibClub(car,n);return x?{d:x.d,k:x.k}:null}catch(e){return null}}
function honra(S,M){if(!S.car||M.win!==false)return null;const me=S.slots.map(z=>z.p).filter(Boolean).map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11),th=((M.opp&&M.opp.slots)||[]).map(z=>z.p).filter(Boolean).map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11);
  const av=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:70,gap=av(th)-av(me),car=S.car,od=divOf129(car,M.opp&&M.opp.name),dd=od&&od.k===(car.pais||"BR")?od.d-car.div:0;
  const close=!!M.pens||M.ga-M.gf<=1;if(!close)return null;if(gap>=4||dd<=-2)return {gap,dv:(CT[car.pais||"BR"]||CT.BR).dn[car.div],od:od&&od.k===(car.pais||"BR")?(CT[od.k]||CT.BR).dn[od.d]:"outro nível"};return null}
{const _pt=prTopic;prTopic=function(S,M,pre){const r=_pt.apply(this,arguments);try{if(pre||!r)return r;if(!["big_pos_l","gol_c","seq_n","cob","boato","dono"].includes(r[0]))return r;
  if(r[0]==="cob"||r[0]==="dono")return r;const x=honra(S,M);if(!x)return r;return ["honra",Object.assign(r[1],{dv:x.dv,od:x.od,pen:M.pens?"nos pênaltis":"por um gol"})]}catch(e){logE(e)}return r}}
PRQB.honra=[["Você caiu {pen} pra um time de {od}. Dá pra sair orgulhoso de uma eliminação?","O {op} tem outro orçamento. O que o seu time mostrou hoje?","O que esse jogo mostra pro resto da temporada?","Esse jogo muda a forma como o clube enxerga o ano?"],
 ["Como estava o vestiário depois de uma eliminação desse jeito?","O grupo saiu de cabeça erguida?","Quem você destaca nessa batalha contra o {op}?","Uma noite dessas une o grupo?"],
 ["Quase! O pequeno quase derrubou o gigante {op}. Dá pra comemorar?","Time de {dv} brigando de igual pra igual com o {op}. Isso é milagre ou trabalho?","A torcida aplaudiu de pé. O que o grupo sentiu?","Quem foi o herói da noite?"]];
PRQ.honra=PRQB.honra.map(L=>L.map(s=>j=>s.replace(/\{(\w+)\}/g,(m,k)=>j[k]!=null?String(j[k]):"")));
PRPOL.honra=0;PRRT.honra=["bem","merec","unid","evol","prox","part"];
(function(){const A="O grupo saiu daqui maior do que entrou.|Ninguém aqui precisa abaixar a cabeça.~Foi uma aula de entrega. Esse grupo é muito valente.|Cada um deu o máximo. É disso que eu me orgulho.~Orgulho sim, mas faltou o detalhe. E detalhe se treina.|Saio orgulhoso e incomodado. A gente podia ter passado.~O {op} saiu daqui aliviado. Isso diz tudo.|Eles vão lembrar desse jogo por um bom tempo.~A gente vai voltar pra esse tipo de jogo, e mais forte.|Esse grupo ainda vai ganhar jogo assim.~O que importa agora é a liga.|Vamos falar do próximo jogo.";
  const B="Mostrou que dá pra competir com qualquer um.|Mostrou caráter. Dinheiro não entra em campo.~Mostrou organização e coragem.|Mostrou o trabalho da semana, do primeiro ao último.~Mostrou que pode mais, e eu vou cobrar esse nível sempre.|Se joga assim contra o {op}, não tem desculpa contra time do nosso tamanho.~Mostrou que o {op} não é tudo isso.|Eles sentiram a pressão, deu pra ver.~Mostrou o começo de alguma coisa grande.|Esse time vai crescer, pode anotar.~Mostrou o que mostrou.|Cada um tira a sua conclusão.";
  const C="Eles estavam unidos, abraçados. Eu fiquei do lado deles.|Triste, mas de cabeça erguida.~Orgulhosos, e com razão.|Ninguém ali tem do que se envergonhar.~Chateados, porque sabem que dava.|Do jeito que tem que estar: com raiva de ter chegado tão perto.~Com a sensação de que o {op} teve sorte.|O {op} sabe que escapou.~Querendo mais. E vão ter.|Esse vestiário vai usar isso de combustível.~Isso fica entre nós.|O vestiário é nosso.";
  const D="Os que bateram e os que não bateram. Todos.|Não vou destacar um. Foi o grupo.~O goleiro e a zaga seguraram muito.|Quem entrou também fez a parte dele.~Destaco o esforço, mas quero mais qualidade com a bola.|Teve gente que pode render mais, e sabe.~Destaco quem calou o estádio deles.|Os nossos jogaram sem medo do nome do {op}.~O próximo jogo vai mostrar quem merece destaque.|Vem coisa boa por aí.~Prefiro não individualizar.|Foi um jogo de equipe.";
  PRM18.honra=[[A,B,B,A],[C,C,D,A],[A,B,C,D]]})();

/* ---------- hub ---------- */
{const _vh=V.hub;V.hub=function(){const pl0=htab==="plnj";if(pl0)htab="elenco";let h;try{h=_vh.apply(this,arguments)}finally{if(pl0)htab="plnj"}
  try{if(!S||!S.car||!S.season||S.car.ol)return h;const car=S.car;wkTrack(S);
    if(/class="nvSub"/.test(h)&&(htab==="elenco"||htab==="time"||pl0)){h=h.replace(/(<div class="nvSub" role="tablist">[\s\S]*?)(<\/div>)/,`$1<button role="tab" data-act="htab" data-v="plnj" aria-selected="${pl0}">Planejador</button>$2`);
      if(pl0)h=h.replace(/(<button role="tab" data-act="htab" data-v="elenco" aria-selected=")true/,"$1false")}
    if(pl0){const a=h.indexOf('<div class="nvSub"'),z=a>=0?h.indexOf("</div>",a)+6:-1,nav=h.lastIndexOf('<nav class="nvNav"');
      if(z>0&&nav>z){const dock=h.lastIndexOf('<div class="dock">',nav);const end=dock>z?dock:nav;h=h.slice(0,z)+planH(S)+h.slice(end)}else h+=planH(S)}
    if(htab==="jogo"){h=h.replace(/<div class="card jrn"><div class="jrnT">Jornal do Mundo<\/div>[\s\S]*?data-act="bibOk">Lido<\/button><\/div>/,"");
      const dp=drawPend(S),w=(dp?drawH(S,dp):"")+wkH(S),m=mchH(S);const i=h.indexOf('<section class="nvSec">');if(i>=0)h=h.slice(0,i)+m+w+h.slice(i);else h=nvTop128(h,m+w)}
    }catch(e){logE(e)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;
  if(a==="drawOk"&&car){(car.drawS=car.drawS||{})[v]=1;if(typeof save==="function")save();render();return true}
  if(a==="wkGo"&&car){htab=v;render();window.scrollTo&&window.scrollTo(0,0);return true}
  if(a==="wkOk"&&car){car.wkSeen=car.wk0&&car.wk0.k;render();return true}
  if(a==="mchT"&&car){MCHO=!MCHO;if(MCHO)car.bibNew=0;render();return true}
  return _c.apply(this,arguments)}}

try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=`
.mchS{margin:0 0 12px}.mchT{display:flex;align-items:center;gap:8px;width:100%;min-height:40px;border:0;border-radius:10px;background:#181E25;color:#E9EEF3;padding:6px 10px;text-align:left;cursor:pointer}
.mchK{font:800 11px "Space Grotesk",sans-serif;letter-spacing:.08em;text-transform:uppercase;background:#2EE6C4;color:#181E26;border-radius:6px;padding:2px 6px;flex:none}
.mchX{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:600 13px "Space Grotesk",sans-serif}.mchN{flex:none;font-weight:800;color:#2EE6C4}
.mchL{padding:6px 10px 2px}.mchL p{margin:0 0 6px;font-size:13px;opacity:.75}.mchL p.nw{opacity:1;font-weight:600}
.wkS .nvNd{padding:8px 12px!important;min-height:0!important;font-size:14px!important;margin-bottom:6px}.wkS .nvNd.ok{border-left:4px solid #2faa62}.wkS .nvNd.warn{border-left:4px solid #e0573a}.wkS .nvNd.urg{border-left:4px solid #2EE6C4}
.drwO{margin:0 0 14px}
.drwB{background:#181E26;color:#E9EEF3;border:2px solid #2EE6C4;border-radius:16px;padding:16px;text-align:center}
.drwT{font:800 14px "Space Grotesk",sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#2EE6C4}.drwF{font:800 22px "Space Grotesk",sans-serif;margin:2px 0 10px}
.drwPot{display:flex;justify-content:center;gap:6px;margin-bottom:12px}.drwBall{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#d8d0b8 60%,#9c937b);animation:drwB .6s ease-out both}
@keyframes drwB{0%{transform:translateY(-14px) scale(.6);opacity:0}70%{transform:translateY(3px)}100%{transform:none;opacity:1}}
.drwMe{display:flex;align-items:center;justify-content:center;gap:10px;padding:12px;border-radius:12px;background:#2EE6C4;color:#181E26;font:800 16px "Space Grotesk",sans-serif;animation:drwI .5s ease-out both;margin-bottom:10px}
.drwMe i,.drwP i{font-style:normal;opacity:.6}.drwL{display:grid;gap:4px;margin-bottom:12px}.drwP{font-size:13px;padding:4px;border-bottom:1px solid rgba(243,231,196,.12);animation:drwI .4s ease-out both}
@keyframes drwI{0%{opacity:0;transform:translateY(6px)}100%{opacity:1;transform:none}}
.plnR{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:rgba(127,127,127,.12)}.plnH{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px}
.plnA{font-size:12px;font-weight:700;color:#2EE6C4;text-align:right}.plnOk{font-size:12px;color:#2faa62;font-weight:700}
.plnP{display:flex;align-items:center;gap:10px;padding:5px 0;border-top:1px solid rgba(127,127,127,.18)}.plnP>b{width:28px;text-align:center;font:800 16px "Space Grotesk",sans-serif}
.plnP span:first-of-type{flex:1;min-width:0}.plnP small{display:block;opacity:.7;font-size:12px}.plnP.kid{opacity:.8}.plnP.kid>b{color:#8cc63f}
`;document.head.appendChild(st)}}catch(e){}
