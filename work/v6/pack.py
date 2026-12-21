from pathlib import Path as P
import base64,json
from xml.sax.saxutils import escape
def enc(p):return base64.b64encode(P(p).read_bytes()).decode()
out=P('../../outputs/4F-5F-V6')
spots=[['03 B406 前',-.15,1.58,3.1,3],['01 B406',2.74,3.58,-.49,1],['04 B404 前',0,8.49,3.02,4],['05 B403 前',0,18.26,.06,5],['06 廊下奥',0,22.81,-2.91,6],['13 階段前',-.44,-1.72,-1.37,13]]
spots.extend([['15 階段上',.045,-1.59,-.19,15],['16 B501 前',.24,-5.03,.18,16],['18 B501',3.79,-6.56,-.788,18],['27 EV 前',-2.125,-4.702,.8,27]])
refs={i:'data:image/jpeg;base64,'+enc(f'{i}.jpg') for *_,i in spots}
svg="""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 812" width="560" height="812" font-family="Yu Gothic,Microsoft YaHei,sans-serif" fill="#15334a">
<rect width="560" height="812" fill="#f4f5ef"/><text x="24" y="39" font-size="28" font-weight="bold">4F　研究棟</text><text x="536" y="38" text-anchor="end" font-size="14">配置確認用　／　寸法は推定</text>
<g stroke="#193c51" stroke-width="2.6" fill="#e2ebe7">
<path d="M204 53H259V130H430V224H259V678H289V736H206V340H201V130H198Z"/>
<path d="M201 130H213M234 130H259V150M259 174V224" fill="none"/>
<path d="M259 55H340V112H259M289 679H370V735H289" fill="#d5dfdc"/>
<path d="M259 262H395V356H259" fill="#e2ebe7"/>
<path d="M259 290V314" stroke="#1ca890" stroke-width="3.2"/>
</g>"""
def label(x,y,s,sz=15):
 global svg
 svg+=f'<text x="{x}" y="{y}" font-size="{sz}">{escape(s)}</text>'
def rect(x,y,w,h,c):
 global svg
 svg+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>'
for X,Y in [(259,55),(289,679)]:
 for i in range(1,11):rect(X+5.6*i,Y,1,56,'#7f9396')
 rect(X,Y+27,56,2,'#183a4c');label(X+96,Y+20,'上り →');label(X+96,Y+47,'下り →')
for x in [279,366]:
 rect(x,162,67 if x==279 else 45,32,'#9badab');rect(x,177,67 if x==279 else 45,2,'#f4f5ef')
 for i in ([16,50] if x==279 else [22]):
  for y in [154,197]:rect(x+i-5,y,10,5,'#617c80')
label(275,148,'B406',16)
for z,txt in [(5.5,'B405'),(8.08,'B404'),(13.76,'消火栓'),(16.49,'B403'),(19.65,'B402'),(24.55,'B401')]:
 y=130+z*21.3;rect(255,y-10,8,20,'#6b858a');label(276,y+5,txt)
for z,h,txt in [(4.9,207,'格子壁'),(11.93,60,'掲示板'),(15.10,33,'ごみ箱'),(19.43,27,'扉・閉鎖中'),(22.586,47,'移動式ボード')]:
 y=130+z*21.3;rect(198 if z<9 else 202,y-h/2,8,h,'#788653' if z<9 else '#537882');label(65,y+5,txt)
rect(204,52,41,4,'#638792');label(79,73,'ガラス扉');label(65,705,'白い手すり')
rect(204,731,45,6,'#8195a2');rect(215,77,17,36,'#586b72')
for i,(_,a,b,_,n) in enumerate(spots[:6]):
 svg+=f'<g data-i="{i}" style="cursor:pointer"><circle cx="{229+a*21.3}" cy="{130+b*21.3}" r="16" fill="#c93832" stroke="white" stroke-width="2"/><text x="{229+a*21.3}" y="{136+b*21.3}" text-anchor="middle" fill="white" font-weight="bold" font-size="16">{n}</text></g>'
svg+='<path d="M24 758H536" stroke="#aabbbb"/><text x="24" y="789" font-size="15">●　写真番号　　01 ・ 03 ・ 04 ・ 05 ・ 06 ・ 13</text></svg>'
(out/'4F.svg').write_text(svg,encoding='utf8')
exec(P('maps.py').read_text('utf-8-sig'))
s=P('walk.html').read_text(encoding='utf8').replace('META',P('meta.json').read_text()).replace('REFS',json.dumps(refs),1).replace('BINARY',enc(out/'Kobe-4F-5F.glb'),1).replace('THREELIB',P('../../vendor/three/build/three.min.js').read_text(encoding='utf8')).replace('SPOTLIST',json.dumps(spots)).replace('MAPSVG',svg)
(out/'Kobe-4F-5F.html').write_text(s+'<!--'+P('../../vendor/three/LICENSE').read_text()+'-->',encoding='utf8')




