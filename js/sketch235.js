/* sketch 235: complexo sem a mesa única. Cada maquete já vem com a própria base; a mesa de baixo nunca casava com elas
   (ângulos diferentes) e deixava tudo "desencaixado". Agora: duas fileiras, cada peça ancorada pelo pé da própria base,
   piso de vitrine com brilho e sombra embaixo de cada uma. */
(function(){if(typeof cpxH!=="function"||typeof CPX==="undefined")return;
const YB={"estadio-1": 98.3, "estadio-2": 98.1, "estadio-3": 98.2, "estadio-4": 98.0, "estadio-5": 98.5, "sede-1": 98.3, "sede-2": 98.4, "sede-3": 98.5, "sede-4": 98.3, "sede-5": 98.1, "ct-1": 98.3, "ct-2": 98.3, "ct-3": 98.4, "ct-4": 98.4, "ct-5": 98.5, "base-1": 98.3, "base-2": 98.3, "base-3": 98.4, "base-4": 98.0, "base-5": 98.5, "clinica-1": 98.3, "clinica-2": 98.3, "clinica-3": 98.4, "clinica-4": 98.5, "clinica-5": 98.1};
const L={sede:[19,47,37],estadio:[50,53,52],ct:[81,47,37],base:[28,93,41],clinica:[73,93,36]};
cpxH=function(car){const now=Date.now(),an=CPXA&&now-CPXA.t<4000?CPXA:null;
  const rows=CPX.map(r=>{const k=r[0],p=L[k]||[r[3],r[4],r[5]];return [k,r[1],r[2],p[0],p[1],p[2]]}).sort((a,b)=>a[4]-b[4]);
  const bl=rows.map(([k,nm,ks,x,y,w])=>{const ph=cpxPh(cpxLv(car,ks)),id=k+"-"+ph,ty=YB[id]||97,hit=an&&an.k===k;
    const old=hit&&an.up?`<img class="cpB old" src="img/cpx/${k}-${an.from}.webp" alt="" style="left:${x}%;top:${y}%;width:${w}%;transform:translate(-50%,-${YB[k+"-"+an.from]||97}%)">`:"";
    const fx=hit?`<img class="cpO cr" src="img/cpx/guindaste.webp" alt="" style="left:${x-w*.42}%;top:${y-30}%"><img class="cpO du" src="img/cpx/poeira.webp" alt="" style="left:${x+w*.2}%;top:${y-12}%"><img class="cpO du d2" src="img/cpx/poeira.webp" alt="" style="left:${x-w*.25}%;top:${y-8}%">${an.up?`<img class="cpO fi" src="img/cpx/fita.webp" alt="" style="left:${x}%;top:${y-4}%"><img class="cpO fw" src="img/cpx/fogos.webp" alt="" style="left:${x}%;top:${y-40}%">`:""}`:"";
    return `<i class="cpSh" style="left:${x}%;top:${y}%;width:${w*1.05}%"></i>${old}<img class="cpB${hit?(an.up?" new":" bump"):""}" src="img/cpx/${id}.webp" alt="${nm}, fase ${ph}" title="${nm}: fase ${ph} de 5" style="left:${x}%;top:${y}%;width:${w}%;transform:translate(-50%,-${ty}%)">${fx}`}).join("");
  const leg=CPX.map(([k,nm,ks])=>{const l=cpxLv(car,ks);return `<span><b>${nm}</b> fase ${cpxPh(cpxLv(car,ks))}</span>`}).join("");
  return `<div class="card cpxC" id="cpx"><h3>Complexo do clube</h3><div class="cpx cpx235"><i class="cpFl"></i>${bl}</div><div class="cpL">${leg}</div><p class="small muted" style="margin:6px 0 0">Cada prédio muda de cara a cada 3 níveis das áreas dele. As obras aparecem quando você compra uma melhoria na Estrutura, logo abaixo.</p></div>`};
try{if(typeof document!=="undefined"&&typeof document.createElement==="function"){const s=document.createElement("style");s.textContent=`
.cpx.cpx235{position:relative;aspect-ratio:1/.74;height:auto!important;overflow:visible;margin-top:8px!important}
.cpx.cpx235 .cpT{display:none}
.cpx235 .cpFl{position:absolute;left:-2%;right:-2%;top:30%;bottom:-2%;border-radius:50%;background:radial-gradient(60% 55% at 50% 55%,rgba(46,230,196,.16),transparent 70%),repeating-linear-gradient(60deg,rgba(159,216,255,.06) 0 1px,transparent 1px 22px),repeating-linear-gradient(-60deg,rgba(159,216,255,.06) 0 1px,transparent 1px 22px);-webkit-mask:radial-gradient(closest-side,#000 55%,transparent);mask:radial-gradient(closest-side,#000 55%,transparent);pointer-events:none}
.cpx235 .cpSh{position:absolute;height:7%;transform:translate(-50%,-60%);border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.55),transparent);pointer-events:none}
.cpx235 .cpB{position:absolute;height:auto;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}
`;document.head.appendChild(s)}}catch(e){}
})();
