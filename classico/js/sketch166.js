/* sketch 166 (14/dez): vestiário sem escolha pré-marcada. "Não falar nada" vinha aceso em amarelo e parecia a recomendação. */
{const _vc=vestCard;vestCard=function(S,M,kind){let h=_vc.apply(this,arguments);try{const V=kind==="int"?M.vi:M.vp;if(V&&!V.k)h=h.replace(/(data-v="nada") aria-pressed="true"/,'$1 aria-pressed="false"')}catch(e){logE(e)}return h}}
