/* sketch 213: negociação. Veto ou falta de dinheiro não gastam tentativa com o jogador (aparecia "Oferta 6 de 2"). */
var M213={};
{const _o=ngOfertaJog;ngOfertaJog=function(S){const t0=NG?NG.tj:0,h0=NG&&NG.hist?NG.hist.length:0;const r=_o.apply(this,arguments);
  try{if(NG&&NG.stage!=="fim"&&NG.tj>t0&&NG.msg&&/vetou|sem reforço|Falta dinheiro|não está mais disponível|teto/.test(NG.msg)){NG.tj=t0;if(NG.hist&&NG.hist.length>h0)NG.hist.length=h0}
   if(NG&&NG.tj>1&&NG.stage!=="fim")NG.tj=1}catch(e){logE(e)}return r}}
M213.ok=1;
