/* sketch 113 (06/dez): Início mais limpo (pedido do Marcel).
   - Caixa no topo com fundo escuro e dourado forte (estava apagado em cima do campo).
   - Tira o aviso "Fora do próximo jogo" repetido: o "Precisa de você" já mostra os desfalques.
   - "O que o vestiário achou" em uma linha só, com os nomes juntos. */
try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=
 ".clubH.hd .cM{background:rgba(11,14,18,.78);padding:6px 12px 7px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.35)}"+
 ".clubH.hd .cM small{color:#E9E4D4;opacity:1}"+
 ".clubH.hd .cM b{color:#2EE6C4;text-shadow:0 1px 3px rgba(0,0,0,.9)}"+
 ".vrH1{margin:0;line-height:1.45}";document.head.appendChild(st)}}catch(e){}
/* aviso de desfalque repetido */
{const _ha=hubAvisos;hubAvisos=function(S){let h=_ha.apply(this,arguments);if(!h)return h;
  h=h.replace(/<p class="small" style="margin:0 0 6px"><b>Fora do próximo jogo:<\/b>[^]*?<\/p>/,"");
  return /<p /.test(h)?h:""}}
/* vestiário numa linha: junta "X respondeu à cobrança." em "X, Y e mais 3 responderam à cobrança." */
function vrJunta(v){if(!v||!v.L||v.L.length<2)return v;const g={},ord=[];
  v.L.forEach(x=>{const m=/^(.+?) (respondeu|não respondeu|gostou|não gostou|ficou [^.]+|se irritou)( .*)?\.$/.exec(x);const k=m?m[2]+(m[3]||""):"\u0000"+x;if(!g[k]){g[k]=[];ord.push(k)}g[k].push(m?m[1]:x)});
  const pl2=v=>({"respondeu":"responderam","não respondeu":"não responderam","gostou":"gostaram","não gostou":"não gostaram","se irritou":"se irritaram"}[v]||v.replace(/^ficou/,"ficaram"));
  const L=ord.map(k=>{const n=g[k];if(k[0]==="\u0000")return k.slice(1);const m=/^(respondeu|não respondeu|gostou|não gostou|ficou [^ ]+|se irritou)(.*)$/.exec(k),vb=m[1],rest=m[2]||"";
    if(n.length===1)return n[0]+" "+vb+rest+".";const shown=n.slice(0,2),extra=n.length-2;
    return (extra>0?shown.join(", ")+" e mais "+extra:shown.join(" e "))+" "+pl2(vb)+rest+"."});
  return Object.assign({},v,{L:L.slice(0,2),more:(v.more||0)+Math.max(0,L.length-2)})}
{const _vh=V.hub;V.hub=function(){const car=S&&S.car,v=car&&car.vres;if(v){try{car.vres=vrJunta(v)}catch(e){logE(e)}}
  try{return _vh.apply(this,arguments)}finally{if(v)car.vres=v}}}
