/* sketch 68: telas do online (duelo por código; depois desafio diário, liga e loja).
   Lógica no js/rede.js. Aqui ficam a tela V.duel, os cliques dl* e os embrulhos de tela (place, cta, clubAct, timeTabH). */
let dl={msg:"",opp:null,res:null,tx:"",rtx:"",busy:false};
const dlMe=()=>{const d=dlLoad();if(!d.me)return null;const r=teamRead(d.me);return r.err?null:r};
const dlHasCar=()=>!!loadSave("carr");
function dlTeamCard(o,lb){const cap=o.c>=0?o.p[o.c]:null;
  return `<div class="dlT"><span class="dlE">${escH(o.n,40)}</span><div><small>${esc(lb)}</small><b>${esc(o.n)}</b><span class="small muted">${o.f}, ${esc(dlPlan(o))}, nota média ${dlOvr(o)}${cap?", capitão "+esc(cap[1]):""}${o.src==="carr"?", time da Carreira":o.src==="bot"?", amigo de teste":o.src==="ol"?", Seu Clube online":o.src==="dia"?", desafio do dia":", time sorteado"}</span></div></div>`}
function dlBox(id,txt,ro){return `<textarea id="${id}" class="dlCode" rows="3" ${ro?"readonly":""} spellcheck="false" autocomplete="off" placeholder="${ro?"":"Cole aqui o código que o seu amigo mandou"}">${esc(txt||"")}</textarea>`}
function dlHistH(d){const T=dlTab(d);if(!T.length)return `<p class="small muted" style="margin:0">Nenhum confronto ainda. Jogue contra o time de um amigo ou mande o seu.</p>`;
  return `<table class="tab"><tr><th>Contra</th><th>J</th><th>V</th><th>E</th><th>D</th><th>Gols</th></tr>${T.map(t=>`<tr><td>${esc(t.vs)}${t.bot?' <small class="muted">teste</small>':""}</td><td>${t.n}</td><td>${t.w}</td><td>${t.e}</td><td>${t.l}</td><td>${t.gf}:${t.ga}</td></tr>`).join("")}</table>
  <details class="fold" style="margin-top:10px"><summary><b>Últimos jogos</b></summary>${d.hist.slice(0,20).map(e=>`<div class="kv small"><span>${e.lado==="recebido"?"Seu time foi desafiado por":"Você contra"} ${esc(e.vs)}</span><b>${e.gf} x ${e.ga}${e.pens?" ("+esc(e.pens)+" nos pênaltis)":""}</b></div>`).join("")}</details>`}
V.duel=function(){const d=dlLoad(),me=dlMe(),car=dlHasCar();
  return `<div class="top"><h2>Duelo com amigos</h2><button class="back" data-act="dlBack">Voltar</button></div>
 ${dl.msg?`<p class="small planst fb">${esc(dl.msg)}</p>`:""}
 <div class="card"><p class="small muted" style="margin:0">Mande o código do seu time pra um amigo. Ele joga contra o seu time, comandado pela IA com o seu plano, e te devolve o código do resultado. Vale o time da Carreira ou um time sorteado na hora. Nada aqui mexe no seu save.</p>
 <p class="small" style="margin:8px 0 0">Online: <b>${esc(netName())}</b>. ${NETCFG.modo==="fb"?"":"Por enquanto os amigos de teste são bots; com o servidor, viram os seus amigos de verdade."}</p></div>
 ${dl.res?`<div class="card main"><h3>Resultado pra mandar</h3><p class="small muted" style="margin:-4px 0 8px">Mande este código pro dono do time. Ele cola em "Colar resultado" e o jogo dele guarda o confronto.</p>${dlBox("dlResOut",dl.res,true)}<button class="btn" data-act="dlCopy" data-v="dlResOut">Copiar resultado</button></div>`:""}
 <div class="card"><h3>Seu time de duelo</h3>${me?dlTeamCard(me.o,"Seu time")+dlBox("dlMy",d.me,true)+`<div class="row"><button class="btn" data-act="dlCopy" data-v="dlMy">Copiar código</button><button class="btn alt" data-act="dlPub">Mandar pros amigos de teste</button></div>`:`<p class="small muted" style="margin:0 0 8px">Escolha com que time você entra nos duelos.</p>`}
  <div class="row" style="margin-top:10px"><button class="btn ${me?"alt":""}" data-act="dlCar" ${car?"":"disabled"}>${me&&me.o.src==="carr"?"Atualizar com o time de hoje da Carreira":"Usar meu time da Carreira"}</button><button class="btn alt" data-act="dlSort">Montar um time sorteado</button></div>
  ${car?"":`<p class="small muted" style="margin:8px 0 0">Sem Carreira salva neste aparelho: comece uma ou use o time sorteado.</p>`}
  ${d.nome?"":`<p class="small planst" style="margin:10px 0 0">Sem nome, o seu time aparece pros amigos como "Um amigo". Coloque o seu nome aqui embaixo.</p>`}<label class="small" style="display:block;margin-top:10px">Seu nome nos duelos<input id="dlNome" class="dlIn" maxlength="24" value="${esc(d.nome||"")}" placeholder="Como os amigos te chamam"></label><button class="chip" data-act="dlNome">Salvar nome</button></div>
 <div class="card"><h3>Jogar contra o time de um amigo</h3>${dlBox("dlIn",dl.tx,false)}<button class="btn alt" data-act="dlRead">Ler código</button>
  ${dl.opp?dlTeamCard(dl.opp.o,"Adversário")+`<p class="small muted" style="margin:6px 0 8px">Ele vai jogar no ${esc(dlPlan(dl.opp.o))}, do jeito que o dono montou. O técnico deles mexe 2 vezes no jogo, como na dificuldade média. Empate vai pros pênaltis.</p><button class="btn" data-act="dlPlay" ${me?"":"disabled"}>${me?"Jogar o duelo":"Escolha o seu time antes"}</button>`:""}
  <h3 style="margin-top:14px">Amigos de teste</h3>${NBOTS.map((b,i)=>`<button class="pkr" data-act="dlBot" data-i="${i}"><b class="pkn">${b[1]}</b><span class="eln"><b>${esc(b[0])}</b><small>${b[3]}, ${esc(PLANS[b[2]]?PLANS[b[2]][0]:"")}</small></span></button>`).join("")}</div>
 <div class="card"><h3>Colar resultado</h3><p class="small muted" style="margin:-4px 0 8px">Quando um amigo jogar contra o seu time, ele te manda um código. Cole aqui.</p>${dlBox("dlRin",dl.rtx,false)}<button class="btn alt" data-act="dlRes">Guardar resultado</button></div>
 <div class="card"><h3>Confrontos</h3>${dlHistH(d)}</div>`};
let CSdl=null; // Carreira aberta quando o jogador veio da aba Time
function dlVal(b,id){if(b&&b.dataset&&b.dataset.v!=null&&b.dataset.v!==""&&b.dataset.act!=="dlCopy")return b.dataset.v;const el=document.getElementById(id);return el?el.value:""}
function dlSetMe(code,src){const d=dlLoad();d.me=code;const h=fnv(teamRead(code).raw);d.mine=(d.mine||[]).filter(x=>x!==h).concat(h).slice(-30);dlSave(d)}
function dlFromCar(X){const C=JSON.parse(JSON.stringify(X));const o=teamOf(C,{src:"carr"});dlSetMe(teamCode(o),"carr");return o}
function dlStart(o,h,bot){const me=dlMe();if(!me)return;S=sOfTeam(me.o);S.dlDif=1;S.dlOpp={h,n:o.n,bot:!!bot};const O=oppOfTeam(o);M=startMatch(S,O);M.label="Duelo: "+o.n;dl.res=null;dl.msg="";go("pre")}
function dlEnd(){const d=dlLoad(),me=dlMe(),op=S.dlOpp||{},pw=M.pens?(M.win?1:0):null;
  const r={a:d.nome||"Um amigo",at:me?me.o.n:"",b:op.n,gf:M.gf,ga:M.ga,pens:M.pens||"",pw,g:M.goals.map(x=>[x.us?1:0,x.min,x.name]),h:op.h,id:fnv(String(Date.now())+Math.random()),t:Date.now()};
  dlAdd(d,{id:r.id+"j",vs:op.n,bot:op.bot?1:0,gf:M.gf,ga:M.ga,pw,pens:M.pens||"",t:r.t,lado:"jogou"});dlSave(d);
  dl.res=op.bot?null:resCode(r);dl.msg=(M.win?"Vitória":"Derrota")+" contra "+op.n+": "+M.gf+" x "+M.ga+(M.pens?", "+M.pens+" nos pênaltis":"")+"."+(op.bot?" Fica no seu histórico (amigo de teste).":" Mande o código do resultado pro seu amigo.");
  if(typeof ljMatch==="function"&&!M.ljD){M.ljD=1;const e=ljMatch(S,M,"duel");if(e)dl.msg+=" "+e}
  if(dl.res)net("enviar",dl.res);S=null;M=null;go("duel")}
function dlAct(a,v,b){
  if(a==="dlOpen"){if(S&&S.car){CSdl=S;S.base||saveBase(S)}else CSdl=null;dl.msg="";go("duel");return true}
  if(a==="dlBack"){if(CSdl){S=CSdl;CSdl=null;go("hub")}else go("home");return true}
  if(a==="dlCarNow"){if(!S||!S.car)return true;dlFromCar(S);CSdl=S;dl.msg="Seu time da Carreira virou o seu time de duelo. O código está logo abaixo.";go("duel");return true}
  if(a==="dlCar"){const sv=loadSave("carr");if(!sv)return true;dlFromCar(sv.S);dl.msg="Time da Carreira pronto pro duelo, do jeito que está hoje.";render();return true}
  if(a==="dlSort"){setup.mode="duel";setup.ol=0;setup.form="4-3-3";setup.ins=Z();go("setup");return true}
  if(a==="startDraft"&&setup.mode==="duel"){M=null;S=newRun(setup.form,setup.ins,"duel",DLPOOL());go("draft");return true}
  if(a==="dlNome"){const d=dlLoad();d.nome=String(dlVal(b,"dlNome")||"").trim().slice(0,24);dlSave(d);dl.msg=d.nome?"Nome salvo: "+d.nome+".":"Nome apagado.";render();return true}
  if(a==="dlCopy"){const el=document.getElementById(v),t=el?el.value:"";try{if(el&&el.select)el.select()}catch(e){logE(e)}
    const ok=()=>{dl.msg="Copiado. Cole na conversa com o seu amigo.";render()},no=()=>{dl.msg="Não deu pra copiar sozinho: toque e segure no código, selecione tudo e copie.";render()};
    try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,no);else no()}catch(e){no()}return true}
  if(a==="dlRead"){const t=dlVal(b,"dlIn");dl.tx=t;const r=teamRead(t);if(r.err){dl.opp=null;dl.msg=r.err}else{dl.opp=r;dl.msg="Time de "+r.o.n+" lido."}render();return true}
  if(a==="dlBot"){const bt=NBOTS[+b.dataset.i];if(!bt)return true;const code=teamCode(botTeam(bt)),r=teamRead(code);dl.opp=r;dl.opp.bot=1;dl.tx="";dl.msg="Time do amigo de teste "+bt[0]+" carregado.";render();return true}
  if(a==="dlPlay"){if(!dl.opp)return true;dlStart(dl.opp.o,dl.opp.h,dl.opp.bot);return true}
  if(a==="dlEnd"){dlEnd();return true}
  if(a==="dlPub"){const d=dlLoad();if(!d.me)return true;dl.busy=true;net("publicar",d.me).then(r=>net("caixa").then(n=>{dl.busy=false;dl.msg=r&&r.err?r.err:n?pl(n,"amigo de teste jogou","amigos de teste jogaram")+" contra o seu time. Veja em Confrontos.":"Os amigos de teste já tinham jogado contra este time.";if(scr==="duel")render()}));return true}
  if(a==="dlRes"){const t=dlVal(b,"dlRin");dl.rtx=t;const r=resRead(t);if(r.err){dl.msg=r.err;render();return true}
    const o=r.o,d=dlLoad();if(!(d.mine||[]).includes(o.h)){dl.msg="Esse resultado não é de um jogo contra um time seu deste aparelho.";render();return true}
    const ok=dlAdd(d,{id:o.id,vs:(o.at||"Amigo")+(o.a?" ("+o.a+")":""),gf:o.ga,ga:o.gf,pw:o.pw==null?null:1-o.pw,pens:o.pens?o.pens.split(" a ").reverse().join(" a "):"",t:o.t||Date.now(),lado:"recebido"});dlSave(d);
    dl.msg=ok?"Guardado: "+(o.at||"amigo")+" "+o.gf+" x "+o.ga+" seu time"+(o.pens?" ("+o.pens+" nos pênaltis)":"")+".":"Esse resultado já estava guardado.";dl.rtx="";render();return true}
  return false}
/* embrulhos: a ordem dos scripts garante que tudo abaixo já existe */
{const _ca=typeof clubAct==="function"?clubAct:null;clubAct=function(a,v,b){if(dlAct(a,v,b))return true;return _ca?_ca(a,v,b):false}}
{const _pl=place;place=function(code){if(!S||S.mode!=="duel"||S.round<NPICK)return _pl(code);
  const p=S.offer.players.find(x=>x.id===S.sel);if(!p||!dests(S,p).includes(code))return;const i=+code.slice(1);if(code[0]==="s")S.slots[i].p=p;else S.bench[i]=p;S.sel=null;S.round++;S.spin=false;
  const d=dlLoad(),o=teamOf(S,{n:"Seleção "+(d.nome?"do "+d.nome:"dos Olheiros"),src:"sort"});dlSetMe(teamCode(o),"sort");S=null;M=null;dl.msg="Time sorteado pronto. Copie o código e mande pros amigos.";go("duel")}}
{const _cta=cta;cta=function(){if(S&&S.mode==="duel")return `<button class="btn" data-act="dlEnd">Fechar o duelo</button>`;return _cta()}}
{const _tt=typeof timeTabH==="function"?timeTabH:null;if(_tt)timeTabH=function(){return _tt()+(S&&S.car?`<div class="card"><h3>Duelo com amigos</h3><p class="small muted" style="margin:-4px 0 8px">Leve este time, do jeito que está, pra jogar contra os times dos seus amigos. Não mexe na Carreira.</p><button class="btn alt" data-act="dlCarNow">Desafiar amigos com este time</button></div>`:"")}}
{const _mo=mkOffer;mkOffer=function(S,t){const o=_mo(S,t);if(S&&S.mode==="duel")o.players.forEach(p=>{p.nat="Brasil"});return o}}
/* bloco da tela inicial: online e desafios */
function onlineH(){const d=dlLoad(),T=dlTab(d),w=T.reduce((a,t)=>a+t.w,0),n=T.reduce((a,t)=>a+t.n,0);
  return `<h3 class="sec">Online e desafios</h3><div class="card"><button class="btn" data-act="dlOpen">Duelo com amigos</button><p class="small muted" style="margin:8px 0 0">${n?pl(n,"duelo","duelos")+", "+pl(w,"vitória","vitórias")+".":"Mande o seu time num código e jogue contra o time dos amigos."} ${d.me?"Seu time de duelo: "+esc((dlMe()||{o:{n:""}}).o.n)+".":""}</p></div>`}
/* a primeira tela foi desenhada pelo ui-acoes.js antes deste arquivo: redesenha pra incluir o bloco online */
if(scr==="home")render();

/* sketch 84: o que a pessoa colou não some quando a tela redesenha (copiar, salvar nome etc.) */
if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("input",e=>{const t=e.target;if(!t||!t.id)return;if(t.id==="dlIn")dl.tx=t.value;else if(t.id==="dlRin")dl.rtx=t.value},true);
