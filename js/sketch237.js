/* sketch 237 (20/dez, Marcel: "tá 1-0 pra mim, quando vejo tá 2-1 e eu nem vi o gol deles").
   Causa: quando o lance com o dedo (ou o pênalti, ou o cartão de ajuste) caía no mesmo minuto de um gol deles,
   a tela do lance abria por cima da cena do gol; ao fechar o lance (ou tocar em voltar ao jogo), o loop recomeçava
   e matava a cena no meio. Placar mudava, gol sumia.
   Correção: enquanto uma cena de gol/chance está rodando, nada abre por cima (sketch 205/211/230 checam fxBusy237)
   e ninguém reinicia o loop; quem chamou o loop é atendido quando a cena acaba. Se a cena morrer por outro motivo
   (saiu da tela, tutorial segurou), um vigia solta depois de 7 s sem passo novo. */
(function(){
 if(typeof playFx!=="function"||typeof loop!=="function")return;
 let busy=false,lastStep=0,poll=false;
 const now=()=>Date.now();
 const _pf=playFx;
 playFx=function(q,done){lastStep=now();if(!busy){busy=true;const d0=done;done=function(){busy=false;return d0.apply(this,arguments)}}return _pf.call(this,q,done)};
 const _lp=loop;
 function check(){poll=false;if(!busy)return;if(now()-lastStep>7000){busy=false;try{_lp()}catch(e){try{logE(e)}catch(x){}}return}poll=true;setTimeout(check,1000)}
 loop=function(){if(busy){if(now()-lastStep>7000){busy=false}else{if(!poll){poll=true;setTimeout(check,1000)}return}}return _lp.apply(this,arguments)};
 if(typeof go==="function"){const _go=go;go=function(){busy=false;return _go.apply(this,arguments)}}
 globalThis.fxBusy237=()=>busy&&now()-lastStep<=7000;
})();
