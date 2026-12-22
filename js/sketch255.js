/* sketch 255 (21/dez, Marcel): o conselho do auxiliar durante o jogo olha o placar.
   Antes ele só olhava o encaixe dos planos: perdendo pra um time na pressão, mandava "retranca e contra-ataque".
   Agora: perdendo, ele nunca manda se fechar; ganhando, nunca manda subir a pressão. Em volta de copa vale o agregado.
   A tabela de encaixes do jogo (COUNTER) não muda, só o conselho. No 1º jogo da Taça o rival segue o roteiro do tutorial. */
var M255={};
(function(){
 if(typeof COUNTER==="undefined")return;
 function dif(X,Mx){let d=Mx.gf-Mx.ga;try{if(Mx.leg===2&&Mx.l1&&Mx.l1.gf!=null)d+=Mx.l1.gf-Mx.l1.ga}catch(e){}return d}
 /* encaixes contra o plano deles que fazem sentido com este placar */
 function lista(k,d){const L=(COUNTER[k]||[]).filter(x=>!(d<0&&x==="retranca")&&!(d>0&&x==="pressao"));return L.length?L:COUNTER[k]}
 M255.lista=lista;
 const wrap=f=>function(){let k=null,old=null;try{const O=typeof M!=="undefined"&&M&&!M.done&&M.tick>0?M.opp:null;if(O&&COUNTER[O.plan]){const L=lista(O.plan,dif(S,M));if(L!==COUNTER[O.plan]&&L.length!==COUNTER[O.plan].length){k=O.plan;old=COUNTER[k];COUNTER[k]=L}}}catch(e){}
  try{return f.apply(this,arguments)}finally{if(k)COUNTER[k]=old}};
 if(typeof planTip==="function"){const w=wrap(planTip);planTip=function(){const t=w.apply(this,arguments);try{if(M&&M.tick>0&&!M.done&&dif(S,M)>0&&COUNTER[M.opp.plan]&&COUNTER[M.opp.plan].every(x=>x==="pressao"))return t+" Mas vocês estão na frente: subir a pressão agora é risco à toa."}catch(e){}return t}}
 if(typeof sugPlans==="function"){const w=wrap(sugPlans);sugPlans=function(X,Mx){const L=w.apply(this,arguments);try{return Mx&&Mx.tick>0&&dif(X,Mx)>0?L.filter(x=>x!=="pressao"):L}catch(e){return L}}}
 if(typeof v2Dec==="function"){const w=wrap(v2Dec),v0=v2Dec;v2Dec=function(){let h="";
   /* na frente e o único encaixe seria subir a pressão: manter o plano e, se for o caso, só trocar o cansado */
   try{const O=M&&M.opp,k=O&&O.plan,L=k&&COUNTER[k],mine=S&&S.ins?planOf(S.ins,S,true):null;if(L&&M.tick>0&&!M.done&&dif(S,M)>0&&!L.some(x=>x!=="pressao")&&mine&&mine!=="pressao"){COUNTER[k]=[mine];try{h=v0.apply(this,arguments)}finally{COUNTER[k]=L}return h.replace(/Seu plano encaixa contra [^<]*? deles\. Eu manteria\./,"Vocês estão na frente: não precisa se expor. Eu manteria o plano.").replace("O plano está certo. ","Vocês estão na frente, o plano fica. ")}}catch(e){logE(e)}
   h=w.apply(this,arguments);try{
   /* perdendo e fechado sem ser o encaixe: diz o porquê */
   if(h&&M&&M.tick>0&&dif(S,M)<0&&planOf(S.ins,S,true)==="retranca")h=h.replace('<p class="v2DecT">','<p class="v2DecT">Perdendo, não adianta se fechar. ')}catch(e){logE(e)}return h}}
 if(typeof oppAI==="function"){const _ai=oppAI;oppAI=function(X,Mx){if(Mx&&Mx.tu2===1&&typeof TC!=="undefined"&&TC)return;return _ai.apply(this,arguments)}}
})();
