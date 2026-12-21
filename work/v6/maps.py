# SVG for 5F uses the same coordinates as fifth.py, no page rotation.
map4=svg
svg="""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 745" width="560" height="745" font-family="Yu Gothic,Microsoft YaHei,sans-serif" fill="#15334a">
<rect width="560" height="745" fill="#f4f5ef"/>
<text x="24" y="39" font-size="28" font-weight="bold">5F　研究棟</text><text x="536" y="38" text-anchor="end" font-size="14">配置確認用　／　寸法は推定</text>
<g transform="translate(28 220) scale(34)" stroke="#193c51" stroke-width=".073" fill="#e2ebe7">
<path d="M0 -1.15H2.74V-3.95H5.4V-1.15H14.5V1.4H14.45V13.25H3.8V1.4H2.74V1.4H0Z"/>
<path d="M2.74 -1.15V0M2.74 .94V1.4H4.37M5.63 1.4H12.79M14.05 1.4H14.5M5.4 -3.95H7.53V-1.15H5.4M0 1.4V6.26H2.74V1.4H1.33V4.05" fill="none"/>
<path d="M0 1.4H1.33" stroke="#e2ebe7" stroke-width=".11"/>
<path d="M5.4 -3.47V-1.91" stroke="#d99e42" stroke-width=".15"/>
<path d="M5.4 -3.62H7.36V-1.75H5.4" fill="#d5dfdc"/>
<path d="M5.4 -3.22V-2.15" stroke="#1ca890" stroke-width=".13"/>
<path d="M14.5 -1.1V1.34" stroke="#e2ebe7" stroke-width=".13"/>
<path d="M4.37 1.4H5.63M12.79 1.4H14.05M2.74 0V.94" stroke="#1ca890" stroke-width=".12"/>
</g>"""
def shape(u,v,w,d,c='#96afae'):rect(28+34*u,220+34*v,34*w,34*d,c)
for i in range(11):shape(0,1.4+.265*i,2.74,.023,'#627a79')
for u,v in [(2.87,-1.8),(3.91,-3.73),(4.52,-3.73)]:shape(u,v,.45,.45,'#8b8854')
for u in [5.66,9.125,12.59]:
 for v in [5.8,9.76]:
  for a in [-1,1]:
   for c in [-1,1]:
    shape(u+.342*a-.324,v+.771*c-.751,.648,1.502,'#96afae')
    for q in [-1,1]:shape(u+a*.97-.15,v+c*.771+q*.379-.205,.3,.41,'#385a84')
shape(3.84,4.68,.18,5.89,'#286355');shape(14.18,5.33,.14,4.59,'#889494')
shape(6.03,1.78,.64,.6);shape(8.12,1.83,2.023,.14)
shape(8.449,3.593,1.352,.687,'#8b7362');shape(8.93,3.137,.39,.31,'#385a84')
shape(3.89,2.1,.58,.94);shape(13.85,2.16,.49,.82,'#b9a892')
for a,e in [(3.86,5.98),(11.66,14.4)]:
 shape(a,3.45,e-a,.04,'#8b7362');shape(e if a<4 else a,1.43,.04,2.05,'#8b7362')
for u in [6.045,11.207]:shape(u-.36,12.26,.72,.62,'#496877')
shape(7.67,12.35,1.33,.54);shape(12.23,12.24,1.54,.67)
for a in [4.02,9.42]:shape(a,13.045,4.82,.117,'#468aab')
label(228,142,'EV',20);label(42,119,'分別ごみ箱',13);label(40,434,'↓ 4F ・13',14)
label(305,238,'廊下　→',14);label(314,485,'B501',16)
label(106,494,'黒板',14);label(70,652,'プリンター',13)
svg+='<text transform="translate(535 439) rotate(90)" font-size="13">スクリーン</text><path d="M141 649H166V628H233V637M166 628H409V637" stroke="#708783" fill="none"/>'
for i,(_,a,b,_,n) in enumerate(spots[6:],6):
 X=28+34*(-b-.85);Y=220+34*a
 svg+=f'<g data-i="{i}" style="cursor:pointer"><circle cx="{X}" cy="{Y}" r="16" fill="#c93832" stroke="white" stroke-width="2"/><text x="{X}" y="{Y+5.5}" text-anchor="middle" fill="white" font-weight="bold" font-size="16">{n}</text></g>'
svg+='<path d="M24 688H536" stroke="#aabbbb"/><text x="24" y="719" font-size="15">●　写真番号　　15 ・ 16 ・ 18 ・ 27　　　緑線 ＝ 出入口</text></svg>'
(out/'5F.svg').write_text(svg,encoding='utf8')
svg='<div id="map4">'+map4+'</div><div id="map5" hidden>'+svg+'</div>'

