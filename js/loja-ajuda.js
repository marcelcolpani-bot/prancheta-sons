/* 24/dez (do relatório do Silvinho, só o que ajuda de verdade):
   1. Faltou moeda: o botão apagado vira "Faltam X moedas" e leva aos pacotes, com aviso do item e volta pra ele.
   2. Patrocínio: o que a trilha paga já entrega hoje aparece no topo, não só embaixo dos 30 níveis.
   3. Pacote Inicial sobe nos Destaques depois da primeira vitória. Sem janela automática. Preço, prêmio e regra não mudam. */
(function(){if(typeof V==="undefined"||!V.loja||!V.ljVer||!V.passe||typeof LJOK==="undefined")return;
 const junta=a=>[a.it?pl(a.it,"item","itens"):"",a.mo?a.mo+" moedas":""].filter(Boolean).join(" e ");
 {const _v=V.ljVer;V.ljVer=function(){let h=_v.apply(this,arguments);try{const L=ljLoad();
   h=h.replace(/<button class="btn" data-act="ljBuyV?" data-v="([^"]+)" disabled>Comprar por (\d+) moedas<\/button>/,(m,id,p)=>L.mo<+p?`<button class="btn" data-act="ljFalta" data-v="${id}" data-p="${p}">Faltam ${p-L.mo} moedas · ver pacotes</button><p class="small muted" style="margin:8px 0 0">Custa ${p}. Você tem ${L.mo}. Também dá pra juntar jogando e no pacote do dia.</p>`:m)}catch(e){logE(e)}return h}}
 const avisoH=L=>{const f=lj.falta,it=f&&ljItem(f.id);if(!it||ljOwn(f.id)||L.mo>=f.p){lj.falta=null;if(it&&!ljOwn(f.id))return `<div class="card main lfA"><p style="margin:0 0 8px"><b>Já dá pra levar ${esc(it.n)}.</b></p><button class="btn" data-act="ljVer" data-v="${it.id}">Voltar ao item</button></div>`;return ""}
  const d=f.p-L.mo,pk=LJPK.map(x=>x[0]).sort((a,b)=>a-b).find(n=>n>=d);
  return `<div class="card main lfA"><p style="margin:0 0 8px"><b>Faltam ${d} moedas pra ${esc(it.n)}.</b>${pk?` O menor pacote que cobre é o de ${pk}.`:""}</p><button class="chip" data-act="ljVer" data-v="${it.id}">Voltar ao item</button></div>`};
 const venceu=L=>!!L.vit||!!(L.ads&&L.ads.m>=5);
 {const _l=V.loja;V.loja=function(){let h=_l.apply(this,arguments);try{const L=ljLoad(),s=lj.sec||"dest";
   if(s==="mo"&&lj.falta)h=h.replace('<div class="ls173 s-mo">',m=>m+avisoH(L));
   if(s==="dest"&&!L.pini&&venceu(L)){const m=h.match(/<div class="card piC">[\s\S]*?<\/button><\/div>/),k='<div class="lsSec"><b>Grátis</b>';if(m&&h.includes(k)&&h.indexOf(k)<m.index)h=h.replace(m[0],"").replace(k,()=>m[0]+k)}}catch(e){logE(e)}return h}}
 {const _p=V.passe;V.passe=function(){let h=_p.apply(this,arguments);try{if(!psSt().prem){const a=LJOK.agora(),t=junta(a);if(t)h=h.replace('<div class="ps4Lg">',m=>`<button class="lsRow psJa" data-act="psVer"><span><b>Leve ${t} agora</b><small>Trilha paga, pelo seu nível ${a.nv}</small></span><em>›</em></button>`+m)}}catch(e){logE(e)}return h}}
 {const _m=ljMatch;ljMatch=function(S,M){const r=_m.apply(this,arguments);try{if(M.win===true||M.gf>M.ga){const L=ljLoad();if(!L.vit){L.vit=1;ljSave()}}}catch(e){logE(e)}return r}}
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="ljFalta"){const it=ljItem(v);if(!it)return true;let p=it.p;try{const w=vtOf();if(w&&w.id===v)p=vtPreco(it)}catch(e){}if(b&&b.dataset&&+b.dataset.p)p=+b.dataset.p;lj.falta={id:v,p};lj.sec="mo";go("loja");try{scrollTo(0,0)}catch(e){}return true}
  if(a==="ljSec"&&v!=="mo")lj.falta=null;
  if(a==="psVer"){try{document.querySelector(".ps4Sell").scrollIntoView({block:"start",behavior:document.documentElement.dataset.rm==="1"?"auto":"smooth"})}catch(e){}return true}
  return _ca.apply(this,arguments)};
 if(document.head&&document.createElement){const s=document.createElement("style");s.textContent=".psJa{width:100%;margin:0 0 12px;border-color:#2EE6C4!important}.psJa b{color:#7FF5DE}.lfA{border-color:#2EE6C4}";document.head.appendChild(s)}
})();
