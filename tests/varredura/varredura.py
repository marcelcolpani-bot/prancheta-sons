import asyncio,json,sys,hashlib,re,random,time
from playwright.async_api import async_playwright
RUN=sys.argv[1];SAVE=sys.argv[2];N=int(sys.argv[3]);SEED=int(sys.argv[4]) if len(sys.argv)>4 else 1
random.seed(SEED)
PREF=["adSkip","spon","pkSeg","rescNo","jobTake","pkGo","pkZone","pkGk","pkPick","pkEnd","natYes","natPlay","fdGo","wSkip","wkSkip","wkPass","renAll","renGo","renOk","cStay","cJoin","bidNo","mSellOk","prep","kick","tqGo","pkGo230","pk230","resume","cont"]
BL=re.compile(r"apag|delet|reset|wipe|zerar|logout|bugSend|share|compart|copiar|import|export|insta|zap|link",re.I)
ST="""()=>{const v=e=>{const b=e.getBoundingClientRect(),s=getComputedStyle(e);return b.width>1&&b.height>1&&s.visibility!=='hidden'&&!e.disabled};
 const top=document.body;const B=[...document.querySelectorAll('[data-act],button[id],summary')].filter(v).map((e,i)=>{e.__i=i;e.setAttribute('data-zz',i);const b=e.getBoundingClientRect();return {i,a:e.dataset.act||e.id||e.tagName,v:(e.dataset.v||'').slice(0,14),to:e.dataset.to||'',t:(e.innerText||'').trim().slice(0,30),n:e.dataset.act?!!(e.dataset.id||e.dataset.i):false}});
 const hs=[...document.querySelectorAll('h1,h2,h3')].filter(v).map(e=>e.innerText.replace(/\\d+/g,'#').slice(0,30));
 const ov=[...document.body.children].filter(e=>e.id!=='app'&&v(e)&&!/SCRIPT|STYLE/.test(e.tagName)).map(e=>e.id||String(e.className)).join(',');
 const on=[...document.querySelectorAll('[aria-selected=true],[aria-current=page]')].filter(v).map(e=>e.innerText.trim().slice(0,14)).join('/');
 let p='';try{p=M&&M.paused?String(M.paused):'';if(typeof pk!=='undefined'&&pk&&scr==='pens')p=pk.phase;if(M&&M.pkC)p+=M.pkC.fk?'falta':'penalti';if(M&&M.tqC)p+='lance'}catch(e){}
 return {scr,B,hs,ov,on,p}}"""
async def main():
  t0=time.time()
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    c=await b.new_context(viewport={"width":390,"height":844},device_scale_factor=1,has_touch=True,is_mobile=True,locale="pt-BR");pg=await c.new_page();errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)[:300]));pg.on("dialog",lambda d:asyncio.ensure_future(d.dismiss()))
    async def cfg(r): await r.fulfill(body='window.KZ_CFG={url:"__TROCAR__",key:"__TROCAR__",jogo:"x"};',content_type="text/javascript")
    await pg.route("**/kz-config.js",cfg);cdp=await c.new_cdp_session(pg)
    await cdp.send("Emulation.setSafeAreaInsetsOverride",{"insets":{"top":47,"bottom":34}})
    async def foto(f):
      try:await pg.screenshot(path=f"rev2/{f}.png",timeout=8000)
      except Exception:pass
    async def boot():
      await pg.goto("http://localhost:8123/index.html");await pg.wait_for_timeout(1500)
      await pg.add_style_tag(content="*,*::before,*::after{animation-duration:.001s!important;animation-delay:0s!important;transition:none!important}");await pg.add_script_tag(path="audit.js")
      if SAVE!="-":
        await pg.evaluate("s=>{S=JSON.parse(s);S.tq=[];M=null;carFix(S);carCols(S.car);scr='hub';htab='jogo';render()}",json.load(open(SAVE))['S'])
      await pg.wait_for_timeout(400)
    await boot();seen={};cnt={};res=[];trail=[];last="";same=0;lerr=0
    for step in range(N):
      if time.time()-t0>540:break
      try:st=await pg.evaluate(ST)
      except Exception as e:
        print("saiu da pagina",str(e)[:100]);await boot();continue
      key="|".join([st['scr'],st['on'],st['p'],st['ov'],";".join(st['hs'][:12])])
      kk=st['scr']+"|"+st['on']+"|"+st['p']+"|"+st['ov']
      if len(errs)>lerr:
        res.append({"k":kk,"f":"","err":errs[lerr:],"trail":trail[-6:]});lerr=len(errs)
      if key not in seen and sum(1 for z in seen.values() if z==kk)<4:
        seen[key]=kk;f=f"{RUN}-{len(seen):03d}";rec={"k":kk,"f":f,"hs":st['hs'][:12],"trail":trail[-4:],"m":{}}
        y=await pg.evaluate("scrollY")
        for w,h in((390,844),(360,740),(320,568)):
          await pg.set_viewport_size({"width":w,"height":h});await pg.wait_for_timeout(60)
          a=await pg.evaluate("()=>{scrollTo(0,0);return __audit()}");fim=await pg.evaluate("()=>{scrollTo(0,1e7);const r=__fim();scrollTo(0,0);return r}")
          rec["m"][w]=a["out"]+fim;rec["h"+str(w)]=a["h"]
          if w==390:
            try:await pg.screenshot(path=f"rev2/{f}.png",full_page=False);
            except Exception:pass
            if a["h"]>900:
              await pg.set_viewport_size({"width":390,"height":min(a["h"],3600)});await pg.wait_for_timeout(80);await foto(f)
        await pg.set_viewport_size({"width":390,"height":844});await pg.evaluate("y=>scrollTo(0,y)",y);res.append(rec)
      B=[x for x in st['B'] if not BL.search(x['a']+x['v']+x['t'])]
      if not B:
        await pg.wait_for_timeout(500);same+=1
        if same>8:await boot();same=0
        continue
      def sig(x):return st['scr']+"|"+st['on'][:20]+"|"+x['a']+":"+x['v']+">"+x['to']
      B0=[x for x in B if cnt.get(sig(x),0)==0]
      pr=[x for x in B if x['a'] in PREF]
      if B0 and random.random()<.8:x=random.choice(B0[:12])
      elif pr and random.random()<.75:x=min(pr,key=lambda x:PREF.index(x['a']))
      else:
        x=min(random.sample(B,min(len(B),8)),key=lambda x:cnt.get(sig(x),0))
      cnt[sig(x)]=cnt.get(sig(x),0)+1;trail.append(sig(x)+" '"+x['t'].replace("\n"," ")+"'")
      try:await pg.evaluate("i=>{const e=document.querySelector('[data-zz=\"'+i+'\"]');if(e)e.click()}",x['i'])
      except Exception as e:pass
      await pg.wait_for_timeout(90)
      if kk==last:
        same+=1
        if same>45:
          await pg.evaluate("()=>{try{go(S&&S.car?'hub':'home')}catch(e){}}");same=0
      else:same=0
      last=kk
    json.dump(res,open(f"rev2/{RUN}.json","w"),ensure_ascii=False);print(RUN,"passos",step+1,"telas",len(seen),"erros",len(errs),sorted(set(k.split('|')[0] for k in seen.values())))
    await b.close()
asyncio.run(main())
