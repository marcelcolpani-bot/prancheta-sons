/* 23/dez (decisão do Marcel): no online ninguém perde o clube que fundou por dívida.
   Caixa no vermelho trava contratação (compra, livre e empréstimo) até voltar ao azul. Vender, renovar e subir garoto da base continuam.
   A regra de quebrar com dois fins de ano no vermelho segue só na Carreira (carPayEnd, em carreira.js). */
(function(){if(typeof V==="undefined"||typeof ngFecha!=="function")return;
 const OL=X=>{try{return typeof isOL==="function"&&!!X&&isOL(X)}catch(e){return false}},neg=X=>OL(X)&&(X.car.cash||0)<0;
 const MSG="Caixa no vermelho: sem contratação até voltar ao azul. Vender jogador na janela ou enxugar a folha resolve.";
 for(const f of["ngStart","ngFecha","lnStart","carBuy"]){try{const _f=eval(f);if(typeof _f!=="function")continue;const w=function(X){return neg(X)?MSG:_f.apply(this,arguments)};if(f==="ngStart")ngStart=w;else if(f==="ngFecha")ngFecha=w;else if(f==="lnStart")lnStart=w;else carBuy=w}catch(e){}}
 /* quem já tinha perdido o clube por dívida no online recebe ele de volta */
 function devolve(X){if(!OL(X))return false;const c=X.car;if(c.own||!(c.hist||[]).some(h=>h.broke&&h.club===c.me))return false;c.own={n:c.me,y:c.year,paid:0,warn:0,fund:1};if(c.end&&c.end.broke){c.end.broke=false;c.end.own=null;c.end.offers=[];c.end.sale=[];c.end.ow=true}return true}
 if(typeof olCatchUp==="function"){const _o=olCatchUp;olCatchUp=function(X){try{if(devolve(X)&&typeof save==="function"&&X===S)save()}catch(e){logE(e)}return _o.apply(this,arguments)}}
 const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(OL(S)){
  if(htab==="car")h=h.replace("O clube é seu: não tem presidente nem demissão.","O clube é seu: não tem presidente nem demissão, e dívida não tira ele de você. Caixa no vermelho só trava contratação até voltar ao azul.");
  if(htab==="merc"&&neg(S)&&!h.includes("olVerm")){const c=`<div class="card main l olVerm"><h3>Contratação travada</h3><p class="small" style="margin:0">O caixa está ${money(-S.car.cash)} no vermelho. Você volta a contratar quando ele chegar no azul. Dá pra vender jogador na janela ou enxugar a folha.</p></div>`,i=h.indexOf('<div class="card');h=i<0?h+c:h.slice(0,i)+c+h.slice(i)}}}catch(e){logE(e)}return h};
})();
