/* 355 (02/jan/2027, pedidos do Silvinho):
   A. DESFALQUES: a barra do Início abre "Substituir automaticamente" e "Trocar manualmente". O automático troca cada desfalque
      relacionado pelo melhor de fora da lista que joga na posição, mostra quem entrou no lugar de quem e dá pra desfazer. Quando a
      pessoa fica livre, a barra oferece "Voltar ao time": cada um volta pro seu lugar. Se a escalação mudou na vaga, pergunta antes.
   B. FORMAÇÕES SALVAS: quantas quiser, cada uma com esquema, plano e os 11 (e o banco). Aba própria em Time e seletor no pré-jogo.
      Quem não pode jogar (suspenso, machucado, vendido) é avisado na hora, com a troca só daquele. */
var ESC355={};
(function(){
 if(typeof V==="undefined"||!V.hub||typeof nvNeedsH!=="function")return;
 const ok=()=>!!(S&&S.car&&S.mode==="carr"),nome=p=>p.short||p.name,n9=()=>S.car.played||0;
 const nota=(p,pos)=>ovrAt(p,pos)*(.72+.28*(p.sta==null?100:p.sta)/100)-(typeof LES356!=="undefined"?[0,1.5,6][LES356.risco(p).n]:0);
 const porq=p=>p.unav>0?(/susp/i.test(p.why||"")?"suspenso":"machucado")+", "+pl(p.unav,"jogo","jogos"):"";
 const trava=()=>{try{return typeof isOL==="function"&&isOL(S)&&olcTrava(S)}catch(e){return false}};
 const TRV="Escalação travada: a rodada começa em menos de 10 minutos.";
 /* ---------- lugares ---------- */
 const onde=p=>{let i=S.slots.findIndex(z=>z.p===p);if(i>=0)return ["s",i];i=S.bench.indexOf(p);if(i>=0)return ["b",i];i=(S.res||[]).indexOf(p);return i>=0?["r",i]:null};
 const poe=(w,p)=>{if(w[0]==="s")S.slots[w[1]].p=p;else if(w[0]==="b")S.bench[w[1]]=p;else S.res[w[1]]=p};
 const troca=(p,q)=>{const a=onde(p),b=onde(q);if(!a||!b)return false;poe(a,q);poe(b,p);return true};
 const abre=()=>{if(S.base)restoreBase(S);S.auto={};S.res=S.res||[]};
 const fecha=()=>{saveBase(S);try{S.ent=entros(S)}catch(e){}save()};
 const ach=id=>squad(S).find(p=>p.id===id);
 const sig=()=>S.form+"|"+(S.base?S.base.ids:S.slots.map(z=>z.p&&z.p.id)).join()+"|"+(S.res||[]).map(p=>p.id).sort().join();
 /* ================= A. desfalques ================= */
 let SB={ab:0,res:null,ask:null,msg:""};ESC355.zera=()=>{SB={ab:0,res:null,ask:null,msg:""};FM=null};
 const dentro=()=>squad(S).filter(p=>p.unav>0&&!(S.res||[]).includes(p));
 const reg=()=>S.car.sbA=(S.car.sbA||[]).filter(e=>{const o=ach(e.o);return o&&e.y===S.car.year&&((S.res||[]).includes(o))});
 const livres=()=>reg().filter(e=>!(ach(e.o).unav>0));
 ESC355.livres=livres;
 function auto(){abre();const R=[],F=[],feito=[],cand=pos=>S.res.filter(q=>!(q.unav>0)&&canPlay(q,pos)).sort((a,b)=>nota(b,pos)-nota(a,pos));
  const alvo=[];S.slots.forEach((z,i)=>{if(z.p&&z.p.unav>0)alvo.push({p:z.p,pos:z.pos,i})});alvo.sort((a,b)=>cand(a.pos).length-cand(b.pos).length);
  const E={},passo=(o,q,w,pos)=>{(E[o.id]=E[o.id]||{o:o.id,n:nome(o),w:/susp/i.test(o.why||"")?"s":"l",y:S.car.year,st:[]}).st.push({k:w[0],i:w[1],f:S.form,a:q.id,pos});feito.push([o.id,q.id]);troca(o,q)};
  for(const t of alvo){const w=onde(t.p);let q=cand(t.pos)[0];
   if(q){R.push([q,t.p,t.pos]);passo(t.p,q,w,t.pos);continue}
   /* ninguém de fora joga ali: sobe o melhor do banco */
   q=S.bench.filter(b=>b&&!(b.unav>0)&&canPlay(b,t.pos)).sort((a,b)=>nota(b,t.pos)-nota(a,t.pos))[0];
   if(q){R.push([q,t.p,t.pos,"banco"]);passo(t.p,q,w,t.pos)}else F.push([t.p,t.pos])}
  S.bench.filter(b=>b&&b.unav>0&&!F.some(f=>f[0]===b)).forEach(b=>{let q=null,po=b.pos[0];for(const pos of b.pos){const c=cand(pos)[0];if(c&&(!q||nota(c,pos)>nota(q,po))){q=c;po=pos}}
   if(!q&&b.pos[0]!=="GOL"){q=S.res.filter(x=>!(x.unav>0)&&x.pos[0]!=="GOL").sort((x,y)=>y.ovr-x.ovr)[0];if(q)po=q.pos[0]}
   if(!q)return;const ti=E[b.id];passo(b,q,onde(b),po);R.push([q,b,po,ti?"relaciona":"reserva"])});
  const saiu=Object.values(E).filter(e=>(S.res||[]).includes(ach(e.o)));S.car.sbA=(S.car.sbA||[]).filter(x=>!E[x.o]).concat(saiu);fecha();
  S.car.sbU=feito.length?{p:feito,sig:sig(),j:n9()}:null;
  return {ok:R.map(r=>({q:r[0].id,t:r[3]==="relaciona"?`<b>${esc(nome(r[0]))}</b> completa o banco.`:`<b>${esc(nome(r[0]))}</b> entra no lugar de ${esc(nome(r[1]))}${r[3]==="reserva"?", no banco":` (${POSN[r[2]].toLowerCase()}${r[3]==="banco"?", veio do banco":""})`}.`})),
   no:F.map(f=>`Ninguém disponível joga de ${POSN[f[1]].toLowerCase()} pra entrar no lugar de ${esc(nome(f[0]))}. Troque manualmente.`)}}
 ESC355.auto=()=>auto();
 const podeDesf=()=>{const u=S.car.sbU;return !!(u&&u.j===n9()&&u.sig===sig())};
 function desfaz(){if(!podeDesf())return false;const u=S.car.sbU;abre();u.p.slice().reverse().forEach(([a,b])=>{const p=ach(a),q=ach(b);if(p&&q)troca(p,q)});const ids=u.p.map(x=>x[0]);S.car.sbA=(S.car.sbA||[]).filter(e=>!ids.includes(e.o));S.car.sbU=null;fecha();return true}
 ESC355.desfaz=desfaz;
 /* a vaga continua do jeito que o automático deixou? */
 const intacta=e=>e.st.every(s=>{const q=ach(s.a);if(!q)return false;const w=onde(q);return s.k==="s"?w[0]==="s"&&w[1]===s.i&&S.form===s.f&&S.slots[s.i].pos===s.pos:w[0]==="b"});
 /* onde ele entra quando a vaga mudou */
 function vaga(e){const o=ach(e.o),t=e.st.find(s=>s.k==="s");
  if(t){if(S.form===t.f&&S.slots[t.i]&&S.slots[t.i].p)return S.slots[t.i].p;const c=S.slots.filter(z=>z.p&&canPlay(o,z.pos)).sort((a,b)=>nota(a.p,a.pos)-nota(b.p,b.pos))[0];if(c)return c.p}
  const B=S.bench.filter(Boolean),m=B.filter(b=>b.pos.some(x=>o.pos.includes(x)));return (m.length?m:B.filter(b=>b.pos[0]!=="GOL")).sort((a,b)=>a.ovr-b.ovr)[0]||null}
 function volta(id,forca){const e=(S.car.sbA||[]).find(x=>x.o===id),o=ach(id);if(!e||!o)return "";abre();
  if(!intacta(e)&&!forca){const x=vaga(e);SB.ask={o:id,x:x?x.id:null,tit:!!(x&&onde(x)[0]==="s")};fecha();return "ask"}
  let x=null;if(intacta(e))e.st.slice().reverse().forEach(s=>{x=ach(s.a);troca(o,x)});
  else{x=vaga(e);if(x)troca(o,x);else{const i=S.bench.findIndex(b=>!b);if(i>=0){S.res=S.res.filter(p=>p!==o);S.bench[i]=o}}}
  S.car.sbA=S.car.sbA.filter(y=>y.o!==id);S.car.sbU=null;SB.ask=null;fecha();SB.msg=nome(o)+" voltou ao time"+(x?". "+nome(ach(e.st[e.st.length-1].a)||x)+((S.res||[]).includes(ach(e.st[e.st.length-1].a)||x)?" foi pra fora da lista.":" segue relacionado."):".");return "ok"}
 ESC355.volta=volta;
 const SETA='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M9 5 L16 12 L9 19"/></svg>';
 function menuH(){const D=dentro();let h="";
  if(SB.res)h+=`<div class="e5R">${SB.res.ok.map(x=>`<p>${x.t}</p>`).join("")}${SB.res.no.map(x=>`<p class="no">${x}</p>`).join("")}${!SB.res.ok.length&&!SB.res.no.length?"<p>Ninguém pra trocar.</p>":""}</div>`;
  if(SB.msg&&!SB.res)h+=`<p class="small">${esc(SB.msg)}</p>`;
  if(SB.res&&podeDesf())h+=`<div class="e5B"><button class="btn alt" data-act="sbUndo">Desfazer</button><button class="btn alt" data-act="sbFim">Pronto</button></div>`;
  else if(SB.res)h+=`<div class="e5B"><button class="btn alt" data-act="sbMan">Trocar manualmente</button></div>`;
  else h+=`${D.length?"":`<p class="small">Quem está fora já não está entre os relacionados.</p>`}<div class="e5B">${D.length?`<button class="btn alt" data-act="sbAuto">Substituir automaticamente</button>`:podeDesf()?`<button class="btn alt" data-act="sbUndo">Desfazer a troca</button>`:""}<button class="btn alt" data-act="sbMan">${D.length?"Trocar manualmente":"Ver o elenco"}</button></div>`;
  return `<div class="e5M">${h}</div>`}
 function livreH(){const L=livres();if(!L.length)return SB.msg&&!SB.ab?`<div class="e5L"><span><b>${esc(SB.msg)}</b></span></div>`:"";
  return L.map(e=>{const o=ach(e.o),k=SB.ask&&SB.ask.o===e.o,x=k&&SB.ask.x!=null?ach(SB.ask.x):null;
   return `<div class="e5L"><span><b>${esc(nome(o))} está ${e.w==="s"?"liberado":"recuperado"}</b><small>${k?(x?`Você mudou a escalação. ${SB.ask.tit?`Hoje a vaga é de ${esc(nome(x))}`:`Pra ele entrar, sai ${esc(nome(x))}`}. Trocar mesmo assim?`:"Você mudou a escalação. Ele volta pro banco?"):`Saiu ${e.w==="s"?"por suspensão":"machucado"}, ${esc(nome(ach(e.st[0].a)||{name:"outro jogador"}))} ficou no lugar.`}</small></span>${k?`<div class="e5B"><button class="btn alt" data-act="sbSim" data-id="${e.o}">Trocar</button><button class="btn alt" data-act="sbNao" data-id="${e.o}">Deixar como está</button></div>`:`<button class="btn alt" data-act="sbVolta" data-id="${e.o}">Voltar ao time</button>`}</div>`}).join("")+(L.length>1&&!SB.ask?`<button class="chip e5T" data-act="sbTodos">Voltar os ${L.length} de uma vez</button>`:"")}
 {const _n=nvNeedsH;nvNeedsH=function(X){let h=_n.apply(this,arguments);try{if(!ok()||X!==S)return h;
   h=h.replace(/<button class="nvNd ([^"]*)" data-act="htab" data-v="elenco">(<span><b>)(\d+ desfalques?) no próximo jogo(<\/b><small>)([^<]*)(<\/small><\/span>)<svg[\s\S]*?<\/svg>\s*<\/button>/,(m,c,a,t,b,s,z)=>{const D=dentro();
     return `<button class="nvNd ${D.length?c:""}" data-act="sbMenu" aria-expanded="${!!SB.ab}">${a}${D.length?t+" no próximo jogo":t+", time já ajustado"}${b}${s}${z}${SETA}</button>${SB.ab?menuH():""}`});
   const l=livreH();if(l)h=/<div class="nvNeeds">/.test(h)?h.replace('<div class="nvNeeds">','<div class="nvNeeds">'+l):h.replace(/<p class="nvOk">[\s\S]*?<\/p>/,`<div class="nvNeeds">${l}</div>`)}catch(e){logE(e)}return h}}
 /* ================= B. formações salvas ================= */
 let FM=null;/* {t:"ed"|"ap", d, sel, msg, del, miss} */
 const L9=()=>S.car.fms=S.car.fms||[];ESC355.lista=()=>L9();
 const nmP=ins=>{try{return PLANS[planOf(ins)][0]}catch(e){return ""}};
 const novoNome=()=>{const u=new Set(L9().map(f=>f.n));for(const c of "ABCDEFGHIJKLMNOPQRSTUVWXYZ")if(!u.has("Formação "+c))return "Formação "+c;let i=27;while(u.has("Formação "+i))i++;return "Formação "+i};
 const nms=ids=>{const o={};ids.forEach(id=>{const p=ach(id);if(p)o[id]=nome(p)});return o};
 function agora(){if(scr!=="pre"&&S.base)restoreBase(S);try{syncRoles(S)}catch(e){}const ids=S.slots.map(z=>z.p?z.p.id:null),bn=S.bench.filter(Boolean).map(p=>p.id);
  /* no pré-jogo, quem entrou sozinho no lugar de um suspenso não vira o dono da vaga */
  Object.keys(S.auto||{}).forEach(i=>{const a=S.auto[i];if(a&&ids[i]===a.rep)ids[i]=a.orig});return {form:S.form,ins:JSON.parse(JSON.stringify(S.ins)),roles:S.slots.map(z=>z.role||0),ids,bn:bn.filter(id=>!ids.includes(id))}}
 const vg=f=>FORMS[f].flat();
 function enche(d,pool){const P=pool.slice(),pos=vg(d.form);d.ids=pos.map(()=>null);const ord=pos.map((x,i)=>i).sort((a,b)=>P.filter(p=>canPlay(p,pos[a])).length-P.filter(p=>canPlay(p,pos[b])).length);
  ord.forEach(i=>{const c=P.filter(p=>canPlay(p,pos[i])).sort((a,b)=>nota(b,pos[i])-nota(a,pos[i]))[0];if(c){d.ids[i]=c.id;P.splice(P.indexOf(c),1)}});
  ord.forEach(i=>{if(d.ids[i]!=null)return;const c=P.filter(p=>(p.pos[0]==="GOL")===(pos[i]==="GOL")).sort((a,b)=>ovrAt(b,pos[i])-ovrAt(a,pos[i]))[0];if(c){d.ids[i]=c.id;P.splice(P.indexOf(c),1)}});return d}
 const titul=()=>new Set(S.base&&scr!=="pre"?S.base.ids:S.slots.map(z=>z.p&&z.p.id));
 const POOL={res:()=>{const t=titul();return squad(S).filter(p=>!t.has(p.id)&&!(p.unav>0))},jov:()=>squad(S).filter(p=>(p.age||25)<=21&&!(p.unav>0)),des:()=>{const a=squad(S).filter(p=>!(p.unav>0)),c=a.filter(p=>(p.sta==null?100:p.sta)>=85);return c.length>=11?c:a}};
 const leN=()=>{try{const e=document.getElementById("fmN");if(e&&FM&&FM.d)FM.d.n=e.value}catch(e){}};
 const limpo=s=>{let t=String(s||"").replace(/[<>]/g,"").replace(/\s+/g," ").trim().slice(0,24);return t};
 /* aplica tudo de uma vez; devolve quem não pôde ir e quem entrou */
 function aplica(f,quieto){const A=squad(S),by={};A.forEach(p=>{by[p.id]=p});const used=new Set(),pos=vg(f.form),ins=Object.assign(Z(),JSON.parse(JSON.stringify(f.ins||{})));
  if(!quieto)S.car.fmAnt=Object.assign(agora(),{n:"Time anterior"});
  const sl=mkSlots(f.form,ins),miss=[];sl.forEach((z,i)=>{const p=by[f.ids[i]];if(f.roles&&f.roles.length===sl.length)z.role=f.roles[i]||0;if(p&&!(p.unav>0)){z.p=p;used.add(p.id)}else miss.push({i,id:f.ids[i],n:p?nome(p):((f.nm||{})[f.ids[i]]||"Um jogador"),w:p?porq(p):f.ids[i]==null?"vaga sem jogador":"não está mais no elenco"})});
  const no=new Set(f.ids);miss.forEach(m=>{const L=A.filter(p=>!used.has(p.id)&&!(p.unav>0)),c=L.filter(p=>canPlay(p,pos[m.i])).sort((a,b)=>nota(b,pos[m.i])-nota(a,pos[m.i]))[0]||L.filter(p=>(p.pos[0]==="GOL")===(pos[m.i]==="GOL")).sort((a,b)=>ovrAt(b,pos[m.i])-ovrAt(a,pos[m.i]))[0]||A.find(p=>!used.has(p.id));if(c){sl[m.i].p=c;used.add(c.id);m.q=c.id}});
  const bn=[];(f.bn||[]).forEach(id=>{const p=by[id];if(p&&!used.has(id)&&!(p.unav>0)&&bn.length<NB){bn.push(p);used.add(id)}});
  const rest=A.filter(p=>!used.has(p.id)).sort((a,b)=>(a.unav>0)-(b.unav>0)||nota(b,b.pos[0])-nota(a,a.pos[0]));
  if(bn.length<NB&&!bn.some(p=>p.pos[0]==="GOL")){const g=rest.find(p=>p.pos[0]==="GOL"&&!(p.unav>0));if(g){bn.push(g);rest.splice(rest.indexOf(g),1)}}
  while(bn.length<NB&&rest.length){const sg=rest.findIndex(p=>p.pos[0]!=="GOL"||bn.filter(x=>x.pos[0]==="GOL").length<1);bn.push(rest.splice(sg>=0?sg:0,1)[0])}
  S.form=f.form;S.ins=ins;S.slots=sl;S.bench=bn.concat(Array(NB).fill(null)).slice(0,NB);S.res=rest;S.sent=[];S.auto={};S.notes=[];
  fecha();refaz();return miss}
 const refaz=()=>{try{if(scr==="pre"&&M&&!M.tick){M.p0=prof(S);M.cur=null}}catch(e){logE(e)}};
 ESC355.aplica=aplica;
 const igual=f=>{const c=(scr==="pre"||!S.base)?S.slots.map(z=>z.p&&z.p.id):S.base.ids;return (scr==="pre"||!S.base?S.form:S.base.form)===f.form&&f.ids.every((id,i)=>id===c[i])};
 const fora=f=>f.ids.filter(id=>{const p=ach(id);return !p||p.unav>0}).length;
 const media=f=>{const L=f.ids.map(ach).filter(Boolean);return L.length?Math.round(L.reduce((a,p)=>a+p.ovr,0)/L.length):0};
 const cans=f=>{const L=f.ids.map(ach).filter(Boolean);return L.length?Math.round(L.reduce((a,p)=>a+(p.sta==null?100:p.sta),0)/L.length):100};
 function missH(){if(!FM||FM.t!=="ap"||!FM.miss.length)return "";
  return FM.miss.map((m,k)=>{const pos=S.slots[m.i].pos,at=S.slots[m.i].p,L=squad(S).filter(p=>p!==at&&!(p.unav>0)&&canPlay(p,pos)&&!S.slots.some(z=>z.p===p)).sort((a,b)=>nota(b,pos)-nota(a,pos)).slice(0,4);
   return `<div class="fmX"><p><b>${esc(m.n)}</b> não pode: ${esc(m.w)}. ${at?`<b>${esc(nome(at))}</b> entrou de ${POSN[pos].toLowerCase()}.`:"A vaga ficou aberta."}</p>${L.length?`<div class="fmR">${L.map(p=>`<button class="chip" data-act="fmTr" data-i="${k}" data-id="${p.id}">${esc(nome(p))} ${Math.round(ovrAt(p,pos))}</button>`).join("")}</div>`:""}</div>`}).join("")}
 function preH(){const F=L9(),A=S.car.fmAnt,ant=A&&!igual(A)&&!F.some(f=>f.form===A.form&&f.ids.join()===A.ids.join());if(!F.length&&ptab!=="time")return "";
  if(!F.length)return `<div class="card fmP"><b>Formações salvas</b><p class="small muted">Monte um time reserva e chame ele inteiro com um toque.</p><button class="chip" data-act="fmJa">Salvar o time de agora</button></div>`;
  return `<div class="card fmP"><b>Formações salvas</b><div class="fmR" role="group" aria-label="Formações salvas">${F.map(f=>`<button class="chip${igual(f)?" on":""}" data-act="fmUse" data-id="${f.id}" aria-pressed="${igual(f)}">${esc(f.n)}<small>${f.form} · ${media(f)}${fora(f)?" · "+fora(f)+" fora":""}</small></button>`).join("")}${ant?`<button class="chip" data-act="fmUse" data-id="ant">Time anterior<small>${A.form} · ${media(A)}</small></button>`:""}</div>${FM&&FM.t==="ap"&&FM.msg?`<p class="small">${esc(FM.msg)}</p>`:""}${missH()}${ptab==="time"&&!F.some(igual)?`<button class="chip" data-act="fmJa">Salvar o time de agora</button>`:""}</div>`}
 const stx=p=>{const u=porq(p);return u||("fôlego "+Math.round(p.sta==null?100:p.sta)+"%")};
 function edH(){const d=FM.d,pos=vg(d.form),by=d.ids.map(ach),pk=(()=>{try{return planOf(Object.assign(Z(),d.ins))}catch(e){return ""}})();let k=0,b='<div class="board">';
  FORMS[d.form].forEach(ln=>{b+='<div class="lineR">';ln.forEach(ps=>{const i=k++,p=by[i];b+=`<button class="mag${p?" full":""}${FM.sel===i?" ok":""}${p&&!canPlay(p,ps)?" improv":""}" data-act="fmSl" data-i="${i}" aria-label="${POSN[ps]}${p?": "+esc(p.name):" vazio"}">${p?`<span class="dot">${Math.round(ovrAt(p,ps))}</span><span class="nm">${esc(nome(p))}</span><span class="sb2">${p.unav>0?"fora "+p.unav+"j":ps}</span>`:`<span class="dot">${ps}</span><span class="nm">&nbsp;</span>`}</button>`});b+="</div>"});b+="</div>";
  let li="";if(FM.sel!=null){const ps=pos[FM.sel],t=titul(),usa=p=>{const j=d.ids.indexOf(p.id);return j>=0&&j!==FM.sel?1:0},A=squad(S).slice().sort((x,y)=>canPlay(y,ps)-canPlay(x,ps)||usa(x)-usa(y)||ovrAt(y,ps)-ovrAt(x,ps)),bons=A.filter(p=>canPlay(p,ps)),L=FM.mais?A:bons;
   li=`<div class="card" id="fmL"><h3>${POSN[ps]}</h3>${L.map(p=>{const j=d.ids.indexOf(p.id);return `<button class="pkr${j===FM.sel?" on":""}" data-act="fmPl" data-id="${p.id}"><b class="pkn">${Math.round(ovrAt(p,ps))}</b><span class="eln"><b>${esc(p.name)}</b><small>${p.pos.join(" ")}, ${p.age||25} anos, ${j>=0&&j!==FM.sel?"já está de "+POSN[pos[j]].toLowerCase():t.has(p.id)?"titular hoje":"reserva hoje"}, ${stx(p)}</small></span></button>`}).join("")||`<p class="small muted">Ninguém do elenco joga de ${POSN[ps].toLowerCase()}.</p>`}${!FM.mais&&bons.length<A.length?`<button class="chip" data-act="fmMais">Mostrar improvisados</button>`:""}</div>`}
  return `<div class="card fmE"><h3>${FM.novo?"Nova formação":"Editar formação"}</h3><label class="small" for="fmN">Nome</label><input id="fmN" type="text" maxlength="24" value="${esc(d.n)}" autocomplete="off">
   <div class="lb">Preencher com</div><div class="fmR"><button class="chip" data-act="fmEn" data-v="ja">Time de hoje</button><button class="chip" data-act="fmEn" data-v="res">Só reservas</button><button class="chip" data-act="fmEn" data-v="des">Mais descansados</button><button class="chip" data-act="fmEn" data-v="jov">Garotos até 21</button></div>
   <div class="lb">Esquema</div><div class="fmR">${Object.keys(FORMS).map(f=>`<button class="chip${f===d.form?" on":""}" data-act="fmFo" data-v="${f}" aria-pressed="${f===d.form}">${f}</button>`).join("")}</div>
   <div class="lb">Plano de jogo</div><div class="fmR">${Object.keys(PLANS).map(x=>`<button class="chip${x===pk?" on":""}" data-act="fmPn" data-v="${x}" aria-pressed="${x===pk}">${PLANS[x][0]}</button>`).join("")}</div>
   <p class="small muted">Toque numa vaga pra escolher o jogador.</p>${b}${FM.msg?`<p class="small planst">${esc(FM.msg)}</p>`:""}</div>${li}<div class="e5B"><button class="btn alt" data-act="fmX">Cancelar</button><button class="btn" data-act="fmSv">Salvar</button></div>`}
 function listaH(){const F=L9();
  return `<div class="card fmE"><h3>Formações salvas</h3><p class="small muted">Cada uma guarda o esquema, o plano e os jogadores. No pré-jogo, um toque troca o time inteiro. Sem limite de quantidade.</p>${FM&&FM.msg?`<p class="small planst">${esc(FM.msg)}</p>`:""}<div class="e5B"><button class="btn alt" data-act="fmNv">Montar uma nova</button><button class="btn alt" data-act="fmJa">Salvar o time de hoje</button></div></div>${FM&&FM.t==="ap"?`<div class="card fmP">${missH()||`<p class="small" style="margin:0">Todo mundo disponível.</p>`}</div>`:""}
   ${F.map(f=>{const u=fora(f),on=igual(f);return `<div class="card fmI${on?" on":""}"><div class="fmT"><div><b>${esc(f.n)}</b><small>${f.form} · ${esc(nmP(Object.assign(Z(),f.ins)))} · média ${media(f)} · fôlego ${cans(f)}%</small>${u?`<small class="no">${u===1?"1 jogador não pode":u+" jogadores não podem"} jogar agora</small>`:""}</div>${on?'<span class="pill">em uso</span>':`<button class="btn alt" data-act="fmUse" data-id="${f.id}">Usar</button>`}</div>
    ${FM&&FM.del===f.id?`<p class="small" style="margin:8px 0 0">Excluir "${esc(f.n)}"? Os jogadores continuam no elenco.</p><div class="e5B"><button class="btn alt" data-act="fmDk" data-id="${f.id}">Excluir</button><button class="btn alt" data-act="fmX">Manter</button></div>`:FM&&FM.ren===f.id?`<label class="small" for="fmN">Novo nome</label><input id="fmN" type="text" maxlength="24" value="${esc(f.n)}" autocomplete="off"><div class="e5B"><button class="btn alt" data-act="fmX">Cancelar</button><button class="btn alt" data-act="fmRk" data-id="${f.id}">Salvar nome</button></div>`:`<div class="fmA"><button class="chip" data-act="fmEd" data-id="${f.id}">Editar</button><button class="chip" data-act="fmRn" data-id="${f.id}">Renomear</button><button class="chip" data-act="fmDl" data-id="${f.id}">Excluir</button></div>`}</div>`}).join("")}`}
 {const _h=V.hub;V.hub=function(){const meu=htab==="fms";if(meu&&!ok())htab="elenco";if(!ok())return _h.apply(this,arguments);if(meu)htab="elenco";let h;try{h=_h.apply(this,arguments)}finally{if(meu)htab="fms"}
  try{if(/class="nvSub"/.test(h)&&(meu||["elenco","time","plnj","conv"].includes(htab))){h=h.replace(/(<div class="nvSub" role="tablist">\s*<button[\s\S]*?<\/button>)/,`$1<button role="tab" data-act="fmAba" aria-selected="${meu}">Formações salvas</button>`);if(meu)h=h.replace(/(<button role="tab" data-act="htab" data-v="elenco" aria-selected=")true/,"$1false")}
   if(meu){const a=h.indexOf('<div class="nvSub"'),z=a>=0?h.indexOf("</div>",a)+6:-1,nav=h.lastIndexOf('<nav class="nvNav"'),x=FM&&FM.t==="ed"?edH():listaH();h=z>5&&nav>z?h.slice(0,z)+x+h.slice(nav):x+h}}catch(e){logE(e)}return h}}
 if(V.pre){const _p=V.pre;V.pre=function(){let h=_p.apply(this,arguments);try{if(!ok()||!M||M.tick)return h;const c=preH();if(!c)return h;const i=h.indexOf('data-act="ptab"'),j=i>=0?h.indexOf("</div>",i):-1;return j>=0?h.slice(0,j+6)+c+h.slice(j+6):h}catch(e){logE(e);return h}}}
 /* a aba escolhida fica sempre à vista na fileira que rola */
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(scr==="hub"&&document.querySelector){const e=document.querySelector('#app .nvSub [aria-selected="true"]');if(e&&e.parentElement&&e.offsetLeft!=null){const w=e.parentElement;if(w.scrollWidth>w.clientWidth)w.scrollLeft=Math.max(0,e.offsetLeft-w.offsetLeft-60)}}}catch(e){}return r}}
 const topo=()=>{try{window.scrollTo(0,0)}catch(e){}},lis=()=>{try{setTimeout(()=>{const e=document.getElementById("fmL");e&&e.scrollIntoView({block:"start",behavior:"smooth"})},60)}catch(e){}};
 const A5=new Set(["sbAuto","sbUndo","sbVolta","sbSim","sbTodos","fmUse","fmTr"]);
 {const _c=clubAct;clubAct=function(a,v,b){if(!ok()||!/^(sb|fm)[A-Z]/.test(a)){if(/^(htab|prep|j3Sim|wkPass|wkSkip|exitSave)$/.test(a)){SB={ab:0,res:null,ask:null,msg:""};if(FM&&FM.t==="ap")FM=null}return _c.apply(this,arguments)}
  const id=b&&b.dataset&&b.dataset.id!=null?(b.dataset.id==="ant"?"ant":+b.dataset.id):null;
  if(A5.has(a)&&trava()){SB.msg=TRV;SB.res=null;if(FM)FM.msg=TRV;fmsg=TRV;render();return true}
  if(a==="sbMenu"){SB={ab:SB.ab?0:1,res:null,ask:null,msg:""};render();return true}
  if(a==="sbAuto"){SB.res=auto();SB.ab=1;SB.msg="";render();return true}
  if(a==="sbUndo"){const r=desfaz();SB={ab:1,res:null,ask:null,msg:r?"Desfeito. A escalação voltou a ser a de antes.":""};render();return true}
  if(a==="sbFim"){SB={ab:0,res:null,ask:null,msg:""};render();return true}
  if(a==="sbMan"){SB={ab:0,res:null,ask:null,msg:""};if(typeof V2SEG!=="undefined")V2SEG.elenco="esc";sub=null;swp=null;fmsg="";htab="elenco";render();topo();return true}
  if(a==="sbVolta"||a==="sbSim"){SB.ab=0;SB.res=null;SB.msg="";volta(id,a==="sbSim");render();return true}
  if(a==="sbTodos"){SB.ab=0;const L=livres().map(e=>e.o);let n=0;for(const o of L){if(volta(o)==="ask")break;n++}if(!SB.ask)SB.msg=n+" jogadores voltaram ao time.";render();return true}
  if(a==="sbNao"){S.car.sbA=(S.car.sbA||[]).filter(e=>e.o!==id);SB.ask=null;SB.msg="";save();render();return true}
  if(a==="fmAba"){FM=null;htab="fms";sub=null;swp=null;render();topo();return true}
  if(a==="fmNv"){const d=enche({form:S.base?S.base.form:S.form,ins:JSON.parse(JSON.stringify(S.ins)),n:novoNome(),ids:[],bn:[]},POOL.res());FM={t:"ed",novo:1,d,sel:null,msg:""};render();topo();return true}
  if(a==="fmJa"){const d=agora();d.id=(L9().reduce((m,f)=>Math.max(m,f.id),0))+1;d.n=novoNome();d.nm=nms(d.ids);L9().push(d);FM={t:scr==="pre"?"ap":"li",miss:[],msg:d.n+" salva."};save();render();return true}
  if(a==="fmEd"){const f=L9().find(x=>x.id===id);if(!f)return true;FM={t:"ed",d:JSON.parse(JSON.stringify(f)),sel:null,msg:fora(f)?"Quem não pode jogar agora continua salvo. Quem saiu do clube deixou a vaga aberta.":""};FM.d.ids=FM.d.ids.map(x=>ach(x)?x:null);render();topo();return true}
  if(a==="fmRn"){FM={t:"li",ren:id,msg:""};render();return true}
  if(a==="fmRk"){const f=L9().find(x=>x.id===id);let n="";try{const e=document.getElementById("fmN");n=e?e.value:v}catch(e){}n=limpo(n);if(f&&n){f.n=n;FM={t:"li",msg:"Nome trocado."};save()}else FM={t:"li",ren:id,msg:"Escreva um nome."};render();return true}
  if(a==="fmDl"){FM={t:"li",del:id,msg:""};render();return true}
  if(a==="fmDk"){const f=L9().find(x=>x.id===id);S.car.fms=L9().filter(x=>x.id!==id);FM={t:"li",msg:f?f.n+" excluída.":""};save();render();return true}
  if(a==="fmX"){FM=null;render();return true}
  if(a==="fmUse"){const f=id==="ant"?S.car.fmAnt:L9().find(x=>x.id===id);if(!f)return true;const m=aplica(f);FM={t:"ap",miss:m,msg:(id==="ant"?"Time anterior":f.n)+" em campo."+(m.length?"":" Todo mundo disponível.")};if(scr==="hub")topo();render();return true}
  if(a==="fmTr"&&FM&&FM.miss){const m=FM.miss[+b.dataset.i],p=ach(id),at=m&&S.slots[m.i].p;if(p&&at){troca(p,at);fecha();refaz()}render();return true}
  if(FM&&FM.t==="ed"){const d=FM.d;leN();FM.msg="";
   if(a==="fmSl"){const i=+b.dataset.i;FM.sel=FM.sel===i?null:i;FM.mais=0;render();if(FM.sel!=null)lis();return true}
   if(a==="fmMais"){FM.mais=1;render();return true}
   if(a==="fmPl"){const j=d.ids.indexOf(id);if(FM.sel==null)return true;if(j>=0)d.ids[j]=d.ids[FM.sel];d.ids[FM.sel]=id;FM.sel=null;d.bn=(d.bn||[]).filter(x=>!d.ids.includes(x));render();return true}
   if(a==="fmEn"){if(v==="ja"){const x=agora();Object.assign(d,x)}else{const P=POOL[v]();enche(d,P);d.bn=[];if(P.length<11)FM.msg=(v==="jov"?"Só "+pl(P.length,"garoto disponível","garotos disponíveis"):"Só "+pl(P.length,"reserva disponível","reservas disponíveis"))+". Complete as vagas que faltam."}FM.sel=null;render();return true}
   if(a==="fmFo"){const P=d.ids.map(ach).filter(Boolean);d.form=v;d.roles=null;enche(d,P);FM.sel=null;render();return true}
   if(a==="fmPn"){d.ins=planIns(v);d.roles=null;render();return true}
   if(a==="fmSv"){const pos=vg(d.form),falta=pos.filter((x,i)=>d.ids[i]==null);if(falta.length){FM.msg="Falta escolher: "+[...new Set(falta)].map(x=>POSN[x].toLowerCase()).join(", ")+".";render();return true}
    d.n=limpo(d.n)||novoNome();d.nm=nms(d.ids);if(FM.novo){d.id=(L9().reduce((m,f)=>Math.max(m,f.id),0))+1;L9().push(d)}else{const i=L9().findIndex(f=>f.id===d.id);if(i>=0)L9()[i]=d;else L9().push(d)}
    FM={t:"li",msg:d.n+" salva."};save();render();topo();return true}}
  return true}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .e5M{margin:-2px 0 2px;padding:12px;border-radius:0 0 14px 14px;background:rgba(255,255,255,.04)}.e5M p{margin:0 0 8px;font-size:.94rem;line-height:1.4}.e5R p.no,.fmT small.no{color:var(--red,#E2786B)}
 .e5M+.nvNd{margin-top:8px}.nvNd>svg{flex:none}@media (max-width:359px){.e5M .e5B{grid-template-columns:minmax(0,1fr)!important}}.e5B{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}.e5B .btn{margin:0!important;width:100%;min-height:46px;font-size:.96rem;padding:8px 10px}.e5B .btn:only-child{grid-column:1/-1}
 .e5L{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:rgba(46,230,196,.1);border:1px solid rgba(46,230,196,.4)}.e5L>span{flex:1 1 150px;min-width:0}.e5L b,.e5L small{display:block}.e5L small{color:#B4C0CB;font-size:.88rem;line-height:1.35}.e5L>.btn{width:auto;margin:0!important;min-height:44px;padding:8px 14px;font-size:.94rem}.e5L>.e5B{flex:1 1 100%;margin:0}.e5T{width:100%;min-height:44px}
 .fmR{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;margin:6px -2px 0;scrollbar-width:none}.fmR::-webkit-scrollbar{display:none}.fmR .chip{flex:0 0 auto;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2;white-space:nowrap;min-height:44px}.fmR .chip small{display:block;font-size:.8rem;opacity:.8;font-weight:500}
 #app .fmR .chip.on{border-color:#2EE6C4!important;box-shadow:inset 0 0 0 1px #2EE6C4}
 .fmP p{margin:6px 0 8px}.fmX{border-top:1px solid rgba(255,255,255,.08);padding-top:8px;margin-top:6px}.fmX p{margin:0;font-size:.94rem;line-height:1.4}
 .fmE input,.fmI input{width:100%;min-height:46px;margin:4px 0 10px;padding:8px 12px;border-radius:12px;border:1px solid #2C3845;background:#0F151C;color:inherit;font:inherit;font-size:16px}
 .fmT{display:flex;align-items:center;gap:10px}.fmT>div{flex:1;min-width:0}.fmT b,.fmT small{display:block}.fmT small{color:#B4C0CB;line-height:1.35}.fmT .btn{width:auto;margin:0!important;min-height:44px;padding:8px 18px}.fmA{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.fmI.on{border-color:rgba(46,230,196,.5)}
 .nvSub{overflow-x:auto;scrollbar-width:none}.nvSub::-webkit-scrollbar{display:none}.nvSub>button{white-space:nowrap;flex:1 0 auto!important}`;document.head.appendChild(st)}}catch(e){}
})();
