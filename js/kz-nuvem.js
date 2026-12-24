/* Kizukai · conta do estúdio + save na nuvem (Supabase), sem biblioteca externa.
   Liga no "save na conta" que o jogo já tem (ui-nuvem.js usa window.claude.use("db"/"user")):
   aqui o mesmo contrato é atendido pelo Supabase. Também guarda na conta os extras do aparelho
   (perfil, conquistas, loja, som etc.), pra quem troca de aparelho achar tudo.
   Carregar ANTES de dados.js. */
(function(){
"use strict";
const C=window.KZ_CFG||{};
const ON=!!(C.url&&C.key&&C.url.indexOf("__TROCAR")<0&&C.key.indexOf("__TROCAR")<0);
const JOGO=C.jogo||"prancheta";
const SK="kz-sessao",XK="kz-extras-t",MAIN=/^prancheta-save-v1/;
const base=ON?C.url.replace(/\/+$/,""):"";
let ses=null;try{ses=JSON.parse(localStorage.getItem(SK)||"null")}catch(e){ses=null}
const now=()=>Math.floor(Date.now()/1000);
function guarda(d){ses=d;try{d?localStorage.setItem(SK,JSON.stringify(d)):localStorage.removeItem(SK)}catch(e){}}
function sesDe(r){return{access_token:r.access_token,refresh_token:r.refresh_token,expires_at:r.expires_at||(now()+(r.expires_in||3600)),user:{id:r.user&&r.user.id,email:r.user&&r.user.email}}}
async function auth(path,body){
  const r=await fetch(base+"/auth/v1/"+path,{method:"POST",headers:{"apikey":C.key,"Content-Type":"application/json"},body:JSON.stringify(body)});
  let j={};try{j=await r.json()}catch(e){}
  if(!r.ok){const m=(j.msg||j.error_description||j.message||j.error||("erro "+r.status));const e=new Error(m);e.status=r.status;e.code=j.error_code||j.code||"";throw e}
  return j}
let refreshing=null;
async function token(force){
  if(!ses)throw Object.assign(new Error("sem sessão"),{code:"not_granted"});
  if(!force&&ses.expires_at-90>now())return ses.access_token;
  if(!refreshing)refreshing=auth("token?grant_type=refresh_token",{refresh_token:ses.refresh_token}).then(j=>{guarda(sesDe(j));return ses.access_token}).catch(e=>{if(e.status===400||e.status===401){guarda(null)}throw e}).finally(()=>{refreshing=null});
  return refreshing}
async function rest(method,q,body,extra,keep){
  for(let t=0;t<2;t++){
    const tk=await token(t>0);
    const h={"apikey":C.key,"Authorization":"Bearer "+tk,"Content-Type":"application/json"};Object.assign(h,extra||{});
    const r=await fetch(base+"/rest/v1/"+q,{method,headers:h,body:body?JSON.stringify(body):undefined,keepalive:!!keep});
    if(r.status===401&&t===0)continue;
    if(!r.ok){let j={};try{j=await r.json()}catch(e){}const e=new Error(j.message||("erro "+r.status));e.code=r.status===413?"quota_exceeded":r.status===400?"invalid_argument":"http_"+r.status;throw e}
    return r.status===204?null:r.json().catch(()=>null)}}
const enc=encodeURIComponent;
/* mesmo formato do db do jogo: collection(path).doc(id).get/set/delete */
function docs(col){return{doc(id){return{
  async get(){const a=await rest("GET","kz_docs?select=data&jogo=eq."+enc(JOGO)+"&col=eq."+enc(col)+"&id=eq."+enc(id));const d=a&&a[0];return{exists:!!d,data:()=>d?d.data:undefined}},
  async set(data,o){await rest("POST","kz_docs?on_conflict=user_id,jogo,col,id",{user_id:ses.user.id,jogo:JOGO,col,id,data},{"Prefer":"resolution=merge-duplicates,return=minimal"},o&&o.keep)},
  async delete(){await rest("DELETE","kz_docs?jogo=eq."+enc(JOGO)+"&col=eq."+enc(col)+"&id=eq."+enc(id),null,{"Prefer":"return=minimal"})}}}}}
const DB={collection:docs};

/* ---- extras do aparelho (tudo que começa com "prancheta", menos os saves principais, que já vão pelo jogo) ---- */
function extrasLe(){const kv={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&/^prancheta|^elastico-seuclube$/.test(k)&&!MAIN.test(k))kv[k]=localStorage.getItem(k)}}catch(e){}return kv}
let ultimo="";
async function extrasEnvia(keep){if(!ses)return;const kv=extrasLe(),s=JSON.stringify(kv);if(s===ultimo)return;const t=Date.now();
  try{await docs("kz/extras").doc("ls").set({t,kv},{keep});ultimo=s;localStorage.setItem(XK,String(t))}catch(e){}}
async function extrasPuxa(){
  const d=await docs("kz/extras").doc("ls").get();if(!d.exists)return false;const r=d.data()||{},lt=+(localStorage.getItem(XK)||0);
  if(!r.kv||!(r.t>lt))return false;
  try{for(const k of Object.keys(r.kv)){if(/^prancheta|^elastico-seuclube$/.test(k)&&!MAIN.test(k))localStorage.setItem(k,r.kv[k])}localStorage.setItem(XK,String(r.t))}catch(e){return false}
  ultimo=JSON.stringify(extrasLe());return true}
async function jogadorVisto(){try{await rest("POST","kz_jogadores?on_conflict=user_id,jogo",{user_id:ses.user.id,jogo:JOGO,email:ses.user.email,visto_em:new Date().toISOString()},{"Prefer":"resolution=merge-duplicates,return=minimal"})}catch(e){}}

/* ---- tela de entrada ---- */
const CSS=`#kzL{position:fixed;inset:0;z-index:99999;background:#0B0E13;color:#E9EEF3;display:flex;align-items:center;justify-content:center;padding:24px;font-family:"Space Grotesk",system-ui,sans-serif}
#kzL .bx{width:100%;max-width:360px}#kzL h1{font-size:2rem;margin:0 0 4px;letter-spacing:.5px}#kzL p{margin:0 0 16px;opacity:.85;font-size:.95rem;line-height:1.35}
#kzL label{display:block;font-size:.8rem;margin:10px 0 4px;opacity:.85}#kzL input{width:100%;box-sizing:border-box;font:inherit;font-size:1rem;padding:12px;border-radius:10px;border:2px solid #2C3845;background:#0E1217;color:#E9EEF3}
#kzL button{width:100%;font:inherit;font-weight:800;font-size:1rem;padding:13px;border-radius:12px;border:0;margin-top:14px;cursor:pointer}#kzL .p{background:#2EE6C4;color:#0B0E13}#kzL .s{background:transparent;color:#E9EEF3;border:2px solid #2C3845}
#kzL .m{min-height:1.2em;margin-top:12px;font-size:.88rem;color:#7FF5DE}#kzL .lg{font-size:.75rem;opacity:.6;margin-top:18px}#kzL a{color:#7FF5DE}
#kzC{position:fixed;left:10px;bottom:10px;z-index:9999;font:600 .72rem "Space Grotesk",system-ui,sans-serif;background:rgba(20,27,36,.85);color:#E9EEF3;border:1px solid #2C3845;border-radius:99px;padding:6px 10px;display:none;cursor:pointer}`;
function el(h){const d=document.createElement("div");d.innerHTML=h;return d.firstElementChild}
function telaEntrar(){
  const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
  const L=el(`<div id="kzL"><form class="bx" autocomplete="on"><h1 style="margin:0 0 10px"><img style="width:min(330px,96%);height:auto;display:block;margin:0 auto" src="img/ui/letreiro.webp" alt="Elástico FC" width="960" height="173"></h1><p>Entre com o seu e-mail pra jogar. O seu progresso fica guardado na sua conta e aparece em qualquer aparelho.</p>
  <label for="kzE">E-mail</label><input id="kzE" type="email" autocomplete="email" required>
  <label for="kzS">Senha (mínimo 6 caracteres)</label><input id="kzS" type="password" autocomplete="current-password" minlength="6" required>
  <button class="p" type="submit" data-k="in">Entrar</button><button class="s" type="button" data-k="up">Criar conta</button>
  <button class="s" type="button" data-k="esq" style="border:0;font-weight:600;font-size:.9rem;margin-top:6px;text-decoration:underline">Esqueci a senha</button>
  <div class="m" role="status"></div><div class="lg">Kizukai Studios · versão de teste. Ao continuar você concorda com os <a href="termos.html" target="_blank">Termos</a> e a <a href="privacidade.html" target="_blank">Política de Privacidade</a>.</div></form></div>`);
  const go=()=>document.body.appendChild(L);document.body?go():document.addEventListener("DOMContentLoaded",go);
  const f=L.querySelector("form"),msg=L.querySelector(".m"),E=L.querySelector("#kzE"),S=L.querySelector("#kzS");
  const trad=e=>{const m=String(e.message||"");if(/Invalid login/i.test(m))return "E-mail ou senha não conferem.";if(/already registered|already exists/i.test(m))return "Esse e-mail já tem conta. Toque em Entrar.";if(/Email not confirmed/i.test(m))return "Falta confirmar o e-mail: abra o link que chegou na sua caixa de entrada.";if(/Password should|weak/i.test(m))return "Senha fraca: use pelo menos 6 caracteres.";if(/rate|limit/i.test(m))return "Muitas tentativas. Espere um minuto e tente de novo.";if(/Failed to fetch|NetworkError/i.test(m))return "Sem conexão com o servidor. Confira a internet.";return "Não deu: "+m};
  async function entrar(novo){const email=E.value.trim(),senha=S.value;if(!email||senha.length<6){msg.textContent="Preencha o e-mail e uma senha de 6 ou mais caracteres.";return}
    msg.textContent=novo?"Criando a sua conta...":"Entrando...";
    try{let j;if(novo){j=await auth("signup",{email,password:senha});if(!j.access_token){msg.textContent="Conta criada. Confirme pelo link que chegou no seu e-mail e depois toque em Entrar.";return}}
      else j=await auth("token?grant_type=password",{email,password:senha});
      guarda(sesDe(j));msg.textContent="Carregando o seu progresso...";
      try{await extrasPuxa()}catch(e){}
      location.reload()}
    catch(e){msg.textContent=trad(e)}}
  f.addEventListener("submit",ev=>{ev.preventDefault();entrar(false)});
  L.querySelector('[data-k="up"]').addEventListener("click",()=>entrar(true));
  L.querySelector('[data-k="esq"]').addEventListener("click",async()=>{const email=E.value.trim();if(!email){msg.textContent="Escreva o seu e-mail no campo acima e toque de novo em Esqueci a senha.";E.focus();return}
    msg.textContent="Enviando o link...";
    try{await auth("recover?redirect_to="+encodeURIComponent("https://prancheta-kizukai.vercel.app/redefinir"),{email});msg.textContent="Se esse e-mail tiver conta, chegou um link pra criar uma senha nova. Confira também o spam."}
    catch(e){const t=String(e.message);msg.textContent=/authorized|sending|smtp|mail/i.test(t)?"Não deu pra mandar o e-mail agora. Fale com a Kizukai no grupo do teste que a gente troca a sua senha.":/rate|limit|seconds/i.test(t)?"Muitos pedidos agora. Espere alguns minutos e tente de novo.":trad(e)}});
}
function chipConta(){
  const st=document.createElement("style");st.textContent=CSS.split("\n").filter(l=>l.indexOf("#kzC")===0).join("\n")+`
#kzM{position:fixed;left:10px;bottom:46px;z-index:9999;background:#0B0E13;color:#E9EEF3;border:1px solid #2C3845;border-radius:12px;padding:10px;width:240px;font:500 .8rem "Space Grotesk",system-ui,sans-serif;display:none}
#kzM button{display:block;width:100%;margin-top:8px;font:700 .85rem "Space Grotesk",system-ui,sans-serif;padding:9px;border-radius:9px;border:1px solid #2C3845;background:transparent;color:#E9EEF3;cursor:pointer}#kzM .x{color:#F2A08F;border-color:#6B3A32}#kzM .m{margin-top:8px;color:#7FF5DE}`;document.head.appendChild(st);
  const c=el(`<button id="kzC" type="button" title="Sua conta"></button>`);c.textContent="👤 "+(ses.user.email||"conta");document.body.appendChild(c);
  const M=el(`<div id="kzM" role="dialog"><div>Conta: <b></b></div><button type="button" data-k="sair">Sair da conta</button><button type="button" class="x" data-k="exc">Excluir minha conta e o progresso</button><div class="m"></div></div>`);
  M.querySelector("b").textContent=ses.user.email||"";document.body.appendChild(M);
  const msg=M.querySelector(".m");let conf=0;
  c.addEventListener("click",()=>{M.style.display=M.style.display==="block"?"none":"block";conf=0;msg.textContent=""});
  M.querySelector('[data-k="sair"]').addEventListener("click",async()=>{msg.textContent="Guardando e saindo...";await extrasEnvia(false);guarda(null);location.reload()});
  M.querySelector('[data-k="exc"]').addEventListener("click",async()=>{if(!conf){conf=1;msg.textContent="Isso apaga a conta e todo o progresso salvo nela, sem volta. Toque de novo pra confirmar.";return}
    msg.textContent="Excluindo...";try{await rest("POST","rpc/kz_excluir_conta",{},{});guarda(null);try{for(const k of Object.keys(localStorage))if(/^prancheta|^elastico-seuclube$|^kz-/.test(k))localStorage.removeItem(k);indexedDB.deleteDatabase("elastico-saves")}catch(e){}msg.textContent="Conta excluída.";setTimeout(()=>location.reload(),1200)}
    catch(e){msg.textContent="Não deu pra excluir agora. Escreva pra kizukaistudios@gmail.com que a gente apaga."}});
  setInterval(()=>{let home=false;try{home=(typeof scr!=="undefined"&&scr==="home")}catch(e){}c.style.display=home?"block":"none";if(!home)M.style.display="none"},800)}
/* ---- liga tudo ---- */
if(!ON){window.KZ={on:false};return}
if(!ses||!ses.user||!ses.user.id){window.KZ={on:true,logado:false};telaEntrar();return}
window.claude={use:async k=>k==="db"?DB:k==="user"?{id:async()=>ses.user.id}:null};
window.KZ={on:true,logado:true,email:ses.user.email,jogo:JOGO,rpc:(n,b)=>rest("POST","rpc/"+n,b),sair:()=>{guarda(null);location.reload()}};
token(false).catch(e=>{if(!ses){telaEntrar()}});
const boot=async()=>{
  chipConta();jogadorVisto();
  try{if(!sessionStorage.getItem("kz-puxou")){sessionStorage.setItem("kz-puxou","1");if(await extrasPuxa()){location.reload();return}}}catch(e){}
  ultimo=ultimo||"";setInterval(()=>extrasEnvia(false),45000);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")extrasEnvia(true)});
  addEventListener("pagehide",()=>extrasEnvia(true))};
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot();
})();
