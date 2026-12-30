/* 343 (30/dez, Marcel): SUA CARREIRA NÃO SE PERDE NUMA ATUALIZAÇÃO.
   Na primeira vez que o jogo abre no dia, guarda uma cópia de cada save num lugar separado do aparelho (3 últimas de cada).
   Se um save quebrar ou a pessoa se arrepender, volta pra cópia em "Backup do save". Também pede ao navegador pra não apagar os dados.
   Não protege de limpar os dados do navegador nem de perder o celular: pra isso segue o arquivo de backup. */
var CP343={L:[]};
(function(){
 if(typeof SVDB==="undefined"||typeof SMODES==="undefined"||typeof indexedDB==="undefined"||!indexedDB)return;
 const N=3;let db=null,CONF=null,MSG="";
 const req=(m,f)=>new Promise((ok,no)=>{try{const t=db.transaction("c",m),r=f(t.objectStore("c"));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>no(t.error)}catch(e){no(e)}});
 const abre=()=>new Promise(ok=>{try{const r=indexedDB.open("elastico-copias",1);r.onupgradeneeded=()=>r.result.createObjectStore("c");r.onsuccess=()=>{db=r.result;ok(true)};r.onerror=r.onblocked=()=>ok(false)}catch(e){ok(false)}});
 const dia=t=>{const d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const lista=async()=>{const K=await req("readonly",s=>s.getAllKeys()),V0=await req("readonly",s=>s.getAll());CP343.L=K.map((k,i)=>({k,m:V0[i].m,t:V0[i].t,lb:V0[i].lb})).sort((a,b)=>b.t-a.t)};
 /* guarda se ainda não tem cópia de hoje; só save que abre */
 CP343.guarda=async(forca)=>{for(const m of SMODES){let s=null;try{s=mem[m]||SAVEIO.get(SKM(m))}catch(e){}if(!s)continue;const k=m+"|"+(forca?"antes-"+Date.now():dia(Date.now()));if(!forca&&CP343.L.some(x=>x.k===k))continue;let d=null;try{d=svParse(s)}catch(e){continue}if(!d||!d.S)continue;await req("readwrite",o=>o.put({m,t:Date.now(),lb:saveLabel(d),s},k))}
  await lista();for(const m of SMODES){for(const x of CP343.L.filter(y=>y.m===m).slice(N))await req("readwrite",o=>o.delete(x.k))}await lista()};
 CP343.volta=async k=>{const x=await req("readonly",s=>s.get(k));if(!x)return false;const d=svParse(x.s);if(!d||!d.S)return false;await CP343.guarda(true);d.t=Date.now();putLocal(x.m,d);if(typeof cloudQ==="function")cloudQ(x.m);return true};
 CP343.pronto=(async()=>{try{await SVDB.ready;if(!await abre())return false;await lista();await CP343.guarda();try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}if(scr==="home")render();return true}catch(e){logE(e);return false}})();
 const cart=()=>`<div class="cp3"><p class="small" style="margin:10px 0 6px"><b>Atualização não apaga a sua carreira.</b> Todo dia que você abre o jogo, ele guarda sozinho uma cópia de cada save neste aparelho, sempre as ${N} últimas. Se limpar os dados do navegador ou trocar de celular, só o arquivo de backup salva.</p>${MSG?`<p class="small planst">${esc(MSG)}</p>`:""}
  ${CP343.L.map(x=>`<div class="cp3L"><span><b>${esc(x.lb||MODN[x.m])}</b><small>${new Date(x.t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</small></span><button class="chip" data-act="cp3V" data-v="${esc(x.k)}">${CONF===x.k?"Confirmar":"Voltar pra esta"}</button></div>`).join("")}</div>`;
 {const _b=bkH;bkH=function(){const h=_b.apply(this,arguments),i=h.lastIndexOf("</details>");return i>=0?h.slice(0,i)+cart()+h.slice(i):h+cart()}}
 {const _c=clubAct;clubAct=function(a,v){if(a!=="cp3V")return _c.apply(this,arguments);bk.open=true;if(CONF!==v){CONF=v;MSG="Isso troca o save de agora por essa cópia. O de agora também fica guardado. Toque em Confirmar.";render();return true}
   CONF=null;CP343.volta(v).then(r=>{MSG=r?"Pronto. A cópia voltou: é só continuar.":"Essa cópia não abriu.";render()},()=>{MSG="Não deu pra voltar essa cópia.";render()});return true}}
 try{if(document.head&&document.createElement){const st=document.createElement("style");st.textContent=".cp3L{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}.cp3L small{display:block;color:#9AA7B4}.cp3L .chip{flex:0 0 auto}";document.head.appendChild(st)}}catch(e){}
})();
