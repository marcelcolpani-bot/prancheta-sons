/* 23/dez: artigo certo antes do nome da seleção ou do clube adversário em qualquer tela ("a Bélgica", "da Espanha", "Portugal").
   Vários textos antigos têm "o" fixo antes do nome. Aqui a frase já montada é corrigida na hora de desenhar; as frases não mudam. */
(function(){if(typeof V==="undefined"||typeof TEAMS==="undefined")return;
 const FEM="Alemanha|Alemanha Oriental|Angola|Argentina|Argélia|Arábia Saudita|Austrália|Bolívia|Bulgária|Bélgica|Bósnia|China|Colômbia|Coreia do Norte|Coreia do Sul|Costa Rica|Costa do Marfim|Croácia|Dinamarca|Escócia|Eslováquia|Eslovênia|Espanha|França|Grécia|Holanda|Hungria|Inglaterra|Irlanda|Irlanda do Norte|Islândia|Itália|Iugoslávia|Jamaica|Nigéria|Noruega|Nova Zelândia|Polônia|Romênia|Rússia|Suécia|Suíça|Sérvia|Sérvia e Montenegro|Tchecoslováquia|Tchéquia|Tunísia|Turquia|Ucrânia|União Soviética|África do Sul|Áustria|Venezuela|Finlândia|Geórgia|Albânia|Macedônia do Norte|Armênia|Índia|Indonésia|Tailândia|Guatemala|Síria|Jordânia|Zâmbia|Guiné|Mauritânia".split("|").filter(x=>x!=="Angola"),
  SEM="Portugal|Israel|Marrocos|Gana|Camarões|Angola|Cuba|Honduras|El Salvador|Trinidad e Tobago|Togo|Cabo Verde|Curaçao|Luxemburgo|Moçambique|Burkina Faso|Omã".split("|"),
  PLU={"Estados Unidos":"dos Estados Unidos","Emirados Árabes":"dos Emirados Árabes"};
 const G={};FEM.forEach(n=>G[n]="f");SEM.forEach(n=>G[n]="s");Object.keys(PLU).forEach(n=>G[n]="p");
 const F={o:"a",do:"da",no:"na",ao:"à",pelo:"pela",pro:"pra",um:"uma"},N={o:"",do:"de",no:"em",ao:"a",pelo:"por",pro:"pra"},P={o:"o time",do:"do time",no:"no time",ao:"ao time",pelo:"pelo time",pro:"pro time"};
 const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),mai=(m,t)=>/^[A-Z]/.test(m)?t.charAt(0).toUpperCase()+t.slice(1):t;
 const mk=L=>new RegExp("(^|[^\\wÀ-ÿ])(o|do|no|ao|pelo|pro|O|Do|No|Ao|Pelo|Pro) ((?:<b[^>]*>)?)("+L.sort((a,b)=>b.length-a.length).map(rx).join("|")+")(?![\\wÀ-ÿ])","g");
 const RX=mk(Object.keys(G));
 /* concordância simples logo depois do nome feminino */
 const ADJ=/((?:^|[^\wÀ-ÿ])(?:A|a) (?:<b[^>]*>)?__N__(?: \d{4})?(?:<\/b>)? (?:é|foi|saiu|ficou|está|parece|era|chega|vem)(?: \w+)? )(humilhado|favorito|eliminado|derrotado|classificado|perdido|cansado|preparado|montado|melhor preparado)(?![\wÀ-ÿ])/g;
 function corrige(h,op){if(typeof h!=="string"||!h)return h;
  h=h.replace(RX,(m,a,art,b,n)=>{const g=G[n],k=art.toLowerCase();if(g==="f")return a+mai(art,F[k])+" "+b+n;if(g==="s"){const t=N[k];return a+(t?mai(art,t)+" ":"")+b+n}return a+mai(art,P[k])+" "+b+PLU[n]});
  if(op&&typeof cvClub==="function"){const base=String(op).replace(/ \d{4}$/,"");if(!G[base]){let c=null;try{c=cvClub(op,1)}catch(e){}if(c&&c.a==="a")h=h.replace(mk([op]),(m,a,art,b,n)=>a+mai(art,F[art.toLowerCase()])+" "+b+n)}}
  if(/ (?:humilhado|favorito|eliminado|derrotado|classificado|perdido|cansado|preparado|montado)/.test(h)){const src=ADJ.source.replace("__N__","(?:"+FEM.map(rx).join("|")+")");h=h.replace(new RegExp(src,"g"),(m,a,w)=>a+w.replace(/o$/,"a"))}
  return h}
 globalThis.ARTIGOS={corrige,G};
 for(const k in V){const _v=V[k];if(typeof _v!=="function")continue;V[k]=function(){const h=_v.apply(this,arguments);try{return corrige(h,typeof M!=="undefined"&&M&&M.opp&&M.opp.name)}catch(e){try{logE(e)}catch(x){}return h}}}
})();
