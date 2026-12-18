/* sketch 72: primeiros 10 minutos e save claro.
   Tutorial: uma dica por tela na primeira vez (do modo ao primeiro jogo), em cartão no topo, com "Entendi" e "Pular o tutorial".
   Save claro: na central, quando foi salvo e onde; lembrete de backup a cada 10 partidas sem backup; explicação na tela inicial. */
const TUTK="prancheta-tut",BKK="prancheta-bk",BKN=10;
const TUT=[
 ["home",()=>true,"Bem-vindo! Comece pela Carreira: é o coração do jogo, com clube, mercado e anos de história. Copa e Temporada são partidas rápidas. O bloco Online e desafios fica mais embaixo."],
 ["cnew",()=>true,"Escolha o país, a divisão e o clube. Cada clube vem com uma meta da diretoria. Começar lá embaixo é mais difícil, e subir é o melhor do jogo. Depois escolha a dificuldade e o rosto do técnico."],
 ["setup",()=>true,"Formação e plano de jogo. O plano pronto preenche todas as instruções de uma vez; em Montar o meu você ajusta uma por uma. Nada fica preso: dá pra mudar antes de cada jogo e nas paradas."],
 ["draft",()=>true,"Sorteio do elenco: cada pacote traz alguns jogadores. Toque numa figurinha e depois numa vaga destacada no campo ou no banco. São 18 escolhas: 11 titulares e 7 no banco. A nota grande é o nível dele na posição."],
 ["hub",()=>!!(S&&S.season),"Esta é a central. Na aba Jogo está o próximo adversário e o botão de preparar. Em Time você mexe na escalação e no plano, em Clube no dinheiro e na estrutura, e em Mercado contrata quando a janela abre."],
 ["pre",()=>!!M,"Antes do jogo: veja o adversário, o plano que ele mais usa e onde o jogo se decide. Ajuste o seu time e toque em começar."],
 ["match",()=>!!(M&&M.paused),"Parada técnica! O jogo para algumas vezes. Aqui você troca jogadores, muda a formação ou o plano e ouve o auxiliar. Ele diz o que está dando errado."],
 ["sumula",()=>!!M,"Súmula: o resultado e o porquê. Em Ver a análise completa o jogo explica o que funcionou, o que não funcionou e quem rendeu. É assim que o time melhora."]];
function tutLoad(){try{return JSON.parse(localStorage.getItem(TUTK)||"null")||{d:{},off:false}}catch(e){return {d:{},off:false}}}
function tutSave(t){try{localStorage.setItem(TUTK,JSON.stringify(t))}catch(e){logE(e)}}
let TUTM=null;function tutSt(){return TUTM||(TUTM=tutLoad())}
function tutCur(){const t=tutSt();if(t.off)return null;const i=TUT.findIndex(x=>x[0]===scr&&!t.d[x[0]]&&x[1]());return i<0?null:i}
function tutH(){const i=tutCur();if(i==null)return "";const done=Object.keys(tutSt().d).length;
  return `<div class="card tut"><div class="tutH"><b>Dica ${Math.min(done+1,TUT.length)} de ${TUT.length}</b><button class="tutX" data-act="tutOff">Pular o tutorial</button></div><p style="margin:6px 0 10px">${esc(TUT[i][2])}</p><button class="chip" data-act="tutOk" data-v="${TUT[i][0]}">Entendi</button></div>`}
TUT.forEach(([k])=>{const f=V[k];if(typeof f!=="function"||f.tut)return;V[k]=function(){const h=f.apply(this,arguments),t=tutH();if(!t)return h;
  const m=h.match(/^\s*<div class="(top|heroArt)[\s\S]*?<\/div>(\s*<\/div>)?/);return m?h.replace(m[0],m[0]+t):t+h};V[k].tut=1});
/* ---- save claro ---- */
function bkLoad(){try{return JSON.parse(localStorage.getItem(BKK)||"null")||{}}catch(e){return {}}}
function bkMark(m){const b=bkLoad();b[m]={t:Date.now(),n:typeof ljLoad==="function"?ljLoad().ads.m:0};try{localStorage.setItem(BKK,JSON.stringify(b))}catch(e){logE(e)}}
const hhmm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
function saveLine(){const X=CS||S;if(!X||!["carr","temp"].includes(X.mode))return "";const i=memI[X.mode],b=bkLoad()[X.mode],n=typeof ljLoad==="function"?ljLoad().ads.m:0,since=b?n-b.n:n;
  const late=since>=BKN||SVFAIL;
  return `<div class="card saveC${late?" main":""}"><p class="small" style="margin:0"><b>${SVFAIL?"A memória do aparelho encheu e o último lance não foi salvo":i?"Salvo às "+hhmm(i.t):"Ainda não salvo"}</b>, neste aparelho e neste navegador. ${b?"Último backup: "+new Date(b.t).toLocaleDateString("pt-BR")+".":"Você ainda não fez backup."}</p>
  ${late?`<p class="small" style="margin:6px 0 8px">${SVFAIL?"Baixe o backup agora pra não perder nada.":pl(since,"partida","partidas")+" sem backup."} Se o navegador limpar os dados ou você trocar de aparelho, o jogo some. Guarde uma cópia:</p><button class="btn alt" data-act="bkOut" data-v="${X.mode}">Baixar o backup agora</button>`:""}</div>`}
{const _h=V.hub;V.hub=function(){const h=_h.apply(this,arguments),s=saveLine();if(!s)return h;const k=h.lastIndexOf('<div class="dock">');return k>=0?h.slice(0,k)+s+h.slice(k):h+s}}
{const _b=bkOut;bkOut=function(m){const r=_b(m);bkMark(m);return r}}
{const _k=bkH;bkH=function(){return _k().replace('<p class="muted small" style="margin:8px 0 10px">O backup é','<p class="small" style="margin:8px 0 6px"><b>Onde fica o seu jogo:</b> cada modo salva sozinho, depois de cada partida, só neste aparelho e neste navegador. Limpar os dados do navegador, usar outro navegador ou trocar de celular faz o save sumir. No app, com a conta, o save também vai pra nuvem.</p><p class="muted small" style="margin:0 0 10px">O backup é')}}
function guiaAct(a,v,b){
  if(a==="tutOk"){const t=tutSt();t.d[v]=1;tutSave(t);render();return true}
  if(a==="tutOff"){const t=tutSt();t.off=true;tutSave(t);render();return true}
  if(a==="tutOn"){TUTM={d:{},off:false};tutSave(TUTM);render();return true}
  return false}
{const _ca=clubAct;clubAct=function(a,v,b){if(guiaAct(a,v,b))return true;return _ca(a,v,b)}}
{const _o=onlineH;onlineH=function(){const t=tutSt(),n=Object.keys(t.d).length;return _o()+(t.off||n>=TUT.length?`<button class="chip" data-act="tutOn" style="margin:4px 0 12px">Ver as dicas do começo de novo</button>`:"")}}
if(scr==="home")render();
