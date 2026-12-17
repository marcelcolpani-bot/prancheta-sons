/* Kizukai · analytics V1 (sem ferramenta externa: grava no Supabase da Kizukai).
   Só registra quem está logado. Eventos: abertura, tela (troca de tela, sem repetir), modo (começou um modo),
   sessao_fim (duração da sessão). Fila em memória, envio a cada 20 s e ao sair. Nada de dado pessoal além do usuário. */
(function(){
"use strict";
const C=window.KZ_CFG||{};
if(!window.KZ||!window.KZ.logado)return;
let ses=null;try{ses=JSON.parse(localStorage.getItem("kz-sessao")||"null")}catch(e){}
if(!ses||!ses.user)return;
const JOGO=C.jogo||"prancheta",base=C.url.replace(/\/+$/,"");
const SID=Math.random().toString(36).slice(2,10)+Date.now().toString(36),T0=Date.now();
const fila=[];let ultTela="",ultModo="",enviando=false;
const plat=(()=>{try{return /android/i.test(navigator.userAgent)?"android":/iphone|ipad/i.test(navigator.userAgent)?"ios":"web"}catch(e){return "web"}})();
const app=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
function ev(nome,dados){fila.push({jogo:JOGO,sessao:SID,evento:nome,dados:Object.assign({plat,app},dados||{}),criado_em:new Date().toISOString()});if(fila.length>40)envia(false)}
async function envia(keep){if(!fila.length||enviando)return;enviando=true;const lote=fila.splice(0,fila.length);
  try{let tk="";try{tk=JSON.parse(localStorage.getItem("kz-sessao")||"null").access_token}catch(e){}
    if(!tk)throw 0;
    const r=await fetch(base+"/rest/v1/kz_eventos",{method:"POST",keepalive:!!keep,headers:{"apikey":C.key,"Authorization":"Bearer "+tk,"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify(lote)});
    if(!r.ok&&r.status!==401&&r.status!==403)throw 0}
  catch(e){if(!keep&&fila.length<200)fila.unshift(...lote)}
  enviando=false}
window.KZ.ev=ev;
ev("abertura",{ref:document.referrer?new URL(document.referrer).hostname:""});
setInterval(()=>{
  let s="",m="";try{s=(typeof scr!=="undefined"&&scr)||""}catch(e){}try{m=(typeof S!=="undefined"&&S&&S.mode)||""}catch(e){}
  if(s&&s!==ultTela){ultTela=s;ev("tela",{tela:s})}
  if(m&&m!==ultModo){ultModo=m;ev("modo",{modo:m})}
},1500);
setInterval(()=>envia(false),20000);
const fim=()=>{ev("sessao_fim",{seg:Math.round((Date.now()-T0)/1000),ultima_tela:ultTela});envia(true)};
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")fim()});
addEventListener("pagehide",fim);
})();
