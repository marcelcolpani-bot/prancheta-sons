/* 361: elencos equivalentes: todo clube com código monta 11 + 5, ninguém fora de posição, média perto da força, só na 1ª temporada */
module.exports=Bot=>{
 const b=new Bot("elencos-reais");
 const r=b.ev(`(()=>{const o={n:0,mal:[],med:[],pos:{},liga:[]};NICKON=true;
  Object.keys(CT).forEach(k=>{const W=mkWorld(k),X=mkWorld(k);if(JSON.stringify(W.map(D=>D.map(c=>[c.n,c.r,c.eq])))!==JSON.stringify(X.map(D=>D.map(c=>[c.n,c.r,c.eq]))))o.mal.push("mundo muda "+k);
   W.forEach((D,d)=>D.forEach(c=>{if(!c.eq)return;o.n++;const q=genSq({year:1,dif:1},c),sl=mkSlots(q.form);if(!sqOk(q)||q.bench.length!==5)o.mal.push("elenco "+c.n);
    q.slots.forEach((p,i)=>{if(!canPlay(p,sl[i].pos))o.mal.push("fora "+c.n);if(!(p.ovr>=56&&p.ovr<=98&&p.age>=17&&p.age<=40))o.mal.push("conta "+c.n+" "+p.ovr+" "+p.age);o.pos[p.pos[0]]=(o.pos[p.pos[0]]||0)+1});
    const m=q.slots.reduce((a,p)=>a+p.ovr,0)/11;if(Math.abs(m-c.r)>1.6)o.med.push(c.n+" "+m.toFixed(1)+"/"+c.r)}));
   if(W[0].some(c=>!(c.r>=68&&c.r<=95)))o.mal.push("força "+k)});
  const c=mkWorld("EN")[0].find(c=>c.eq),g=(y,x)=>genSq(Object.assign({year:y,dif:1},x),c);const f=EQ361.cod(c.eq).f;let dif=0;for(let i=0;i<12;i++)if(g(2).form!==f)dif++;if(!dif)o.mal.push("segue na 2ª temporada");
  return o})()`);
 if(r.mal.length)return b.fail("elencos",r.mal.slice(0,5).join("; "));
 if(r.med.length>3)return b.fail("elencos","média longe: "+r.med.slice(0,5).join("; "));
 if(r.n<220)return b.fail("elencos","só "+r.n+" clubes");
 b.nota=r.n+" clubes, "+JSON.stringify(r.pos);return b;
};
