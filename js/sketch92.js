/* sketch 92 (24/nov): pedidos do Marcel
   1. Horário do Campeonato online: o jogo mostra 3 horários tirados de quando os dois técnicos mais abrem o jogo; cada um marca 2; o que bater é o do jogo.
      Trocar depois custa moedas e o outro precisa aceitar.
   2. "Carreira online" virou "Campeonato online" em todas as telas.
   3. Liga de ranking pronta pra testar com bots: time próprio que nasce igual, fila de 20 s, IA comanda o time salvo de outro técnico,
      faixas, 10 jogos por dia valendo ponto, 3 por rival, ciclo semanal, abandono -3. O ao vivo contra pessoas liga com o servidor.
   4. Borda amarela em todos os cartões de modo (a Copa estava sem).
   5. Explicação dos modos online em lista, legível. */

/* ===== 1. horário pelos horários em que os técnicos mais jogam ===== */
const HRK="prancheta.horas.v1";
function hrLoad(){const o=lsGet(HRK,null);return o&&o.c?o:{c:Array(24).fill(0),last:""}}
function hrMark(){try{const d=new Date(Date.now()-3*36e5),h=d.getUTCHours(),k=d.toISOString().slice(0,13),o=hrLoad();if(o.last===k)return;o.last=k;o.c[h]++;lsSet(HRK,o)}catch(e){logE(e)}}
hrMark();
const HRPOOL=[12,13,18,19,20,21,22,23];
function hrBotPref(seed){const h=hsh(seed);return [HRPOOL[h%HRPOOL.length],HRPOOL[(h>>>5)%HRPOOL.length],HRPOOL[(h>>>10)%HRPOOL.length]]}
function hrScore(S){const me=hrLoad().c,bp=hrBotPref(olOppTxt(S));return h=>(me[h]||0)+bp.filter(x=>x===h).length*2+(h>=19&&h<=21?0.5:0)}
olSch=function(S){const o=S.car.ol,r=olcRod(S);if(!o.sch||o.sch.r!==r||o.sch.y!==S.car.year||!Array.isArray(o.sch.me)){
  const sc=hrScore(S),ok=h=>atHour(o.next,h)>olNow()+OLLOCK;let L=HRPOOL.filter(ok).sort((a,b)=>sc(b)-sc(a)||a-b).slice(0,3);
  if(L.length<3)L=HRPOOL.slice(-3);L.sort((a,b)=>a-b);
  const bp=hrBotPref(olOppTxt(S)+"|"+r),op=L.slice().sort((a,b)=>(bp.includes(b)?1:0)-(bp.includes(a)?1:0)||hsh(S.car.me+a+r)%3-hsh(S.car.me+b+r)%3).slice(0,2).sort((a,b)=>a-b);
  o.sch={r,y:S.car.year,opts:L,me:[],op,fx:op[0],ok:0,chg:0};const t=atHour(o.next,op[0]);if(t>olNow())o.next=t}return o.sch};
function olFecha(S){const s=olSch(S),both=s.opts.filter(h=>s.me.includes(h)&&s.op.includes(h)),sc=hrScore(S);
  s.fx=both.sort((a,b)=>sc(b)-sc(a)||a-b)[0];s.ok=1;const t=atHour(S.car.ol.next,s.fx);if(t>olNow())S.car.ol.next=t;
  return "Horário fechado: "+hrTx(s.fx)+". Vocês dois marcaram "+(both.length>1?both.map(hrTx).join(" e "):hrTx(s.fx))+"."}
olPick=function(S,h){const s=olSch(S);if(s.ok||!s.opts.includes(h))return "";const i=s.me.indexOf(h);if(i>=0)s.me.splice(i,1);else if(s.me.length<2)s.me.push(h);else{s.me.shift();s.me.push(h)}
  return s.me.length===2?olFecha(S):"Marque mais 1 horário."};
olChg=function(S,h){const s=olSch(S),L=ljLoad();if(!s.ok||s.chg||h===s.fx||!s.opts.includes(h))return "";if(L.mo<OLHCHG)return "Você precisa de "+OLHCHG+" moedas pra pedir a troca.";
  s.chg=1;const ok=s.op.includes(h)||hsh(S.car.me+"|chg|"+s.r+"|"+S.car.year)%2===0;if(!ok)return olOppTxt(S)+" não aceitou a troca. O jogo continua às "+hrTx(s.fx)+" e você não pagou nada.";
  const t=atHour(S.car.ol.next,h);if(t<=olNow()+OLLOCK)return "Esse horário está perto demais.";ljAdd(-OLHCHG,"Campeonato online: troca de horário");s.fx=h;S.car.ol.next=t;return olOppTxt(S)+" aceitou: o jogo passa pras "+hrTx(h)+" (−"+OLHCHG+" moedas)."};
olSchH=function(S){const s=olSch(S),lock=olcTrava(S),opp=esc(olOppTxt(S));let body;
  if(!s.ok)body=`<p class="small" style="margin:4px 0 6px">Rodada ${s.r+1}, contra ${opp}. Estes são os 3 horários em que vocês dois mais costumam jogar. <b>Marque 2.</b> O que bater com os 2 do rival vira o horário do jogo.</p>
   <div class="row" style="gap:6px;flex-wrap:wrap">${s.opts.map(h=>`<button class="chip${s.me.includes(h)?" on":""}" data-act="olHr" data-v="${h}"${lock?" disabled":""} aria-pressed="${s.me.includes(h)}">${hrTx(h)}</button>`).join("")}</div>
   <p class="small muted" style="margin:6px 0 0">${s.me.length?"Você marcou "+s.me.map(hrTx).join(" e ")+".":"Se você não marcar, vale o primeiro horário do rival: "+hrTx(s.op[0])+"."}</p>`;
  else body=`<p class="small" style="margin:4px 0 6px">Rodada ${s.r+1}, contra ${opp}: <b>${hrTx(s.fx)}</b>. Você marcou ${s.me.map(hrTx).join(" e ")}; o rival marcou ${s.op.map(hrTx).join(" e ")}.</p>
   ${s.chg||lock?(s.chg?`<p class="small muted" style="margin:0">Você já pediu uma troca nesta rodada.</p>`:""):`<p class="small muted" style="margin:0 0 6px">${icUI(2,20)} Quer trocar? Custa ${OLHCHG} moedas e o rival precisa aceitar.</p><div class="row" style="gap:6px;flex-wrap:wrap">${s.opts.filter(h=>h!==s.fx).map(h=>`<button class="chip" data-act="olHrChg" data-v="${h}">${hrTx(h)}</button>`).join("")}</div>`}`;
  return `<div class="card olHr"><p style="margin:0">${icUI(1,24)} <b>Horário combinado</b></p>${body}</div>`};
olWhen=function(t){const ms=t-olNow();if(ms<=0)return "agora";const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),d=new Date(t-3*36e5),dd=String(d.getUTCDate()).padStart(2,"0")+"/"+String(d.getUTCMonth()+1).padStart(2,"0"),hh=d.getUTCHours()+"h"+(d.getUTCMinutes()?String(d.getUTCMinutes()).padStart(2,"0"):"");
  const day=x=>Math.floor((x-3*36e5)/864e5),dl=day(t)-day(olNow());return (dl<=0?"hoje às "+hh:dl===1?"amanhã às "+hh:"dia "+dd+" às "+hh)+(ms<864e5?", daqui a "+(h?h+"h ":"")+m+"min":"")};
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="olWait"&&isOL(S)){const s=olSch(S);olMsg="No campeonato online o jogo roda sozinho no horário combinado ("+(s.ok?hrTx(s.fx):"ainda a combinar")+"). Ajuste o time e o plano pré-programado até lá.";render();return true}
  return _ca(a,v,b)}}
{const _hub=V.hub;V.hub=function(){let h=_hub.apply(this,arguments);if(!isOL(S))return h;const s=olSch(S);return h.replace(/Joga sozinho às \d+h/,"Joga sozinho às "+hrTx(s.fx))}}
{const _vo=V.olnew;V.olnew=function(){return _vo.apply(this,arguments).replace("<b>Uma rodada por dia, às 20h de Brasília.</b>","<b>Uma rodada por dia, no horário que você e o rival combinarem.</b>")}}
{const _vd=V.olord;V.olord=function(){return _vd.apply(this,arguments)}}

/* ===== 3. Liga de ranking (teste com bots) ===== */
const RKK="prancheta.rank.v1",RKF=["Bronze III","Bronze II","Bronze I","Prata III","Prata II","Prata I","Ouro III","Ouro II","Ouro I","Elite","Lenda"],RKUP=150,RKDN=45,RKDIA=10,RKRIV=3,RKOVR=70,RKQ=20,RKMIN=5,RKREP=[[3,1],[2,0],[1,0]];
const RKTEC=["Seu Nonato","Dona Cida","Professor Juca","Tião Prancheta","Mestre Valdir","Lu da Várzea","Carlão do Apito","Zeca Tático","Dinho Retranca","Bia Pressão","Nando Posse","Rô Contra-ataque","Tonhão","Gina da Base","Pedrão Lateral","Marquinho Ponta","Cris do Meio","Vado Zagueiro","Lena Goleira","Fábio Escalação"];
const RKCLB=["Unidos do Morro","Atlético Beira-Rio","Ferroviária do Norte","Estrela Azul","Juventude da Serra","Operário do Vale","Real Planalto","Grêmio da Praça","Esporte Clube Cerrado","União Litoral"];
const rkWeek=()=>String(Math.floor((Date.now()-3*36e5-4*864e5)/(7*864e5)));
const rkDay=()=>new Date(Date.now()-3*36e5).toISOString().slice(0,10);
function rkLoad(){const o=lsGet(RKK,null);return o&&o.v===1?o:{v:1,me:null,f:0,pts:0,wk:rkWeek(),day:{k:rkDay(),n:0,vs:{}},hist:[],ab:0,best:0}}
function rkSave(o){lsSet(RKK,o)}
function rkCiclo(o){const w=rkWeek();if(o.wk===w)return "";let m="";const old=RKF[o.f];
  /* sketch 97 (consolidado do Silvinho, D15): só cai quem jogou pelo menos RKMIN jogos valendo ponto no ciclo; quem fica 2 ciclos sem jogar desce uma faixa */
  const wn=o.wn||0;o.idle=wn?0:(o.idle||0)+1;
  if(o.pts>=RKUP&&o.f<RKF.length-1){o.f++;m="Subiu pra faixa "+RKF[o.f]+"!";ljAdd(100,"Liga de ranking: subiu de faixa")}
  else if(o.pts<RKDN&&o.f>0&&wn>=RKMIN){o.f--;m="Caiu pra faixa "+RKF[o.f]+"."}
  else if(o.idle>=2&&o.f>0){o.f--;o.idle=0;m="Duas semanas sem jogar: caiu pra faixa "+RKF[o.f]+"."}
  else m="Ficou na faixa "+old+(o.pts<RKDN&&o.f>0&&wn<RKMIN?" (jogou menos de "+RKMIN+" jogos, então não caiu)":"")+".";o.pts=0;o.wn=0;o.wk=w;o.ciclo=m;return m}
function rkDia(o){const k=rkDay();if(o.day.k!==k)o.day={k,n:0,vs:{}}}
function rkMe(o){return o.me?teamRead(o.me):null}
function rkTabela(o){const w=o.wk,el=Math.min(7,Math.max(0,(Date.now()-3*36e5-4*864e5)/864e5%7));return RKTEC.slice(0,15).map((t,i)=>{const h=hsh(t+w+o.f);return {n:t,c:RKCLB[h%RKCLB.length],p:Math.round(((h>>>4)%200)*el/7)}})
  .concat([{n:"Você",c:rkMe(o)&&rkMe(o).o?rkMe(o).o.n:"Seu time",p:o.pts,me:1}]).sort((a,b)=>b.p-a.p||(b.me?1:0)-(a.me?1:0))}
function rkNew(nome,form){const o=rkLoad();const t=botTeam([nome,RKOVR,"equil",FORMS[form]?form:"4-3-3",nome]);t.n=nome;t.src="rank";o.me=teamCode(t);o.f=0;o.pts=0;o.wk=rkWeek();rkSave(o);return o}
let rkq={t0:0,tm:null,msg:""};
function rkOpp(o){const me=rkMe(o),base=me&&!me.err?Math.round(me.o.p.slice(0,11).reduce((a,q)=>a+(q[5]||70),0)/11):RKOVR;rkDia(o);
  const tecs=RKTEC.filter(t=>(o.day.vs[t]||0)<RKRIV),t=tecs[(hsh(String(Date.now()))>>>3)%tecs.length]||RKTEC[0],h=hsh(t+o.wk);
  const PK=Object.keys(PLANS),fm=["4-3-3","4-4-2","4-2-3-1","5-3-2","3-5-2"];
  return {tec:t,b:[RKCLB[h%RKCLB.length],Math.max(60,Math.min(92,base+o.f+((h>>>6)%5)-2)),PK[(h>>>9)%PK.length],fm[(h>>>12)%fm.length],RKCLB[h%RKCLB.length]]}}
function rkStart(){const o=rkLoad(),me=rkMe(o);if(!me||me.err)return;const op=rkOpp(o),r=teamRead(teamCode(botTeam(op.b)));if(r.err)return;
  S=sOfTeam(me.o);S.dlDif=o.f>=6?2:1;S.dlOpp={h:"rk:"+op.tec,n:op.b[0],bot:1,rk:1,tec:op.tec};const O=oppOfTeam(r.o);O.name=op.b[0];M=startMatch(S,O);M.label="Liga de ranking: "+op.b[0];M.rk=1;go("pre")}
{const _de=dlEnd;dlEnd=function(){const op=S&&S.dlOpp;if(!op||!op.rk)return _de.apply(this,arguments);
  const o=rkLoad();rkDia(o);const w=M.win===true||(M.pens&&M.win),e=!w&&M.gf===M.ga&&!M.pens,rep=Math.min(2,o.day.vs[op.tec]||0),
   /* D10: contra o mesmo técnico no mesmo dia a vitória vale 3, 2 e 1; o empate vale 1, 0 e 0 */
   p=w?RKREP[rep][0]:e?RKREP[rep][1]:0,conta=o.day.n<RKDIA;
  o.day.n++;o.day.vs[op.tec]=(o.day.vs[op.tec]||0)+1;if(conta){o.pts+=p;o.wn=(o.wn||0)+1}o.best=Math.max(o.best||0,o.pts);
  o.hist.unshift({vs:op.n,tec:op.tec,gf:M.gf,ga:M.ga,pens:M.pens||"",p:conta?p:0,ai:1,t:Date.now()});o.hist=o.hist.slice(0,30);rkSave(o);
  rkq.msg=(w?"Vitória":e?"Empate":"Derrota")+" contra "+op.n+" ("+op.tec+", comandado pela IA): "+M.gf+" x "+M.ga+"."+(conta?(p?" +"+p+" pontos.":" Sem pontos."):" Este jogo não valeu ponto: já foram "+RKDIA+" hoje.");
  try{if(typeof ljMatch==="function"&&!M.ljD){M.ljD=1;ljMatch(S,M,"duel")}}catch(x){logE(x)}S=null;M=null;go("rank")}}
V.rank=function(){const o=rkLoad();const cm=rkCiclo(o);if(cm)rkSave(o);rkDia(o);const me=rkMe(o);
  const top=`<div class="top"><h2>Liga de ranking</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>`;
  const aviso=`<div class="card main" style="margin-top:0"><p style="margin:0"><b>Teste com bots.</b> A fila procura um técnico online por ${RKQ} segundos; se ninguém aparecer, você joga contra o time salvo de outro técnico, comandado pela IA. Por enquanto todos são bots. Jogar ao vivo contra pessoas liga quando o jogo tiver jogadores suficientes.</p></div>`;
  if(!me||me.err)return top+aviso+`<div class="card"><h3>Monte o seu time do ranking</h3><p class="small muted" style="margin:-4px 0 8px">Ele é só deste modo e nasce igual pra todo mundo: nota média ${RKOVR}. Depois cresce com o que você ganhar aqui.</p>
   <label class="small olL">Nome do time<input id="rkN" class="dlIn" maxlength="30" placeholder="Ex.: Unidos da Prancheta"></label>
   <div class="lb" style="margin-top:10px">Formação</div><div class="row" style="gap:6px;flex-wrap:wrap">${["4-3-3","4-4-2","4-2-3-1","3-5-2","5-3-2"].map(f=>`<button class="chip${(rkq.f||"4-3-3")===f?" on":""}" data-act="rkForm" data-v="${f}">${f}</button>`).join("")}</div>
   ${rkq.msg?`<p class="small planst">${esc(rkq.msg)}</p>`:""}<button class="btn" data-act="rkCria" style="margin-top:12px">Criar time do ranking</button></div>`;
  const T=rkTabela(o),pos=T.findIndex(x=>x.me)+1,lim=o.day.n>=RKDIA;
  const fila=rkq.t0?Math.max(0,RKQ-Math.floor((Date.now()-rkq.t0)/1e3)):0;
  return top+aviso+(o.ciclo&&cm?`<div class="card"><p style="margin:0"><b>Novo ciclo.</b> ${esc(o.ciclo)}</p></div>`:"")+
  `<div class="card"><div class="row" style="gap:12px;align-items:center">${ic19("conq2",4+Math.min(3,Math.floor(o.f/3)),52)}<div style="flex:1"><b>Faixa ${RKF[o.f]}</b> · ${o.pts} pontos · ${pos}º de ${T.length}<small class="muted" style="display:block">${o.f<RKF.length-1?"Sobe com "+RKUP+" pontos no ciclo. ":""}${o.f?"Cai se terminar abaixo de "+RKDN+" tendo jogado pelo menos "+RKMIN+" jogos. ":""}O ciclo fecha no domingo.</small><i class="pvB"><i style="width:${Math.min(100,Math.round(o.pts/RKUP*100))}%"></i></i></div></div>
   <p class="small" style="margin:8px 0 0">Hoje: ${Math.min(o.day.n,RKDIA)} de ${RKDIA} jogos valendo ponto. Contra o mesmo técnico, no máximo ${RKRIV} por dia, e a vitória vale 3, depois 2, depois 1.</p></div>
  <div class="card"><h3>${esc(me.o.n)}</h3>${rkq.msg?`<p class="small" style="font-weight:600;margin:0 0 8px">${esc(rkq.msg)}</p>`:""}
   ${rkq.t0?`<p style="margin:0 0 8px"><b>Procurando rival… ${fila}s</b></p><button class="btn alt" data-act="rkAI">Jogar agora contra a IA</button><button class="chip" data-act="rkCancel" style="margin-top:8px">Cancelar</button>`
   :`<button class="btn" data-act="rkGo">Duelar</button>${lim?`<p class="small muted" style="margin:6px 0 0">Você já jogou ${RKDIA} hoje: pode continuar, mas sem ponto no ranking.</p>`:""}`}
   <p class="small muted" style="margin:8px 0 0">Vitória 3, empate 1, derrota 0, contra pessoa ou contra a IA. Se outro técnico desafiar o seu time e a IA perder por você, você não perde nada. Sair no meio da partida tira 3 pontos.</p></div>
  <div class="card"><h3>Ranking da faixa ${RKF[o.f]}</h3><ol class="rkT">${T.slice(0,10).map(x=>`<li class="${x.me?"me":""}"><b>${esc(x.n)}</b> <span class="muted">${esc(x.c)}</span><i>${x.p}</i></li>`).join("")}</ol>${pos>10?`<p class="small">Você: ${pos}º com ${o.pts} pontos.</p>`:""}</div>
  ${o.hist.length?`<div class="card"><h3>Últimos jogos</h3>${o.hist.slice(0,8).map(x=>`<p class="small" style="margin:4px 0">${x.gf>x.ga?"V":x.gf<x.ga?"D":"E"} · ${x.gf} x ${x.ga} contra ${esc(x.vs)} (${esc(x.tec)}, IA) · ${x.p?"+"+x.p:"0"}</p>`).join("")}</div>`:""}`};
function rkTick(){if(scr!=="rank"||!rkq.t0)return;const left=RKQ-Math.floor((Date.now()-rkq.t0)/1e3);if(left<=0){rkq.t0=0;rkq.msg="Ninguém online na sua faixa agora: o rival é o time salvo de outro técnico, comandado pela IA.";rkStart();return}render();rkq.tm=setTimeout(rkTick,1000)}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="rkOpen"){rkq.msg="";rkq.t0=0;go("rank");return true}
  if(a==="rkForm"){rkq.f=v;render();return true}
  if(a==="rkCria"){const el=typeof document!=="undefined"&&document.getElementById("rkN");const n=olClean(el?el.value:(rkq.nome||""),30);if(n.length<3){rkq.msg="Dê um nome ao time, com pelo menos 3 letras.";render();return true}
    rkNew(n,rkq.f||"4-3-3");rkq.msg="Time criado. Aperte Duelar.";render();return true}
  if(a==="rkGo"){rkq.msg="";rkq.t0=Date.now();clearTimeout(rkq.tm);rkq.tm=setTimeout(rkTick,1000);render();return true}
  if(a==="rkAI"){rkq.t0=0;clearTimeout(rkq.tm);rkq.msg="";rkStart();return true}
  if(a==="rkCancel"){rkq.t0=0;clearTimeout(rkq.tm);render();return true}
  return _ca(a,v,b)}}
/* abandono: partida da liga fechada no meio tira 3 pontos e marca o perfil */
try{if(typeof LIVEMSG==="string"&&/Liga de ranking/.test(LIVEMSG)){const o=rkLoad();o.pts=Math.max(0,o.pts-3);o.ab=(o.ab||0)+1;rkSave(o);LIVEMSG="Você saiu no meio de um jogo da Liga de ranking: −3 pontos.";LIVEHT=null}}catch(e){logE(e)}

/* ===== 2 e 5. tela inicial: nomes, cartão da liga e explicação em lista ===== */
{const _oh=onlineH;onlineH=function(){let h=_oh.apply(this,arguments);
  h=h.replace(/<p class="muted small sec" style="margin:-6px 0 10px">Campeonato online:[^<]*<\/p>/,"");
  h=h.replace("NOVO · JOGA ÀS 20H","NOVO · HORÁRIO COMBINADO").replace("Uma rodada por dia às 20h. Todo mundo começa na 4ª divisão.","Uma rodada por dia, no horário que você e o rival combinarem. Todo mundo começa igual.");
  const o=rkLoad(),me=rkMe(o);
  const rk=`<button class="mode mS rkMode" data-act="rkOpen"><i class="banI banW" style="background-image:url(img/i10/cena-tabela.webp)"></i><span class="olTag">TESTE COM BOTS</span><b>Liga de ranking</b><span>${me&&!me.err?"Faixa "+RKF[o.f]+", "+o.pts+" pontos.":"Duelos na hora, faixas e ranking. Time próprio, igual pra todo mundo."}</span></button>`;
  h=h.replace(/(<button class="mode mS olMode"[\s\S]*?<\/button>)/,"$1"+rk);
  const exp=`<ul class="olExp"><li><b>Campeonato online:</b> uma rodada por dia, no horário combinado com o rival. Todo mundo começa igual.</li><li><b>Liga de ranking:</b> quantos duelos quiser, com faixas e ranking da semana.</li><li><b>Duelo com amigos:</b> o seu time contra o de um amigo, por código.</li><li><b>Liga de amigos:</b> um clube com elenco e caixa próprios.</li><li><b>Desafio diário:</b> a mesma partida pra todo mundo.</li></ul>`;
  return h.replace(/(<h3 class="sec">Online e desafios<\/h3>)/,"$1"+exp)}}
if(typeof scr!=="undefined"&&scr==="home")render();
{const _cu=olCatchUp;olCatchUp=function(S){const n=_cu.apply(this,arguments);try{if(isOL(S)&&!S.car.ol.end&&S.season){const s=olSch(S),t=atHour(S.car.ol.next,s.fx);if(t>olNow())S.car.ol.next=t}}catch(e){logE(e)}return n}}
