/* sketch 259 (22/dez, Marcel: "sim" pro filtro de palavrão no nome do clube, antes dos testers).
   1. Trava na entrada: clube online (nome, apelido e estádio), time do ranking, nome nos duelos, clube e liga de amigos.
      Clube só offline continua livre: ninguém mais vê.
   2. Máscara na saída: nome ofensivo que vier de fora (ranking, código de duelo, liga) aparece trocado por um neutro,
      mesmo que alguém fure a trava. O que vai pro servidor também sai limpo.
   Regra: na dúvida, deixa passar. Pinto, Rola, Pica-Pau, Macaca, Cuiabá, Disputa e Reputação são nomes normais. */
var M259={};
(function(){
 const LT={"0":"o","1":"i","3":"e","4":"a","5":"s","7":"t","@":"a","$":"s","!":"i","€":"e"};
 const sem=s=>String(s==null?"":s).normalize("NFKD").replace(/[\u0300-\u036f\u200b-\u200f\u2060\ufeff]/g,"").toLowerCase();
 /* palavra inteira (ou com o fim previsto) */
 const W=/^(?:cus?|cuz(?:ao|oes|inhos?|udos?|udas?)|put[ao]s?|caraios?|fud(?:er|eu|ido|ida)|put(?:aria|arias|eiros?|inhas?|ona|onas)|porras?|fod(?:a|as|er|e|eu|ase|asse|ao|ido|ida|idos|idas|edor|edores|edora)|bostas?|bucetas?|bocetas?|bucetinhas?|xoxotas?|xerecas?|pirocas?|pirocudos?|picudos?|rolud[oa]s?|cacetudos?|viad(?:o|os|inho|inhos|agem|ao)|bichonas?|sapatao|sapatoes|penis|vaginas?|sexo|anal|vadias?|esperma|porn[oô]?s?|pornografi[ac]o?s?|nazi(?:s|sta|stas|smo)?|tarados?|taradas?|mongol(?:oide|oides)|retardad[oa]s?|aleijad[oa]s?|suicidio|suicidas?|fdps?|vsfd?|vtnc|vtmnc|tmnc|pqp|krl|krlh|shit(?:s|ty)?|cunts?|whores?|sluts?|bitch(?:es)?|fag(?:got|gots)|pussy|pussies|assholes?|rapists?|niggas?|niggers?|put[ao]madre|mierdas?|pendej[oa]s?|maricon(?:es)?|cabron(?:es)?)$/;
 /* pedaço que não aparece em nome normal */
 const C=/caralh|karalh|carai?ho$|buceta|boceta|punhet|boquet[ei]|siriric|arrombad|filh[oa]d[ae]put|fi(?:lh)?adaput|putaqu?e?par|paunocu|tomarn?ocu|tomanocu|vainocu|noseucu|noteucu|nomeucu|vaisefod|vaitomar|sefoder|merda|estupr|pedofil|boiola|traveco|hitler|holocaust|gozada|gozarna|fuck|motherf|crioulad|pretofed|macacofed|matarpret/;
 function ruim(t){const s=sem(t);if(!s.trim())return false;
  const tk=s.split(/[^a-z0-9@$!€]+/).filter(Boolean),L=[];
  tk.forEach(w=>{const pt=w.replace(/^[!]+|[!]+$/g,"");if(!/[a-z]/.test(pt))return;L.push(pt.replace(/[^a-z]/g,""),pt.replace(/[013457@$!€]/g,c=>LT[c]))});
  /* letras soltas: "p u t a", "f.d.p" */
  let r="";tk.concat("--").forEach(w=>{if(w.length===1)r+=LT[w]||w;else{if(r.length>=3)L.push(r);r=""}});
  const um=w=>w.replace(/(.)\1+/g,"$1"),dois=w=>w.replace(/(.)\1{2,}/g,"$1$1");
  if(L.some(w=>w&&(W.test(w)||W.test(dois(w))||W.test(um(w))||C.test(w)||C.test(um(w)))))return true;
  /* expressão com espaço no meio: só a lista de pedaços longos, e só quando a frase inteira bate */
  /* expressões com espaço */
  return /\b(?:vai se f[ou]d|vai tomar no|(?:preto|preta|negro|negra|macaco|macaca) (?:fed|imund|suj)|mata(?:r)? pret)/.test(s.replace(/[^a-z0-9]+/g," "))}
 const NEUTRO="Time do Bairro",limpo=(t,alt)=>ruim(t)?(alt||NEUTRO):t;
 const AVISO="Esse nome não pode: os outros jogadores veem. Escolha outro.";
 M259.ruim=ruim;M259.limpo=limpo;M259.AVISO=AVISO;M259.NEUTRO=NEUTRO;
 /* ---------- entrada ---------- */
 if(typeof olFound==="function"){const _f=olFound;olFound=function(){const z=olRead(),r=ruim(z.n)?AVISO:ruim(z.a)?"Esse apelido não pode: os outros jogadores veem. Escolha outro.":ruim(z.e)?"Esse nome de estádio não pode: os outros jogadores veem. Escolha outro.":_f.apply(this,arguments);/* o aviso ficava fora da tela, embaixo do formulário */if(r&&typeof r==="string"&&typeof ljToast==="function")ljToast(r);return r}}
 if(typeof czName==="function"){const _c=czName;czName=function(car,t){if(car&&car.ol&&ruim(t))return AVISO;return _c.apply(this,arguments)}}
 const val=(b,id)=>{const e=typeof document!=="undefined"&&document.getElementById&&document.getElementById(id);return e&&e.value!=null?String(e.value):typeof dlVal==="function"?String(dlVal(b,id)||""):""};
 {const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="czEst"&&S&&S.car&&S.car.ol&&ruim(val(b,"czE"))){fmsg="Clube: "+AVISO;render();return true}
  if(a==="dlNome"&&ruim(val(b,"dlNome"))){dl.msg=AVISO;render();return true}
  if(a==="olNew"&&ruim(val(b,"olNome"))||a==="olLiga"&&ruim(val(b,"olLNome"))){ol.msg=AVISO;render();return true}
  if(a==="rkCria"&&ruim(val(b,"rkN")||rkq.nome)){rkq.msg=AVISO;render();return true}
  return _ca.apply(this,arguments)}}
 /* clube que já tem nome ofensivo: avisa que os outros veem um neutro e onde trocar */
 if(V.rank){const _r=V.rank;V.rank=function(){let h=_r.apply(this,arguments);try{const g=M206.olGet();if(g&&ruim(g.S.car.me)){const i=h.indexOf('<div class="card');if(i>=0)h=h.slice(0,i)+`<div class="card"><b>Os outros veem o seu clube como "${NEUTRO}"</b><p class="small" style="margin:4px 0 0">O nome dele não pode aparecer no ranking. Troque em Clube, Estilo, Personalizar o clube.</p></div>`+h.slice(i)}}catch(e){logE(e)}return h}}
 /* ---------- saída: time que chega por código (duelo, amigo, liga) ---------- */
 if(typeof teamRead==="function"){const _t=teamRead;teamRead=function(){const r=_t.apply(this,arguments);try{if(r&&r.o&&!r.err){r.o.n=limpo(r.o.n);if(r.o.tc)r.o.tc=limpo(r.o.tc,"Técnico");(r.o.p||[]).forEach(q=>{if(ruim(q[0]))q[0]=q[1]="Jogador";else if(ruim(q[1]))q[1]=q[0];if(q[8]&&typeof q[8]==="object"){if(ruim(q[8].n))q[8]=null}else if(q[8]&&ruim(q[8]))q[8]=null})}}catch(e){logE(e)}return r}}
})();
