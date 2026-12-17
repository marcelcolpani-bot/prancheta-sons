/* sketch 125: o mesmo mundo pra todo mundo.
   A bíblia fixava os perfis e os títulos, mas os nomes, cores e escudos dos clubes saíam sorteados a cada Carreira,
   então o maior campeão tinha um nome no seu jogo e outro no do amigo. Agora cada país nasce de uma semente fixa:
   toda Carreira nova tem exatamente os mesmos clubes, com os mesmos nomes, cores, escudos e história. */
const WSEED="prancheta-mundo-1";
function wSeedRng(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}}
{const _mw=mkWorld;mkWorld=function(code){const r0=Math.random;Math.random=wSeedRng(WSEED+"|"+(code||"BR"));try{return _mw.apply(this,arguments)}finally{Math.random=r0}}}
