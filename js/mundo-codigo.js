/* 343 (30/dez, Marcel): CÓDIGO DE NOMES da Carreira. Renomeia clubes em lista, gera um código e carrega o de um amigo.
   O mundo tem sempre os mesmos clubes pra todo mundo (WSEED, sketch 125), então a chave é o nome de fábrica.
   Carreira nova já nasce com o pacote; carreira em andamento troca os clubes na virada do ano (edQ, sketch 121).
   O jogo não traz nem distribui nome real: o que a pessoa escreve fica no aparelho dela e no código que ela mandar.
   Só offline: o Campeonato online e o desafio da semana usam os nomes de fábrica. */
var MC343={};
(function(){
 if(typeof mkWorld!=="function"||typeof edRen!=="function"||typeof cdEnc!=="function")return;
 const K="elastico-mundo";let MSG="",OUT="",PAIS=null,PURO=0;
 /* clubes que lembravam clube real mudaram de nome de fábrica na 343 */
 const novo=n=>n.replace(/^Grêmio /,"Estrela ").replace(/^Operário /,"Alvorada ");
 const pac=MC343.pac=()=>{try{const d=JSON.parse(localStorage.getItem(K)||"null");if(d&&d.c)return {c:d.c,l:d.l||{}}}catch(e){}return {c:{},l:{}}};
 const guarda=d=>{try{localStorage.setItem(K,JSON.stringify(d))}catch(e){logE(e)}};
 const limpa=s=>typeof nmClean==="function"?String(s||"").replace(/[<>"&{}\\|=]/g,"").replace(/\s+/g," ").trim().slice(0,34):"";
 {const _w=mkWorld;mkWorld=function(){const W=_w.apply(this,arguments);if(PURO||typeof S!=="undefined"&&S&&S.car&&(S.car.ol||S.car.ch)&&scr!=="cnew"||typeof setup!=="undefined"&&setup&&setup.olc||typeof M205!=="undefined"&&M205.chNew)return W;try{const P=pac().c,us=new Set(W.flat().map(c=>c.n));W.forEach(D=>D.forEach(c=>{const v=P[c.n];if(v&&!us.has(v)){us.add(v);c.n=v;try{c.sg=sgOf(v)}catch(e){}}}))}catch(e){logE(e)}return W}}
 const puro=f=>function(){PURO++;try{return f.apply(this,arguments)}finally{PURO--}};
 if(typeof olNew==="function")olNew=puro(olNew);
 MC343.puro=puro;
 /* carreira nova: guarda com que nomes nasceu e leva os campeonatos */
 {const _n=carNew;carNew=function(){const car=_n.apply(this,arguments);try{if(car&&!car.ol&&!(typeof M205!=="undefined"&&M205.chNew)){const P=pac();if(Object.keys(P.c).length)car.edPk=Object.assign({},P.c);if(Object.keys(P.l).length){car.lgN=Object.assign({},P.l);edApply(car)}}}catch(e){logE(e)}return car}}
 /* nome de fábrica -> nome de hoje nesta carreira */
 const mapa=MC343.mapa=car=>{const m={},ach=v=>Object.keys(m).find(k=>m[k]===v);Object.assign(m,car&&car.edPk||{});((car&&car.edOld)||[]).forEach(([o,n])=>{const k=ach(o);if(k)m[k]=n;else m[novo(o)]=n});Object.entries(car&&car.edQ||{}).forEach(([o,n])=>{const k=ach(o);if(k)m[k]=n;else m[novo(o)]=n});return m};
 const hoje=(car,o)=>{const feitos=Object.assign({},car.edPk||{});(car.edOld||[]).forEach(([a,n])=>{const k=Object.keys(feitos).find(x=>feitos[x]===a);feitos[k||novo(a)]=n});if(feitos[o]&&bibClub(car,feitos[o]))return feitos[o];if(bibClub(car,o))return o;const v=[["Estrela ","Grêmio "],["Alvorada ","Operário "]].find(x=>o.startsWith(x[0]));const w=v&&o.replace(v[0],v[1]);return w&&bibClub(car,w)?w:null};
 const car0=()=>{try{return S&&S.car&&!S.car.ol&&S.mode==="carr"&&scr!=="cnew"?S.car:null}catch(e){return null}};
 /* aplica um pacote: no aparelho (carreiras novas) e na carreira aberta */
 MC343.aplica=(P,car)=>{const d=pac();let n=0,pul=0;const l={};Object.entries(P.c||{}).forEach(([o,v])=>{o=limpa(o);v=limpa(v);if(o.length<3||v.length<3||o===v)return;d.c[o]=v;n++});
  Object.entries(P.l||{}).forEach(([k,v])=>{if(!/^[A-Z]{2}:(\d|nac)$/.test(k)||!CT[k.slice(0,2)])return;v=limpa(v);if(v)l[k]=v});Object.assign(d.l,l);guarda(d);let q=0;
  if(car){getExt(car);car.edQ=car.edQ||{};Object.entries(P.c||{}).forEach(([o,v])=>{o=limpa(o);const c=hoje(car,o);v=limpa(v);if(!c||c===v)return;const [t]=edValid(car,v);if(!t){pul++;return}car.edQ[c]=t;q++});if(Object.keys(l).length){car.lgN=Object.assign(car.lgN||{},l);edApply(car)}save()}
  return {n,q,pul,l:Object.keys(l).length}};
 MC343.exporta=car=>{const P=pac(),c=Object.assign({},P.c,car?mapa(car):{}),l=Object.assign({},P.l,car&&car.lgN||{});return Object.keys(c).length||Object.keys(l).length?cdEnc("ELM-",{v:1,k:"m",c,l}):""};
 MC343.le=t=>{const x=cdDec(t,"ELM-");if(x.err)return {err:x.err};return x.o&&x.o.k==="m"&&x.o.c?{P:x.o}:{err:"Esse código não é uma lista de nomes da Carreira."}};
 /* lista em texto: "nome de hoje = nome novo", um por linha */
 const paises=()=>{const c=car0();return c?[c.pais||"BR"].concat(Object.keys(CT).filter(k=>k!==(c.pais||"BR"))):Object.keys(CT)};
 const fabrica=k=>puro(()=>mkWorld(k))().map(D=>D.map(c=>c.n));
 MC343.lista=k=>{const m=Object.assign({},pac().c,car0()?mapa(car0()):{});return fabrica(k).map((D,d)=>"# "+(CT[k].dn&&CT[k].dn[d]||(d+1)+"ª divisão")+"\n"+D.slice().sort((a,b)=>a.localeCompare(b)).map(n=>n+" = "+(m[n]||"")).join("\n")).join("\n")};
 MC343.daLista=(k,t)=>{const F=new Set(fabrica(k).flat()),c={};String(t||"").split("\n").forEach(x=>{if(x[0]==="#")return;const i=x.indexOf("=");if(i<0)return;const o=x.slice(0,i).trim(),v=limpa(x.slice(i+1));if(F.has(o)&&v.length>=3)c[o]=v});return {c,l:{}}};
 const diz=(r,car)=>!r.n&&!r.l?"Nenhum nome diferente pra trocar.":`${pl(r.n,"clube","clubes")}${r.l?" e "+pl(r.l,"campeonato","campeonatos"):""} no pacote. Carreira nova já começa assim.${car?` Nesta carreira, ${r.q?pl(r.q,"clube troca","clubes trocam")+" de nome na virada do ano":"nenhum clube precisa trocar"}${r.pul?" ("+r.pul+" ficou de fora por já existir um clube com esse nome)":""}.`:""}`;
 MC343.cartao=()=>{const ks=paises(),k=PAIS&&CT[PAIS]?PAIS:ks[0],n=Object.keys(pac().c).length;
  return `<details class="card fold mc3"${MSG||OUT||PAIS?" open":""}><summary><b>Código de nomes</b> <span class="muted small">${n?pl(n,"clube trocado","clubes trocados"):"monte o seu mundo e passe pro amigo"}</span></summary>
   <p class="small muted" style="margin:6px 0 8px">Troque o nome dos clubes, gere um código e mande pra quem quiser. O jogo vem só com nomes inventados e não distribui lista de nomes reais.</p>${MSG?`<p class="small planst fb">${esc(MSG)}</p>`:""}
   <div class="lb">Carregar o código de um amigo</div>${dlBox("mc3In","",false)}<button class="btn alt" data-act="mc3In">Carregar os nomes</button>
   <div class="lb" style="margin-top:14px">Escrever em lista</div><div class="edK">${ks.map(x=>`<button class="chip" data-act="mc3P" data-v="${x}" aria-pressed="${PAIS===x}">${esc(CT[x].n)}</button>`).join("")}</div>
   ${PAIS?`<p class="small muted" style="margin:0 0 6px">Escreva o nome novo depois do sinal de igual. Linha vazia fica como está.</p><textarea id="mc3L" class="dlCode mc3L" rows="12" spellcheck="false" autocomplete="off" aria-label="Lista de clubes">${esc(MC343.lista(k))}</textarea><button class="btn alt" data-act="mc3S" data-k="${k}">Salvar a lista</button>`:""}
   <div class="lb" style="margin-top:14px">Passar pra frente</div>${OUT?dlBox("mc3O",OUT,true)+`<button class="btn alt" data-act="mc3Sh">Mandar o código</button>`:`<button class="btn alt" data-act="mc3Out">Gerar o meu código</button>`}
   ${n?`<button class="chip" data-act="mc3Z" style="margin-top:12px">Tirar o pacote das próximas carreiras</button>`:""}</details>`};
 {const _c=clubAct;clubAct=function(a,v,b){if(!/^mc3/.test(a))return _c.apply(this,arguments);const car=car0(),val=id=>{const e=document.getElementById(id);return e?e.value:""};
   if(a==="mc3P"){PAIS=PAIS===v?null:v;MSG="";OUT=""}
   if(a==="mc3S"){MSG=diz(MC343.aplica(MC343.daLista(b.dataset.k,val("mc3L")),car),car);OUT=""}
   if(a==="mc3In"){const r=MC343.le(b.dataset.t||val("mc3In"));MSG=r.err||diz(MC343.aplica(r.P,car),car);OUT=""}
   if(a==="mc3Out"){OUT=MC343.exporta(car);MSG=OUT?"Código pronto.":"Troque pelo menos um nome primeiro."}
   if(a==="mc3Sh"){const f=()=>{try{navigator.clipboard.writeText(OUT).then(()=>{MSG="Código copiado. É só colar na conversa.";render()},()=>{MSG="Toque no código, selecione tudo e copie.";render()})}catch(e){MSG="Toque no código, selecione tudo e copie."}};try{if(navigator.share){navigator.share({title:"Nomes do Elástico FC",text:OUT}).catch(e=>{if(e&&e.name!=="AbortError")f()});return true}}catch(e){}f()}
   if(a==="mc3Z"){guarda({c:{},l:{}});MSG="Pronto: carreira nova volta aos nomes de fábrica. A carreira aberta não muda.";OUT=""}
   if(scr==="cnew"&&["mc3S","mc3In","mc3Z"].includes(a)){setup.cworld=mkWorld(setup.cpais||"BR");carCols({world:setup.cworld,pais:setup.cpais||"BR"});setup.cclub=null;setup.copts=[];setup.cdiv=null}
   render();return true}}
 {const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(car0()&&htab==="car"){const m=h.indexOf('<details class="card fold edC"');if(m>=0)h=h.slice(0,m)+MC343.cartao()+h.slice(m)}}catch(e){logE(e)}return h}}
 if(V.cnew){const _n=V.cnew;V.cnew=function(){let h=_n.apply(this,arguments);try{const i=h.lastIndexOf('<div class="dock">');h=i>=0?h.slice(0,i)+MC343.cartao()+h.slice(i):h+MC343.cartao()}catch(e){logE(e)}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`.mc3 textarea{width:100%;box-sizing:border-box;font-size:16px;margin:4px 0 8px}.mc3L{line-height:1.6;white-space:pre;overflow-x:auto}.mc3 .btn{width:100%;box-sizing:border-box}`;document.head.appendChild(st)}}catch(e){}
})();
