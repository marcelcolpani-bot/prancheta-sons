/* sketch 251 (21/dez, Marcel): 16 símbolos novos de escudo (img/esc/simbolos3.webp + camada de luz simbolos3L.webp).
   Linha 8 do editor: bola clássica, bola moderna, coroa, brasão com cruz, escudo com faixa, triângulo, três picos,
   losango duplo, divisas, faixas diagonais, linhas, anel, cruz, estrela dupla, raio, listras.
   Grátis: bola clássica, bola moderna, coroa e triângulo (pedido do Marcel). O resto na loja. */
(function(){
 if(typeof escDraw!=="function")return;
 const ROW=8,FREE=new Set(["8-1","8-2","8-3","8-6"]);
 const NM=["Bola clássica","Bola moderna","Coroa","Brasão com cruz","Escudo com faixa","Triângulo","Três picos","Losango duplo","Divisas","Faixas diagonais","Linhas","Anel","Cruz","Estrela dupla","Raio","Listras"];
 const _ed=escDraw;escDraw=function(f,pt,sy,si){if(+sy!==ROW)return _ed.apply(this,arguments);const a=[].slice.call(arguments);a[2]=3;
  return _ed.apply(this,a).replace(/simbolos2(L?)\.webp/g,"simbolos3$1.webp").replace(/1600% 500%/g,"1600% 100%")};
 /* na loja: os 12 pagos; os 4 grátis entram como itens já seus (ljOwn é fixo, então eles vão pra lista do que é seu) */
 try{if(typeof addIt==="function"){addIt("escs",NM.map((n,i)=>["escs-8-"+(i+1),n,i===3||i===12?1:0,0]));
   const L=ljLoad();let ch=false;FREE.forEach(q=>{const id="escs-"+q;if(!L.own.includes(id)){L.own.push(id);ch=true}});if(ch)ljSave()}}catch(e){logE(e)}
 const qs=all=>Array.from({length:16},(_,j)=>ROW+"-"+(j+1)).filter(q=>all||FREE.has(q));
 /* editor do clube: linha 8 depois da 7 */
 if(typeof custCardH==="function"){const _c=custCardH;custCardH=function(car){let h=_c.apply(this,arguments);try{if(h.indexOf('data-v="7-16"')<0||h.indexOf('data-v="8-1"')>=0)return h;const z=czCur(car);
   const add=qs(true).map(q=>{const lk=!ljOwn("escs-"+q);return `<button class="czB${z.sy===q?" on":""}${lk?" lk":""}" data-act="czSet" data-k="sy" data-v="${q}" aria-label="símbolo">${escTile(z,"sy",q)}</button>`}).join("");
   const i=h.indexOf('data-v="7-16"'),e=h.indexOf("</button>",i)+9;h=h.slice(0,e)+add+h.slice(e)}catch(e){logE(e)}return h}}
 /* fundação do clube online: os 4 grátis junto dos outros grátis */
 if(typeof V!=="undefined"&&V.olnew){const _n=V.olnew;V.olnew=function(){let h=_n.apply(this,arguments);try{if(h.indexOf('data-k="sy" data-v="2-16"')<0||h.indexOf('data-v="8-1"')>=0)return h;const z=olZ();
   const add=qs(false).map(q=>`<button class="czB${z.sy===q?" on":""}" data-act="olSet" data-k="sy" data-v="${q}" aria-label="símbolo">${escTile(z,"sy",q)}</button>`).join("");
   /* bola, coroa e triângulo vêm primeiro: antes ficavam escondidos no "Ver todos os símbolos" */
   const i=h.indexOf('data-act="olSet" data-k="sy"'),e=h.lastIndexOf("<button",i);h=h.slice(0,e)+add+h.slice(e)}catch(e){logE(e)}return h}}
})();
