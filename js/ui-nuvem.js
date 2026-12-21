/* ---- save na conta (db) e backup em arquivo ---- */
let CDB=null,CUID=null,DLS=null;const CH=150000,cloud={st:"wait",meta:{},busy:false,pend:new Set(),tm:null,last:0},bk={open:false,msg:"",code:""};
const b64=u=>{let s="";for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const unb64=s=>{s=String(s).replace(/[^A-Za-z0-9+\/_-]/g,"").replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
/* gunzip próprio: abrir o backup não pode depender do navegador do aparelho ter DecompressionStream */
const GZO=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],GZL=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],GZLE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],GZD=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],GZDE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
function gunzip(d){if(d[0]!==31||d[1]!==139||d[2]!==8)throw new Error("gzip");const fl=d[3];let p=10;if(fl&4)p+=2+(d[p]|d[p+1]<<8);if(fl&8){while(d[p++]);}if(fl&16){while(d[p++]);}if(fl&2)p+=2;
  let bb=0,bc=0,out=new Uint8Array(Math.max(1024,d.length*6)),n=0,fin=0;
  const room=k=>{if(n+k>out.length){const o=new Uint8Array(Math.max(out.length*2,n+k));o.set(out.subarray(0,n));out=o}};
  const bits=k=>{while(bc<k){if(p>=d.length)throw new Error("fim");bb|=d[p++]<<bc;bc+=8}const v=bb&((1<<k)-1);bb>>>=k;bc-=k;return v};
  const build=L=>{const cnt=new Uint16Array(16),off=new Uint16Array(16),sym=new Uint16Array(L.length);for(let i=0;i<L.length;i++)cnt[L[i]]++;cnt[0]=0;for(let i=1;i<16;i++)off[i]=off[i-1]+cnt[i-1];for(let i=0;i<L.length;i++)if(L[i])sym[off[L[i]]++]=i;return{cnt,sym}};
  const dec=t=>{let code=0,first=0,idx=0;for(let l=1;l<16;l++){code|=bits(1);const c=t.cnt[l];if(code-c<first)return t.sym[idx+(code-first)];idx+=c;first+=c;first<<=1;code<<=1}throw new Error("huff")};
  do{fin=bits(1);const ty=bits(2);
    if(ty===0){bb=0;bc=0;const len=d[p]|d[p+1]<<8;p+=4;if(p+len>d.length)throw new Error("fim");room(len);out.set(d.subarray(p,p+len),n);n+=len;p+=len}
    else if(ty===1||ty===2){let lt,dt;
      if(ty===1){const L=new Uint8Array(288);for(let i=0;i<288;i++)L[i]=i<144?8:i<256?9:i<280?7:8;lt=build(L);dt=build(new Uint8Array(30).fill(5))}
      else{const hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,cl=new Uint8Array(19);for(let i=0;i<hc;i++)cl[GZO[i]]=bits(3);const ct=build(cl),L=new Uint8Array(hl+hd);
        for(let i=0;i<hl+hd;){const y=dec(ct);if(y<16)L[i++]=y;else{let r,v=0;if(y===16){if(!i)throw new Error("rep");v=L[i-1];r=3+bits(2)}else r=y===17?3+bits(3):11+bits(7);if(i+r>hl+hd)throw new Error("rep");while(r--)L[i++]=v}}
        lt=build(L.subarray(0,hl));dt=build(L.subarray(hl))}
      for(;;){let y=dec(lt);if(y<256){room(1);out[n++]=y}else if(y===256)break;else{y-=257;if(y>28)throw new Error("len");const len=GZL[y]+bits(GZLE[y]),z=dec(dt);if(z>29)throw new Error("dist");const dist=GZD[z]+bits(GZDE[z]);if(dist>n)throw new Error("dist");room(len);for(let i=0;i<len;i++,n++)out[n]=out[n-dist]}}}
    else throw new Error("bloco")}while(!fin);
  return out.subarray(0,n)}
async function pack(str){try{if(typeof CompressionStream==="undefined")throw 0;const cs=new Blob([str]).stream().pipeThrough(new CompressionStream("gzip"));return "gz:"+b64(new Uint8Array(await new Response(cs).arrayBuffer()))}catch(e){return "b6:"+b64(new TextEncoder().encode(str))}}
async function unpack(s){const k=s.slice(0,3);if(k!=="gz:"&&k!=="b6:")throw new Error("formato");const u=unb64(s.slice(3));if(k==="b6:")return new TextDecoder().decode(u);
  try{return new TextDecoder().decode(gunzip(u))}catch(e){if(typeof DecompressionStream==="undefined")throw e;return await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text()}}
const ccol=()=>CDB.collection("data/users/"+CUID);
function cloudQ(m){if(cloud.st!=="on"||!SMODES.includes(m))return;cloud.pend.add(m);clearTimeout(cloud.tm);cloud.tm=setTimeout(cloudFlush,2500)}
async function cloudFlush(){if(cloud.busy||cloud.st!=="on")return;cloud.busy=true;let m=null,again=0;
  try{while(cloud.pend.size){m=cloud.pend.values().next().value;cloud.pend.delete(m);const str=mem[m];if(!str)continue;
      const old=cloud.meta[m]||{},set=old.set==="a"?"b":"a",pk=await pack(str),n=Math.ceil(pk.length/CH),inf=memI[m]||{};
      for(let i=0;i<n;i++)await ccol().doc(m+"_"+set+"_"+i).set({s:pk.slice(i*CH,(i+1)*CH)});
      const meta={set,n,t:inf.t||Date.now(),lb:inf.lb||""};await ccol().doc(m+"_meta").set(meta);cloud.meta[m]=meta;cloud.last=Date.now()}}
  catch(e){const c=e&&e.code;if(c==="invalid_argument")cloud.st="ro";else if(c==="quota_exceeded")cloud.st="full";else if(c==="revoked"||c==="not_granted"||c==="capability_disabled"||c==="capability_removed")cloud.st="off";else{if(m)cloud.pend.add(m);again=20000}}
  cloud.busy=false;if(cloud.st==="on"&&cloud.pend.size){clearTimeout(cloud.tm);cloud.tm=setTimeout(cloudFlush,again||2500)}if(scr==="home")render()}
function cloudDel(m){delete cloud.meta[m];cloud.pend.delete(m);if(cloud.st==="on")ccol().doc(m+"_meta").delete().catch(()=>{})}
async function cloudGet(m){const cm=cloud.meta[m];let s="";for(let i=0;i<cm.n;i++){const d=await ccol().doc(m+"_"+cm.set+"_"+i).get();if(!d.exists)return null;s+=d.data().s}return svParse(await unpack(s))}
function putLocal(m,d){const str=svStr(d);mem[m]=str;memI[m]={t:d.t||Date.now(),lb:saveLabel(d)};try{SAVEIO.set(SKM(m),str);SVFAIL=false}catch(e){SVFAIL=true}}
async function cloudInit(){if(!window.claude||!window.claude.use){cloud.st="off";return}try{await SVDB.ready}catch(e){}setTimeout(()=>{if(cloud.st==="wait"){cloud.st="off";if(scr==="home")render()}},9000);
  try{if(!window.claude||!window.claude.use){cloud.st="off";return}
    const [db,user,dl]=await Promise.all([window.claude.use("db"),window.claude.use("user"),window.claude.use("downloads")]);DLS=dl;
    const id=user?await user.id():null;if(!db||!id){cloud.st="off";return}CDB=db;CUID=id;
    for(const m of SMODES){const d=await ccol().doc(m+"_meta").get();if(d.exists)cloud.meta[m]=d.data()}
    cloud.st="on";
    for(const m of SMODES){const cm=cloud.meta[m],loc=loadSave(m),lt=loc?(loc.t||1):0;
      if(cm&&cm.t>lt+1500){const d=await cloudGet(m);if(d&&d.S)putLocal(m,d)}
      else if(loc&&(!cm||lt>cm.t+1500)){if(!loc.t)loc.t=Date.now();putLocal(m,loc);cloudQ(m)}}}
  catch(e){if(cloud.st==="wait")cloud.st="off"}
  finally{if(scr==="home")render()}}
const MODN={carr:"Carreira",temp:"Temporada",copa:"Copa Mundial",ol:"Campeonato online"};
function cloudTxt(){return cloud.st==="wait"?"Procurando seu save na conta. Só um instante.":cloud.st==="on"?"Save na conta ligado: o progresso fica na sua conta e aparece em qualquer aparelho em que você entrar."+(cloud.pend.size||cloud.busy?" Enviando agora.":cloud.last?" Último envio às "+new Date(cloud.last).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})+".":""):cloud.st==="full"?"O espaço do save na conta encheu. Por enquanto o progresso fica só neste aparelho. Baixe um backup.":"Aqui o progresso fica só neste aparelho e pode sumir. Baixe um backup de vez em quando, logo abaixo."}
function bkH(){const L=SMODES.map(m=>[m,loadSave(m)]).filter(x=>x[1]);
  return `<details class="card" ${bk.open?"open":""}><summary>Backup do save</summary><p class="muted small" style="margin:8px 0 10px">O backup é um arquivo de texto com o seu progresso. Guarde nos Arquivos ou mande para você mesmo. Se o save sumir, é só carregar o arquivo aqui.</p>
 ${L.map(([m,d])=>`<button class="btn alt" data-act="bkOut" data-v="${m}" style="margin-bottom:8px">Baixar backup: ${esc(saveLabel(d)||MODN[m])}</button>`).join("")||'<p class="small" style="margin:0 0 8px">Nenhum save para guardar ainda.</p>'}
 <div class="lb" style="margin-top:6px">Carregar um backup</div><button class="btn alt" data-act="bkFile" style="margin-bottom:8px">Escolher o arquivo do backup</button>
 <textarea data-bk="txt" rows="3" placeholder="Ou cole aqui o código do backup" style="width:100%;font:inherit;font-size:.8rem;border:2px solid var(--line);border-radius:8px;background:transparent;color:inherit;padding:8px">${bk.code?esc(bk.code):""}</textarea>
 <button class="chip" data-act="bkIn" style="width:100%;margin-top:6px">Carregar o código colado</button>${bk.msg?`<p class="small planst">${esc(bk.msg)}</p>`:""}</details>`}
async function bkOut(m){bk.open=true;bk.code="";const str=mem[m]||(()=>{try{return SAVEIO.get(SKM(m))}catch(e){return null}})();if(!str){bk.msg="Não achei esse save.";render();return}
  const code="PRANCHETA:"+m+":"+await pack(str),fn="prancheta-"+String(MODN[m]||m).toLowerCase().replace(/\s+/g,"-")+".txt";
  try{if(!DLS)throw 0;await DLS.save({filename:fn,data:code});bk.msg="Backup salvo. Guarde o arquivo "+fn+"."}
  catch(e){if(e&&e.code==="declined"){bk.msg="Você cancelou. Nada foi salvo."}else if(code.length>40&&typeof bkFile==="function"&&bkFile(fn,code)){bk.msg="Backup baixado: "+fn+". Guarde o arquivo."}else{bk.code=code;try{await navigator.clipboard.writeText(code);bk.msg="Código do backup copiado. Cole num lugar seguro, como as Notas."}catch(e2){bk.msg="Não deu para baixar aqui. O código do backup está na caixa acima: selecione tudo, copie e guarde."}}}
  render()}
/* cada etapa da leitura tem a sua mensagem, com um código (B1 a B6) pra dar pra saber onde parou */
const BKE={B1:"Não chegou nada para ler: o arquivo veio vazio ou o aparelho não deixou abrir. Abra o arquivo, copie tudo e cole na caixa abaixo.",B2:"Isso não é um backup do Elástico FC: o arquivo não começa com a marca de backup do jogo.",B3:"O backup é de um modo que esta versão não conhece.",B4:"O backup chegou cortado ou alterado e não abriu. Confira se é o arquivo inteiro.",B5:"O backup abriu, mas o conteúdo veio quebrado.",B6:"O backup abriu, mas não tem um jogo salvo dentro."};
function bkClean(t){t=String(t||"").replace(/[\s\u200b-\u200d\ufeff]/g,"");const i=t.indexOf("PRANCHETA:");return i<0?"":t.slice(i)}
async function bkIn(txt){bk.open=true;bk.code="";let st="B1",n=0;
  try{const raw=String(txt||"");n=raw.trim().length;if(!n)throw 0;st="B2";txt=bkClean(raw);if(!txt)throw 0;const a=txt.indexOf(":"),b=txt.indexOf(":",a+1),m=txt.slice(a+1,b);st="B3";if(b<0||!SMODES.includes(m))throw 0;
    st="B4";const js=await unpack(txt.slice(b+1));st="B5";const d=svParse(js);st="B6";if(!d||!d.S||d.S.mode!==m||!saveLabel(d))throw 0;d.t=Date.now();putLocal(m,d);cloudQ(m);bk.msg="Backup carregado: "+saveLabel(d)+". Toque em Continuar lá em cima."}
  catch(e){bk.msg=BKE[st]+" (código "+st+", "+n+" caracteres lidos)"}
  render();window.scrollTo(0,0)}
/* o campo de arquivo fica fora da tela desenhada: se a tela redesenhar com a janela de arquivos aberta, a escolha não se perde */
let bkFI=null;
function bkRead(f){bk.open=true;bk.msg="Lendo "+(f.name||"o arquivo")+"...";render();
  const viaFR=()=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result||""));r.onerror=()=>no(r.error);r.readAsText(f)});
  (f.text?f.text().catch(viaFR):viaFR()).then(bkIn,()=>bkIn(""))}
function bkPick(){if(!bkFI){bkFI=document.createElement("input");bkFI.type="file";bkFI.style.cssText="position:fixed;left:-9999px;top:0;opacity:0";bkFI.addEventListener("change",()=>{const f=bkFI.files&&bkFI.files[0];if(f)bkRead(f)});document.body.appendChild(bkFI)}bkFI.value="";bkFI.click()}
