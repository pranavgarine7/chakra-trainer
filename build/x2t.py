import json,sys
import xml.etree.ElementTree as ET
x=json.load(open(sys.argv[1]))['data']['xml']
root=ET.fromstring(x)
out=[]
def txt(e): return ''.join(e.itertext()).strip()
def walk(el,depth=0):
    for c in el:
        if c.tag=='paragraph':
            h=c.get('heading'); t=txt(c)
            out.append(('\n'+'#'*int(h)+' ' if h else '')+t)
        elif c.tag=='list':
            for li in c:
                for p in li:
                    if p.tag=='list': walk(li,depth+1); break
                    out.append('  '*depth+'- '+txt(p))
        elif c.tag=='table':
            for r in c.iter('row'): out.append('| '+' | '.join(txt(cc) for cc in r)+' |')
        else: out.append(f'[{c.tag}] '+txt(c))
walk(root)
open('lib.md','w').write('\n'.join(out))
