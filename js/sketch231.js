/* sketch 231 (18/dez): símbolos do escudo com profundidade.
   A forma do símbolo continua sendo máscara pintada na cor do clube (recolore igual antes);
   por cima entra uma camada de luz e sombra (img/esc/simbolosL.webp e simbolos2L.webp) com o mesmo recorte. */
(function(){
 if(typeof escDraw!=="function")return;
 const _ed=escDraw;
 escDraw=function(){let h=_ed.apply(this,arguments);try{
  h=h.replace(/<i class="eS" style="([^"]*)"><\/i>/,(m,st)=>{
   const sh=(st.match(/mask-image:url\(img\/esc\/(simbolos2?)\.webp\)/)||[])[1];if(!sh)return m;
   const sz=(st.match(/-webkit-mask-size:([^;]+);/)||[])[1],pos=(st.match(/-webkit-mask-position:([^;]+);/)||[])[1],ins=(st.match(/^(inset:[^;]+;)/)||["",""])[1];
   return m+`<i class="eSL" style="${ins}background-image:url(img/esc/${sh}L.webp);background-size:${sz};background-position:${pos}"></i>`});
 }catch(e){}return h};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");
  s.textContent=".esc .eSL{inset:24% 22% 26%;width:auto;height:auto;background-repeat:no-repeat;pointer-events:none}";document.head.appendChild(s)}}catch(e){}
})();
