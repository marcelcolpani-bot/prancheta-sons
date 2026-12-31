/* sketch 128 (08/dez): rodada de lapidação a partir do benchmark v2 e dos pedidos do Marcel.
   1) Habilidades especiais (até 3 por jogador), altura e pé. Contam além do overall, na partida de verdade.
      Treinar ou tirar habilidade fica no Treino da semana.
   2) Encaixe no plano (0 a 99) por jogador e familiaridade do time com o plano (só Carreira).
   3) Beira do campo: gritos durante a partida e aviso quando o técnico deles muda alguma coisa.
   4) Vibração no gol, na expulsão e no apito final (dá pra desligar).
   5) Termômetro da torcida com os motivos de cada subida e queda.
   6) Mentor-lenda: ídolo aposentado volta como mentor, troca no intervalo. */

/* ---------- utilidades ---------- */
const h128=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
function nvTop128(h,c){const a=h.indexOf('<div class="nvSub"');if(a>=0){const z=h.indexOf("</div>",a)+6;return h.slice(0,z)+c+h.slice(z)}
  const k=h.indexOf('<div class="card');return k>=0?h.slice(0,k)+c+h.slice(k):h+c}

/* ---------- 1. habilidades, altura e pé ---------- */
const HAB={
 dri:{n:"Drible",ps:["PON","MEI","ATA"],a:{VEL:1,FIN:2},d:"passa pelo marcador e chega mais na área"},
 mar:{n:"Marcação",ps:["ZAG","VOL","LAT"],a:{MAR:3},d:"marca colado, ganha mais duelos"},
 des:{n:"Desarme duro",ps:["ZAG","VOL"],a:{MAR:2,FIS:2},d:"chega forte na dividida"},
 fpl:{n:"Fair play",ps:["ZAG","LAT","VOL","MEI","PON","ATA"],a:{},d:"leva bem menos cartão amarelo"},
 fal:{n:"Cobrador de falta",ps:["MEI","PON","ATA","LAT","VOL"],a:{},d:"falta cobrada por ele vira gol com mais frequência"},
 pen:{n:"Batedor de pênalti",ps:["ATA","MEI","PON"],a:{},d:"pênalti no tempo normal com mais chance de gol"},
 cab:{n:"Cabeceio",ps:["ATA","ZAG","VOL"],a:{AER:4},x:i=>i.area>0?{AER:2}:null,d:"forte no alto, mais ainda com bola na área pelo alto"},
 fin1:{n:"Bate de primeira",ps:["ATA","PON","MEI"],a:{FIN:3},d:"finaliza sem ajeitar, mais gol"},
 lon:{n:"Chute de longe",ps:["MEI","VOL","PON"],a:{FIN:2},x:i=>i.lado>0?{FIN:1}:null,d:"arrisca de fora da área"},
 arr:{n:"Arranque",ps:["LAT","PON","ATA"],a:{VEL:3},x:i=>i.ritmo>0?{VEL:2}:null,d:"explosão nos primeiros metros, rende mais no jogo vertical"},
 cru:{n:"Cruzamento",ps:["LAT","PON"],a:{PAS:3},x:i=>i.area>0?{PAS:2}:null,d:"bola na cabeça do centroavante"},
 lan:{n:"Lançamento",ps:["VOL","MEI","ZAG"],a:{PAS:3},x:i=>i.saida>0||i.ritmo>0?{PAS:2}:null,d:"acha o atacante lá na frente"},
 vis:{n:"Visão de jogo",ps:["MEI","VOL"],a:{PAS:3},x:i=>i.ritmo<0?{PAS:1}:null,d:"enxerga o passe que ninguém vê"},
 fol:{n:"Fôlego",ps:["LAT","VOL","MEI","PON"],a:{FIS:2},x:i=>i.press>0?{FIS:2}:null,d:"cansa bem menos durante o jogo"},
 big:{n:"Cresce em jogo grande",ps:["GOL","ZAG","LAT","VOL","MEI","PON","ATA"],a:{},d:"rende mais em mata-mata, final e clássico"},
 ref:{n:"Reflexo",ps:["GOL"],a:{GOL:2},d:"defesa difícil de perto"},
 pes:{n:"Jogo com os pés",ps:["GOL"],a:{PAS:6},x:i=>i.saida<0?{PAS:3}:null,d:"começa a jogada com qualidade, ajuda a saída curta"}};
const HABK=Object.keys(HAB),HABMAX=2,HABRD=30,HABTR=2/* 339: eram 3, 8 e 3; ver js/marcas.js */;let HABSEL=null;
if(typeof document!=="undefined")document.addEventListener("change",e=>{const t=e.target;if(t&&t.dataset&&t.dataset.habp){HABSEL=+t.value;render()}});
const HABC=new WeakMap();
function habOf(p){if(!p||!p.pos)return [];if(p.chx)return p.chx;const c=HABC.get(p);if(c&&c.o===p.ovr)return c.l;
  const pos=p.pos[0],h=h128((p.name||"")+"|"+pos),o=p.ovr||60,n=o>=88?1+(h%2):o>=80?(h%3?1:0):o>=72?(h%3===0?1:0):(h%7===0?1:0);/* 339: habilidade é coisa rara */
  const ok=HABK.filter(k=>HAB[k].ps.includes(pos)),l=[];let x=h;for(let i=0;i<n&&ok.length;i++){x=Math.imul(x^(x>>>13),2654435761)>>>0;const k=ok[x%ok.length];if(!l.includes(k))l.push(k)}
  HABC.set(p,{o:p.ovr,l});return l}
const habHas=(p,k)=>habOf(p).includes(k);
const HGT={GOL:[185,199],ZAG:[180,196],LAT:[168,182],VOL:[174,190],MEI:[168,185],PON:[164,180],ATA:[172,193]};
function hgtOf(p){if(p.hgt)return p.hgt;const r=HGT[(p.pos||["MEI"])[0]]||[170,188],h=h128("alt|"+(p.name||"")),cab=habOf(p).includes("cab")?4:0;return Math.min(203,r[0]+h%(r[1]-r[0]+1)+cab)}
function footOf(p){if(p.ft)return p.ft;const h=h128("pe|"+(p.name||""))%100;return h<6?"ambos":h<29?"esq":"dir"}
const FTN={dir:"destro",esq:"canhoto",ambos:"bate com os dois"};
const hgtTxt=p=>(hgtOf(p)/100).toFixed(2).replace(".",",")+" m";
function habPill(k){return `<span class="habP" title="${esc(HAB[k].d)}">${esc(HAB[k].n)}</span>`}
function bigNow128(){try{if(!M)return false;if(/final|semi|quarta|oitava|decis/i.test(M.label||""))return true;if(S&&S.car&&typeof prClas==="function"&&prClas(S,M))return true}catch(e){}return false}

/* efeito: soma das habilidades nos atributos durante o cálculo do time */
{const _pf=prof;prof=function(T){const add=[];try{const i=T.ins||{};(T.slots||[]).forEach(s=>{if(!s.p||s.out)return;habOf(s.p).forEach(k=>{const H=HAB[k];if(!H)return;const b=Object.assign({},H.a),x=H.x?H.x(i):null;if(x)for(const q in x)b[q]=(b[q]||0)+x[q];for(const q in b){if(s.p.a[q]==null)continue;s.p.a[q]+=b[q];add.push([s.p,q,b[q]])}})})}catch(e){logE(e)}
  let r;try{r=_pf.apply(this,arguments)}finally{add.forEach(([p,q,v])=>{p.a[q]-=v})}
  try{const fk=taker(T,"fk"),pk=taker(T,"pk");if(fk&&fk.p&&habHas(fk.p,"fal")){r.setFK*=1.1;r.fkFIN*=1.1}if(pk&&pk.p&&habHas(pk.p,"pen"))r.pkFIN*=1.08}catch(e){}
  return r}}
/* fair play: segura o amarelo; vermelho direto continua valendo */
{const _cd=card;card=function(T,s,M,isUs,m,direct){try{if(!direct&&s&&s.p&&habHas(s.p,"fpl")&&Math.random()<0.45)return}catch(e){}return _cd.apply(this,arguments)}}
/* fôlego: perde 30% menos energia */
{const _dr=drain;drain=function(T,k,O){const b=[];try{act(T).forEach(s=>{if(habHas(s.p,"fol"))b.push([s.p,s.p.sta])})}catch(e){}const r=_dr.apply(this,arguments);try{b.forEach(([p,v])=>{if(p.sta<v)p.sta=v-(v-p.sta)*0.7})}catch(e){}return r}}

/* ---------- 2. encaixe no plano e familiaridade ---------- */
function fitDem(pos,i){const d={},add=(k,w)=>{d[k]=(d[k]||0)+w};i=i||{};
  if(pos==="GOL"){if(i.saida<0)add("PAS",1);if(i.linha>0)add("VEL",.6);return d}
  if(i.linha>0&&(pos==="ZAG"||pos==="LAT"))add("VEL",1);if(i.linha<0&&pos==="ZAG")add("AER",.6);
  if(i.press>0){add("FIS",.6);if(["ATA","PON","MEI"].includes(pos))add("VEL",.4)}
  if(i.ritmo<0&&(pos==="VOL"||pos==="MEI"))add("PAS",1);if(i.ritmo>0&&(pos==="PON"||pos==="ATA"))add("VEL",.8);
  if(i.lado<0){if(pos==="PON")add("VEL",.8);if(pos==="LAT")add("PAS",.6)}if(i.lado>0&&pos==="MEI"){add("PAS",.6);add("FIN",.4)}
  if(i.area>0&&pos==="ATA")add("AER",1);if(i.area<0&&pos==="ATA"){add("FIN",.6);add("VEL",.4)}
  if(i.saida<0&&(pos==="ZAG"||pos==="VOL"))add("PAS",.8);if(i.saida>0&&pos==="ATA")add("FIS",.6);
  if(i.marc>0&&["ZAG","VOL","LAT"].includes(pos)){add("MAR",.6);add("FIS",.4)}
  const r=(k,lo,hi)=>i[k]<0?lo():i[k]>0?hi():0;
  if(pos==="LAT")r("rLat",()=>add("MAR",1),()=>{add("VEL",.6);add("PAS",.4)});
  if(pos==="VOL")r("rVol",()=>{add("MAR",.6);add("FIS",.4)},()=>add("PAS",1));
  if(pos==="PON")r("rPon",()=>add("VEL",1),()=>{add("PAS",.5);add("FIN",.5)});
  if(pos==="ATA")r("rAta",()=>{add("AER",.5);add("FIS",.5)},()=>add("VEL",1));
  if(pos==="ZAG")r("rZag",()=>add("PAS",.5),()=>{add("VEL",.5);add("MAR",.5)});
  if(pos==="MEI")r("rMei",()=>{add("MAR",.5);add("FIS",.5)},()=>add("FIN",1));
  return d}
const FITC=new Map();
function fitOf(p,pos,i){try{pos=pos||p.pos[0];i=i||(S&&S.ins)||{};const sig=p.id+"|"+(p.name||"")+"|"+pos+"|"+p.ovr+"|"+Object.keys(i).map(k=>i[k]).join("");if(FITC.has(sig))return FITC.get(sig);
  const d=fitDem(pos,i),ks=Object.keys(d),ref=pos==="GOL"?65:(p.ovr||60);let s=0,w=0;ks.forEach(k=>{s+=d[k]*(((p.a||{})[k]||40)-ref);w+=d[k]});
  let f=72+(w?s/w:0)*1.6;const hb=habOf(p);hb.forEach(k=>{if(Object.keys(HAB[k].a).some(q=>d[q]))f+=5});
  if(i.press>0&&p.trait==="Chinelinho")f-=8;if((i.press>0||i.marc>0)&&p.trait==="Casca grossa")f+=4;
  if(typeof canPlay==="function"&&!canPlay(p,pos))f-=15;f=clamp(Math.round(f),20,99);if(FITC.size>4000)FITC.clear();FITC.set(sig,f);return f}catch(e){return 72}}
const fitTxt=f=>f>=85?"Encaixa muito":f>=72?"Encaixa":f>=58?"Encaixe médio":"Fora do encaixe";
const fitCls=f=>f>=85?"f4":f>=72?"f3":f>=58?"f2":"f1";
const fitPill=f=>`<span class="fitP ${fitCls(f)}">${f} · ${fitTxt(f)}</span>`;
const FAMLK=["ment","linha","press","ritmo","lado","area","saida","marc"];
function familOf(car){if(!car)return null;if(!car.fam)car.fam={sig:null,v:100};return car.fam}
const familSig=i=>FAMLK.map(k=>(i||{})[k]||0).join(",");
const familTxt=v=>v>=95?"o time sabe o plano de cor":v>=80?"o time conhece bem o plano":v>=60?"o time ainda está pegando a ideia":"plano novo, o time ainda erra muito";
{const _am=afterMatch;afterMatch=function(S){const r=_am.apply(this,arguments);try{const car=S&&S.car;if(car&&!car.ol){const F=familOf(car),g=familSig(S.ins);
  if(F.sig==null||F.sig===g){F.v=Math.min(100,F.v+12)}else{const a=F.sig.split(","),b=g.split(",");const n=a.filter((x,k)=>x!==b[k]).length;F.v=Math.max(35,F.v-13*n)}F.sig=g}}catch(e){logE(e)}return r}}
/* efeito por jogador: encaixe ±2,5%, familiaridade até -2,6% (plano novo), mentor, grito e jogo grande */
{const _mu=mult;mult=function(T,s){let v=_mu.apply(this,arguments);try{const p=s&&s.p;if(!p)return v;
  if(typeof S!=="undefined"&&S&&T===S){const n9=typeof E339!=="undefined"&&E339.on&&E339.on();/* 339: encaixe e treino novos em js/identidade.js */
    if(!n9)v*=1+clamp((fitOf(p,s.pos,S.ins)-72)/27,-1,1)*0.025;
    if(!n9&&S.car&&S.car.fam)v*=1+(S.car.fam.v-100)/100*0.04;
    const mn=mentAct(S.car);if(mn&&MSEC[mn.st]&&MSEC[mn.st].includes(s.pos))v*=1+0.006+0.004*mn.lv;
    if(typeof M!=="undefined"&&M&&!M.done&&M.sh&&M.tick<M.sh.u)v*=1+M.sh.b}
  if(habHas(p,"big")&&bigNow128())v*=1.03}catch(e){}return v}}

/* ---------- 3. beira do campo ---------- */
const SHK=[["inc","Incentivar"],["cob","Cobrar"],["calm","Acalmar"],["up","Pra cima!"],["seg","Segurar"]];
function shoutDo(k){if(!M||M.done||M.paused||(M.shCd||0)>M.tick)return;const d=M.gf-M.ga,L=act(S).map(s=>s.p);let b=0,t="";
  if(k==="inc"){b=d<=0?0.015:0.008;L.forEach(p=>{if(p.trait==="Sensível")p.moral=(p.moral||0)+0.5});t="Você incentivou da beira do campo. O time respondeu com mais energia."}
  if(k==="cob"){b=d<0?0.025:d===0?0.012:-0.004;L.forEach(p=>{if(p.trait==="Sensível")p.moral=(p.moral||0)-1;if(p.trait==="Chinelinho")p.moral=(p.moral||0)+0.5});t=d>0?"Você cobrou mesmo ganhando. Teve jogador que não gostou.":"Você cobrou forte da beira do campo. O time acordou."}
  if(k==="calm"){b=d>0?0.01:0.004;L.forEach(p=>{if(p.trait==="Esquentado")p.pil=-1});t="Você pediu calma. Os mais esquentados baixaram a cabeça e a bola voltou a rodar."}
  if(k==="up"||k==="seg"){const m0=S.ins.ment||0,mv=k==="up"?Math.min(1,m0+1):Math.max(-1,m0-1);if(mv===m0){t=k==="up"?"O time já está todo no ataque.":"O time já está todo atrás.";M.log.unshift({m:M.min,t:"Beira do campo: "+t});render();return}
    S.ins.ment=mv;M.shM={m0,mv};t=k==="up"?"Você mandou o time pra cima.":"Você mandou segurar o resultado."}
  M.sh={k,b,u:M.tick+2};M.shCd=M.tick+3;M.log.unshift({m:M.min,c:"good",t:"Beira do campo: "+t});render()}
function shoutEnd(){try{if(M&&M.shM&&(M.done||!M.sh||M.tick>=M.sh.u)){if(S.ins.ment===M.shM.mv)S.ins.ment=M.shM.m0;M.shM=null}if(M&&M.sh&&M.tick>=M.sh.u)M.sh=null}catch(e){}}

/* ---------- 4. vibração ---------- */
const vibOn=()=>{try{return localStorage.getItem("pz_vib")!=="0"}catch(e){return true}};
function vib(p){try{if(vibOn()&&typeof navigator!=="undefined"&&navigator.vibrate)navigator.vibrate(p)}catch(e){}}
{const _st=stepTick;stepTick=function(S,M){const a=[M.gf,M.ga,(M.stats||{}).rU||0,M.done];const r=_st.apply(this,arguments);try{shoutEnd();
  if(typeof scr!=="undefined"&&scr==="match"){if(M.gf>a[0])vib([90,50,90,50,160]);else if(M.ga>a[1])vib(220);else if(((M.stats||{}).rU||0)>a[2])vib([60,40,60]);if(M.done&&!a[3])vib(350)}}catch(e){}return r}}

/* tela da partida: gritos, mudança do adversário e vibração */
{const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{if(!M||M.done||(typeof fx!=="undefined"&&fx))return h;
  if(!M.paused){const cd=(M.shCd||0)>M.tick,on=M.sh&&M.tick<M.sh.u;
    const oc=(M.log||[]).find(l=>l.c==="opp"&&!/^Olheiro/.test(l.t)&&l.m>=M.min-5);
    let c=oc?`<div class="card oppF"><b>O técnico deles mexeu</b><p class="small" style="margin:4px 0 0">${esc(String(oc.t).replace(/\.$/,""))}. Na próxima parada dá pra responder na aba Tática.</p></div>`:"";
    c+=`<div class="card shC"><div class="row" style="justify-content:space-between;align-items:baseline"><b>Beira do campo</b><span class="muted small">${on?"Efeito valendo até os "+M.sh.u*5+"’":cd?"Próximo grito aos "+M.shCd*5+"’":"Um grito a cada 15 minutos"}</span></div>
     <div class="shR">${SHK.map(([k,n])=>`<button class="chip" data-act="shout" data-v="${k}" ${cd?"disabled":""}>${n}</button>`).join("")}</div>
     <button class="chip" data-act="vibT" aria-pressed="${vibOn()}" style="margin-top:8px">Vibração ${vibOn()?"ligada":"desligada"}</button></div>`;
    const k=h.indexOf('<details class="card"><summary>Lances');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}
  else if(M.paused==="ht"&&S.car&&(S.car.ment||[]).length>=2){const car=S.car;const c=`<div class="card mnC"><b>Mentor no banco</b><p class="small muted" style="margin:4px 0 8px">Dá pra trocar o mentor no intervalo.</p><div class="row">${car.ment.map((m,i)=>`<button class="chip" data-act="mentA" data-v="${i}" aria-pressed="${(car.mentA||0)===i}">${esc(m.n)} (${MSTN[m.st]})</button>`).join("")}</div></div>`;
    const k=h.indexOf('<details class="card"><summary>Lances');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}

/* ---------- 5. termômetro da torcida ---------- */
function fanLog(car,t,d){if(!car||!d)return;car.fanL=[{t,d:Math.round(d*10)/10,y:car.year}].concat(car.fanL||[]).slice(0,8)}
const fanG=car=>typeof fanOf==="function"?fanOf(car):(car.fan!=null?car.fan:50);
{const _cr=carRound;carRound=function(S,T,M,ev){const car=S&&S.car,f0=car?fanG(car):0;const r=_cr.apply(this,arguments);try{if(car&&M&&ev){let f1=fanG(car);
  if(typeof prClas==="function"&&M.opp&&prClas(S,M)&&M.win!=null){const x=M.win?2:-2;car.fan=clamp(f1+x,0,100);f1=car.fan}
  const d=f1-f0;if(Math.abs(d)>=0.5){const op=M.opp&&M.opp.name||"adversário",cl=typeof prClas==="function"&&prClas(S,M);fanLog(car,(M.win===true?"Vitória":M.win===false?"Derrota":"Empate")+(cl?" no clássico":"")+" contra o "+op,d)}}}catch(e){logE(e)}return r}}
{const _rt=recTx;recTx=function(car,k,p,v){const r=_rt.apply(this,arguments);try{if(car&&p&&S&&S.car===car&&!car.ol){
  if(k==="buy"){const L=squad(S).map(x=>x.ovr).sort((a,b)=>b-a).slice(0,11),av=L.length?L.reduce((a,b)=>a+b,0)/L.length:70;if(p.ovr>=av+4){car.fan=clamp(fanG(car)+2,0,100);fanLog(car,"Chegou reforço de peso: "+p.name,2)}}
  if(k==="sell"&&typeof idolOf==="function"){const t=idolOf(p);if(t>=1){car.fan=clamp(fanG(car)-3*t,0,100);fanLog(car,"Venda de "+(t>=3?"uma lenda":t>=2?"um ídolo":"um querido da torcida")+": "+p.name,-3*t)}}}}catch(e){logE(e)}return r}}
function fanCardH(S){const car=S.car,f=Math.round(fanG(car)),L=car.fanL||[],tx=typeof fanTxt==="function"?fanTxt(f):"";
  const k=(f-50)/50,ef=[];if(Math.abs(k)>=0.2){ef.push("bilheteria "+(k>0?"+":"")+Math.round(8*k)+"%");ef.push("sócios "+(k>0?"+":"")+Math.round(5*k)+"%")}
  ef.push(f>=60?"empurra o time em casa":f<=40?"em casa o time joga pressionado":"em casa o apoio é normal");
  return `<div class="card fanC"><div class="row" style="justify-content:space-between;align-items:baseline"><h3 style="margin:0">Torcida</h3><b style="font-size:20px">${f}<small class="muted" style="font-size:12px"> de 100</small></b></div>
   <div class="fanB"><i style="width:${f}%"></i></div><p class="small" style="margin:6px 0 0"><b>${esc(tx)}.</b> Hoje: ${ef.join(", ")}.</p>
   ${L.length?`<div class="fanL">${L.slice(0,5).map(x=>`<div class="small"><span class="${x.d>0?"up":"dn"}">${x.d>0?"▲":"▼"} ${Math.abs(x.d).toString().replace(".",",")}</span> ${esc(x.t)}</div>`).join("")}</div>`:`<p class="muted small" style="margin:6px 0 0">Sobe com vitória, sequência, clássico ganho, título e reforço de peso. Cai com derrota e com venda de ídolo.</p>`}</div>`}

/* ---------- 6. mentor-lenda ---------- */
const MSTN={def:"defesa",mei:"meio",atk:"ataque"},MSEC={def:["GOL","ZAG","LAT"],mei:["VOL","MEI"],atk:["PON","ATA"]};
const mStOf=pos=>["GOL","ZAG","LAT"].includes(pos)?"def":["VOL","MEI"].includes(pos)?"mei":"atk";
function mentAct(car){if(!car||!(car.ment||[]).length)return null;return car.ment[car.mentA||0]||car.ment[0]}
function mentCand(car){const h=(car.hall||[]).filter(x=>x.why==="aposentou"&&((x.t||0)>=1||(x.nt||0)>=2));const got=(car.ment||[]).map(m=>m.n);return h.filter(x=>!got.includes(x.n)).slice(-4)}
function mentFee(S,x){const L=squad(S).map(p=>typeof wage==="function"?wage(p):0).sort((a,b)=>a-b),md=L.length?L[Math.floor(L.length/2)]:100000;return Math.round(md*(0.6+0.3*Math.max(x.t||1,1)))}
function mentCardH(S){const car=S.car,ms=car.ment||[],C=mentCand(car);
  if(!ms.length&&!C.length)return `<div class="card mnC"><b>Mentores:</b> <span class="small">quando um ídolo seu se aposentar, ele pode voltar como mentor e puxar o setor dele.</span></div>`;
  return `<div class="card mnC"><h3 style="margin:0 0 6px">Mentores</h3><p class="small muted" style="margin:0 0 8px">Ídolo que se aposentou na sua carreira pode voltar como mentor. Ele puxa o setor dele (defesa, meio ou ataque) em até 2%. Até 2 mentores; no intervalo você escolhe quem fica no banco.</p>
   ${ms.map((m,i)=>`<div class="kv"><b>${esc(m.n)}</b>, mentor de ${MSTN[m.st]}${(car.mentA||0)===i?" · no banco":""} <button class="chip" data-act="mentA" data-v="${i}" aria-pressed="${(car.mentA||0)===i}">Usar</button></div>`).join("")}
   ${ms.length<2&&C.length?C.map(x=>{const fee=mentFee(S,x);return `<div class="kv">${esc(x.n)} (${esc(POSN[x.pos]||x.pos)}, ${esc((typeof IDN!=="undefined"&&IDN[x.t])||"ídolo")}) <button class="chip" data-act="mentH" data-v="${esc(x.n)}" ${car.cash<fee?"disabled":""}>Trazer por ${money(fee)}</button></div>`}).join(""):""}
   </div>`}

/* ---------- ações ---------- */
{const _c=clubAct;clubAct=function(a,v,b){
  if(a==="shout"){shoutDo(v);return true}
  if(a==="vibT"){try{localStorage.setItem("pz_vib",vibOn()?"0":"1")}catch(e){}if(vibOn())vib(80);render();return true}
  if(a==="mentA"&&S&&S.car){S.car.mentA=+v;if(typeof save==="function")save();render();return true}
  if(a==="mentH"&&S&&S.car){const car=S.car,x=mentCand(car).find(z=>z.n===v);if(x&&(car.ment||[]).length<2){const fee=mentFee(S,x);if(car.cash>=fee){car.cash-=fee;(car.ment=car.ment||[]).push({n:x.n,pos:x.pos,st:mStOf(x.pos),lv:clamp(Math.max(x.t||1,(x.nt||0)-1),1,3)});fmsg=x.n+" topou voltar ao clube como mentor de "+MSTN[mStOf(x.pos)]+".";if(typeof save==="function")save()}}render();return true}
  if(a==="habTr"&&S&&S.car){habTrain(+b.dataset.id,v);render();return true}
  if(a==="habGo"&&S&&S.car){const r=document.querySelector("[data-habp]"),k=document.querySelector("[data-habk]");if(r&&k&&r.value&&k.value)habTrain(+r.value,k.value);render();return true}
  if(a==="habX"&&S&&S.car){const p=squad(S).find(x=>x.id===+b.dataset.id);if(p){p.chx=habOf(p).filter(k=>k!==v);fmsg=p.name+" deixou de lado: "+HAB[v].n+".";if(typeof save==="function")save()}render();return true}
  if(a==="habStop"&&S&&S.car){const p=squad(S).find(x=>x.id===+b.dataset.id);if(p){delete p.chT;fmsg="Treino de habilidade do "+p.name+" parou."}render();return true}
  if(a==="mFit"){mk.fit=!mk.fit;mk.sel=null;render();return true}
  if(a==="mClr"){mk.ch="";mk.fit=false}
  return _c.apply(this,arguments)}}

/* ---------- treino de habilidade (no Treino da semana) ---------- */
function habTrain(id,k){const p=squad(S).find(x=>x.id===id);if(!p||!HAB[k])return;
  if(squad(S).filter(x=>x.chT).length>=HABTR&&!p.chT){fmsg="Só dá pra treinar habilidade com "+HABTR+" jogadores ao mesmo tempo.";return}
  if(habOf(p).length>=HABMAX){fmsg=p.name+" já tem "+HABMAX+" habilidades. Tire uma antes.";return}
  if(!HAB[k].ps.includes(p.pos[0])){fmsg=HAB[k].n+" não combina com a posição dele.";return}
  if(typeof E340!=="undefined"&&E340.apto&&!E340.apto(p,k)){fmsg=p.name+" não leva jeito pra "+HAB[k].n+": falta "+E340.falta(k)+".";return}
  p.chT={k,n:0};fmsg=p.name+" começou a treinar "+HAB[k].n+". Leva umas "+HABRD+" rodadas.";if(typeof save==="function")save()}
const habRd=car=>{let n=1;try{const lv=(car.st||{}).ct||(car.lv||{}).ct||0;if(lv>=8)n=1.5}catch(e){}return n};
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(car&&ev&&ev.type==="liga"){squad(S).forEach(p=>{if(!p.chT)return;p.chT.n+=habRd(car);
  if(p.chT.n>=HABRD){const k=p.chT.k;delete p.chT;if(habOf(p).length<HABMAX&&!habOf(p).includes(k)){p.chx=habOf(p).concat(k);(T.last=T.last||[]).push(p.name+" aprendeu "+HAB[k].n+" no treino.");(car.habNew=car.habNew||[]).push(p.name+" aprendeu "+HAB[k].n)}}})}}catch(e){logE(e)}return r}}
{const _th=trainH;trainH=function(){let h=_th.apply(this,arguments);try{const sq=squad(S),tr=sq.filter(p=>p.chT),opts=sq.filter(p=>!p.chT&&habOf(p).length<HABMAX).sort((a,b)=>b.ovr-a.ovr);
  const allK=HABK;const add=`<div class="habTC"><h3 style="margin:14px 0 6px">Treino de habilidade</h3><p class="small muted" style="margin:0 0 8px">Leva cerca de uma temporada (${HABRD} rodadas, ou ${Math.ceil(HABRD/1.5)} com Centro de Treinamento 8 ou mais). Até ${HABTR} jogadores ao mesmo tempo e ${HABMAX} habilidades por jogador. Só aprende quem já leva jeito.</p>
    ${tr.map(p=>`<div class="kv"><b>${esc(p.name)}</b> treinando ${esc(HAB[p.chT.k].n)} <span class="muted small">${Math.min(HABRD,Math.floor(p.chT.n))} de ${HABRD} rodadas</span> <button class="chip" data-act="habStop" data-id="${p.id}">Parar</button></div>`).join("")}
    ${tr.length<HABTR&&opts.length?(()=>{const sp=opts.find(p=>p.id===HABSEL)||opts[0],ok=HABK.filter(k=>HAB[k].ps.includes(sp.pos[0])&&!habOf(sp).includes(k)&&(typeof E340==="undefined"||E340.apto(sp,k)));return `<div class="lb" style="margin-top:6px">Jogador</div><select data-habp="1">${opts.map(p=>`<option value="${p.id}" ${p.id===sp.id?"selected":""}>${esc(p.name)} (${p.pos[0]}, ${p.ovr})${habOf(p).length?" · "+habOf(p).length+" hab.":""}</option>`).join("")}</select>
     <div class="lb" style="margin-top:8px">O que ele leva jeito pra aprender</div><div class="row" style="gap:6px;flex-wrap:wrap">${ok.length?"":'<span class="small muted">Nada por enquanto: ele não se destaca em nenhum atributo que essas habilidades pedem.</span>'}${ok.map(k=>`<button class="chip xs" data-act="habTr" data-id="${sp.id}" data-v="${k}" title="${esc(HAB[k].d)}">${esc(HAB[k].n)}</button>`).join("")}</div>`})():""}</div>`;
  const k=h.lastIndexOf("</div>");h=k>=0?h.slice(0,k)+add+h.slice(k):h+add}catch(e){logE(e)}return h}}

/* ---------- ficha: altura, pé, habilidades, encaixe ---------- */
{const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{const own=S&&S.car&&squad(S).includes(p),hb=habOf(p),f=fitOf(p);
  const add=`<div class="kv"><b>Físico:</b> ${hgtTxt(p)}, ${FTN[footOf(p)]}.</div>
   <div class="kv"><b>Habilidades:</b> ${hb.length?hb.map(k=>`${habPill(k)}${own?` <button class="chip xs" data-act="habX" data-v="${k}" data-id="${p.id}">Tirar</button>`:""}`).join(" "):"nenhuma especial ainda"}${p.chT?` <span class="muted small">(treinando ${esc(HAB[p.chT.k].n)})</span>`:""}</div>
   ${hb.length?`<div class="small muted" style="margin:-2px 0 6px">${hb.map(k=>esc(HAB[k].n)+": "+esc(HAB[k].d)).join(". ")}.</div>`:""}
   <div class="kv"><b>Encaixe no seu plano:</b> ${Object.keys(fitDem(p.pos[0],S.ins)).length?fitPill(f):"plano equilibrado, serve pra todo mundo"}</div>`;
  const k=h.indexOf('<div class="kv">');h=k>=0?h.slice(0,k)+`<div class="habTop">${add}</div>`+h.slice(k):h+add}catch(e){logE(e)}return h}}

/* ---------- tática: familiaridade e encaixe dos titulares ---------- */
{const _tc=tactic;tactic=function(){let h=_tc.apply(this,arguments);try{if(!S||!S.slots)return h;const sl=S.slots.filter(s=>s.p);if(!sl.length)return h;
  const fs=sl.map(s=>[s,fitOf(s.p,s.pos,S.ins)]),av=Math.round(fs.reduce((a,x)=>a+x[1],0)/fs.length),low=fs.filter(x=>x[1]<58).map(x=>x[0].p.short||x[0].p.name);
  const F=S.car?S.car.fam:null;
  const anyD=sl.some(z=>Object.keys(fitDem(z.pos,S.ins)).length);h+=`<div class="famC small"><b>Encaixe dos titulares no plano:</b> ${anyD?fitPill(av):"plano equilibrado, ninguém fica fora"}${low.length?" Fora do encaixe: "+low.map(esc).join(", ")+".":""}${F?`<br><b>Familiaridade:</b> ${Math.round(F.v)}%, ${familTxt(F.v)}. Trocar o jeito de jogar toda hora derruba; repetir o plano faz subir.`:""}</div>`}catch(e){logE(e)}return h}}

/* ---------- mercado: encaixe e habilidade ---------- */
{const _ml=mkList;mkList=function(S,src){let L=_ml.apply(this,arguments);try{if(typeof mk!=="undefined"&&typeof htab!=="undefined"&&htab==="merc"&&mk.tab==="buy"&&Array.isArray(L)){if(mk.ch)L=L.filter(x=>habOf(x.p).includes(mk.ch));if(mk.fit)L=L.filter(x=>fitOf(x.p)>=72)}}catch(e){logE(e)}return L}}

/* ---------- hub: termômetro e mentores no Clube, pílulas no mercado ---------- */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||!S.season||S.car.ol)return h;
  if(htab==="car")h=nvTop128(h,fanCardH(S)+mentCardH(S));
  if(htab==="merc"&&mk.tab==="buy"){
    h=h.replace(/(<button class="chip" data-act="mAff"[^>]*>[^<]*<\/button>)/,`$1<button class="chip" data-act="mFit" aria-pressed="${!!mk.fit}">Só quem encaixa no plano</button>`);
    h=h.replace(/(<div class="lb" style="margin-top:6px">Posição<\/div>)/,`<div class="mkF"><div class="full"><div class="lb">Habilidade</div><select data-mk="ch"><option value="">Qualquer</option>${HABK.map(k=>`<option value="${k}" ${mk.ch===k?"selected":""}>${esc(HAB[k].n)}</option>`).join("")}</select></div></div>$1`);
    let L=null;h=h.replace(/(<button class="pkr[^"]*" data-act="mSel" data-id="(\d+)">[\s\S]*?<span class="eln"><b>[^<]*<\/b><small>[^<]*)(<\/small>)/g,(m,a,id,z)=>{try{L=L||mkList(S,mk.src);const x=L.find(q=>q.p.id===+id);if(!x)return m;const hb=habOf(x.p),dem=Object.keys(fitDem(x.p.pos[0],S.ins)).length,f=dem?fitOf(x.p):null;if(!hb.length&&f==null)return m;return a+z+`<span class="mkX">${f!=null?`<span class="fitP ${fitCls(f)} xs">encaixe ${f}</span> `:""}${hb.length?`<span class="habS">${hb.map(k=>esc(HAB[k].n)).join(" · ")}</span>`:""}</span>`}catch(e){return m}});
    if(mk.sel!=null)h=h.replace(/(<div class="card main mkD" id="selF">[\s\S]*?<p class="muted small" style="margin:4px 0 0">[^<]*<\/p>)/,(m)=>{try{const x=(L||mkList(S,mk.src)).find(q=>q.p.id===mk.sel);if(!x)return m;const hb=habOf(x.p);return m+`<p class="small" style="margin:6px 0 0">${hgtTxt(x.p)}, ${FTN[footOf(x.p)]}. ${fitPill(fitOf(x.p))}</p>${hb.length?`<p class="small" style="margin:4px 0 0">${hb.map(habPill).join(" ")}</p>`:""}`}catch(e){return m}})}
  }catch(e){logE(e)}return h}}

try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=`
.habP{display:inline-block;padding:2px 8px;border-radius:999px;background:#1f4d36;color:#E9EEF3;font:700 12px "Space Grotesk",sans-serif;margin:2px 2px 2px 0}
.habS{font-size:11px;color:#8E9AA7;font-weight:600}.mkX{display:block;margin-top:3px;line-height:1.4}.habTop{padding:8px 0 4px;margin-bottom:6px;border-bottom:1px solid rgba(127,127,127,.2)}
.fitP{display:inline-block;padding:2px 8px;border-radius:999px;font:700 12px "Space Grotesk",sans-serif;border:1.5px solid currentColor}
.fitP.xs{padding:0 6px;font-size:11px}.fitP.f4{color:#2faa62}.fitP.f3{color:#8cc63f}.fitP.f2{color:#2EE6C4}.fitP.f1{color:#e0573a}
.chip.xs{min-height:28px;padding:2px 8px;font-size:12px}
.shC .shR{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.shC .shR .chip{flex:1 1 30%}
.oppF{border-left:4px solid #2EE6C4}
.fanB{height:10px;border-radius:6px;background:rgba(127,127,127,.25);overflow:hidden;margin-top:8px}.fanB i{display:block;height:100%;background:linear-gradient(90deg,#e0573a,#2EE6C4,#2faa62)}
.fanL{margin-top:8px;display:grid;gap:3px}.fanL .up{color:#2faa62;font-weight:700}.fanL .dn{color:#e0573a;font-weight:700}
.famC{margin-top:10px;padding:8px 10px;border-radius:10px;background:rgba(127,127,127,.12);line-height:1.5}
`;document.head.appendChild(st)}}catch(e){}
