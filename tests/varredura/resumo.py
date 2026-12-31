import json,glob,collections,sys
G=collections.defaultdict(lambda:{"n":0,"w":set(),"f":set(),"t":set(),"x":set()})
for f in sorted(glob.glob('rev2/*.json')):
  for r in json.load(open(f)):
    if r.get('err'):print('ERRO',r['k'],r['err'],r['trail'][-2:]);continue
    for w,L in r['m'].items():
      for t,e,tx,x in L:
        g=G[(t,e if t not in('frase-repetida','texto-quebrado','pontuacao','plural') else tx)];g['n']+=1;g['w'].add(int(w));g['f'].add(r['k'].split('|')[0]+':'+r['f']);g['t'].add(tx[:45]);g['x'].add(str(x))
for (t,e),g in sorted(G.items(),key=lambda z:(z[0][0],-z[1]['n'])):
  if len(sys.argv)>1 and t not in sys.argv[1].split(','):continue
  print(t,'|',e,'| n',g['n'],'|',sorted(g['w']),'|',sorted(g['f'])[:2],'|',list(g['t'])[:3],'|',sorted(g['x'])[:3])
