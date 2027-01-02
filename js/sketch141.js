/* sketch 141 (08/dez): base e empréstimo com evolução à vista (Marcel: "os moleques da base já subiram quanto? 4 anos de academia
   tem que subir num nível que dê pra escalar").
   1) Sub-17 cresce mais: ~5 pontos por ano no nível 1 (antes ~4), mais rápido com base, coordenador e rede de olheiros.
      Garoto bom que fica 3 a 4 anos sobe perto do nível do clube.
   2) Cada garoto guarda com quanto chegou e o overall de cada ano. O card do Sub-17 mostra "chegou com 50 aos 14, hoje 63 (+13)".
   3) Quem sobe leva isso na trajetória ("subiu do sub-17 com 64, +14 em 3 anos").
   4) Fim de ano: quem voltou de empréstimo ganha um bloco próprio, "68 → 71 (+3)". */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".s17G{display:block;font-size:.72rem;color:#46B37A;font-weight:700}.s17G.z{color:#8E9AA7;font-weight:400}"+
 ".lnB{display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.07);font-size:.9rem}.lnB small{display:block;color:#8E9AA7;font-size:.74rem}"+
 ".lnB b.up{color:#46B37A}.lnB b.eq{color:#8E9AA7}";document.head.appendChild(st)}}catch(e){}

/* marca de chegada */
{const _k=s17Kid;s17Kid=function(car,age){const p=_k.apply(this,arguments);try{p.ovr0=p.ovr;p.age0=p.age;p.y0=car.year;p.h17=[[car.year,p.ovr]]}catch(e){}return p}}
const s17Mark=(car,p)=>{if(p.ovr0==null){p.ovr0=p.ovr;p.age0=p.age;p.y0=car.year;p.h17=[[car.year,p.ovr]];p.mk17=1}};

/* crescimento novo: ~5 por ano no nível 1 */
s17Grow=function(car){const s=s17Of(car);if(!s)return;const v=s17Lv(car),yr=5+0.4*(v.lb-1)+0.45*(v.co-1)+0.45*v.rede;
  s.kids.forEach(p=>{s17Mark(car,p);if(p.ovr>=p.pot)return;p.g17=(p.g17||0)+clamp((S17LIM(car,p.age)-p.ovr)/7,0,1)*yr/30*(0.75+Math.random()*0.5);while(p.g17>=1&&p.ovr<p.pot){p.g17-=1;s17Bump(p,1)}})};
/* virada do ano: guarda o overall de cada ano */
{const _y=s17Year;s17Year=function(car){const s=car&&car.s17;try{if(s&&s.y!==car.year)s.kids.forEach(p=>{s17Mark(car,p);(p.h17=p.h17||[]).push([car.year,p.ovr]);p.h17=p.h17.slice(-6)})}catch(e){}return _y.apply(this,arguments)}}

function s17Gtxt(p){if(p.ovr0==null)return "";const g=p.ovr-p.ovr0,yrs=Math.max(0,(p.age||0)-(p.age0||p.age||0));
  return p.mk17?(g>0?`+${g} desde ${p.y0}`:""):`chegou com ${p.ovr0} aos ${p.age0}${g>0?`, +${g}${yrs?" em "+pl(yrs,"ano","anos"):" este ano"}`:""}`}
{const _h=s17H;s17H=function(car){let h=_h.apply(this,arguments);try{const s=s17Of(car);if(!s)return h;
  s.kids.forEach(p=>{const t=s17Gtxt(p);if(!t)return;const a=`<b>${esc(p.short||p.name)}</b><small>${esc(p.pos[0])} · ${p.age} anos</small>`,i=h.indexOf(a);if(i<0)return;
    h=h.slice(0,i+a.length)+`<small class="s17G${p.ovr>p.ovr0?"":" z"}">${t}</small>`+h.slice(i+a.length)});
  h=h.replace("Eles crescem a cada rodada.","Eles crescem a cada rodada, uns 5 pontos por ano (mais com base, coordenador e olheiros melhores).")}catch(e){logE(e)}return h}}

/* quem sobe leva a história */
{const _wt=winTake;winTake=function(S,pin){const o0=pin&&pin.s17&&pin.ovr0!=null?{o:pin.ovr0,a:pin.age0}:null;const ok=_wt.apply(this,arguments);
  try{if(ok&&o0&&pin.log&&pin.log.length){const L=pin.log[pin.log.length-1];if(/subiu do sub-17/.test(L[1]||"")){const g=pin.ovr-o0.o,yrs=Math.max(0,(pin.age||0)-(o0.a||pin.age));L[1]="subiu do sub-17 com "+pin.ovr+(g>0?", +"+g+(yrs?" em "+pl(yrs,"ano","anos"):""):"")}}}catch(e){logE(e)}return ok}}

/* fim de ano: volta do empréstimo em bloco */
{const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);try{const e=S&&S.car&&S.car.end,L=e&&e.back;if(!L||!L.length)return h;
  const blk=`<div class="card"><h3 style="margin:0 0 6px">Voltaram do empréstimo</h3>${L.map(x=>{const o=x.ovr-(x.dv||0);return `<div class="lnB"><span><b>${esc(x.n)}</b><small>${x.age} anos · estava no ${esc(x.club)}${x.ok?"":", jogou pouco lá"}${x.sold?", ficou lá (venda)":""}</small></span><b class="${x.dv>0?"up":"eq"}">${o} → ${x.ovr}${x.dv>0?" (+"+x.dv+")":" (igual)"}</b></div>`}).join("")}</div>`;
  const k=h.search(/<div class="kv">Voltaram de empréstimo:[^]*?<\/div>/);if(k>=0){const m=h.slice(k).match(/<div class="kv">Voltaram de empréstimo:[^]*?<\/div>/);const after=k+m[0].length;
    const c=h.lastIndexOf('<div class="card',k);const ce=h.indexOf("</div>",after);h=h.slice(0,k)+h.slice(after);const insAt=c>=0?c:0;h=h.slice(0,insAt)+blk+h.slice(insAt)}else{const d=h.indexOf('<div class="dock');h=d>=0?h.slice(0,d)+blk+h.slice(d):h+blk}}catch(e){logE(e)}return h}}
