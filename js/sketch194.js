/* sketch 194 (Lote 1, mundo vivo): o técnico rival mexe no time com intenção, não só por cansaço.
   Até 5 trocas (como você). Uma troca pensada por parada, a partir do intervalo:
   - jogador lesionado sai primeiro;
   - perdendo do 60' em diante: sai um volante (ou o meio mais fraco), entra um atacante. O time fica mais ofensivo;
   - ganhando por 1 do 70' em diante: sai um atacante cansado, entra um volante ou zagueiro. O time fecha;
   - pendurado (amarelo) na defesa ou no meio, do intervalo em diante: o técnico tira antes do segundo amarelo;
   - empate do 70' em diante, rival mais forte e jogando em casa: arrisca um atacante.
   A chance de o técnico agir sobe com a dificuldade (fácil 55%, média 75%, difícil 95%).
   Cada troca aparece no lance a lance com o motivo, pra você ler o jogo. */
(function(){
 if(typeof oppAI2!=="function")return;
 const OMAX=5,ACT=[0.55,0.75,0.95],TICKS=[9,12,15,16]; /* mesmas paradas da troca por cansaço: intervalo + 3 paradas */
 const SEC=p=>SECTOR[p.pos[0]];
 const val=s=>(s.p.ovr||60)*(0.6+0.4*(s.p.sta||100)/100)-(s.p.hurt?15:0);
 function swap(O,M,s,bi,newPos,why){const inn=O.bench[bi],out=s.p;s.p=inn;O.bench[bi]=null;O.subs=(O.subs||0)+1;
  if(newPos&&newPos!==s.pos){s.pos=newPos;try{setRoles(O)}catch(e){}}
  M.log.unshift({m:M.min,c:"opp",t:"Troca no "+O.name+": entra "+inn.name+", sai "+out.name+". "+why});
  (M.oppSubs=M.oppSubs||[]).push({m:M.min,in:inn.name,out:out.name,why});return true}
 const bestBench=(O,f)=>{let bi=-1,bv=-1;O.bench.forEach((b,i)=>{if(b&&!b.hurt&&!b.unav&&f(b)){const v=(b.ovr||60)*(0.7+0.3*(b.sta||100)/100);if(v>bv){bv=v;bi=i}}});return bi};
 function oppTact(S,M){const O=M.opp,t=M.tick;if(!O||!O.bench||(O.subs||0)>=OMAX||!TICKS.includes(t))return false;
  const DL=S.car?S.car.dif||0:(S.dlDif!=null?S.dlDif:1),ag=M.leg===2&&M.l1?[M.gf+M.l1.gf,M.ga+M.l1.ga]:null,d=ag?ag[1]-ag[0]:M.ga-M.gf; /* d>0: rival ganhando (na volta, no agregado) */
  const tac=Math.random()<=ACT[DL];
  const on=act(O).filter(s=>s.p&&s.pos!=="GOL");
  /* 1. lesionado */
  const hu=on.find(s=>s.p.hurt);if(hu){const bi=bestBench(O,b=>SEC(b)===SECTOR[hu.pos]);if(bi>=0)return swap(O,M,hu,bi,null,"Saiu machucado.")}
  /* 2. perdendo: do 60' em diante mais um atacante; no intervalo, se perde por 2 ou mais (ou 40% das vezes por 1) */
  if(tac&&d<0&&(t>=12||(t===9&&(d<=-2||Math.random()<0.4)))){const cand=on.filter(s=>s.pos==="VOL").concat(on.filter(s=>SECTOR[s.pos]==="MID"&&s.pos!=="VOL")).sort((a,b)=>val(a)-val(b));
   const out=cand[0];if(out){const bi=bestBench(O,b=>SEC(b)==="ATK");if(bi>=0){const np=O.bench[bi].pos[0];return swap(O,M,out,bi,np==="PON"||np==="ATA"?np:null,"Eles vão pro ataque: mais um homem de frente.")}}}
  /* 3. ganhando por 1 do 70' em diante: fecha */
  if(tac&&d===1&&t>=15){const out=on.filter(s=>SECTOR[s.pos]==="ATK").sort((a,b)=>val(a)-val(b))[0];
   if(out){const bi=bestBench(O,b=>b.pos[0]==="VOL"||b.pos[0]==="ZAG");if(bi>=0)return swap(O,M,out,bi,O.bench[bi].pos[0],"Eles fecham o time pra segurar o placar.")}}
  /* 4. pendurado */
  const yl=on.filter(s=>M.yel&&M.yel[s.p.id]&&SECTOR[s.pos]!=="ATK").sort((a,b)=>(a.pos==="ZAG"||a.pos==="VOL"?-1:1))[0];
  if(tac&&yl&&(t===9?Math.random()<0.25:t>=12&&Math.random()<0.3)){const bi=bestBench(O,b=>SEC(b)===SECTOR[yl.pos]);if(bi>=0)return swap(O,M,yl,bi,null,"Tirou o pendurado antes do segundo amarelo.")}
  /* 5. empate, rival mais forte em casa: arrisca */
  if(tac&&d===0&&t>=15&&M.home===false){const sv=on.reduce((a,s)=>a+(s.p.ovr||60),0)/Math.max(1,on.length),mv=act(S).filter(s=>s.p).reduce((a,s)=>a+(s.p.ovr||60),0)/11;
   if(sv>mv+1){const out=on.filter(s=>SECTOR[s.pos]==="MID").sort((a,b)=>val(a)-val(b))[0],bi=bestBench(O,b=>SEC(b)==="ATK");
    if(out&&bi>=0){const np=O.bench[bi].pos[0];return swap(O,M,out,bi,np,"Em casa, eles arriscam pela vitória.")}}}
  /* 6. rodízio: técnico de verdade usa 4 a 5 trocas; troca quem está mais cansado no mesmo setor */
  const want=t>=16?5:t>=15?4:t>=12?2:0;
  if((O.subs||0)<want&&Math.random()<0.9){const byS=on.slice().sort((a,b)=>(a.p.sta||100)-(b.p.sta||100)),fw=byS.filter(s=>SECTOR[s.pos]!=="DEF"),tired=(fw.length&&Math.random()<0.8?fw:byS)[0];
   if(tired){let bi=bestBench(O,b=>SEC(b)===SECTOR[tired.pos]);if(bi<0&&SECTOR[tired.pos]!=="DEF")bi=bestBench(O,b=>SEC(b)!=="DEF"&&b.pos[0]!=="GOL");if(bi>=0)return swap(O,M,tired,bi,null,"Perna nova no "+(SECTOR[tired.pos]==="ATK"?"ataque":SECTOR[tired.pos]==="MID"?"meio":"setor defensivo")+".")}}
  return false}
 window.oppTact=oppTact;
 /* na volta, o placar que vale é o agregado: avisa nas paradas e ajusta a postura do rival no 70' */
 function aggTick(S,M){if(!(M.leg===2&&M.l1))return;const t=M.tick,a=[M.gf+M.l1.gf,M.ga+M.l1.ga];
  if(t===9||t===14){M.log.unshift({m:M.min,c:"opp",t:"Agregado agora: "+a[0]+" x "+a[1]+(a[0]>a[1]?". Assim você passa.":a[0]<a[1]?". Assim você está fora.":". Assim vai pros pênaltis.")})}
  if(t===14&&M.opp&&M.opp.ins){const d=a[1]-a[0];if(d<0){M.opp.ins.ment=1;M.opp.ins.linha=Math.max(M.opp.ins.linha||0,0)}else if(d>0){M.opp.ins.ment=-1;M.opp.ins.linha=-1}}}
 const _ai=oppAI2;oppAI2=function(S,M){
  let done=false;try{if(M&&M.opp){if(M.opp.subs==null)M.opp.subs=0;done=oppTact(S,M);if(done&&M.tick>=15)oppTact(S,M)}}catch(e){}
  /* a troca por cansaço do motor continua (até 4 no total por lá); a tática vem antes e conta junto */
  const r=_ai.apply(this,arguments);try{aggTick(S,M)}catch(e){}return r};
})();
