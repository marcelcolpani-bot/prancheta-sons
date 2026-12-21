/* sketch 82: escudo completo com a arte da Leva 17.
   Formas 1-8 grátis (formas.webp), 9-40 vendidas (formasM = onde pinta, formasO = contorno e enfeite por cima).
   Desenhos 0-3 grátis (CSS), 4-19 vendidos (fundos.webp, pintado na segunda cor).
   Símbolos linhas 1-2 grátis (simbolos.webp), linhas 3-7 vendidos (simbolos2.webp). */
const ESCIN=[[24.8, 25.5, 29.6, 24.2], [26.0, 25.5, 30.7, 24.2], [26.9, 25.5, 30.5, 24.2], [26.1, 25.9, 30.3, 24.6], [24.2, 27.4, 28.7, 26.1], [26.0, 25.5, 30.7, 24.2], [28.0, 25.5, 32.0, 24.2], [29.3, 25.5, 33.1, 24.2], [28.5, 25.5, 31.8, 24.2], [23.9, 27.6, 28.4, 27.0], [25.2, 25.5, 29.5, 24.2], [28.5, 25.5, 31.8, 24.2], [28.5, 25.5, 31.8, 24.2], [25.2, 29.6, 29.5, 28.4], [31.6, 25.5, 34.6, 24.2], [23.6, 25.5, 31.1, 24.2], [41.6, 29.9, 23.4, 29.2], [28.1, 31.9, 41.9, 30.6], [35.8, 36.8, 38.2, 35.5], [41.2, 30.0, 23.6, 28.7], [27.0, 30.8, 47.8, 29.5], [33.7, 32.2, 29.9, 31.0], [28.7, 29.2, 32.5, 28.0], [32.3, 30.0, 35.1, 28.7], [35.8, 27.6, 24.8, 27.0], [25.6, 30.0, 44.2, 28.7], [34.8, 33.0, 37.3, 31.8], [29.8, 30.8, 32.5, 29.5], [24.1, 27.0, 29.1, 25.8], [24.7, 26.6, 28.5, 25.4], [34.4, 35.5, 25.6, 34.9], [41.5, 29.1, 23.9, 28.5]];
const ESCPN=["Liso","Listras","Diagonal","Faixa","Três listras","Risca fina","Aros","Faixa diagonal","Xadrez","Quartos","Divisa","Cruz","Aspa","Meio a meio","Chefe","Raios","Ondas","Losangos","Alvo","Moldura"];
const ESCNF=40,ESCNS=7;
/* 21/dez: terceira cor opcional (clube tricolor). ESC3 é a 3ª cor do escudo que está sendo desenhado agora */
let ESC3=null;
function escBg(pt,c1,c2){const c3=ESC3;if(c3&&pt<=3)return pt===1?`repeating-linear-gradient(90deg,${c1} 0 14%,${c2} 14% 24%,${c3} 24% 34%)`:pt===2?`linear-gradient(135deg,${c1} 0 42%,${c2} 42% 58%,${c3} 58%)`:pt===3?`linear-gradient(180deg,${c1} 0 30%,${c2} 30% 41%,${c3} 41% 52%,${c1} 52%)`:`linear-gradient(180deg,${c1} 0 58%,${c2} 58% 79%,${c3} 79%)`;
  return pt===1?`repeating-linear-gradient(90deg,${c1} 0 18%,${c2} 18% 30%)`:pt===2?`linear-gradient(135deg,${c1} 50%,${c2} 50%)`:pt===3?`linear-gradient(180deg,${c1} 0 34%,${c2} 34% 50%,${c1} 50%)`:c1}
function escDraw(f,pt,sy,si,c1,c2,w,cls,title){
  const nf=f>8,fp=nf?((f-9)/31*100).toFixed(3):((f-1)/7*100).toFixed(2),mk=nf?"formasM":"formas",ms=nf?"3200% 100%":"800% 100%",
    sc=pt?(colDist(c1,"#E9EEF3")>110?"#E9EEF3":"#181E26"):c2,
    pat=pt>=4?`<i class="eP" style="background:${c2};-webkit-mask-image:url(img/esc/fundos.webp);mask-image:url(img/esc/fundos.webp);-webkit-mask-size:1600% 100%;mask-size:1600% 100%;-webkit-mask-position:${((pt-4)/15*100).toFixed(3)}% 0;mask-position:${((pt-4)/15*100).toFixed(3)}% 0"></i>`:"",
    s2=sy>2,ss=s2?"simbolos2":"simbolos",sz=s2?"1600% 500%":"1600% 200%",spy=s2?((sy-3)/4*100):((sy-1)*100),
    I=nf&&ESCIN[f-9],ins=I?`inset:${I[0]}% ${I[1]}% ${I[2]}% ${I[3]}%;`:"";
  return `<span class="esc${cls?" "+cls:""}" style="--w:${w}px"${title?` title="${esc(title)}"`:""}><i class="eB" style="background:${escBg(pt,c1,c2)};-webkit-mask-image:url(img/esc/${mk}.webp);mask-image:url(img/esc/${mk}.webp);-webkit-mask-size:${ms};mask-size:${ms};-webkit-mask-position:${fp}% 0;mask-position:${fp}% 0">${pat}</i><i class="eO esp${nf?" eN":""}" style="background-image:url(img/esc/${nf?"formasO":"formas"}.webp);background-size:${ms};background-position:${fp}% 0"></i><i class="eS" style="${ins}background:${sc};-webkit-mask-image:url(img/esc/${ss}.webp);mask-image:url(img/esc/${ss}.webp);-webkit-mask-size:${sz};mask-size:${sz};-webkit-mask-position:${((si-1)/15*100).toFixed(2)}% ${spy}%;mask-position:${((si-1)/15*100).toFixed(2)}% ${spy}%"></i></span>`}
function escH(nm,px,cls){const n=String(nm||"").replace(/ \d+$/,""),w=px||28;
  if(FLAGD[n])return `<span class="esc fl${cls?" "+cls:""}" style="--w:${w}px" title="${esc(n)}">${flagSvg(n)}</span>`;
  const h=hsh(n),c=COL[n]?[COL[n][0],COL[n][1]||COL[n][0]]:ESCPAL[h%ESCPAL.length];let c1=c[0],c2=c[1];
  if(colDist(c1,c2)<70)c2=colDist(c1,"#E9EEF3")>110?"#E9EEF3":"#181E26";
  const X=CLX[n],Q=ESCX[n]||{},sym=Q.sy?Q.sy.split("-"):X&&X.sy?X.sy.split("-"):null,f=Math.min(ESCNF,Q.f||1+(h>>>3)%8),sy=sym?+sym[0]:(h>>>7)%2+1,si=sym?+sym[1]:1+(h>>>9)%16,pt=Math.min(19,Q.pt!=null?Q.pt:(h>>>13)%4);
  ESC3=COL[n]&&COL[n][2]||null;try{return escDraw(f,pt,sy,si,c1,c2,w,cls,n+(X&&X.ap?", "+X.ap:""))}finally{ESC3=null}}
/* tile do editor: mostra a peça no escudo atual */
function escTile(z,k,v){const f=k==="f"?v:z.f,pt=k==="pt"?v:z.pt,q=(k==="sy"?v:z.sy).split("-");ESC3=z.c[2]||null;try{return escDraw(f,pt,+q[0],+q[1],z.c[0],z.c[1],40)}finally{ESC3=null}}
