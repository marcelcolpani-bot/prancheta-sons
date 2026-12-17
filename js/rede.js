/* sketch 68: duelo por código e camada de rede (sem nada de tela; telas no js/ui-online.js).
   Time vira código "PR1-" (JSON compacto em base64 + conferência), resultado vira "PRR-".
   NET é a porta do online: hoje roda no modo "local" (amigos de teste são bots, tudo fica no aparelho);
   quando existir o projeto no Firebase, basta preencher NETCFG.fb e trocar NETCFG.modo para "fb". */

RULES.duel={fine:true,inj:false,susp:false,red:true,chem:false};
const DLV=1,DLR=78; // versão do código; força do time sorteado do duelo (todo mundo parte do mesmo nível)
const DLPOOL=()=>fyS(CREG.slice()).slice(0,10).map(g=>["Olheiros "+g,"",DLR+R(-2,2),"CR"]);

/* ---- texto <-> código ---- */
const b64e=s=>{const u=new TextEncoder().encode(s);let b="";for(let i=0;i<u.length;i++)b+=String.fromCharCode(u[i]);return btoa(b).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
const b64d=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new TextDecoder().decode(u)};
function fnv(s){let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36).padStart(7,"0")}
/* sketch 88: assinatura com chave do jogo (sem servidor ainda dá pra forjar estudando o código, mas não basta recalcular o FNV público) */
const CDK="pr4nch3t4·88·";const fnvK=s=>fnv(CDK+s+CDK.length);
function cdEnc(pre,o){const j=b64e(JSON.stringify(o));return pre+j+"."+fnvK(pre+j)}
/* sketch 88: nome que vem de código é texto puro, curto e sem marcação */
const cleanN=(s,n)=>String(s==null?"":s).replace(/[<>&"'`\\]/g,"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,n||28);
/* lê qualquer código do jogo; aceita texto colado com sobra (mensagem do WhatsApp em volta, quebra de linha) */
function cdDec(txt,pre){const t=String(txt||"").replace(/\s+/g,"");const i=t.indexOf(pre);if(i<0)return {err:"Não achei um código "+pre.replace("-","")+" nesse texto."};
  const m=t.slice(i+pre.length).match(/^([A-Za-z0-9_-]+)\.([0-9a-z]{7})/);if(!m)return {err:"O código está cortado. Copie de novo, inteiro."};
  if(fnvK(pre+m[1])!==m[2])return {err:fnv(pre+m[1])===m[2]?"Esse código é de uma versão antiga. Peça um código novo.":"O código não confere: foi cortado ou mexido."};
  try{return {o:JSON.parse(b64d(m[1])),raw:pre+m[1]+"."+m[2]}}catch(e){return {err:"O código está quebrado."}}}

/* ---- time <-> objeto do código ---- */
const DLA=[...ATTR,"GOL"];
function dlPl(p,nat){return [p.name,p.short||p.name.split(" ")[0],p.pos.join("/"),DLA.map(k=>rd(p.a[k]||20)),Math.max(0,TRAITS.indexOf(p.trait)),p.ovr,nat||p.nat||"Brasil",p.age||0,p.ap&&p.ap.n||""]}
/* tira o time de uma partida montada (Carreira ou sorteado): titulares na escalação base, banco, plano, capitão, batedores */
function teamOf(X,meta){if(X.base)restoreBase(X);syncRoles(X);
  const car=X.car,nat=p=>p.nat||(car?"Brasil":(FLAGD&&FLAGD[p.country]?p.country:"Brasil"));
  const L=[],ix=p=>{if(!p)return -1;let k=L.indexOf(p);if(k<0){L.push(p);k=L.length-1}return k};
  const s=X.slots.map(z=>ix(z.p)),b=X.bench.map(ix),tk=X.takers||{},byId=id=>L.findIndex(p=>p.id===id);
  return {v:DLV,k:"t",n:(meta&&meta.n)||(car?car.me:"Seleção de Olheiros"),tc:(meta&&meta.tc)||(car&&car.tec)||"",src:(meta&&meta.src)||(car?"carr":"sort"),
    f:X.form,i:Object.assign(Z(),X.ins),r:X.slots.map(z=>z.role||0),p:L.map(p=>dlPl(p,nat(p))),s,b,
    tk:[byId(tk.fk),byId(tk.ck),byId(tk.pk)],c:X.cap!=null?byId(X.cap):-1,vc:X.vcap!=null?byId(X.vcap):-1,d:Date.now()}}
function dlMk(q,club){const [name,short,pos,av,ti,ovr,nat,age,ap]=q,a={};DLA.forEach((k,i)=>a[k]=av[i]);
  const p={ms:MS(),id:UID++,name,short,leg:false,pos:pos.split("/"),a,trait:TRAITS[ti]||TRAITS[0],team:club,country:nat,nat,sta:100,moral:0,nota:6,ovr};
  if(age)p.age=age;if(ap)p.ap={n:ap,t:1};return p}
function dlOk(o){return o&&o.k==="t"&&FORMS[o.f]&&Array.isArray(o.p)&&o.p.length>=11&&o.p.length<=30&&Array.isArray(o.s)&&o.s.length===11&&o.s.every(i=>i>=0&&i<o.p.length)&&o.p.every(q=>Array.isArray(q)&&q.length>=7&&Array.isArray(q[3])&&q[3].every(x=>x>=20&&x<=99))}
/* monta o lado de quem joga (o "S" do jogo) a partir do código */
function sOfTeam(o){const S=newRunLite(o.f,o.i,"duel");const P=o.p.map(q=>dlMk(q,o.n));
  S.slots.forEach((z,i)=>{z.p=P[o.s[i]];z.role=o.r[i]||0});S.bench=Array(NB).fill(null);(o.b||[]).slice(0,NB).forEach((k,i)=>{S.bench[i]=k>=0?P[k]:null});
  const id=k=>k>=0&&P[k]?P[k].id:null;S.takers={fk:id(o.tk[0]),ck:id(o.tk[1]),pk:id(o.tk[2])};S.cap=id(o.c);S.vcap=id(o.vc);S.dlName=o.n;S.dlTec=o.tc;S.dlP=P;return S}
function newRunLite(form,ins,mode){return {mode,rules:RULES[mode],pool:[],form,ins:Object.assign(Z(),ins),slots:mkSlots(form,ins),bench:Array(NB).fill(null),coins:0,round:NPICK+1,sel:null,stage:0,ent:0,taken:[],spin:false,takers:{fk:null,ck:null,pk:null}}}
/* monta o adversário comandado pela IA, com o plano do dono do time (não sorteia outro) */
function oppOfTeam(o){const X=sOfTeam(o),plan=planOf(X.ins,X,true)||"equil",hist={};hist[PLANS[plan]?plan:Object.keys(PLANS)[0]]=100;
  const star=X.slots.filter(z=>z.pos!=="GOL"&&z.p).sort((a,b)=>b.p.ovr-a.p.ovr)[0];
  return {name:o.n,key:"dl"+fnv(JSON.stringify(o.p)),form:o.f,slots:X.slots,hist,plan:Object.keys(hist)[0],ins:X.ins,star:star?star.p:X.slots[0].p,ent:4,opp:true,bench:X.bench,fixed:[],subs:0,form0:o.f,ref:0,takers:X.takers,cap:X.cap,dl:1}}
const dlOvr=o=>rd(o.s.reduce((a,k)=>a+o.p[k][5],0)/11);
const dlPlan=o=>{const X=sOfTeam(o),k=planOf(X.ins,X,true);return PLANS[k]?PLANS[k][0]:"Plano próprio"};
function teamCode(o){return cdEnc("PR1-",o)}
function teamRead(txt){const r=cdDec(txt,"PR1-");if(r.err)return r;if(!dlOk(r.o))return {err:"Esse código não traz um time válido."};
  if(typeof r.o.n!=="string"||!cleanN(r.o.n))return {err:"Esse código não traz um nome de time válido."};
  r.o.n=cleanN(r.o.n,60);r.o.tc=cleanN(r.o.tc,40);r.o.p.forEach(q=>{q[0]=cleanN(q[0],40);q[1]=cleanN(q[1],16);if(q[8]&&typeof q[8]==="object")q[8]={n:cleanN(q[8].n,24),t:Math.min(3,Math.max(0,+q[8].t||0))};else if(q[8]!=null)q[8]=cleanN(q[8],24)});
  {const all=[].concat(...r.o.p.map(q=>q[3])),n99=all.filter(x=>x>=98).length,avg=all.reduce((a,b)=>a+b,0)/all.length;if(n99>all.length*0.25||avg>93)return {err:"Esse time não existe no jogo: nível alto demais pra ser de verdade."}}if(r.o.v>DLV)return {err:"Esse time veio de uma versão mais nova do jogo. Atualize o seu."};r.h=fnv(r.raw);return r}

/* ---- partida sem tela (bots e conferência) ---- */
function dlSim(oa,ob,seed){const rs=seed!=null?rngPush(seed):null;try{
  const S=sOfTeam(oa),O=oppOfTeam(ob),M=startMatch(S,O);let g=0;while(!M.done&&g++<40){stepTick(S,M);M.paused=null}
  return {gf:M.gf,ga:M.ga,pens:M.pens||"",win:M.win,goals:M.goals.map(x=>[x.us?1:0,x.min,x.name])}}finally{if(rs)rngPop(rs)}}

/* ---- sorte com semente (desafio diário e conferência): troca o Math.random e devolve ---- */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function seedOf(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return h>>>0}
function rngPush(seed){const old=Math.random;Math.random=mulberry(typeof seed==="number"?seed:seedOf(String(seed)));return {old}}
function rngPop(r){if(r&&r.old)Math.random=r.old}

/* ---- resultado ---- */
/* quem jogou manda o código pro dono do time. a = quem desafiou, b = dono do time; h = conferência do código do time do dono */
function resCode(r){return cdEnc("PRR-",Object.assign({v:DLV,k:"r"},r))}
function resRead(txt){const x=cdDec(txt,"PRR-");if(x.err)return x;const o=x.o;if(!o||o.k!=="r"||typeof o.gf!=="number"||typeof o.ga!=="number")return {err:"Esse código não traz um resultado."};x.h=fnv(x.raw);return x}

/* ---- histórico de confrontos (no aparelho) ---- */
const DLK="prancheta-duelo";
function dlLoad(){try{const d=JSON.parse(localStorage.getItem(DLK)||"null");if(d&&d.v===1)return d}catch(e){logE(e)}return {v:1,me:null,mine:[],hist:[],seen:[],nome:""}}
function dlSave(d){try{localStorage.setItem(DLK,JSON.stringify(d))}catch(e){logE(e)}}
/* guarda um confronto do meu ponto de vista: eu (gf) x ele (ga) */
function dlAdd(d,e){if(e.id&&d.seen.includes(e.id))return false;if(e.id)d.seen.push(e.id);d.seen=d.seen.slice(-200);d.hist.unshift(e);d.hist=d.hist.slice(0,60);return true}
function dlTab(d){const T={};d.hist.forEach(e=>{const k=e.vs;const t=T[k]||(T[k]={vs:k,w:0,e:0,l:0,gf:0,ga:0,n:0,bot:!!e.bot});t.n++;t.gf+=e.gf;t.ga+=e.ga;
  const w=e.gf>e.ga||(e.gf===e.ga&&e.pw===1),l=e.gf<e.ga||(e.gf===e.ga&&e.pw===0);if(w)t.w++;else if(l)t.l++;else t.e++});return Object.values(T).sort((a,b)=>b.n-a.n)}

/* ============ NET: a porta do online ============ */
const NETCFG={modo:"local",fb:{apiKey:"",projectId:""}};
/* amigos de teste: bots com time próprio e jeito próprio de montar o plano. Mesmo nome = mesmo time em qualquer aparelho. */
const NBOTS=[["Tavinho do Bairro",76,"pressao","4-3-3","Bairro Alto FC"],["Juca Prancheteiro",79,"equil","4-4-2","Prancheteiros AC"],["Dona Cida",81,"posse","4-2-3-1","Cida Futebol Clube"],["Professor Ruço",84,"retranca","5-3-2","Academia do Ruço"]];
function botTeam(b){const rs=rngPush("bot:"+b[0]);try{const O=mkOppFrom([b[0],"",b[1],"CR"],b[1]);const pl=PLANS[b[2]]?b[2]:O.plan,fm=FORMS[b[3]]?b[3]:O.form0;
    const X=newRunLite(fm,planIns(pl),"duel");const all=[...O.slots.map(z=>z.p),...O.bench];X.slots.forEach(z=>{const i=all.findIndex(p=>p&&canPlay(p,z.pos));z.p=i>=0?all.splice(i,1)[0]:all.shift()});
    X.bench=all.concat(Array(NB).fill(null)).slice(0,NB);setRoles(X);X.slots.concat(X.bench).forEach(z=>{const p=z&&(z.p||z);if(p&&p.a){p.nat="Brasil"}});
    return teamOf(X,{n:b[4]||b[0],tc:"",src:"bot"})}finally{rngPop(rs)}}
const NETL={
  nome:"Teste no aparelho",
  conta(){const d=dlLoad();return {uid:"local",nome:d.nome||"Você",online:false}},
  entrar(nome){const d=dlLoad();d.nome=String(nome||"").slice(0,24);dlSave(d);return this.conta()},
  /* times de amigos pra desafiar */
  amigos(){return NBOTS.map(b=>({nome:b[0],bot:true,code:teamCode(botTeam(b))}))},
  /* publicar meu time: os amigos de teste jogam contra ele e o resultado cai na caixa */
  publicar(code){const r=teamRead(code);if(r.err)return {err:r.err};const d=dlLoad();d.box=d.box||[];
    NBOTS.forEach((b,i)=>{const id=r.h+":"+i;if((d.box||[]).some(x=>x.id===id)||d.seen.includes(id))return;const res=dlSim(botTeam(b),r.o);
      d.box.push({id,vs:b[0],bot:1,gf:res.ga,ga:res.gf,pw:res.pens?(res.win?0:1):null,pens:res.pens?res.pens.split(" a ").reverse().join(" a "):"",t:Date.now(),lado:"recebido"})});dlSave(d);return {n:NBOTS.length}},
  caixa(){const d=dlLoad(),b=d.box||[];d.box=[];let n=0;b.forEach(e=>{if(dlAdd(d,e))n++});dlSave(d);return n},
  /* resultado jogado contra o time de um amigo: no online vai pro servidor; aqui só fica no seu histórico */
  enviar(rc){return {ok:true}},
  salvarNuvem(modo,str){return {err:"Save na nuvem liga quando existir o servidor."}},
  /* liga de amigos: no modo local o documento da liga fica só no aparelho (js/liga.js) e os amigos são bots */
  ligaPut(L){return {ok:true}},ligaGet(id){return null},
  diaEnviar(day,code){return {ok:true}},
  ligaEntrar(code){return {err:"Entrar na liga de um amigo precisa do servidor. Por enquanto, crie a sua: as vagas são preenchidas por bots."}},
  baixarNuvem(modo){return {err:"Save na nuvem liga quando existir o servidor."}}
};
/* Firebase por REST (sem biblioteca): conta anônima com nome, documentos no Firestore.
   Não testado: só funciona com NETCFG.fb preenchido e fora do link (no app), porque o link bloqueia chamada pra fora. */
const NETFB={
  nome:"Servidor",tok:null,uid:null,
  async _post(u,b){const r=await fetch(u,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(b)});if(!r.ok)throw new Error("rede "+r.status);return r.json()},
  async _auth(){if(this.tok)return;const k=NETCFG.fb.apiKey,s=await this._post("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key="+k,{returnSecureToken:true});this.tok=s.idToken;this.uid=s.localId},
  _doc(p){return "https://firestore.googleapis.com/v1/projects/"+NETCFG.fb.projectId+"/databases/(default)/documents/"+p},
  /* extra: campos soltos fora do JSON, pra o servidor conseguir buscar (ex.: h, a conferência do time) */
  async _put(p,obj,extra){await this._auth();const f={j:{stringValue:JSON.stringify(obj)}};for(const k in extra||{})f[k]={stringValue:String(extra[k])};const r=await fetch(this._doc(p),{method:"PATCH",headers:{"content-type":"application/json",authorization:"Bearer "+this.tok},body:JSON.stringify({fields:f})});if(!r.ok)throw new Error("rede "+r.status);return true},
  async _get(p){await this._auth();const r=await fetch(this._doc(p),{headers:{authorization:"Bearer "+this.tok}});if(r.status===404)return null;if(!r.ok)throw new Error("rede "+r.status);const d=await r.json();return JSON.parse(d.fields.j.stringValue)},
  async conta(){await this._auth();const u=await this._get("users/"+this.uid);return {uid:this.uid,nome:u&&u.nome||"Você",online:true}},
  async entrar(nome){await this._auth();await this._put("users/"+this.uid,{nome});return this.conta()},
  async amigos(){const u=await this._get("users/"+this.uid)||{};const L=[];for(const f of u.amigos||[]){const t=await this._get("times/"+f);if(t)L.push({nome:t.nome,code:t.code})}return L},
  async publicar(code){const r=teamRead(code);if(r.err)return {err:r.err};const u=await this._get("users/"+this.uid)||{};await this._put("times/"+this.uid,{nome:u.nome||"",code,h:r.h,t:Date.now()},{h:r.h});return {n:0}},
  async caixa(){const b=await this._get("caixa/"+this.uid)||{L:[]},d=dlLoad();let n=0;(b.L||[]).forEach(e=>{if(dlAdd(d,e))n++});dlSave(d);await this._put("caixa/"+this.uid,{L:[]});return n},
  /* o servidor confere o resultado rodando a partida de novo com a semente (validação antiadulteração, bloco de 23/11) */
  async enviar(rc){const r=resRead(rc);if(r.err)return r;await this._put("resultados/"+r.h,{rc,uid:this.uid,t:Date.now()});return {ok:true}},
  async ligaPut(L){await this._put("ligas/"+L.id,L);await this._put("ligacod/"+L.code,{id:L.id});return {ok:true}},
  async ligaGet(id){return this._get("ligas/"+id)},
  /* desafio diário: um resultado por pessoa por dia; o servidor confere o código (função conferirDia) */
  async diaEnviar(day,code){await this._auth();await this._put("dia/"+day+"/r/"+this.uid,{code});return {ok:true}},
  /* entra numa vaga de bot: o servidor troca o bot pelo seu clube (regra de vaga e prazo de rodada ficam nas regras do Firestore) */
  async ligaEntrar(code){const x=await this._get("ligacod/"+code);if(!x)return {err:"Liga não encontrada."};const L=await this._get("ligas/"+x.id);return L?{L}:{err:"Liga não encontrada."}},
  async salvarNuvem(modo,str){await this._put("saves/"+this.uid+"_"+modo,{s:str,t:Date.now()});return {ok:true}},
  async baixarNuvem(modo){const d=await this._get("saves/"+this.uid+"_"+modo);return d?{s:d.s,t:d.t}:{err:"Sem save na nuvem."}}
};
/* chamada única: devolve sempre uma Promise, seja qual for o modo */
function net(fn,...a){const N=NETCFG.modo==="fb"&&NETCFG.fb.apiKey?NETFB:NETL;try{return Promise.resolve(N[fn](...a))}catch(e){return Promise.resolve({err:"Falhou: "+e.message})}}
const netName=()=>NETCFG.modo==="fb"&&NETCFG.fb.apiKey?NETFB.nome:NETL.nome;
