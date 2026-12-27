from pathlib import Path
import base64
s=Path('template.html').read_text(encoding='utf8')
for key,f in [('ART','ink.js'),('MOTION','motion.js'),('PERSON','person.json')]:
 s=s.replace('__'+key+'__',Path(f).read_text(encoding='utf8'))
Path('SUMI05.html').write_text(s.replace('__REFERENCE__',base64.b64encode(Path('../lunge.png').read_bytes()).decode()),encoding='utf8')
