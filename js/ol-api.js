/* ol-api.js (21/dez): a tomada do servidor.
   O jogo fala com o online só por aqui. Hoje o modo é "local": tudo roda no celular, com bots que seguem as mesmas regras
   (js/ol-regras.js). Quando o servidor ligar, troca OLAPI.mode pra "servidor" e preenche OLAPI.conn com as funções do
   Firebase (server/functions/index.js). As telas não mudam.
   Eventos que o jogo já manda (e o servidor vai receber):
     visto        abriu o app (status ativo / afastado / congelado)
     proposta     mandou proposta de compra {jogador, clube, valor}
     resposta     clube respondeu {chave, estado}
     fechou       contratação fechada {jogador, clube, valor, janela}
     venda        vendeu {jogador, clube, valor, janela}
     escalacao    deixou o time pronto pro próximo jogo
   Pedidos que o servidor vai responder (no local, o próprio jogo responde): liga, calendario, propostas, livres. */
(function(root){
 const API={mode:"local",conn:null,fila:[],ouvintes:{}};
 API.on=(ev,f)=>{(API.ouvintes[ev]=API.ouvintes[ev]||[]).push(f)};
 /* manda um evento; no local fica numa fila curta (pra depuração) e avisa quem estiver ouvindo */
 API.emit=(ev,dados)=>{const x={ev,dados:dados||{},t:Date.now()};API.fila.push(x);if(API.fila.length>200)API.fila.shift();
  (API.ouvintes[ev]||[]).forEach(f=>{try{f(x.dados)}catch(e){}});
  if(API.mode==="servidor"&&API.conn&&typeof API.conn.enviar==="function"){try{API.conn.enviar(ev,x.dados)}catch(e){}}};
 /* pedido com resposta: no local resolve com a função local; no servidor chama a função remota */
 API.pedir=(nome,args,local)=>{if(API.mode==="servidor"&&API.conn&&typeof API.conn.pedir==="function")return API.conn.pedir(nome,args);
  try{return Promise.resolve(local?local(args):null)}catch(e){return Promise.reject(e)}};
 root.OLAPI=API;
})(typeof globalThis!=="undefined"?globalThis:this);
