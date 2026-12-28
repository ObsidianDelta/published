# mkjob.py <tag> <film>[:wide|:tall|:both] ... -> job.json for the farm (frame ranges from each film's real length)
import json,subprocess,sys,os
env=dict(os.environ,NODE_PATH=subprocess.check_output(['npm','root','-g']).decode().strip())
sc={}
for a in sys.argv[2:]:
    film,_,sh=a.partition(':')
    o=subprocess.check_output(['node','shoot.cjs','info',film,'wide'],env=env).decode();I=json.loads([l for l in o.splitlines() if l.startswith('{')][-1])
    assert not any(b['est'] for b in I['beats']),film+' has no voice times yet'
    for s in (['wide','tall'] if sh in('','both') else [sh]):sc[film+'.'+s]=[0,int(I['dur']*30)]
json.dump({'tag':sys.argv[1],'source':'views/jeyanandan/tools/films','machines':10,'slots':6,'chunk':150,'max_minutes':60,'scenes':sc},open('job.json','w'),indent=1)
print(sum(b-a for a,b in sc.values()),'frames',len(sc),'scenes')
