/* sketch 147 (09/dez): proposta de empréstimo que não dá pra aceitar agora mostra o motivo no próprio cartão
   (Marcel: "tô clicando em aceitar nos 2 empréstimos e não tá deixando"). Antes o aviso saía só no topo da tela, fora da vista.
   E o limite de emprestados sobe de 4 pra 6: com a base crescendo (sketch 141), 4 travava cedo. */
const LOANMAX147=6;
{const _lo=loanOk;loanOk=function(S,p){const r=_lo.apply(this,arguments);try{if(r&&/^Você já tem \d+ jogadores emprestados/.test(r)){const n=(S.car.loans||[]).length;return n>=LOANMAX147?"Você já tem "+n+" jogadores emprestados, o máximo é "+LOANMAX147+".":""}}catch(e){logE(e)}return r}}
{const _lc=lofCardH;lofCardH=function(S){let h=_lc.apply(this,arguments);try{if(!h)return h;const car=S.car;
  h=h.replace(/<button class="chip" data-act="lofA" data-i="(\d+)">Aceitar<\/button>/g,(m,i)=>{const o=(car.lof||[])[+i],p=o&&squad(S).find(x=>x.id===o.id);if(!p)return m;const er=loanOk(S,p);
    return er?`<button class="chip" data-act="lofA" data-i="${i}" disabled style="opacity:.5">Aceitar</button>`+`</div><p class="small" style="margin:6px 0 0;color:#e0702a">${esc(er)}</p><div style="display:none">`:m})}catch(e){logE(e)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){if(a==="lofA"&&S&&S.car){const i=+b.dataset.i,o=(S.car.lof||[])[i],p=o&&squad(S).find(x=>x.id===o.id);const er=p&&loanOk(S,p);if(er){fmsg=er;render();try{typeof toast==="function"&&toast(er)}catch(e){}return true}}return _c.apply(this,arguments)}}
