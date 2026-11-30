# Topic-based alt text for applied service-page slots.
import json,re,sys
S='/Users/beast/osd/.pending/service-photos/'
rows=json.load(open(S+'svcslots.json')); done=json.load(open(S+'applied.json'))
p='/Users/beast/osd/src/data/serviceContent.ts'; sc=open(p).read(); n=0
for i in done:
    path,k,t=rows[i]
    topic=re.sub(r'\b(Treatment|Care|Removal|Visits)\b','',t).strip()
    alt={'hero':f"{topic}: dermatology care in Torrance",'one':f"{topic} consultation with a dermatologist",'two':f"{topic} skin care"}[k]
    sc,c=re.subn(r'("?'+k+r'"?: "'+re.escape(path)+r'",\n\s*"?'+k+r'Alt"?: )"[^"]*"',lambda m: m.group(1)+json.dumps(alt),sc); n+=c
open(p,'w').write(sc); print('alts',n)
