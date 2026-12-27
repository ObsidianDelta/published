# lines.py film [tag] -> prints the JSON for narrate.yml (one clip per beat). Names: <tag>NN
import json,subprocess,sys,os
film=sys.argv[1]
env=dict(os.environ,NODE_PATH=subprocess.check_output(['npm','root','-g']).decode().strip())
o=subprocess.check_output(['node','shoot.cjs','info',film,'wide'],env=env).decode()
info=json.loads([l for l in o.splitlines() if l.startswith('{')][-1])
tag=info['tag']
L=[{'name':'%s%02d'%(tag,b['i']),'text':b['say']} for b in info['beats'] if b.get('say')]
assert len(L)<=20 and all(len(x['text'])<=1500 for x in L),len(L)
print(json.dumps(L,ensure_ascii=False))
