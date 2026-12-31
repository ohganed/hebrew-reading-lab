"""Compare embedded Hebrew content with the pinned OSHB chapter extract."""
from pathlib import Path
import json, re, xml.etree.ElementTree as ET
root=Path(__file__).resolve().parent.parent
html=(root/'index.html').read_text(encoding='utf-8')
data=json.loads(re.search(r'const DATA=(\[.*?\]);\nconst TOKENS',html,re.S).group(1))
chapter=ET.parse(root/'sources/Genesis1.OSHB.xml').getroot()
assert len(data)==len(chapter)==31
seen=set()
for source,verse in zip(chapter,data):
    assert int(source.attrib['osisID'].split('.')[-1])==verse['verse']
    expected=[]
    for x in source:
        if x.tag=='w':
            expected.append(dict(id=x.attrib['id'],lemma=x.attrib['lemma'],morph=x.attrib['morph'],raw=x.text,surface=x.text.replace('/','')))
        elif x.tag=='seg':expected.append(dict(type=x.attrib['type'],surface=x.text))
        elif x.tag=='note':continue
        else:raise AssertionError(x.tag)
    assert len(expected)==len(verse['parts'])
    for source_part,app_part in zip(expected,verse['parts']):
        assert all(app_part[key]==value for key,value in source_part.items())
        if 'id' in app_part:
            assert app_part['id'] not in seen
            seen.add(app_part['id'])
    assert [x.text.strip() for x in source.findall('note')]==verse.get('sourceNotes',[])
assert len(seen)==434
print('PASS: 31 verses, 434 unique word IDs, exact lemma/morphology/text/punctuation and edition notes')
