"""Puts viz/data.json into template.html and writes index.html (to copy to public/built/map/index.html)."""
t=open('template.html',encoding='utf8').read(); k='/*DATA*/null'
assert t.count(k)==1
open('index.html','w',encoding='utf8').write(t.replace(k,open('viz/data.json',encoding='utf8').read().replace('</','<\\/')))
