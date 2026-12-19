from pathlib import Path
import json,base64
out=Path('../../outputs/V6-Puzzles')
html=Path('../../outputs/4F-5F-V6/Kobe-4F-5F.html').read_text('utf-8-sig')
def swap(old,new):
 global html
 assert html.count(old)==1,old
 html=html.replace(old,new)
def src(p):return Path(p).read_text('utf-8-sig')
swap(' | 3D</title>',' | 謎の配置テスト</title>')
swap('</style><div id=shadeNight>',src('ui.css')+'</style><div id=shadeNight>')
swap('·　00:00','·　<span id="counter">00:00</span>')
swap('if(waking){firstPerson(now);','if(game.modal.open){requestAnimationFrame(tick);return} game.updateDoor(dt); if(waking){firstPerson(now);')
swap('if(deck===4&&hitsDoor(a,b))','if(deck===4&&(hitsDoor(a,b)||game.sweeping(a,b)))')
swap("if(tip.innerHTML!==msg)tip.innerHTML=msg","game.scan()")
swap('onkeydown=e=>{if(waking)return;', 'onkeydown=e=>{if(waking||game.modal.open||plan.open)return;')
swap("if(node){jump(+node.dataset.i);plan.close()}","if(node && game.free){jump(+node.dataset.i);plan.close()}")
imgs={i:'data:image/'+('jpeg' if i==9 else 'png')+';base64,'+base64.b64encode(next(Path('.').glob(f'p{i}.*')).read_bytes()).decode() for i in range(2,10)}
swap('requestAnimationFrame(tick)\n</script>','const game=(()=>{\nconst pictures='+json.dumps(imgs)+';\n'+src('game.js')+'\n})();\nrequestAnimationFrame(tick)\n</script>')
(out/'Midnight.html').write_text(html,'utf8')
print('HTML',len(html))
