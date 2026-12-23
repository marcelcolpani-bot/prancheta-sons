/* sketch 78: arte das Levas 13 e 14 nas telas.
   Folhas: img/l13/cenas.webp (12 cenas 4x3), img/l13/icones.webp (24 ícones 6x4), img/l14/paises.webp (15 cartões 5x3),
   img/l14/som.webp (4 capas de pacote de som + 4 ícones, 4x2). Uma imagem por folha; a peça sai por posição.
   Carrega por último: passa por cima de cada tela (V.*) e põe cena, ícone e cartão de país onde cabem. */
const ART={cena:"img/l13/cenas.webp",ico:"img/l13/icones.webp",pais:"img/l14/paises.webp",som:"img/l14/som.webp",som2:"img/l14/som2.webp"};
const artPos=(i,c,r)=>`${((i%c)/(c-1)*100).toFixed(3)}% ${(Math.floor(i/c)/(r-1)*100).toFixed(3)}%`;
/* cena em faixa: a peça 4:3 cobre a largura e fica centrada na altura */
const cenaH=(i,t,s)=>`<div class="banr banS"><i class="banI" style="background-image:url(${ART.cena});background-position:${artPos(i,4,3)}"></i>${t?`<b>${t}</b>`:""}${s?`<small>${s}</small>`:""}</div>`;
const icoH=i=>`<span class="kIc kS" style="background-image:url(${ART.ico});background-position:${artPos(i,6,4)}"></span>`;
const somIcoH=i=>`<span class="kIc kS kS2" style="background-image:url(${ART.som});background-position:${artPos(4+i,4,2)}"></span>`;
const somCapaH=i=>`<span class="sw swCapa" style="background-image:url(${i>7?ART.som2:ART.som});background-position:${artPos(i%8,4,2)}"></span>`;
const PAISI={BR:0,AR:1,EN:2,ES:3,IT:4,DE:5,FR:6,PT:7,NL:8,TR:9,US:10,MX:11,KS:12,QA:13,MA:14};
const paisH=k=>PAISI[k]==null?"":`<i class="pcI" style="background-image:url(${ART.pais});background-position:${artPos(PAISI[k],5,3)}"></i>`;
/* título de cartão -> ícone */
const ARTH=[["Coletiva",icoH(0)],["Fato novo",icoH(1)],["Desfalques no próximo jogo",icoH(2)],["Jogo grande",icoH(3)],["Caminho da promessa",icoH(4)],["Recordes",icoH(5)],
 ["Duelo com amigos",icoH(6)],["Jogar contra o time de um amigo",icoH(6)],["Seu time de duelo",icoH(6)],["Resultado pra mandar",icoH(7)],["Colar resultado",icoH(7)],
 ["Prêmio do dia",icoH(8)],["Ranking de hoje",icoH(8)],["Pacote diário grátis",icoH(10)],["Premium",icoH(11)],["Moedas",icoH(12)],["Itens",icoH(13)],["Camisa da temporada",icoH(14)],
 ["Seu clube online",icoH(18)],["Entrar na liga de um amigo",icoH(18)],["Criar uma liga",icoH(18)],["Negócios",icoH(19)],["Guardar e levar a lista",icoH(21)],
 ["Som das ligas e cantos da torcida",somIcoH(0)],["A torcida fez",somIcoH(0)]];
const LJTI={kit:icoH(14),mold:icoH(15),esc:icoH(16),com:icoH(17),som:somIcoH(2)};
function artPost(h){if(typeof h!=="string")return h;
  h=h.replace(/<h3>([^<]{2,60})/g,(m,t)=>{const a=ARTH.find(x=>t.startsWith(x[0]));return a?`<h3>${a[1]}${t}`:m});
  h=h.replace(/(data-act="ljTab" data-v="(kit|mold|esc|com|som)"[^>]*>)/g,(m,a,k)=>a+LJTI[k]);
  h=h.replace(/(<button class="chip)(" data-act="cPais" data-v="([A-Z]{2})"[^>]*>)/g,(m,a,b,k)=>a+" pcB"+b+paisH(k));
  h=h.replace(/<div class="card ljEv"><h3>/g,'<div class="card ljEv">'+cenaH(10)+'<h3>');
  return h}
/* cena no topo de cada tela que ainda não tinha arte */
const ARTT={
 cfim:()=>{const e=S&&S.car&&S.car.end;return e?cenaH(e.pos===1||e.up||e.pos<=e.goal?0:1):""},
 fim:()=>{const T=S&&S.season;if(!T)return "";const p=standing(T).findIndex(c=>c.me)+1;return cenaH(p<=3?0:1)},
 pre:()=>cenaH(2),sumula:()=>cenaH(3),grupo:()=>cenaH(4),duel:()=>cenaH(8),dia:()=>cenaH(9),liga:()=>cenaH(11),loja:()=>cenaH(7)};
const artTop=(h,b)=>{if(!b)return h;const k=h.search(/<div class="card/);return k>=0?h.slice(0,k)+b+h.slice(k):b+h};
Object.keys(V).forEach(k=>{const f=V[k];if(typeof f!=="function")return;V[k]=function(){let h=f.apply(this,arguments);try{if(ARTT[k])h=artTop(h,ARTT[k]());h=artPost(h)}catch(e){logE(e)}return h}});
/* pacote diário: fechado antes de abrir, aberto depois; evento da semana; capas dos pacotes de som; anúncio */
{const _l=V.loja;V.loja=function(){let h=_l.apply(this,arguments);try{
  h=h.replace(/(<h3>(?:<span[^>]*><\/span>)?Pacote diário grátis<\/h3>)/,(m)=>m+cenaH(typeof ljPackOk==="function"&&ljPackOk()?5:6));
 }catch(e){logE(e)}return h}}
if(typeof scr!=="undefined"&&scr)try{render()}catch(e){logE(e)}
