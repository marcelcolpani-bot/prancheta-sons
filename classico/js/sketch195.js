/* sketch 195 (Lote 1, mundo vivo): mercado de técnicos.
   Antes (sketch 129) o técnico de cada clube era só um nome sorteado: quando caía, sumia do jogo, e o
   substituto era um nome novo qualquer. Agora cada técnico é uma pessoa do mundo:
   - tem reputação (sobe com título, cai com demissão) e histórico de clubes;
   - demitido, vai pra lista de técnicos livres e pode ser contratado por outro clube mais adiante;
   - quem contrata busca primeiro um técnico livre do mesmo país com reputação do tamanho do clube;
     se ninguém serve, aparece um nome novo (técnico que subiu da base ou veio de fora);
   - técnico novo dá um gás no time por algumas rodadas (efeito do técnico novo, usado na simulação dos outros jogos);
   - série ruim (4 derrotas seguidas) pesa na pressão, além da posição na tabela;
   - quando você assume um clube, o técnico de lá sai e entra na lista de livres.
   Tudo fica no save (car.tch, car.tcp, car.tcf). Saves antigos: cada clube ganha o técnico que já tinha. */
(function(){
 if(typeof rvName!=="function")return;
 const _rn=rvName;
 const curCar=()=>{try{return typeof S!=="undefined"&&S&&S.car?S.car:null}catch(e){return null}};
 function reg(car){car.tch=car.tch||{};car.tcp=car.tcp||{};car.tcf=car.tcf||[];car.tcN=car.tcN||0;return car}
 function clubOf(car,n){try{for(const L of car.world||[]){const c=L.find(x=>x.n===n);if(c)return c}}catch(e){}return null}
 function uniq(car,name,c){const used=new Set(Object.values(car.tcp).map(t=>t.n));let n=name,k=1;while(used.has(n)&&k<30){n=_rn(c,"tec",1000+(k++)+car.tcN)}return n}
 function mkCoach(car,name,c){const id="t"+(++car.tcN);name=uniq(car,name,c);const r=c&&c.r?c.r:70;
  car.tcp[id]={n:name,rep:Math.max(30,Math.min(95,Math.round(r-8+Math.random()*10))),pl:c&&c.pl?c.pl:"CR",club:null,h:[]};return id}
 function release(car,id,why){const t=car.tcp[id];if(!t||!t.club)return;const y=car.year||1;
  const last=t.h[t.h.length-1];if(last&&last.c===t.club&&last.y1==null)last.y1=y;
  if(why==="fire")t.rep=Math.max(25,t.rep-3);
  t.club=null;if(!car.tcf.includes(id))car.tcf.push(id);
  if(car.tcf.length>40){const old=car.tcf.shift();delete car.tcp[old]}}
 function hire(car,id,c){const t=car.tcp[id];t.club=c.n;t.h.push({c:c.n,y0:car.year||1});car.tcf=car.tcf.filter(x=>x!==id);
  try{const T=S.season,row=T&&T.tab&&T.tab.find(r=>r.name===c.n);if(row&&!row.me)row.bounce={v:1.5,n:4}}catch(e){}}
 /* busca no mercado: mesmo país, reputação perto do tamanho do clube, nunca quem acabou de ser demitido por ele */
 function fromPool(car,c,exclude){const lvl=(c.r||70)-6,pl=c.pl||"CR";
  const L=car.tcf.map(id=>[id,car.tcp[id]]).filter(([id,t])=>t&&!exclude.includes(id)&&t.pl===pl&&Math.abs(t.rep-lvl)<=9&&!t.h.some(h=>h.c===c.n&&h.why==="fire"&&(car.year||1)-(h.y1||h.y0)<2));
  if(!L.length||Math.random()<0.2)return null;
  L.sort((a,b)=>b[1].rep-a[1].rep);return L[Math.floor(Math.random()*Math.min(3,L.length))][0]}
 /* mercado começa com gente: técnicos livres de vários tamanhos no seu país */
 function seed(car){if(car.tcSeed)return;car.tcSeed=1;try{const pl=(carClub(car)||{}).pl||"CR";(car.world||[]).forEach((L,d)=>{for(let k=0;k<3;k++){const c=L[Math.floor(Math.random()*L.length)];if(!c)continue;
   const id=mkCoach(car,_rn({n:"livre"+d+"-"+k,pl:c.pl||pl},"tec",7),c);car.tcp[id].h.push({c:"(sem clube)",y0:0,y1:0});car.tcf.push(id)}})}catch(e){}}
 rvName=function(c,kind,g){
  const car=curCar();if(kind!=="tec"||!car||car.ol||!c||!c.n||c.n===car.me)return _rn.apply(this,arguments);
  try{reg(car);seed(car);g=g||0;let rec=car.tch[c.n];const full=clubOf(car,c.n)||c;
   if(!rec){const id=mkCoach(car,_rn(full,kind,g),full);hire(car,id,full);rec=car.tch[c.n]={g,id};return car.tcp[id].n}
   if(rec.g===g&&car.tcp[rec.id])return car.tcp[rec.id].n;
   if(g>rec.g){try{if((car.world[car.div]||[]).some(x=>x.n===c.n)){car.fl=car.fl||{};car.fl[car.year||1]=(car.fl[car.year||1]||0)+1}}catch(e){}const old=rec.id;if(car.tcp[old]){const h=car.tcp[old].h;if(h.length)h[h.length-1].why="fire"}release(car,old,"fire");
    let id=fromPool(car,full,[old]);if(!id)id=mkCoach(car,_rn(full,kind,g),full);
    hire(car,id,full);car.tch[c.n]={g,id};const t=car.tcp[id];
    const prev=t.h.length>1?t.h[t.h.length-2].c:null;return t.n+(prev?" (ex-"+prev+")":"")}
  }catch(e){try{logE(e)}catch(x){}}
  return _rn.apply(this,arguments)};
 /* título renova e valoriza */
 const _ce=carEnd;carEnd=function(Sx){let champ=null;try{const car=Sx.car,T=Sx.season;if(car&&T&&!car.ol){const st=standing(T);champ=st[0]&&!st[0].me?st[0].name:null}}catch(e){}
  const r=_ce.apply(this,arguments);
  try{const car=Sx.car;if(car&&champ&&car.tch&&car.tch[champ]){const t=car.tcp[car.tch[champ].id];if(t){t.rep=Math.min(98,t.rep+5);(t.tit=t.tit||[]).push(car.year)}}}catch(e){}
  return r};
 /* você assumiu um clube: o técnico de lá sai pro mercado */
 const _cs=carSeason;carSeason=function(Sx){const mj=!!(Sx&&Sx.car&&Sx.car.midJ);const r=_cs.apply(this,arguments);
  try{const car=Sx.car;if(car&&!car.ol){reg(car);const rec=car.tch[car.me];if(rec){const t=car.tcp[rec.id];const fired=mj;if(t&&fired&&t.h.length)t.h[t.h.length-1].why="fire";release(car,rec.id,fired?"fire":"saiu");delete car.tch[car.me]}
   /* série ruim também pesa: cada clube sabe a série dele */}}catch(e){}
  return r};
 /* série de 4 derrotas soma pressão (a posição já somava no sketch 129) */
 if(typeof rvTick==="function"){const _rt=rvTick;rvTick=function(Sx,T){try{const car=Sx.car;if(car&&!car.ol&&T&&T.tab){const W=car.world&&car.world[car.div];
   T.tab.forEach(row=>{if(row.me||!row.fm||row.fm.length<4)return;const f=row.fm.slice(-4);if(f.every(v=>v<0)){const c=W&&W.find(x=>x.n===row.name);if(c){const x=rvOf(car,c);x.p=(x.p||0)+1}}})}}catch(e){}
  return _rt.apply(this,arguments)}}
 /* consulta pra outras telas */
})();

/* reputação do técnico em relação ao tamanho do clube: técnico grande em clube pequeno rende um pouco mais (até 1 ponto de força) */
function coachBon(row){try{const car=S&&S.car;if(!car||!car.tch||!row||row.me)return 0;const rec=car.tch[row.name];const t=rec&&car.tcp[rec.id];if(!t)return 0;
 const lvl=(row.str||70)-3;return Math.max(-1,Math.min(1,(t.rep-lvl)/10))}catch(e){return 0}}
function coachInfo(car,n){try{const rec=car&&car.tch&&car.tch[n];return rec?car.tcp[rec.id]:null}catch(e){return null}}
function coachFree(car){try{return (car.tcf||[]).map(id=>car.tcp[id]).filter(Boolean)}catch(e){return []}}
