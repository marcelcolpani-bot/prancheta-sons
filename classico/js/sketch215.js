/* sketch 215: revisão geral, leva 1 (aprendizados Disney: uma luz por tela, uma história por vez, nada de contradição).
   - Uma luz por tela: no Início, hub, pré-jogo e súmula só UM botão fica dourado cheio (o do rodapé, ou o primeiro
     da tela quando não há rodapé). Os outros viram contorno dourado: continuam visíveis, mas não brigam pelo olho.
   - Início: a Carreira (o jogo principal) sobe pro topo dos modos, logo depois do convite de primeira vez; o desafio
     da semana e o "Pra você" vêm depois. Sai o "Nome provisório" do rodapé. Botão de som deixa de ser dourado.
   - Setup: some o seletor "Tamanho de cada temporada" quando só existe uma opção.
   - Reunião da diretoria: os pedidos viram botões largos, um embaixo do outro (antes eram bolinhas espremidas). */
var M215={};
(function(){
 const SCR=["home","hub","pre","sumula","report","cnew","setup"];
 function oneLight(app){const all=[...app.querySelectorAll(".btn")].filter(b=>!b.classList.contains("alt")&&!b.classList.contains("ghost")&&!b.closest(".tq211,.ft214,.modal,.sheet,[role=dialog]")&&b.offsetParent!==null);
  all.forEach(b=>b.classList.remove("g1o"));if(all.length<2)return;
  const dock=all.find(b=>b.closest(".dock"));const keep=dock||all[0];all.forEach(b=>{if(b!==keep&&!b.closest(".dock"))b.classList.add("g1o")})}
 function home(app){if(!app.dataset)return;if(app.dataset.h215===String(app.childElementCount)+":"+(app.firstElementChild&&app.firstElementChild.className))return;
  const q=s=>app.querySelector(":scope > "+s),hero=q(".heroArt"),first=q(".tu2Ofe"),main=q(".v2Main"),ch=q(".chHome"),pv=q(".pvC"),nov=q(".v2Nov");
  if(main){const anchor=first||hero;if(anchor&&anchor.nextElementSibling!==main)anchor.after(main);
   if(ch&&main.nextElementSibling!==ch)main.after(ch);if(pv&&ch&&ch.nextElementSibling!==pv)ch.after(pv);if(nov&&pv&&pv.nextElementSibling!==nov)pv.after(nov)}
  app.querySelectorAll(":scope > p.sec").forEach(p=>{if(/Nome provisório/.test(p.textContent))p.textContent=p.textContent.replace(/Nome provisório\.\s*/,"")});
  app.dataset.h215=String(app.childElementCount)+":"+(app.firstElementChild&&app.firstElementChild.className)}
 function setup(app){app.querySelectorAll(".cnLen").forEach(c=>{if(c.querySelectorAll(".len").length<2)c.style.display="none"})}
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined"||!document.getElementById)return r;const app=document.getElementById("app");if(!app||!app.querySelectorAll)return r;
   const s=typeof scr!=="undefined"?scr:"";if(s==="home")home(app);if(s==="setup"||s==="cnew")setup(app);if(SCR.includes(s))oneLight(app)}catch(e){logE(e)}return r};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 html body #app .btn.g1o,html body .btn.g1o{background:transparent!important;background-image:none!important;color:#F2C94C!important;border:1.5px solid rgba(242,201,76,.7)!important;box-shadow:none!important;text-shadow:none!important}
 .v2Main{display:flex;flex-direction:column}.v2Main > .mode[data-v="carr"]{order:-1;min-height:150px}
 .v2Main > .mode[data-v="carr"]::after{content:"O jogo principal";position:absolute;top:10px;right:12px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;background:#F2C94C;color:#1a1300;padding:3px 7px;border-radius:999px;font-weight:800}
 .v2Main > .mode{position:relative}
 html body #app .chip[data-act="snd"]{background:transparent!important;background-image:none!important;color:inherit!important;border:1px solid rgba(255,255,255,.18)!important;box-shadow:none!important}
 html body #app [data-act="bdAsk"].chip{flex:1 1 100%!important;width:100%;border-radius:12px!important;min-height:44px;text-align:left;padding:10px 14px!important;aspect-ratio:auto!important}`;document.head.appendChild(st)}}catch(e){}
})();
