/* sketch 132: olheiro express, renovação com desconto, segunda chance no pênalti. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("monetiza2"); const n = [];
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b);
  b.ev("TC=false;typeof TU2!=='undefined'&&(TU2=false);rwAd=(k,g)=>g()");
  // olheiro express
  const id = b.ev("(()=>{const x=mkList(S,'all').find(q=>(q.p.age||25)<=21&&q.p.pot>q.p.ovr);htab='merc';mk.tab='buy';mk.src='all';mk.sel=x.p.id;render();return x.p.id})()");
  if (!b.has("oexGo")) b.fail("olheiro", "sem botão no mercado");
  b.click({ act: "oexGo", id: String(id) });
  if (!/Olheiro express/.test(b.ev("fmsg||''"))) b.fail("olheiro", "não gerou relatório: " + b.ev("fmsg"));
  // renovação
  const rv = b.ev("(()=>{const p=squad(S)[2];S.car.ren=[{id:p.id,yrs:3,raise:0.3}];const h=V.renov();return /renDisc/.test(h)})()");
  if (!rv) b.fail("renovação", "sem botão de desconto");
  b.ev("(()=>{const x=S.car.ren[0];window.__r0=x.raise})()"); b.ev("clubAct('renDisc','',{dataset:{id:String(S.car.ren[0].id)}})");
  if (!(b.ev("S.car.ren[0].raise") < b.ev("window.__r0"))) b.fail("renovação", "desconto não aplicou");
  // pênalti: simula P com a cobrança que elimina
  const pr = b.ev("(()=>{M={label:'Copa Nacional, Final',opp:{name:'X'}};const P={kicks:[],nu:4,su:3,nt:4,st:4,done:false,win:null,gkT:70,gkU:70,opp:squad(S).slice(0,5),order:act(S).map(z=>z.p.id)};pk={P,phase:'aim',cur:{us:true,name:'A',ph:'aim'},t0:Date.now()-PKPER*0.5};const o=Math.random;Math.random=()=>0.999;try{clubAct('pkZone','1',{dataset:{}});clubAct('pkKick','',{dataset:{}})}finally{Math.random=o}return {ph:pk.phase,rt:!!P.rt}})()");
  if (pr.ph !== "retry" || !pr.rt) b.fail("pênalti", "não ofereceu bater de novo: " + JSON.stringify(pr));
  b.ev("clubAct('pkRetry','',{dataset:{}})"); const pr2 = b.ev("({ph:pk.phase,nu:pk.P.nu,done:pk.P.done})");
  if (pr2.ph !== "aim" || pr2.nu !== 4 || pr2.done) b.fail("pênalti", "não voltou pra cobrança: " + JSON.stringify(pr2));
  b.note = "olheiro, renovação e pênalti ok";
  return b;
};
