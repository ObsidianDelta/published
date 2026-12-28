# The timing of a film made from whole voice clips. FILMS[f] = dict(dur?, start, clips=[names], gap={clip: seconds before it})
# Each clip plays whole; a subtitle per sentence (long ones are cut at a comma). -> cap-<f>.js {CAP,dur,AT,END}
import json,re,os,sys
D=os.path.dirname(os.path.abspath(__file__));L=json.load(open(D+'/lines2.json'))
FILMS=json.load(open(D+'/films2.json'))
def show(s):
    s=s.replace('difference, human','difference human')
    s=s.replace('A.I..','AI.').replace("'",'’').replace('A.I.','AI').replace('Meta Dax','Meta DAX').replace('Nova Dax','Nova DAX').replace('Skippy Dax','Skippy DAX').replace('Dax Foundation','DAX Foundation')
    return re.sub(r'\bDax\b','DAX',s)
def nw(s):return len(re.sub(r"[^a-z' ]",'',s.lower().replace('’',"'").replace('a.i.','a i').replace('-',' ')).split())
def pieces(text):
    out=[]
    for s in re.findall(r'[^.?!]+(?:\.(?=[A-Za-z]\.)[A-Za-z]\.)*[^.?!]*[.?!]+',re.sub(r'A\.I\.(?= [A-Z])','A§I§.',text).replace('A.I.','A§I§')):
        s=s.strip().replace('A§I§','A.I.')
        if len(s)>74 and ',' in s:
            c=[m.start() for m in re.finditer(',',s)];m=min(c,key=lambda i:abs(i-len(s)/2));out+= [s[:m+1].strip(),s[m+1:].strip()]
        else:out.append(s)
    return out
def plan(f):
    W=json.load(open(D+'/words2.json'));F=FILMS[f];t=F.get('start',8.0);VO=[];CAP=[];AT={};END={}
    for i,c in enumerate(F['clips']):
        if i:t+=F.get('gap',{}).get(c,1.0)
        w=W[c]['w'];VO.append((c,0,W[c]['len'],round(t,2)));AT[c]=round(t,2);k=0
        for j,s in enumerate(pieces(L[c])):
            n=nw(s);a=t+w[k][1];b=t+w[k+n-1][2];AT[f'{c}.{j}']=round(a,2);CAP.append([round(a-.05,2),round(b+.4,2),show(s)]);k+=n
        assert k==len(w),(c,k,len(w))
        t+=W[c]['len'];END[c]=round(t,2)
    for p,q in zip(CAP,CAP[1:]):p[1]=min(p[1],q[0]-.45)
    dur=F.get('dur') or int(t+F.get('tail',9)+.999)
    return VO,CAP,dict(CAP=CAP,dur=dur,AT=AT,END=END)
if __name__=='__main__':
    for f in sys.argv[1:]:
        VO,CAP,o=plan(f);open(f'{D}/cap-{f}.js','w').write('export default '+json.dumps(o,ensure_ascii=False)+';\n');print(f,o['dur'],json.dumps(o['AT']))
        for a,b,s in CAP:print('  %.1f-%.1f %s'%(a,b,s))
