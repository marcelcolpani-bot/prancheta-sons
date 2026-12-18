/* sketch 111 (06/dez): save mais leve. Com as ligas maiores o save chegou perto de 3,4 MB (o navegador aguenta uns 5 MB).
   Cada jogador grava os atributos numa lista (sem os nomes) e deixa de gravar o que é padrão (nota 6, apelido de base, país igual ao clube).
   Save antigo continua abrindo normal. */
const SVAK=["VEL","PAS","FIN","MAR","FIS","AER","GOL"];
{const _r=svRep;svRep=function(k,v){const ok=v&&typeof v==="object"&&v.a&&v.pos&&v.id!=null&&v._z==null;let o=_r.call(this,k,v);if(!ok)return o;
  if(o===v){o=Object.assign({},v);o._z=0}
  try{const a=o.a;if(a&&!Array.isArray(a)){const ks=Object.keys(a);if(ks.length===7&&SVAK.every(x=>typeof a[x]==="number"))o.a=SVAK.map(x=>a[x])}
   if(o.nota===6){delete o.nota;o._z|=64}if(o.nk===1){delete o.nk;o._z|=128}if(o.country!=null&&o.team!=null&&o.country===String(o.team).trim()){delete o.country;o._z|=256}}catch(e){}
  return o}}
{const _v=svRev;svRev=function(k,v){if(v&&typeof v==="object"&&v._z!=null&&v.pos){const z=v._z;if(Array.isArray(v.a)){const o={};SVAK.forEach((x,i)=>{o[x]=v.a[i]});v.a=o}if(z&64)v.nota=6;if(z&128)v.nk=1;if(z&256&&v.country==null)v.country=String(v.team||"").trim()}return _v.call(this,k,v)}}
