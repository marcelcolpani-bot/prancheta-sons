/* sketch 149 (14/dez): visual v2, parte 1. Tema escuro em todas as telas (css/v2.css) e Início reorganizado:
   cabeçalho de uma linha, 4 números, o PRÓXIMO JOGO como destaque, até 3 pendências, o auxiliar numa frase.
   Tudo é rearranjo do DOM depois do render: as telas continuam saindo das mesmas funções (e os testes também). */
try{if(typeof document!=="undefined"&&document.documentElement)document.documentElement.setAttribute("data-theme","dark")}catch(e){}
const v2Ic={
 menu:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 sair:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/></svg>'};
function v2El(html){const t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstElementChild}
function v2Inicio(root){if(!S||!S.car||!S.season||htab!=="jogo"||scr!=="hub")return;const car=S.car,T=S.season;if(root.querySelector(".v2Top"))return;
  const q=s=>root.querySelector(s),clubH=q(".clubH"),strip=q(".hdStrip"),evL=q(".evL"),mup=q(".mup"),dock=q(".dock");if(!clubH||!mup)return;
  const st=standing(T),pos=st.findIndex(r=>r.me)+1,wk=evL&&evL.querySelector(".wkP"),rod=evL&&evL.querySelector(".small.muted");
  let moral="",tor="";if(strip){const b=strip.querySelectorAll("b");moral=b[0]?b[0].textContent:"";tor=b[1]?b[1].textContent:""}
  let torN=tor;try{if(typeof fanG==="function")torN=Math.round(fanG(car))}catch(e){}
  const divN=(typeof divNm==="function"?divNm(car.pais,car.div):DIVN[car.div])||"";
  const top=v2El(`<div class="v2Top">${(clubH.querySelector(".ezR")||{}).outerHTML||""}<div class="v2N"><b>${esc(car.me)}</b><small>${esc(divN)} · ano ${car.year}${wk?" · "+esc(wk.textContent):""}</small></div><button class="v2Ic" data-act="exitSave" aria-label="Salvar e sair">${v2Ic.sair}</button></div>`);
  const ez=top.querySelector(".ezR");if(ez)ez.style.setProperty("--ezs","44px");
  const mGood=/alta|ótima|boa|confiante/i.test(moral),mBad=/baixa|ruim|crise|abalad/i.test(moral);
  const stats=v2El(`<div class="v2St"><button data-act="htab" data-v="tab"><b>${pos}º</b><small>na ${esc(divN.replace(/^Série /,"Série "))}</small></button><button data-act="htab" data-v="car"><b class="${car.cash<0?"r":""}">${esc(money(Math.abs(car.cash||0)).replace("R$ ",""))}</b><small>caixa</small></button><button ${car.ol?'data-act="mt260" data-v="mo"':'data-act="htab" data-v="elenco"'}><b class="${mGood?"g":mBad?"r":""}">${esc(moral||"-")}</b><small>moral</small></button><button ${car.ol?'data-act="mt260" data-v="to"':'data-act="htab" data-v="car"'}><b>${esc(String(torN||"-"))}</b><small>torcida</small></button></div>`);
  /* destaque: o próximo jogo */
  const hero=document.createElement("div");hero.className="v2Hero";
  const adv=[...root.querySelectorAll(".card")].find(c=>/O advers/i.test((c.firstElementChild||{}).textContent||"")||c.querySelector(".advG"));
  const ev=seasonEvent(T,S);let oName=null;try{const KO=T.ko&&T.ko[ev.type];oName=KO?koOpp(KO,car.me,ev).n:T.tab[eventOpp(T,ev)].name}catch(e){}
  const oRow=oName&&T.tab.find(r=>r.name===oName),myRow=T.tab.find(r=>r.me);
  const fm=f=>(f||[]).slice(-5).map(v=>`<i class="${v>0?"v":v<0?"d":"e"}">${v>0?"V":v<0?"D":"E"}</i>`).join("");
  let plan="";try{const h=oRow&&oRow.team&&oRow.team.hist;if(h){const k=Object.keys(h).sort((a,b)=>h[b]-h[a])[0];if(k&&PLANS[k])plan=PLANS[k][0]}}catch(e){}
  const info=[];if(myRow&&(myRow.fm||[]).length)info.push(`Você ${fm(myRow.fm)}`);if(oRow&&(oRow.fm||[]).length)info.push(`Eles ${fm(oRow.fm)}`);if(plan)info.push(`plano deles: <b>${esc(plan.toLowerCase())}</b>`);
  hero.appendChild(mup);
  const hi=v2El(`<div class="v2HI">${info.length?`<div class="v2Form">${info.join(" · ")}</div>`:""}</div>`);
  const wkC=q(".card.wkC");if(wkC){const sk=wkC.querySelector('[data-act="wkSkip"]');const t=wkC.querySelector(".wkT b"),tn=wkC.querySelector(".wkT small");if(t)hi.insertBefore(v2El(`<p class="small muted" style="margin:0">${esc(tn?tn.textContent:"Pré-temporada")} · ${esc(t.textContent.toLowerCase())}. A janela anda a cada semana.</p>`),hi.firstChild);if(sk){sk.className="btn alt";sk.style.flex="";hi.appendChild(sk)}wkC.remove()}
  if(adv){const d=document.createElement("details");d.innerHTML="<summary>Ver o adversário</summary>";d.appendChild(adv);hi.appendChild(d)}
  hero.appendChild(hi);
  /* pendências: no máximo 3 visíveis */
  const sec=q("section.nvSec:not(.wkS)"),wks=q("section.nvSec.wkS");if(sec){const L=[...sec.querySelectorAll(".nvNd")];if(L.length>3){L.slice(3).forEach(b=>b.classList.add("v2Hide"));const m=v2El(`<button class="v2More" type="button">Ver mais ${L.length-3}</button>`);m.addEventListener("click",()=>{L.forEach(b=>b.classList.remove("v2Hide"));m.remove()});sec.appendChild(m)}
    const h=sec.querySelector(".nvH");if(h)h.textContent="Precisa de você · "+L.length}
  /* auxiliar numa linha (o detalhe continua no botão) */
  const ax=q(".card.axC");let axL=null;if(ax){const sp=ax.querySelector(".tsp"),nm=ax.querySelector(".axH b"),go=ax.querySelector('[data-act="axGo"]');
    let tip="";try{tip=typeof v2AxTip==="function"?v2AxTip(S,oRow,plan):""}catch(e){}
    axL=v2El(`<div class="v2Ax">${sp?sp.outerHTML:""}<p><b>${esc(nm?nm.textContent:"Auxiliar")}:</b> ${esc(tip||"quer ajuda pra montar o time?")}</p></div>`);if(go){go.textContent="Ver";axL.appendChild(go)}
    const dl=ax.querySelector("details.axD");if(dl){dl.classList.add("card");dl.style.marginTop="10px"}
    ax.classList.add("v2Hide");if(dl)ax.parentNode.insertBefore(dl,ax.nextSibling)}
  /* dicas e lições viram linhas curtas */
  root.querySelectorAll(".card.tut.tu2T,.card.tuP").forEach(c=>c.classList.add("v2TipC"));
  /* resumo da semana (lesões, tabela...) vira uma linha que abre */
  let wkD=null;if(wks){wkD=document.createElement("details");wkD.className="card v2Wk";const n=wks.querySelectorAll(".nvNd").length;wkD.innerHTML=`<summary><b>Resumo da semana</b><span class="muted small">${n} ${n===1?"novidade":"novidades"}</span></summary>`;const hh=wks.querySelector(".nvH");if(hh)hh.remove();wks.classList.remove("nvSec");wkD.appendChild(wks)}
  const drw=q(".drwO");if(drw){const L=drw.querySelector(".drwL");if(L){const d=document.createElement("details");d.className="v2DrL";d.innerHTML="<summary>Ver todos os confrontos</summary>";L.parentNode.insertBefore(d,L);d.appendChild(L)}}
  const fx=q(".card.fxC");if(fx){const h3=fx.querySelector("h3");const d=document.createElement("details");d.className="card v2Wk";d.innerHTML=`<summary><b>${esc(h3?h3.textContent:"Caixa da última rodada")}</b></summary>`;if(h3)h3.remove();fx.classList.remove("card");fx.parentNode.insertBefore(d,fx);d.appendChild(fx)}
  /* montagem */
  const first=clubH;first.parentNode.insertBefore(top,first);top.after(stats);
  let anchor=stats;anchor.after(hero);anchor=hero;
  if(sec){anchor.after(sec);anchor=sec}
  if(drw){anchor.after(drw);anchor=drw}
  if(wkD){anchor.after(wkD);anchor=wkD}
  if(axL){anchor.after(axL);anchor=axL}
  [clubH,strip,evL].forEach(e=>e&&e.remove());
}
/* frase do auxiliar pro jogo da semana: o encaixe do plano contra o plano deles */
function v2AxTip(S,oRow,plan){if(!plan)return "";const map={"Pressão alta":"eles pressionam lá em cima. Contra-ataque costuma render.","Retranca e contra-ataque":"eles fecham atrás e saem rápido. Posse de bola paciente funciona.","Posse de bola":"eles tocam a bola. Pressão alta atrapalha a saída deles.","Bola na área":"eles cruzam muito. Retranca com zaga alta segura.","Equilibrado":"time sem plano fixo. Escolha pelo seu ponto forte."};return map[plan]||""}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"){const root=document.getElementById("app");if(root&&root.classList&&root.querySelector)v2Inicio(root)}}catch(e){logE(e)}return r}}
