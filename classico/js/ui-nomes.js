/* sketch 73: tela do editor de nomes (lógica no js/ficticio.js). */
let nme={tab:"copa",c:null,y:null,msg:"",out:""};
function nmRows(k,isLeg){const L=isLeg?LEGF[k]:ROSTF[k],O=isLeg?FICORIG.leg[k]:FICORIG.rost[k];if(!L)return "";
  return L.map((x,i)=>{const id="nmI"+(isLeg?"l":"r")+i;return `<div class="nmR"><small>${esc((isLeg?x[1]:x[1].join("/")))}${isLeg?" · craque":""}</small><input id="${id}" class="dlIn" maxlength="28" value="${esc(x[0])}" placeholder="${esc(O[i])}"><button class="chip" data-act="nmP" data-k="${esc(k)}" data-o="${esc(O[i])}" data-id="${id}">Salvar</button>${x[0]!==O[i]?`<button class="chip" data-act="nmP" data-k="${esc(k)}" data-o="${esc(O[i])}" data-v="${esc(O[i])}">Voltar ao inventado</button>`:""}</div>`}).join("")}
V.nomes=function(){const T=nme.tab==="copa"?TEAMS:CLUBS.map(t=>[FICCL.find(f=>clubCur(f)===t[0])||t[0],t[1],t[2],t[3]]),groups=[...new Set(T.map(t=>t[0]))].sort(),ch=(a,v,lb,on,ex)=>`<button class="chip" data-act="${a}" data-v="${esc(v)}" aria-pressed="${!!on}"${ex||""}>${esc(lb)}</button>`;
  let h=`<div class="top"><h2>Editor de nomes</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>${nme.msg?`<p class="small planst fb">${esc(nme.msg)}</p>`:""}
 <div class="card"><p class="small" style="margin:0">O jogo vem com jogadores, clubes e craques <b>inventados</b>. Aqui você troca qualquer nome da Copa e da Temporada. As trocas ficam só neste aparelho e valem nos próximos sorteios. O jogo não traz nem distribui lista de nomes reais.</p><p class="small muted" style="margin:6px 0 0">${pl(nmCount(),"troca feita","trocas feitas")}.</p></div>
 <div class="grid2">${ch("nmTab","copa","Copa: seleções",nme.tab==="copa")}${ch("nmTab","temp","Temporada: clubes",nme.tab==="temp")}</div>
 <div class="card"><h3>${nme.tab==="copa"?"Seleção":"Clube"}</h3><div class="nmG">${groups.map(g=>ch("nmC",g,nme.tab==="copa"?g:clubCur(g),nme.c===g)).join("")}</div></div>`;
  if(nme.c){const ys=T.filter(t=>t[0]===nme.c).map(t=>t[1]).sort((a,b)=>a-b);
    if(nme.tab==="temp")h+=`<div class="card"><h3>Nome do clube</h3><input id="nmCl" class="dlIn" maxlength="28" value="${esc(clubCur(nme.c))}" placeholder="${esc(nme.c)}"><div class="row"><button class="chip" data-act="nmCl">Salvar o nome</button>${clubCur(nme.c)!==nme.c?`<button class="chip" data-act="nmCl" data-v="${esc(nme.c)}">Voltar ao inventado</button>`:""}</div></div>`;
    h+=`<div class="card"><h3>${nme.tab==="copa"?"Copa":"Temporada"}</h3><div class="nmG">${ys.map(y=>ch("nmY",y,y,nme.y===y)).join("")}</div></div>`;
    if(nme.y){const key=nme.c+" "+nme.y;h+=`<div class="card"><h3>${esc((nme.tab==="copa"?nme.c:clubCur(nme.c))+" "+nme.y)}</h3>${LEGF[key]&&LEGF[key].length?`<div class="lb">Craques</div>${nmRows(key,true)}`:""}<div class="lb" style="margin-top:8px">Elenco</div>${nmRows(key,false)||`<p class="small muted">Esse elenco é sorteado na hora, sem lista fixa.</p>`}</div>`}}
  h+=`<div class="card"><h3>Guardar e levar a lista</h3><p class="small muted" style="margin:-4px 0 8px">Gera um código só com as suas trocas, pra guardar ou passar pra outro aparelho seu.</p><button class="btn alt" data-act="nmOut">Gerar o código das trocas</button>${nme.out?dlBox("nmOutB",nme.out,true)+`<button class="chip" data-act="dlCopy" data-v="nmOutB">Copiar</button>`:""}
  <div class="lb" style="margin-top:12px">Carregar um código</div>${dlBox("nmIn","",false)}<button class="btn alt" data-act="nmIn">Carregar as trocas</button>
  <button class="chip" data-act="nmReset" style="margin-top:12px">Desfazer todas as trocas</button></div>`;
  return h};
function nmAct(a,v,b){
  if(a==="nmOpen"){nme.msg="";nme.out="";go("nomes");return true}
  if(a==="nmTab"){nme.tab=v;nme.c=null;nme.y=null;render();return true}
  if(a==="nmC"){nme.c=v;nme.y=null;render();return true}
  if(a==="nmY"){nme.y=+v;render();return true}
  if(a==="nmP"){const d=b.dataset,val=d.v!=null?d.v:(document.getElementById(d.id)||{}).value;nmSetP(d.k,d.o,val);nme.msg=nmClean(val)&&nmClean(val)!==d.o?"Salvo: "+nmClean(val)+".":"Voltou ao nome inventado.";render();return true}
  if(a==="nmCl"){const val=dlVal(b,"nmCl"),e=nmSetC(nme.c,val);nme.msg=e||(clubCur(nme.c)===nme.c?"Clube com o nome inventado.":"Clube agora se chama "+clubCur(nme.c)+".");render();return true}
  if(a==="nmOut"){nme.out=nmExport();nme.msg="Código gerado.";render();return true}
  if(a==="nmIn"){const r=nmImport(dlVal(b,"nmIn"));nme.msg=r.err||pl(r.n,"troca carregada","trocas carregadas")+".";render();return true}
  if(a==="nmReset"){nmReset();nme.msg="Todas as trocas desfeitas. Tudo voltou ao inventado.";render();return true}
  return false}
{const _ca=clubAct;clubAct=function(a,v,b){if(nmAct(a,v,b))return true;return _ca(a,v,b)}}
{const _o=onlineH;onlineH=function(){return _o()+`<button class="chip" data-act="nmOpen" style="margin:4px 0 12px">Editor de nomes${nmCount()?" ("+nmCount()+")":""}</button>`}}
if(scr==="home")render();
