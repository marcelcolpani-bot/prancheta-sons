/* sketch 86: economia nova (aprovada pelo Marcel em 22/nov).
   - Fama do jogador em 8 degraus: mexe em preço, salário (contrato novo), camisa, público e sócio.
   - País com Dinheiro e Prestígio: Dinheiro multiplica as receitas; Prestígio pesa em quem aceita vir.
   - Liga que evolui: título continental, mundial e Copa da seleção sobem o país.
   - Perfil do jogador na hora de assinar: Ambicioso, Mercenário, Veterano, Apegado, Equilibrado.
   Os valores na tela usam MK (carreira.js); por dentro a unidade é a mesma de antes. */
const FAMN=["Desconhecido","Novato","Promessa","Regional","Nacional","Internacional","Mundial","Lenda"];
const FAMPV=[0.9,0.95,1.15,1,1.05,1.12,1.22,1.35],FAMPW=[0.9,0.9,1,1,1.05,1.12,1.25,1.4],FAMSP=[0,0,0.004,0.004,0.01,0.025,0.05,0.08];
function fameOf(p){if(!p)return 0;const o=p.ovr||0,a=p.age||26,id=p.id!=null&&typeof idolOf==="function"?idolOf(p):0,nt=p.id!=null&&typeof natTier==="function"?natTier(p):0;
  if(id>=3||nt>=3||p.leg)return 7;if(o>=88||(o>=84&&nt>=2))return 6;if(o>=82||nt>=2||(id>=2&&o>=78))return 5;
  if(a<=22&&(p.pot||o)-o>=6&&o<76)return 2;if(o>=76||id>=2)return 4;if(o>=70||id>=1)return 3;return a<=20?1:0}
const famV=p=>FAMPV[fameOf(p)],famW=p=>FAMPW[fameOf(p)];
/* força de estrela do elenco: soma pela fama, teto 0,6 */
const starPow=S=>Math.min(0.6,(typeof squad==="function"&&S&&S.slots?squad(S):[]).reduce((a,p)=>a+FAMSP[fameOf(p)]*(pfOf(p)==="L"?1.5:1),0));
/* país: [dinheiro (multiplica receitas), prestígio 0 a 10] */
/* prestígio de 0 a 100: ninguém começa no teto, então até a Inglaterra tem espaço pra crescer */
const CTEC={EN:[1.6,85],ES:[1.4,82],DE:[1.35,76],IT:[1.3,75],FR:[1.15,66],BR:[1,58],PT:[0.8,55],NL:[0.85,54],AR:[0.6,52],TR:[0.9,40],US:[1.1,35],MX:[0.9,33],KS:[1.5,25],MA:[0.45,22],QA:[1.3,18]};
const ecoK=k=>CTEC[k]||[0.8,45];
function lgOf(car,k){k=k||(car&&car.pais)||"BR";const b=ecoK(k),x=(car&&car.lgx&&car.lgx[k])||{m:0,p:0};return {m:+(b[0]*(1+x.m)).toFixed(3),p:Math.min(100,Math.round(b[1]+x.p)),din:Math.min(100,Math.round(b[0]*(1+x.m)*50)),dm:x.m,dp:x.p}}
function lgUp(car,k,m,pr,why){car.lgx=car.lgx||{};const x=car.lgx[k]=car.lgx[k]||{m:0,p:0};x.m=Math.min(0.5,x.m+m);x.p=Math.min(100-ecoK(k)[1],x.p+pr);car.lgNews=(car.lgNews||[]).concat([(CT[k]?CT[k].n:k)+" ganhou prestígio e dinheiro: "+why+"."])}

/* prestígio pesa na marca: patrocínio, TV e camisa (Brasil, 58, é o ponto neutro). Prêmios da liga e da copa nacional: dinheiro e prestígio do país. */
/* Copa Continental: a da Europa paga o dobro. O Mundial paga igual pra todo mundo, e é o maior prêmio do jogo. */
const CONTM={EU:2,SA:1,AA:1.1};
const lgPr=lg=>1+(lg.p-58)*0.005;
const lgPz=car=>{const lg=lgOf(car);return lg.m*lgPr(lg)};
/* perfil de quem assina */
const PFN={A:"Ambicioso",M:"Mercenário",V:"Veterano",L:"Leal ao clube",E:"Equilibrado"};
const PFD={A:"Quer jogar onde tem prestígio e chance de título.",M:"Vai atrás do maior salário, venha de onde vier.",V:"Já ganhou o que queria: aceita liga rica e tranquila pra fechar a carreira.",L:"Ama o clube: quer fazer história e virar lenda aqui. Quase nunca aceita sair, ganha pontos de história mais rápido e vende mais camisa.",E:"Pesa tudo um pouco."};
function pfOf(p){if(!p)return "E";if(p.pf)return p.pf;let h=0;const s=String(p.id!=null?p.id:p.name||"");for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;const r=h%100;const k=r<35?"A":r<58?"M":r<72?"L":"E";return k!=="L"&&(p.age||26)>=31?"V":k}
/* ajuste na chance de aceitar: país de destino contra o de origem, fama e perfil */
/* país pelo nome (o mercado de fora guarda o nome, não o código) */
const ctCode=n=>{if(!n)return null;if(CT[n])return n;for(const k in CT)if(CT[k].n===n)return k;return null};
function pfAdj(car,p,fromK){const fk=ctCode(fromK)||fromK,to=lgOf(car),fr=fk&&!CTEC[fk]&&!CT[fk]?{m:0.5,p:45}:lgOf(car,fk||(car&&car.pais)),pf=pfOf(p),f=fameOf(p),dp=to.p-fr.p,dm=to.m-fr.m;let c=0;
  if(pf==="A")c+=dp*0.006+dm*0.05;else if(pf==="M")c+=dm*0.35+dp*0.001;else if(pf==="V")c+=dm*0.25+dp*0.0015;else if(pf==="L")c+=-0.2+dp*0.003;else c+=dp*0.0035+dm*0.12;
  if(f>=6&&pf!=="V"&&to.p<60)c-=0.6; /* craque no auge não vai pra liga sem prestígio */
  return c}
/* receitas com motor próprio: o dinheiro do país e a força de estrela entram em cima das receitas de antes */
{const _cr=carRound;carRound=function(S,T,M,ev){const car=S.car,c0=car.cash||0,f0=Object.assign({},car.fin||{});_cr.apply(this,arguments);const L=car.lastFin;if(!L)return;
  const lg=lgOf(car),g=lg.m,gp=g*lgPr(lg),sp=starPow(S),ex={sp:L.sp*(gp-1),bi:L.bi*(g*(1+sp)-1),mk:L.mk*(gp*(1+sp*1.5)-1),so:L.so*(g*(1+sp*0.5)-1),tv:L.tv*(gp-1)};
  let add=0;Object.keys(ex).forEach(k=>{add+=ex[k];L[k]+=ex[k];const fk={sp:"sp",bi:"bi",mk:"mk",so:"so",tv:"tv"}[k];if(car.fin)car.fin[fk]=(car.fin[fk]||0)+ex[k]});car.cash+=add}}
/* aceitação de transferência com país, fama e perfil */
{const _ac=acceptP;acceptP=function(S,src,it){const c=_ac.apply(this,arguments);if(src==="free"||!it||!it.p)return c;return clamp(c+pfAdj(S.car,it.p,it.pais),0,1)}}
/* liga que evolui com título continental, mundial e Copa da seleção */
{const _ce=carEnd;carEnd=function(S){const r=_ce.apply(this,arguments);try{const car=S.car,h=car.hist&&car.hist[car.hist.length-1],k=car.pais||"BR";
  if(h&&h.y===car.year){if(h.km)lgUp(car,k,0.04,4,"um clube do país foi campeão mundial");else if(h.kc)lgUp(car,k,0.02,2,"um clube do país foi campeão continental")}}catch(e){logE(e)}return r}}
{const _nf=natFinish;natFinish=function(S,N){const r=_nf.apply(this,arguments);try{if(r&&r.won&&N.nat&&N.nat.wc)lgUp(S.car,N.nat.k||"BR",0.05,6,"a seleção ganhou a Copa do Mundo")}catch(e){logE(e)}return r}}
/* estádio cresce com o nível */
const CAPL=[6,9,12,16,20,25,30,36,42,48,55,62,70,80,90];
const capOf=l=>CAPL[clamp((l||1)-1,0,14)];
const estCapTxt=l=>`<span class="estL">${typeof estIc==="function"?estIc(l,44):""}<span>Hoje: ${capOf(l)} mil lugares.${l<15?" Próximo nível: "+capOf(l+1)+" mil.":" É o tamanho máximo."} Nível 15: ${CAPL[14]} mil.</span></span>`;
const famTxt=p=>(typeof famIc==="function"?famIc(p)+pfIc(p)+" ":"")+"Fama: "+FAMN[fameOf(p)]+". Perfil: "+PFN[pfOf(p)]+", "+PFD[pfOf(p)].charAt(0).toLowerCase()+PFD[pfOf(p)].slice(1)+(fameOf(p)>=4?" Vende camisa e enche estádio.":"");
/* proposta de fora: liga rica pergunta mais e paga mais; veterano atrai liga rica sem prestígio; craque atrai liga de prestígio */
function plOffer(car,p,top){const X=getExt(car),ks=Object.keys(X);if(!ks.length)return {};const vet=(p.age||26)>=31,me=lgOf(car);
  const w=ks.map(k=>{const g=lgOf(car,k);return [k,vet?g.m*g.m*(1+(60-g.p)/40):g.m*(g.p/50)*(top?g.p/50:1)]}),tot=w.reduce((a,x)=>a+Math.max(0.05,x[1]),0);let r=Math.random()*tot,k=w[0][0];
  for(const x of w){r-=Math.max(0.05,x[1]);if(r<=0){k=x[0];break}}
  const L=X[k].w[0].slice().sort((a,b)=>b.r-a.r).slice(0,top?3:8),c=pick(L),g=lgOf(car,k);
  return {club:c?c.n:"um clube de fora",pais:k,price:cval(p)*(1.3+Math.random()*0.5)*Math.max(0.7,Math.sqrt(g.m/me.m))}}
/* recusa com o motivo do perfil */
function pfWhy(car,p,fromK){const fk=ctCode(fromK)||fromK,pf=pfOf(p),to=lgOf(car),fr=lgOf(car,fk);
  if(pf==="A"&&to.p<fr.p)return "é ambicioso e a liga daqui tem menos prestígio que a dele";
  if((pf==="M"||pf==="V")&&to.m<fr.m)return pf==="M"?"quer ganhar mais e a liga dele paga melhor":"quer fechar a carreira onde paga melhor";
  if(pf==="L")return "é apegado ao clube e não quer sair";
  if(fameOf(p)>=6&&to.p<60)return "é estrela mundial e não vai pra uma liga sem prestígio";
  return null}
