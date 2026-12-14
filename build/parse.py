import re,json,sys
L=open(sys.argv[1]).read().split('\n')
lib={"version":"2026-12-14","moves":[],"cueCats":[],"weights":[],"combo":{},"weightsGuide":{}}
# split into sections by headings
secs=[];cur=None
for line in L:
    m=re.match(r'^(#{2,4}) (.*)$',line)
    if m:
        cur={"lvl":len(m.group(1)),"title":m.group(2).strip(),"lines":[]};secs.append(cur)
    elif cur is not None and line.strip()!='':
        cur["lines"].append(line)
KEYS=['Source','Saddle','BPM','Bars','Counts','Steps','Keyframes','Muscles','Beginner','Call']
def parse_move(title,lines,family):
    mid,name=title.split(' ',1)
    txt=' '.join(l.lstrip('- ').strip() for l in lines)
    parts=re.split(r'\b('+'|'.join(KEYS)+r'):\s*',txt)
    d={}
    for i in range(1,len(parts),2): d[parts[i].lower()]=parts[i+1].strip()
    return dict(id=mid,name=name,family=family,**d)
family=None;region=None;muscleCat=None
cats=lib["cueCats"]
for s in secs:
    t=s["title"]
    if s["lvl"]==2:
        region=t;family=None
        if t.startswith('Choreo library: foundation'): family='Foundation (manual)'
        continue
    if region.startswith('Choreo library'):
        if t.startswith('Family'): family=t.split(':',1)[1].strip(); continue
        if re.match(r'^[FN]\d\d ',t): lib["moves"].append(parse_move(t,s["lines"],family))
    elif region=='Building your own combos':
        lib["combo"][t]=s["lines"]
    elif region=='Cue bank':
        items=[]
        for l in s["lines"]:
            if not l.startswith('- '): continue
            x=l[2:].strip(); man=x.startswith('(M)'); x=x.replace('(M)','').strip()
            items.append({"t":x,"m":man} if man else {"t":x})
        cats.append({"id":re.sub(r'[^a-z]+','-',t.lower()).strip('-'),"name":t,"group":"situation","cues":items})
    elif region=='Muscle-group cues':
        items=[];moves=''
        for l in s["lines"]:
            if l.startswith('Moves:'): moves=l[6:].strip(); continue
            if not l.startswith('- '): continue
            x=l[2:].strip(); k=''
            m=re.match(r'^(Technical|Feel it|Drive):\s*(.*)$',x)
            if m: k,x=m.group(1),m.group(2)
            man=x.startswith('(M)'); x=x.replace('(M)','').strip()
            it={"t":x,"k":k}
            if man: it["m"]=True
            items.append(it)
        cats.append({"id":re.sub(r'[^a-z]+','-',t.lower()).strip('-'),"name":t,"group":"muscle","moves":moves,"cues":items})
    elif region.startswith('Weights resource'):
        for l in s["lines"]:
            if l.startswith('| ') and not l.startswith('| Exercise'):
                c=[x.strip() for x in l.strip('| ').split(' | ')]
                lib["weights"].append({"id":'X'+str(len(lib["weights"])+1).zfill(2),"group":t,"name":c[0],"source":c[1],"how":c[2],"form":c[3]})
    elif region=='Structuring a weights track':
        pass
# weights guide region lines (level-2 section has its lines directly)
for s in secs:
    if s["title"]=='Structuring a weights track': lib["weightsGuide"]["lines"]=s["lines"]
    if s["title"].startswith('Weights resource'): lib["weightsGuide"]["intro"]=s["lines"]
    if s["title"]=='Building your own combos': lib["combo"]["_intro"]=s["lines"]
json.dump(lib,open(sys.argv[2],'w'),indent=1,ensure_ascii=False)
print(len(lib["moves"]),len(cats),sum(len(c["cues"]) for c in cats),len(lib["weights"]))
