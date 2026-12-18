/* sketch 168 (14/dez): ao abrir o jogo, o resumo do dia (Marcel: "toda vez que abre o jogo deveria aparecer o passe da
   temporada, umas notificações, igual todo jogo"), e o passe mostra onde fica cada prêmio ("mostrar melhor onde ficam as
   coisas que você pega no passe").
   - Abertura: uma vez por sessão, na tela inicial. Passe (nível, barra, prêmios pra pegar), pacote grátis, desafio do dia
     e a carreira. Cada linha leva direto pro lugar. Não aparece pra quem nunca jogou (o tutorial vem antes).
   - Passe: cada prêmio diz o que é; "Pegar tudo"; depois de pegar, o aviso diz onde está e tem "Usar agora". */
let ab168=null;
function psPend168(){try{const P=psSt(),nv=psNivel();let n=0;for(let i=0;i<nv;i++){if(!P.f.includes(i))n++;if(P.prem&&!P.p.includes(i))n++}return n}catch(e){return 0}}
function ab168Played(){try{if(loadSave&&(loadSave("carr")||loadSave("temp")))return true;const P=psSt();if(P&&P.xp>0)return true;const L=ljLoad();return !!(L&&L.dia&&Object.keys(L.dia).length)}catch(e){return false}}
function ab168Rows(){const R=[];try{if(ljPackOk())R.push(["ljOpen","","Pacote grátis de hoje","Moedas ou um item que você ainda não tem","Abrir"])}catch(e){}
  try{const d=ljDay();if(!diaOf(d))R.push(["diaOpen","","Desafio diário novo","A mesma partida pra todo mundo. Vale ranking","Jogar"])}catch(e){}
  try{const s=loadSave("carr"),c=s&&s.S&&s.S.car;if(c)R.push(["resumeSave","carr","Sua carreira",`${c.me} · ano ${c.year||1}`,"Continuar"])}catch(e){}
  return R}
function ab168H(){let P,nv=0,fim=0,xp=0;try{P=psSt();nv=psNivel();fim=psFim();xp=P.xp%PSXP}catch(e){return ""}const pend=psPend168(),R=ab168Rows();
  const art=typeof ART15!=="undefined"&&ART15.has("passe")?`<span class="abArt" style="background-image:url(${A15("passe")})"></span>`:"";
  return `<div class="abO" id="abO"><div class="abS" role="dialog" aria-label="Resumo do dia"><div class="abH"><b>Bom te ver de novo</b><button class="abX" type="button" aria-label="Fechar">×</button></div>
  <button class="abP" data-act="psOpen">${art}<span class="abPT"><small>Patrocínio da temporada · ${pl(fim,"dia","dias")} pra acabar</small><b>Nível ${nv} de ${PSN}</b><span class="prog"><i style="width:${nv>=PSN?100:xp/PSXP*100}%"></i></span>${pend?`<span class="abPd">${pl(pend,"prêmio","prêmios")} pra pegar</span>`:`<span class="abPs">Jogue pra subir: 10 por partida, +10 na vitória</span>`}</span></button>
  ${R.map(r=>`<button class="abR" data-act="${r[0]}"${r[1]?` data-v="${r[1]}"`:""}><span><b>${esc(r[2])}</b><small>${esc(r[3])}</small></span><em>${r[4]}</em></button>`).join("")}
  <button class="btn alt abF" type="button">Fechar</button></div></div>`}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined"||!$||!$.querySelector||!$.classList)return r;
  if(ab168===null&&scr==="home"){let seen=false;try{seen=sessionStorage.getItem("prancheta-abre")==="1"}catch(e){}ab168=!seen&&ab168Played();try{sessionStorage.setItem("prancheta-abre","1")}catch(e){}}
  if(ab168&&scr==="home"&&!$.querySelector("#abO")&&!document.querySelector("#cmO")){$.insertAdjacentHTML("beforeend",ab168H());const o=$.querySelector("#abO");if(o){o.addEventListener("click",e=>{if(e.target===o||e.target.closest(".abX,.abF,[data-act]"))ab168=false;if(e.target===o||e.target.closest(".abX,.abF")){o.remove()}})}}
  else if(scr!=="home"){ab168=ab168&&scr==="home"}}catch(e){logE(e)}return r}}
/* ---- passe: o que é, onde fica, pegar tudo ---- */
function psWh168(R){if(!R)return "";if(R.mo)return "moedas";const it=ljItem(R.it);if(!it)return "";return ({kit:"camisa",mold:"moldura",esc:"escudo",com:"festa do gol",som:"som",bola:"bola",mos:"mosaico",tec:"roupa do técnico",nar:"narração"})[it.k]||(LJK[it.k]||"").toLowerCase()}
{const _p=psR;psR=function(R){const h=_p.apply(this,arguments);const w=psWh168(R);return h&&w?`<span class="psIt">${h}<small class="psWh">${esc(w)}</small></span>`:h}}
function psWhere168(id){const it=ljItem(id);if(!it)return "";return it.k==="kit"?"no Vestiário e em Loja › Camisas › Tenho":`em Loja › ${LJK[it.k]} › Tenho`}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="psPega"&&v){const tr=v[0],i=+v.slice(1),R=(tr==="p"?PSPREM:PSFREE)[i];const er=psPega(tr,i);if(er){lj.msg=er;lj.ps168=null}else if(R&&R.mo){lj.msg=`+${R.mo} moedas no seu saldo (agora ${ljLoad().mo||0}).`;lj.ps168=null}else if(R&&R.it){const it=ljItem(R.it);lj.msg=`${it?it.n:"Prêmio"} é seu. Fica ${psWhere168(R.it)}.`;lj.ps168=R.it}render();return true}
  if(a==="psTudo"){const P=psSt(),nv=psNivel();let mo=0,its=[];for(let i=0;i<nv;i++){[["f",PSFREE],["p",PSPREM]].forEach(([tr,A])=>{if(tr==="p"&&!P.prem)return;if(P[tr].includes(i))return;if(!psPega(tr,i)){const R=A[i];if(R.mo)mo+=R.mo;if(R.it)its.push(R.it)}})}
    lj.msg=`Pegou ${[mo?mo+" moedas":"",its.length?pl(its.length,"item","itens"):""].filter(Boolean).join(" e ")}. Moedas vão pro saldo; camisas pro Vestiário; o resto fica na Loja, na aba de cada um, em Tenho.`;lj.ps168=its.length===1?its[0]:null;render();return true}
  return _ca.apply(this,arguments)}}
{const _vp=V.passe;V.passe=function(){let h=_vp.apply(this,arguments);try{const n=psPend168();
  const where=`<details class="card psWhere"><summary><b>Onde ficam os prêmios</b></summary><div class="kv small"><b>Moedas:</b> no saldo, no topo da Loja.</div><div class="kv small"><b>Camisas:</b> no Vestiário e em Loja › Camisas › Tenho.</div><div class="kv small"><b>Escudo, bola, mosaico, festa do gol, moldura, roupa do técnico:</b> na Loja, na aba de cada um, filtro Tenho. Toque no item e em Usar.</div></details>`;
  const go=lj.ps168&&ljItem(lj.ps168)?`<div class="row" style="margin:-4px 0 10px;gap:8px"><button class="btn" data-act="ljVer" data-v="${esc(lj.ps168)}">Usar agora</button>${ljItem(lj.ps168).k==="kit"?`<button class="btn alt" data-act="vestOpen">Ver no Vestiário</button>`:""}</div>`:"";
  const all=n>1?`<button class="btn" data-act="psTudo" style="margin:0 0 10px">Pegar tudo (${n})</button>`:"";
  const k=h.indexOf('<div class="card"><div class="psH">');if(k>=0)h=h.slice(0,k)+go+all+where+h.slice(k);else h+=go+all+where}catch(e){logE(e)}return h}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '.abO{position:fixed;inset:0;background:rgba(6,8,10,.72);z-index:80;display:flex;align-items:flex-end;justify-content:center;animation:abIn .2s ease-out}'+
 '@keyframes abIn{from{opacity:0}to{opacity:1}}.abS{width:100%;max-width:520px;background:#11161D;border:1px solid #2C3845;border-radius:22px 22px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));max-height:88vh;overflow:auto;animation:abUp .25s ease-out}'+
 '@keyframes abUp{from{transform:translateY(30px)}to{transform:none}}.abH{display:flex;align-items:center;justify-content:space-between;margin:0 0 12px}.abH b{font-size:1.3rem;font-stretch:75%;font-weight:900}'+
 '.abX{background:#1E242C;border:0;color:#E9EEF3;width:36px;height:36px;border-radius:50%;font-size:1.3rem;line-height:1}'+
 '.abP{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#181E26;border:1px solid #3A5A45;border-radius:16px;padding:10px;color:#E9EEF3;font:inherit;margin:0 0 10px}'+
 '.abArt{flex:0 0 92px;height:70px;border-radius:10px;background-size:cover;background-position:center}.abPT{flex:1;display:flex;flex-direction:column;gap:4px}.abPT small{color:#8E9AA7;font-size:.75rem}.abPT b{font-size:1.15rem}'+
 '.abPT .prog{display:block;height:6px;background:#232D39;border-radius:9px;overflow:hidden}.abPT .prog i{display:block;height:100%;background:#2EE6C4}'+
 '.abPd{align-self:flex-start;background:#2EE6C4;color:#181E26;font-weight:800;font-size:.78rem;border-radius:99px;padding:3px 9px}.abPs{color:#8E9AA7;font-size:.78rem}'+
 '.abR{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;background:#141B24;border:1px solid #232D39;border-radius:14px;padding:12px;margin:0 0 8px;color:#E9EEF3;font:inherit;min-height:56px}'+
 '.abR span{display:flex;flex-direction:column;gap:2px}.abR small{color:#8E9AA7;font-size:.8rem}.abR em{font-style:normal;font-weight:800;color:#2EE6C4;font-size:.9rem;white-space:nowrap}.abF{width:100%;margin-top:4px}'+
 '.psIt{display:inline-flex;flex-direction:column;align-items:center;gap:2px}.psWh{font-size:.66rem;color:#8E9AA7;line-height:1}.psWhere summary{cursor:pointer;min-height:36px;display:flex;align-items:center}';
 document.head.appendChild(st)}}catch(e){}
try{if(typeof window!=="undefined"&&window.setTimeout&&typeof document!=="undefined"&&document.getElementById)setTimeout(()=>{try{if(scr==="home")render()}catch(e){}},60)}catch(e){}
