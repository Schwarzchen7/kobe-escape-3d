// 謎 0 は研究室の鍵。通常の記録は常に 1〜4 の順に並べる。
const answers=[0,3,3,7,1,1], images=[0,2,5,6,8,9]
const names=['魔方陣','掲示板','移動式ボード','教卓の後ろの白板','プリンター A','保留原稿']
const options=[null,['帽子','ジーンズ','Tシャツ','サングラス'],['窒素','酸素','水素','ホウ素'],null,['おかし','おとな','おふろ','おまけ'],['46','84','74','56']]
const help=[
 ['中央を通る列は、どれも合計が15です。中央の反対側にある二つの数に注目してください。','中央に5、四隅に偶数を置きます。向かい合う二つの数の和は10です。','一例です。上から「8・1・6」「3・5・7」「4・9・2」。回転や左右反転もできます。'],
 ['A、B、C、D はそれぞれ英字一つです。スーパーを略さずに読んでみてください。','「413」は郵便局の前にあるもの。カタカナを英単語に変えて、文字の位置を比べましょう。','413 はポスト（POST）。1423 はスポット（SPOT）、1325 はストップ（STOP）。ABCD が SPOT なら DCBA は TOPS。③ Tシャツです。'],
 ['右下の「お」が手がかりです。五十音表の右下だけを切り取ったと考えてください。','右端は上から「いうえお」、左隣は「きくけこ」、その左は「しすせそ」。同じ色の数字を順に読みます。','桃色は「えこ」、緑は「くうき」、青は「すいそ」。③ 水素です。'],
 ['右側の N に注目してください。四つの方角を英語の頭文字で表せます。','矢印だけを N・E・S・W に替えます。I と V はそのまま。上の二行は WINE と NEWS になります。','↓ → V → ↑ は S・E・V・E・N です。数字の 7 を入力してください。'],
 ['絵の名前をひらがなで「しか」「かば」「おでん」と書いてみましょう。','語尾を左から読むと「かばん」。今度は矢印に沿って右から頭文字を拾います。','おでんの「お」、かばの「か」、しかの「し」。① おかしです。'],
 ['数を並べる順番はそのままで、一つずつ読み方を変えてみてください。','各項の桁を逆にすると、9、16、25、36、49。どれも同じ数を二回掛けた数です。','次は 8×8＝64。元の並びに戻すと 46。選択肢は①なので、記録するのは 1 です。']
]
const state={free:false,modal:document.createElement('dialog')}
const modal=state.modal
modal.className='game';document.body.append(modal)
const solved=new Set(),seen=new Set(),found=new Set(),levels=[0,0,0,0,0,0]
let slip=false,log=false,unsealed=false,printed=false,washed=false,drank=false,deadline=0,ending='',lastScan='',code='',grid=Array(9).fill(0),cell=0
let stillStart=0,stillBroken=false,stillStage=0,stillNotice=''
let dartsHeld=0,dartScore=0,dartBullseye=false,dartRecoil=0
// Three.js lights only affect dynamic MeshStandardMaterial props (GLB uses custom ShaderMaterial)
const dynHemi=new T.HemisphereLight(0xeef3ff,0x4a4f5a,1.25)
const dynDir=new T.DirectionalLight(0xfff1d8,1.15)
dynDir.position.set(4,9,5)
const dynFill=new T.DirectionalLight(0x9bc0ff,.65)
dynFill.position.set(-5,6,-6)
scene.add(dynHemi,dynDir,dynFill)
// Dynamic B404 hinged door (starts open)
const b404Door=new T.Group()
b404Door.position.set(1.486,0,7.52)
b404Door.rotation.y=Math.PI/2
{
 const panel=new T.Mesh(new T.BoxGeometry(.05,2.15,1.06),new T.MeshStandardMaterial({color:0xdcd8c9,roughness:.72,metalness:.05}))
 panel.position.set(-.026,1.09,.53)
 const slit=new T.Mesh(new T.BoxGeometry(.056,1.25,.12),new T.MeshStandardMaterial({color:0x42535e,roughness:.25,transparent:true,opacity:.68}))
 slit.position.set(-.026,1.22,.36)
 const handle=new T.Mesh(new T.BoxGeometry(.11,.03,.16),new T.MeshStandardMaterial({color:0xc8c5bd,metalness:.35,roughness:.35}))
 handle.position.set(-.03,1.03,.86)
 const sticker=new T.Mesh(new T.BoxGeometry(.058,.14,.14),new T.MeshBasicMaterial({color:0xb83227}))
 sticker.position.set(-.026,1.56,.62);sticker.rotation.x=Math.PI/4
 b404Door.add(panel,slit,handle,sticker)
}
group.add(b404Door)
let b404Swing=1,b404Dir=0
// Dynamic 5F EV sliding golden doors (start open)
const evDoorTex=(()=>{
 const c=document.createElement('canvas');c.width=128;c.height=256
 const cx=c.getContext('2d')
 const g=cx.createLinearGradient(0,0,128,0)
 g.addColorStop(0,'#b89143');g.addColorStop(.5,'#ebd088');g.addColorStop(1,'#a8833a')
 cx.fillStyle=g;cx.fillRect(0,0,128,256)
 cx.strokeStyle='rgba(80,58,20,0.35)';cx.lineWidth=4;cx.strokeRect(2,2,124,252)
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
})()
const evDoorMat=new T.MeshStandardMaterial({map:evDoorTex,color:0xf2dc9a,metalness:.18,roughness:.46})
const evDoorL=new T.Mesh(new T.BoxGeometry(.68,2.18,.065),evDoorMat)
const evDoorR=new T.Mesh(new T.BoxGeometry(.68,2.18,.065),evDoorMat)
evDoorL.position.set(-3.48,3.5+1.09,-6.20)
evDoorR.position.set(-1.89,3.5+1.09,-6.20)
group.add(evDoorL,evDoorR)
let evSwing=1,evDir=0
function hitsB404Door(a,b){
 if(deck!==4)return false
 const u=a-b404Door.position.x,v=b-b404Door.position.z
 const c=Math.cos(b404Door.rotation.y),s=Math.sin(b404Door.rotation.y)
 const along=u*s+v*c,across=u*c-v*s+.026
 return Math.hypot(across,along-Math.max(0,Math.min(1.06,along)))<.22
}
function hitsExtraDoor(a,b){
 if(deck===4&&(hitsB404Door(a,b)||(b404Dir!==0&&Math.hypot(a-1.46,b-8.08)<1.15)))return true
 if(deck===5&&evSwing<.7&&Math.abs(b+6.20)<.24&&a>-3.55&&a<-1.80)return true
 return false
}
const atB404Door=()=>deck===4&&state.free&&Math.hypot(x-1.46,z-8.08)<=1.65
const atEvDoor=()=>deck===5&&state.free&&Math.hypot(x+2.685,z+6.20)<=1.75
function toggleB404Door(){
 if(waking||ending||modal.open||plan.open||b404Dir)return
 if(b404Swing>0&&Math.hypot(x-1.486,z-8.05)<.85){showToast('扉の前から一歩下がってください');return}
 b404Dir=b404Swing?-1:1
 sfx.door()
 lastScan='';scan()
}
function toggleEvDoor(){
 if(waking||ending||modal.open||plan.open||evDir)return
 if(evSwing>0&&Math.abs(z+6.20)<.45&&x>-3.4&&x<-1.95){showToast('扉の前から離れてください');return}
 evDir=evSwing?-1:1
 sfx.evDoor()
 lastScan='';scan()
}
// 3D Darts factory (oriented along -Z)
function createDartMesh(flightCol=0xd63c2f){
 const g=new T.Group()
 const tip=new T.Mesh(new T.CylinderGeometry(.0015,.004,.04,6),new T.MeshStandardMaterial({color:0xe4e8ec,metalness:.35,roughness:.25}))
 tip.rotation.x=Math.PI/2;tip.position.z=-.09
 const barrel=new T.Mesh(new T.CylinderGeometry(.006,.0045,.075,8),new T.MeshStandardMaterial({color:0xe0b75e,metalness:.35,roughness:.3}))
 barrel.rotation.x=Math.PI/2;barrel.position.z=-.035
 const shaft=new T.Mesh(new T.CylinderGeometry(.003,.003,.07,6),new T.MeshStandardMaterial({color:0x1b1e24,roughness:.5}))
 shaft.rotation.x=Math.PI/2;shaft.position.z=.035
 const finMat=new T.MeshBasicMaterial({color:flightCol,side:T.DoubleSide})
 const f1=new T.Mesh(new T.PlaneGeometry(.044,.032),finMat)
 f1.rotation.y=Math.PI/2;f1.position.z=.075
 const f2=new T.Mesh(new T.PlaneGeometry(.044,.032),finMat)
 f2.rotation.x=Math.PI/2;f2.position.z=.075
 g.add(tip,barrel,shaft,f1,f2)
 return g
}
// Desk dart pickups: 2 in B406, 3 in B404
const dartSpawns=[
 {deck:4,x:3.00,z:2.84,picked:false,meshes:[[2.96,.765,2.86,0xd63c2f],[3.04,.765,2.82,0x2e7bc9]]},
 {deck:4,x:3.56,z:7.05,picked:false,meshes:[[3.48,.765,7.06,0xd63c2f],[3.56,.765,7.02,0xe8b948],[3.64,.765,7.08,0x2e9a6c]]}
]
for(const sp of dartSpawns){
 sp.objs=sp.meshes.map(([px,py,pz,col],k)=>{
  const m=createDartMesh(col)
  m.position.set(px,py,pz);m.rotation.set(0,.45+k*.25,0)
  group.add(m);return m
 })
}
// First-person held dart attached to camera
scene.add(cam)
const heldDart=createDartMesh(0xd63c2f)
heldDart.position.set(.21,-.17,-.42)
heldDart.rotation.set(.12,.22,0)
heldDart.visible=false
cam.add(heldDart)
const flyingDarts=[],stuckDarts=[]
const dartRay=new T.Raycaster()
function syncThrowBtn(){
 const tb=$('throwBtn');if(!tb)return
 tb.hidden=dartsHeld<=0
 tb.innerHTML=glyph('dart')+'<span>投げる ×'+dartsHeld+'</span>'
}
function throwDart(){
 if(dartsHeld<=0||waking||ending||modal.open||plan.open||real)return
 dartsHeld--;syncThrowBtn()
 dartRecoil=1
 sfx.whoosh()
 const dir=new T.Vector3(0,0,-1).applyQuaternion(cam.quaternion).normalize()
 const right=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion).normalize()
 const start=cam.position.clone().addScaledVector(dir,.38).addScaledVector(right,.10)
 start.y-=.05
 const cols=[0xd63c2f,0x2e7bc9,0xe8b948]
 const m=createDartMesh(cols[(dartsHeld+flyingDarts.length)%cols.length])
 m.position.copy(start)
 m.lookAt(start.clone().add(dir))
 m.rotateY(Math.PI)
 scene.add(m)
 flyingDarts.push({mesh:m,vel:dir.multiplyScalar(13.5),life:0})
 lastScan='';scan()
}
// Dynamic spherical kickable soccer ball in B404
const ballTex=(()=>{
 const c=document.createElement('canvas');c.width=128;c.height=64
 const cx=c.getContext('2d')
 cx.fillStyle='#f3f0e8';cx.fillRect(0,0,128,64)
 cx.fillStyle='#242a33'
 for(const [bx,by] of [[18,18],[64,12],[106,24],[38,44],[88,48]]){
  cx.beginPath();cx.arc(bx,by,8,0,Math.PI*2);cx.fill()
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
})()
const soccerBall=new T.Mesh(new T.SphereGeometry(.125,18,14),new T.MeshStandardMaterial({map:ballTex,roughness:.65}))
soccerBall.position.set(6.85,.125,8.45)
group.add(soccerBall)
let ballVx=0,ballVz=0
function kickBall(strength=3.4){
 if(deck!==4)return
 const dxB=soccerBall.position.x-x,dzB=soccerBall.position.z-z
 const d=Math.max(.01,Math.hypot(dxB,dzB))
 ballVx+=(dxB/d)*strength
 ballVz+=(dzB/d)*strength
 sfx.kick()
 showToast('ナイスキック！')
}
function updatePhysics(dt){
 // Extra doors animation
 if(b404Dir){
  b404Swing=Math.min(1,Math.max(0,b404Swing+b404Dir*dt/.72))
  b404Door.rotation.y=ease(b404Swing)*Math.PI/2
  if(b404Swing===0||b404Swing===1){b404Dir=0;lastScan='';scan()}
 }
 if(evDir){
  evSwing=Math.min(1,Math.max(0,evSwing+evDir*dt/.88))
  const e=ease(evSwing)
  evDoorL.position.x=-3.025-.455*e
  evDoorR.position.x=-2.345+.455*e
  if(evSwing===0||evSwing===1){evDir=0;lastScan='';scan()}
 }
 // Held dart visibility & recoil animation
 const showHeld=dartsHeld>0&&!waking&&!ending&&!modal.open&&!plan.open&&!real
 heldDart.visible=showHeld
 if(showHeld){
  if(dartRecoil>0)dartRecoil=Math.max(0,dartRecoil-dt*5.5)
  heldDart.position.set(.21,-.17-dartRecoil*.06,-.42+dartRecoil*.12)
  heldDart.rotation.set(.12-dartRecoil*.35,.22,0)
 }
 // Flying darts physics & surface sticking
 for(let i=flyingDarts.length-1;i>=0;i--){
  const d=flyingDarts[i]
  d.life+=dt
  const prev=d.mesh.position.clone()
  d.vel.y-=5.4*dt
  const step=d.vel.clone().multiplyScalar(dt)
  const dist=step.length()
  const dir=step.clone().normalize()
  dartRay.set(prev,dir);dartRay.far=dist+.05
  const hits=dartRay.intersectObject(group,true)
  if(hits.length>0||d.mesh.position.y<.03||d.life>3.5){
   if(hits.length>0){
    d.mesh.position.copy(hits[0].point).addScaledVector(dir,-.03)
    sfx.dartHit()
    if(deck===4){
     const bd=Math.hypot(d.mesh.position.x-2.45,d.mesh.position.y-1.65,d.mesh.position.z-10.42)
     if(bd<=.075){
      dartScore+=50;sfx.solve()
      if(!dartBullseye){
       dartBullseye=true
       const g=adjustSAN(SAN.recovery)
       if(g)flashGain(g)
       showToast('ブル命中！ +50点（合計 '+dartScore+'）')
      }else showToast('ブル命中！ +50点（合計 '+dartScore+'）')
     }else if(bd<=.16){dartScore+=25;sfx.solve();showToast('内輪命中！ +25点（合計 '+dartScore+'）')}
     else if(bd<=.26){dartScore+=10;showToast('ボード命中！ +10点（合計 '+dartScore+'）')}
    }
   }else{
    d.mesh.position.y=.03;sfx.dartHit()
   }
   stuckDarts.push(d.mesh)
   flyingDarts.splice(i,1)
   lastScan='';scan()
  }else{
   d.mesh.position.add(step)
   d.mesh.lookAt(d.mesh.position.clone().add(dir))
   d.mesh.rotateY(Math.PI)
  }
 }
 // Kickable soccer ball physics in B404
 if(deck===4&&!waking&&!ending){
  const dxP=soccerBall.position.x-x,dzP=soccerBall.position.z-z
  const distP=Math.hypot(dxP,dzP)
  if(distP<.48&&distP>.01&&Math.hypot(ballVx,ballVz)<1.2){
   ballVx+=(dxP/distP)*2.7
   ballVz+=(dzP/distP)*2.7
   sfx.kick()
  }
 }
 const spd=Math.hypot(ballVx,ballVz)
 if(spd>.01){
  soccerBall.position.x+=ballVx*dt
  soccerBall.position.z+=ballVz*dt
  // Bounce cleanly inside B404 bounds
  if(soccerBall.position.x<1.65){soccerBall.position.x=1.65;ballVx=Math.abs(ballVx)*.62}
  if(soccerBall.position.x>7.55){soccerBall.position.x=7.55;ballVx=-Math.abs(ballVx)*.62}
  if(soccerBall.position.z<7.60){soccerBall.position.z=7.60;ballVz=Math.abs(ballVz)*.62}
  if(soccerBall.position.z>9.85){soccerBall.position.z=9.85;ballVz=-Math.abs(ballVz)*.62}
  soccerBall.rotation.x+=ballVz*dt/.125
  soccerBall.rotation.z-=ballVx*dt/.125
  const fr=Math.exp(-2.6*dt)
  ballVx*=fr;ballVz*=fr
 }else{ballVx=ballVz=0}
}
const total=()=>[1,2,3,4].filter(n=>solved.has(n)).length
const slot=n=>solved.has(n)?answers[n]:'–'
const digits=()=>[1,2,3,4].map(slot).join(' ')
const btn=(id,title,style='')=>'<button class="'+style+'" data-do="'+id+'">'+title+'</button>'
const actions=(...items)=>'<div class="actions">'+items.join('')+'</div>'
const stack=(...items)=>'<div class="stack">'+items.join('')+'</div>'
const note=t=>'<div class="note">'+t+'</div>'
const subtitle=t=>'<p class="muted">'+t+'</p>'
const picture=(n,cls='')=>'<button class="pic '+cls+'" data-do="zoom'+n+'" aria-label="画像を拡大"><img src="'+pictures[n]+'" alt="資料 '+n+'"></button>'
const remaining=()=>Math.max(0,Math.ceil((deadline-Date.now())/1000))
const timer=()=>deadline?[Math.floor(remaining()/60),remaining()%60].map(v=>String(v).padStart(2,'0')).join(':'):'00:00'
let handler,back
function page(label,title,body,fn,ret=close,wide=false,style=''){
 keys={};dx=dz=0;drag=thumb=null;$('nub').style.transform=''
 handler=fn;back=ret
 renderPage(label,title,body,ret,wide,style)
}
function close(){modal.close();lastScan='';scan()}
modal.addEventListener('cancel',e=>{e.preventDefault();back?.()})
modal.onclick=e=>{
 const id=e.target.closest('[data-do]')?.dataset.do
 if(!id)return
 if(!ending&&deadline&&remaining()===0)return finish('BAD')
 if(id==='back')return back?.()
 if(id==='home')return phone()
 if(id==='dismiss')return close()
 if(id.startsWith('zoom')){
   const saved=[modal.innerHTML,handler,back,modal.className,modal.scrollTop,modal.querySelector('section').scrollTop,modal.getAttribute('aria-label')]
   const restore=()=>{
     modal.className=saved[3];modal.innerHTML=saved[0];handler=saved[1];back=saved[2]
     modal.scrollTop=saved[4];modal.querySelector('section').scrollTop=saved[5]
     modal.setAttribute('aria-label',saved[6]);refreshVitals()
   }
   page('DETAIL','ドラッグして拡大図を見る','<div class="zoom"><img alt="拡大図" src="'+pictures[id.slice(4)]+'"></div>',()=>{},restore,true);return
 }
 handler(id)
}
function plane(n,w,h,a,y,b,angle=Math.PI/2){
 const texture=loader.load(pictures[n]);texture.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,color:0x9baec2}))
 m.rotation.y=angle;m.position.set(a,y,b);group.add(m);return m
}
plane(2,1.03,.579,-.951,1.51,11.93)
plane(5,1.11,.624,-.678,1.38,22.586)
plane(6,.70,.493,1.956,4.97,-9.981)
const output=plane(8,.29,.3625,12.136,4.21,-6.895,-Math.PI/2)
output.visible=false
// 解錠と開閉は独立。閉じ直しても魔方陣の正解は保持する。
labDoor.rotation.y=0
const indicator=new T.Mesh(new T.BoxGeometry(.008,.016,.115),new T.MeshBasicMaterial({color:0xff5038}))
indicator.position.set(1.526,1.452,1.907).sub(labDoor.position)
labDoor.add(indicator)
let swing=0,direction=0,blocked=false
function inSwing(a,b){
 // Clearance for the full inward arc including the player's radius.
 const u=a-labDoor.position.x,v=b-labDoor.position.z
 return u>-.25&&v>-.25&&Math.hypot(u,v)<1.31
}
function sweeping(a,b){return direction!==0&&inSwing(a,b)}
function updateDoor(dt){
 if(!direction)return
 swing=Math.min(1,Math.max(0,swing+direction*dt/.78))
 labDoor.rotation.y=ease(swing)*Math.PI/2
 if(swing===0||swing===1){
  direction=0
  if(swing===1)$('warp').disabled=$('mapBtn').disabled=false
 }
}
function atDoor(){
 return deck===4&&Math.hypot(x-1.46,z-1.55)<=1.65
}
function doorLabel(){
 if(!atDoor())return 'B406 の扉へ'
 if(!state.free)return '扉の鍵を調べる'
 if(direction)return direction>0?'開いています…':'閉じています…'
 if(blocked)return '一歩下がってください'
 return swing?'扉を閉める':'扉を開ける'
}
function useDoor(){
 if(waking||ending||modal.open||plan.open||direction)return
 if(!atDoor()){if(!state.free)move(0);return}
 if(!state.free)return deadline?puzzle(0):alarm()
 if(inSwing(x,z)){blocked=true;scan();return}
 direction=swing?-1:1
 sfx.door()
 scan()
}
// Distinguish a tap on the actual leaf from dragging to look around.
const doorRay=new T.Raycaster()
let touch=null
can.addEventListener('pointerdown',e=>{touch=[e.pointerId,e.clientX,e.clientY]})
can.addEventListener('pointermove',e=>{
 if(touch&&Math.hypot(e.clientX-touch[1],e.clientY-touch[2])>7)touch=null
})
can.addEventListener('pointerup',e=>{
 if(touch?.[0]!==e.pointerId)return
 touch=null
 if(!atDoor()&&!atB404Door()&&!atEvDoor())return
 doorRay.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam)
 const first=doorRay.intersectObject(group,true)[0]
 if(!first)return
 if(atDoor()&&first.object.parent===labDoor)useDoor()
 else if(atB404Door()&&first.object.parent===b404Door)toggleB404Door()
 else if(atEvDoor()&&(first.object===evDoorL||first.object===evDoorR))toggleEvDoor()
})
addEventListener('keydown',e=>{
 if(e.repeat||waking||ending||modal.open||plan.open)return
 if(e.code==='KeyE'){
  if(atDoor())useDoor()
  else if(atB404Door())toggleB404Door()
  else if(atEvDoor())toggleEvDoor()
 }
 if(e.code==='KeyF'&&dartsHeld>0)throwDart()
})
const near=document.createElement('div');near.id='near';hud.append(near)
const nav=document.querySelector('nav')
nav.insertAdjacentHTML('afterbegin','<button id="phone">スマホ</button><button id="warp">移動</button>')
$('mapBtn').disabled=$('warp').disabled=true
$('phone').onclick=()=>phone()
$('warp').onclick=()=>travel()
setupHud()
if($('throwBtn'))$('throwBtn').onclick=()=>throwDart()
syncThrowBtn()
const points=[
 // 操作名、階、対象 x/z、範囲、立ち位置、視線の上下
 ['B406 の扉',4,1.46,1.55,1.65,2.22,2.50,-.31],
 ['掲示板',4,-.95,11.93,2.2,.48,11.93,0],
 ['移動式ボード',4,-.68,22.586,2.1,.83,22.586,-.1],
 ['教卓の後ろの白板',5,1.96,-9.981,1.72,2.85,-9.981,-.12],
 ['プリンター A',5,12.21,-6.895,1.82,11.72,-6.895,-.82],
 ['教卓の紙',5,3.96,-10.398,1.65,3.44,-11.12,-.72],
 ['プリンター B',5,12.21,-12.057,1.82,11.72,-12.057,-.82],
 ['階段前のガラス扉',4,0,-3.49,2.05,.05,-1.88,-.11]
]
function move(i){
 const [,floor,a,b,,px,pz,tilt]=points[i]
 jump(floor===4?0:8);x=px;z=pz;pitch=tilt;yaw=Math.atan2(x-a,z-b)
 close()
}
function travel(){
 const link=i=>btn(''+i,points[i][0]+(solved.has(i)?'　✓':''))
 page('研究棟　／　構内案内','移動先を選ぶ',subtitle('行きたい場所を選んでください。')+'<p>4F　研究棟</p>'+stack(btn('room_b404','B404 隣の研究室'),link(1),link(2),link(7))+'<p>5F　B501 ／ EV</p>'+stack(btn('room_ev','5F エレベーター内'),link(3),link(5),link(4),link(6)),id=>{
  if(id==='room_b404'){jump(0);x=2.35;z=8.15;yaw=-1.55;pitch=-.08;close();return}
  if(id==='room_ev'){jump(8);x=-2.68;z=-6.95;yaw=0;pitch=-.06;close();return}
  move(+id)
 })
}
const props=[
 // [name, deck, x, z, radius, needFree, side, tag, title, bodyHtml, onInspect]
 ['王の机・PC画面',4,3.54,2.65,1.35,false,'','B406　／　デスク','書きかけの修士論文',note('修士論文_最終稿.docx<br>「第4章　分析結果と考察」── 右下の時計は 00:00。')+'<p>モニターの隅に、見慣れた黄色い付箋が貼られている。</p>'+note('「深夜の無理は禁物。0時を過ぎたら警備員さんの巡回がある。」')+'<p class="muted">……もう少しだけ、このまま座って待ってみるのも手かもしれない。</p>'],
 ['壁の掲示メモ',4,3.68,.35,1.55,false,'','B406　／　掲示物','研究棟・夜間利用の案内',note('・22:00 以降、出口扉は自動施錠されます。<br>・警備員の定期巡回は「午前 0 時 10 分頃」です。')+'<p>下の欄には、ゼミ生が残したらしい殴り書きもある。「修論の〆切まであと少し、みんな頑張れ」</p>'],
 ['スチールキャビネット',4,5.09,3.95,1.65,false,'','B406　／　書庫','過去の実験ノート',note('ファイル背表紙：2023–2025 修士論文控え<br>一番上の薄いバインダー：「予備試行（プロトタイプ）」')+'<p>自分の名前が書かれた新しい背表紙が一冊だけ挟まっている。……こんな実験、いつ登録したんだっけ？</p>'],
 ['研究室の窓',4,8.70,2.30,1.85,false,'','B406　／　窓際','午前零時の神戸の夜景','<p>窓の向こうに、六甲の山裾と神戸市街の小さな灯りが静かに広がっている。</p>'+note('ガラスに映った部屋の中は、奇妙なほど整然としていた。')+'<p>外には風があるはずなのに、窓辺はまったく音がしない。</p>'],
 ['消火栓・非常ベル',4,1.00,13.76,1.55,true,'','4F　／　廊下','赤く灯る非常ベル','<p>消火栓の表示灯が、赤い光を静かに放っている。</p>'+note('非常ベルは鳴っていない。ガラスカバーにも異常なし。')+'<p>……それなのに、スマホには「校舎封鎖」の警報が届いていた。</p>'],
 ['分別ごみ箱',4,-.65,15.40,1.65,true,'','4F　／　廊下','丸められた下書き用紙','<p>空き缶と一緒に、くしゃくしゃに丸められた印刷用紙が落ちている。</p>'+note('「……実験番号 W-07 ……破棄済み……」')+'<p>文字のほとんどは黒く塗りつぶされているが、見覚えのある筆跡だ。</p>'],
 ['B402 の扉',4,1.25,19.65,1.50,true,'','4F　／　教室','固く閉ざされた扉','<p>レバーを下げてみたが、びくともしない。</p>'+note('B402　／　施錠中')+'<p>中の電灯は消えていて、細いガラス窓の向こうは真っ暗だ。</p>'],
 ['5F エレベーター',5,-2.20,-5.85,1.75,true,'out','5F　／　ロビー','停止中のエレベーター',note('表示ランプ：5<br>「23:30 以降は防犯のため運転を停止します」')+'<p>呼び出しボタンを押しても、かすかな唸り音すら返ってこない。階段から戻るしかなさそうだ。</p>'],
 ['B501 の黒板',5,7.62,-4.83,2.00,true,'in','5F　／　B501','消し残された板書','<p>チョークの粉がうっすらと残る大きな黒板。</p>'+note('「観測者の認知とタイムリミットの錯覚」')+'<p>誰の講義だったのか、それとも実験のためのメモだったのか……。</p>'],
 ['手洗い場',5,2.57,-5.07,1.65,true,'in','5F　／　B501','冷たい水道水',''],
 ['AV ラック',5,2.08,-7.20,1.65,true,'in','5F　／　B501','稼働中の収録ユニット',note('B501　実験収録ユニット　／　待機中<br>緑色のステータスランプが静かに点滅している。')+'<p>誰もいない深夜の教室で、機材だけが誰かの合図を待っているようだ。</p>'],
 ['茶色のソファ（B404）',4,4.90,9.25,1.55,true,'','B404　／　仮眠スペース','残されたメモと毛布','<p>くたびれた茶色の革ソファに、薄いブランケットが丸められている。</p>'+note('「仮眠用ソファ。0時を過ぎる前に必ず帰ること。」')+'<p>クッションの隙間には、読みかけの論文が挟まったままだった。</p>'],
 ['小型冷蔵庫・ダーツ（B404）',4,2.30,10.10,1.55,true,'','B404　／　休憩コーナー','冷えた缶コーヒーとダーツ','<p>白い小型冷蔵庫が小さく唸っている。隣の壁にはダーツボードが掛かっていた。</p>'+note('3 本ともトリプル 20 の近くに刺さっている。')+'<p>研究室の誰かが、息抜きに投げていたらしい。</p>'],
 ['ホワイトボード（B404）',4,3.90,6.60,1.65,true,'','B404　／　北側の壁','隣の研究室の伝言','<p>ゼミの予定に紛れて、赤いマーカーで小さく書き添えられている。</p>'+note('「最近、深夜に 4 階の扉が勝手に施錠されるらしい。」')+'<p>……単なる噂じゃなかったのか。</p>'],
 ['エレベーター操作盤',5,-1.95,-6.55,1.35,true,'out','5F　／　EV 内部','応答しない操作盤',note('表示：5<br>1〜4 階のボタンを押しても、一瞬だけ点滅して消えてしまう。')+'<p>非常呼出ボタンを押したが、スピーカーからは「……ザー……」という砂嵐しか返ってこない。</p>'],
 ['エレベーターの鏡',5,-2.69,-7.85,1.45,true,'out','5F　／　EV 内部','午前零時の鏡','<p>くすんだステンレスの枠越しに、疲れ切った自分の顔が映っている。</p>'+note('「定期点検済　／　非常時は階段を使用してください」')+'<p>後ろの扉は開いたままなのに、階下の階は深い暗闇に沈んでいるようだ。</p>']
]
function barrierNotice(){
 if(deck===4&&x>.7&&z>-2.45&&z<-.7)return ['3 階へ下りる階段は封鎖されている','奥の上り階段から 5 階へ進める']
 if(deck===4&&z>24.6)return ['下り階段には柵があり、3 階へは降りられない','廊下へ引き返そう']
 if(deck===5&&x>.7&&z<-2.30&&z>-3.85)return ['6 階へ上る階段は閉鎖されている','手前の階段から 4 階へ降りられる']
 if(deck===5&&z<-13.6&&x<1.51)return ['この先の廊下は施錠されており進めない','B501 または階段へ戻ろう']
 if(deck===4&&state.free&&z<-1.1&&x<1.1&&total()<4)return ['暗証番号がそろうまで外へは出られない','階段前のガラス扉を調べる']
 return null
}
function inspectProp(idx){
 const p=props[idx];if(!p)return
 found.add(idx)
 if(idx===6)sfx.door()
 else if(idx===9)sfx.water()
 else sfx.tap()
 let body=p[9]
 if(idx===9){
  if(!washed){
   washed=true
   const gain=adjustSAN(SAN.recovery)
   body=(gain?'<p class="recovered">SAN ＋'+gain+'　／　'+san+'</p>':'')+'<p>蛇口をひねると、氷のように冷たい水が流れ出た。顔を洗うと、少しだけ頭が冴える。</p>'+note(gain?'冷たい水で気持ちが落ち着いた。':'すでに落ち着いている。深呼吸して探索を続けよう。')
  }else{
   body='<p>さっき顔を洗ったばかりだ。水滴がステンレスの流しにぽたりと落ちた。</p>'
  }
 }
 if(idx===12){
  const drinkBtn=!drank?btn('drink','冷えた缶コーヒーを飲む','main'):''
  const extra=drank?'<p class="muted">さっき冷えた缶コーヒーを飲み干した。</p>':''
  page(p[7],p[8],body+extra+actions(btn('ok','閉じる'),drinkBtn),id=>{
   if(id==='drink'&&!drank){
    drank=true;sfx.drink()
    const gain=adjustSAN(SAN.recovery)
    if(gain)flashGain(gain)
    showToast(gain?'冷えたコーヒーで気分が少し晴れた（SAN ＋'+gain+'）':'冷たいコーヒーが体に染みる！')
    page(p[7],p[8],(gain?'<p class="recovered">SAN ＋'+gain+'　／　'+san+'</p>':'')+'<p>プシュッ。よく冷えた缶コーヒーを一気に飲み干した。少し目が覚めた気がする。</p>'+note('B404 の冷蔵庫から拝借した。あとで買い直しておこう。')+actions(btn('ok','閉じる','main')),()=>close())
    return
   }
   close()
  })
  return
 }
 page(p[7],p[8],body+actions(btn('ok','閉じる','main')),()=>close())
}
function scan(){
 if(waking||ending||modal.open)return
 const ids=[]
 points.forEach(([,f,a,b,r],i)=>{
 if(f!==deck||i!==0&&!state.free||Math.hypot(a-x,b-z)>r)return
 if(f===5&&x<1.51||i===7&&x>1.14)return
 ids.push(i)
 })
 if(!state.free&&!ids.includes(0))ids.push(0)
 const pIds=[]
 props.forEach(([,f,a,b,r,needFree,side],i)=>{
  if(f!==deck||needFree&&!state.free||Math.hypot(a-x,b-z)>r)return
  if(side==='out'&&x>=1.51||side==='in'&&x<=1.51)return
  if(!needFree&&atDoor())return
  pIds.push(i)
 })
 const extra=[]
 if(!atDoor()){
  if(atB404Door())extra.push(['door_b404',b404Dir?'動いています…':b404Swing?'B404 の扉を閉める':'B404 の扉を開ける',false])
  if(atEvDoor())extra.push(['door_ev',evDir?'動いています…':evSwing?'EV の扉を閉める':'EV の扉を開ける',false])
  dartSpawns.forEach((sp,i)=>{
   if(!sp.picked&&sp.deck===deck&&Math.hypot(sp.x-x,sp.z-z)<=1.55)extra.push(['pick_d'+i,'ダーツを拾う (×'+sp.objs.length+')',true])
  })
  const nearStuck=stuckDarts.filter(m=>m.position.distanceTo(cam.position)<=2.4).length
  if(nearStuck>0)extra.push(['collect_darts','刺さったダーツを回収 (×'+nearStuck+')',true])
  if(deck===4&&state.free&&Math.hypot(soccerBall.position.x-x,soccerBall.position.z-z)<=1.45)extra.push(['kick_ball','サッカーボールを蹴る',true])
 }
 if(!atDoor()||!inSwing(x,z))blocked=false
 const barrier=barrierNotice()
 const key=ids.join(',')+'|p:'+pIds.join(',')+'|e:'+extra.map(e=>e[0]+e[1]).join(',')+'|f:'+found.size+'|'+solved.size+'|'+state.free+'|'+doorLabel()+'|'+stillNotice+'|b:'+(barrier?barrier[0]:'')+'|dh:'+dartsHeld
 if(lastScan===key)return
 lastScan=key
 near.innerHTML=ids.map(i=>i===0?btn(0,doorLabel()):btn(i,(solved.has(i)?'✓ ':'')+points[i][0]+'を調べる')).join('')+
  extra.map(([id,lbl,isProp])=>isProp?'<button class="prop-btn" data-do="'+id+'">'+glyph('dart')+lbl+'</button>':btn(id,lbl)).join('')+
  pIds.map(i=>'<button class="prop-btn" data-do="item'+i+'">'+glyph('eye')+(found.has(i)?'✓ ':'')+props[i][0]+'を調べる</button>').join('')
 if(ids.includes(0))near.querySelector('[data-do="0"]').disabled=!!direction||blocked
 const title=atDoor()?(state.free?'解錠済み':'施錠中'):barrier?barrier[0]:stillNotice?stillNotice:dartsHeld>0?'ダーツ所持 ×'+dartsHeld+(dartScore?' ／ '+dartScore+'点':''):state.free?'退室コード　'+digits():'午前零時。帰らないと。'
 const gesture=atDoor()?(blocked?'扉の前を空けてください':'扉をタップ ／ E キー'):barrier?barrier[1]:dartsHeld>0?'F キー ／「投げる」・Space でジャンプ':'視点　ドラッグ ／ Space ジャンプ'
 tip.classList.toggle('warn',!!barrier&&!atDoor())
 tip.innerHTML='<b>'+title+'</b><span>'+gesture+'</span>'
 near.querySelectorAll('button:not(.prop-btn)').forEach(b=>b.insertAdjacentHTML('afterbegin',glyph('hand')))
}
near.onclick=e=>{
 const v=e.target.closest('[data-do]')?.dataset.do
 if(v===undefined)return
 if(v==='door_b404')return toggleB404Door()
 if(v==='door_ev')return toggleEvDoor()
 if(v==='kick_ball')return kickBall(3.6)
 if(v==='collect_darts'){
  let got=0
  for(let i=stuckDarts.length-1;i>=0;i--){
   if(stuckDarts[i].position.distanceTo(cam.position)<=2.4){
    scene.remove(stuckDarts[i]);stuckDarts.splice(i,1);got++
   }
  }
  if(got){dartsHeld+=got;syncThrowBtn();sfx.tap();showToast('ダーツを '+got+' 本回収した');lastScan='';scan()}
  return
 }
 if(v.startsWith('pick_d')){
  const sp=dartSpawns[+v.slice(6)]
  if(sp&&!sp.picked){
   sp.picked=true
   sp.objs.forEach(o=>o.visible=false)
   dartsHeld+=sp.objs.length
   syncThrowBtn();sfx.tap()
   showToast('ダーツを拾った！（F キー ／「投げる」で発射）')
   lastScan='';scan()
  }
  return
 }
 if(v.startsWith('item'))return inspectProp(+v.slice(4))
 const i=+v
 if(!i)return useDoor()
 if(i<=3)return puzzle(i)
 if(i===4)return printer()
 if(i===5||i===6)return record(i)
 code='';terminal()
}
function alarm(){
 sfx.alarm()
 page('緊急速報','校舎封鎖のお知らせ', skyline()+'<div class="face"><small>神戸大学　／　研究棟</small><time>00:00</time></div><div class="warning"><div class="alertMark">'+glyph('alert')+' 緊急警報</div><p>校舎の安全システムに異常が発生しました。<b>10分後</b>に校舎を封鎖します。</p><article>王さん、まず扉のパネルを調べてください。困ったらスマホで私に聞いてください。</article>'+rules()+actions(btn('start','避難を開始　10:00','main'))+'</div>',()=>{deadline=Date.now()+600000;refreshVitals();puzzle(0)},null,false,'phone alert')
}
function keypad(n=9){return '<div class="digits">'+Array.from({length:n},(_,i)=>btn('n'+(i+1)%10,(i+1)%10)).join('')+'</div>'}
function validSquare(a){
 return a.length===9&&a.every(v=>Number.isInteger(v)&&v>0&&v<=9)&&new Set(a).size===9&&['012','345','678','036','147','258','048','246'].every(s=>[...s].reduce((sum,k)=>sum+a[k],0)===15)
}
function puzzle(n,fx=false){
 if(n===5&&!unsealed||n===4&&!printed||n>0&&!state.free)return
 seen.add(n)
 const done=solved.has(n)
 let choice=null
 const left=n?picture(images[n],fx?'printed':'')+subtitle('画像をタップすると拡大できます。'+(n===4?'　印刷元　B 機の予約履歴 ／ 23:57':''))
 :'<p>1～9 を一度ずつ使い、縦・横・斜めの合計をすべて <b>15</b> にしてください。</p><div class="square">'+grid.map((v,i)=>btn('c'+i,v||'　',cell===i?'sel':'')).join('')+'</div>'
 const choices=!n?'':n===3?keypad(10):'<div class="options">'+options[n].map((s,i)=>btn('n'+(i+1),'<em>0'+(i+1)+'</em>'+s)).join('')+'</div>'
 const form=done?'<article>記録済み　'+answers[n]+'</article>':n===0?keypad()+actions(btn('erase','消す'),btn('reset','やり直す'),btn('ok','照合','main')):'<p class="instruction">'+(n===3?'数字を一つ選んでください':'答えを一つ選んでください')+'</p>'+choices+actions(btn('ok','回答する','main'))
 const right=form+'<div class="feedback" role="status" id="err"></div>'+actions(btn('ai',glyph('message')+' ヒントを聞く','link'),n===5?btn('memo','同封のメモ','link'):'')
 page(n===0?'B406　/　LOCK':n===5?'W-07　/　本人用':'FILE　0'+n+'　/　'+(n<3?'4F':'5F'),n===0?'魔方陣パズル':names[n],'<div class="question"><div>'+left+'</div><div>'+right+'</div></div>',id=>{
 if(id==='ai')return hints(n,()=>puzzle(n))
 if(id==='memo')return memo(()=>puzzle(5))
 if(done)return
 if(n===0&&id!=='ok'){
 if(id==='reset'){grid.fill(0);cell=0}
 if(id==='erase')grid[cell]=0
 if(id[0]==='c')cell=+id.slice(1)
 if(id[0]==='n'){grid[cell]=+id.slice(1);for(let j=1;j<=9;j++){let k=(cell+j)%9;if(!grid[k]){cell=k;break}}}
 modal.querySelectorAll('.square button').forEach((el,i)=>{el.textContent=grid[i]||'　';el.classList.toggle('sel',i===cell)})
 $('err').textContent=''
 modal.querySelector('[data-do="ok"]').disabled=false
 return
 }
 if(n>0&&id.startsWith('n')){
   choice=Number(id.slice(1))
   modal.querySelectorAll('.options button,.digits button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.do===id)))
   modal.querySelector('[data-do="ok"]').disabled=false
   $('err').textContent=''
   return
 }
 if(id!=='ok')return
 if(n===0&&grid.includes(0)){$('err').textContent='空いているマスがあります。';return}
 if(n!==0&&choice===null)return
 if(n===0?!validSquare(grid):choice!==answers[n]){
   modal.querySelector('[data-do="ok"]').disabled=true
   if(n>0){
     choice=null
     modal.querySelectorAll('[aria-pressed]').forEach(b=>b.setAttribute('aria-pressed','false'))
   }
   const reason=n?'もう一度考えてみよう。':new Set(grid).size!==9?'同じ数字が重なっています。':'合計が 15 にならない列があります。'
   mistake(reason)
   return
 }
 solved.add(n)
 sfx.solve()
 const gain=adjustSAN(SAN.recovery)
 if(!n){
  state.free=true
  indicator.material.color.setHex(0x54ffba)
  // The player may have solved this from the phone or while standing in the swing arc.
  move(0)
  if(gain)flashGain(gain)
  return
 }
 const message=n===5?'選択肢①を別紙に記録しました。退室コードの四枠は変わりません。':total()===4?'避難支援 AI　四つの数字がそろいました。4階の階段前で、番号順に入力してください。':'スマホに保存しました。ほかの場所から先に調べても構いません。'
 page('SAVED　/　'+(n===5?'W-07':'0'+n),'正解　'+(n===5?'46 → ①':answers[n]),(gain?'<p class="recovered">SAN ＋'+gain+'　／　'+san+'</p>':'')+note(message)+'<div class="display">'+digits()+'</div>'+actions(btn('ok','探索に戻る','main'),n===5?btn('memo','別紙を読む'):btn('phone','スマホ')),id=>id==='memo'?memo(close):id==='phone'?phone():close())
 },close,!!n,n?'sheet':'machine')
 if(n&&!done)modal.querySelector('[data-do="ok"]').disabled=true
}
function hints(n,ret,mode=''){
 const l=levels[n],full=mode==='full',confirm=mode==='confirm'
 const stage=l===0?'ヒントを聞く':l===1?'もう一つ聞く':'答えを確認する'
 const hint='<p class="mine">'+names[n]+'のヒントを教えて。</p>'+(l>0?'<article>'+help[n][0]+'</article>'+(n===1?picture(3):n===3?picture(7):''):'')+(l>1?'<p class="mine">もう一つ聞きたい。</p><article>'+help[n][1]+'</article>'+(n===1?picture(4):''):'')
 page('PHONE　/　避難支援 AI',names[n],hint+(full?'<article>'+help[n][2]+'</article>':confirm?note('答えと解き方を表示しますか？　自動では入力されません。'):subtitle('必要な分だけ聞けます。ヒントで SAN は減りません。'))+actions(btn('return','問題に戻る'),full?'':btn('more',confirm?'答えを見る':stage,'main')),id=>{
 if(id==='return')return puzzle(n)
 if(l<2){levels[n]++;hints(n,ret)}
 else hints(n,ret,confirm?'full':'confirm')
 },ret,false,'hints')
 const screen=modal.querySelector('section')
 screen.scrollTop=screen.scrollHeight
}
function printer(){
 if(printed)return puzzle(4)
 page('B501　/　A','印刷待ち　1 件',note('転送元　プリンター B<br>予約時刻　23:57<br>出力枚数　1 枚')+'<p>王「警報が鳴る前から、予約されてたのか？」</p>'+actions(btn('run','印刷する','main')),()=>{printed=output.visible=true;puzzle(4,true)})
}
const signed='23:51　参加同意書・本人控え<br>受付番号　W-07　／　署名　王'
const job='23:57　プリンター B・予約履歴<br>依頼者　W-07　／　実行予定　00:00'
function record(i){
 const paper=i===5
 if(paper)slip=true;else log=true
 page('B501　/　資料',paper?'教卓に残された紙':'プリンター B',note(paper?signed:job)+'<p>'+(paper?'見覚えのある筆跡だ。余白に「印刷履歴と照合」と書いてある。':'本人控えをお持ちの方は、スマホの「資料」で受付番号をご確認ください。')+'</p>'+subtitle('資料をスマホに保存しました。')+actions(btn('records','資料を開く','main'),btn('leave','閉じる')),id=>id==='records'?records(close):close())
}
function records(ret){
 const pair=slip&&log
 page('PHONE　/　資料','保存した資料',(slip?note(signed):'')+(log?note(job):'')+(!slip&&!log?subtitle('まだ資料はありません。'):!pair?subtitle(log?'本人控えの保管先　B501 教卓':'余白のメモ　「印刷履歴と照合」'):'')+(pair&&!unsealed?actions(btn('compare','受付番号を照合する','main')):'')+(unsealed?actions(btn('doc','本人用原稿','main'),btn('memo','同封のメモ')):''),id=>{
 if(id==='compare'&&pair){
 unsealed=true
 page('W-07　/　照合済み','同じ受付番号だ。',note('本人用原稿を復元しました。<br>送信者　王　／　受信者　王')+'<p>王「……俺が、俺に送った？」</p>'+actions(btn('open','原稿を開く','main')),()=>puzzle(5),()=>records(ret))
 }else if(id==='doc')puzzle(5)
 else if(id==='memo')memo(()=>records(ret))
 },ret)
}
function memo(ret){
 if(!unsealed)return
 page('W-07　/　手書きのメモ','「退室」と「終了」',note('選択問題は答えそのものではなく、選択肢の番号を使う。本人用の原稿を問5とする。<br><br>一桁目　問2 ＋ 問4 ＋ 問5<br>二桁目　問1 の二乗<br>三桁目　全五問の平均<br>四桁目　問3 − 問1 − 問2')+'<div class="display">'+digits()+'　/　'+slot(5)+'</div>'+subtitle('「終了」を選ぶなら、同じ扉でもう一度考えること。')+actions(btn('q','原稿を見る')),()=>puzzle(5),ret)
}
const chat=[]
function phone(){

 const pending=[1,2,3,4].find(n=>!solved.has(n))
 const next=!state.free?'まず B406 の扉を調べましょう。':$('warp').disabled?'ロックは解除されました。扉をタップして開けてください。':pending?['','4階の廊下で B404 を通り過ぎると、掲示板があります。','4階の B402 より先、廊下の奥の脚付きボードを調べてください。','4階のガラス扉の横から5階へ。B501 の教卓の後ろに白板があります。','B501 の教室後方、窓際にある A 機の印刷待ちを確認してください。'][pending]:'4階の階段前、ガラス扉で 3371 を入力すると退室できます。'
 const list=[...seen].filter(i=>i!==0||!state.free).map(i=>btn('p'+i,(i===0?'B406':i===5?'本人用':'0'+i)+'　'+names[i]+(solved.has(i)?'　✓':'　／ ヒント')))
 const qa=[
 ['どうすればいい？',next],
 ['あなたは誰？','校舎の退室を支援する AI です。管理システムから扉の状態を取得しています。'],
 ['どの順番で解く？','退室用の四問はどの順番でも解けます。見つけた問題はスマホから開き直せます。'],
 ['なぜ私の名前を？','この端末の登録名は「王」です。'],
 ['番号は何を開く？','階段前のガラス扉です。確認できるのは退室が完了したかどうかです。']
 ]
 if(printed||log)qa.push(['警報より前に印刷予約？','時刻は管理記録と一致します。予約者については、B501 の B 機に残る履歴を確認してください。'])
 if(total()===4)qa.push(['それで全部終わる？','退室の条件は満たしています。ほかの手続きについては、教卓の書類をご確認ください。'])
 function notes(){
  page('PHONE','謎のメモ',(state.free?subtitle('退室コード　／　'+total()+' 件記録')+'<div class="display">'+digits()+'</div>':'')+stack(...list)+(list.length?subtitle('項目をタップすると、ヒントや問題を確認できます。'):subtitle('先に現場を調べてください。'))+rules(),id=>{
   const n=+id.slice(1)
   if(seen.has(n))hints(n,notes)
  },phone)
 }
 function ask(j=-1){
   if(j>=0){
     chat.push('<p class="mine">'+qa[j][0]+'</p><article>'+qa[j][1]+'</article>')
     if(chat.length>12)chat.shift()
   }
   const thread='<div class="thread">'+(chat.join('')||'<article>王さん、何かお困りですか？</article>')+'</div>'
   page('PHONE','避難支援 AI',thread+'<div class="replies">'+btn('notes','謎のヒントを聞く')+qa.map((q,k)=>btn(''+k,q[0])).join('')+'</div>',
    k=>k==='notes'?notes():ask(+k),phone,false,'chat')
   const threadBox=modal.querySelector('.thread')
   threadBox.scrollTop=threadBox.scrollHeight
 }
 const app=(key,icon,label)=>btn(key,'<i>'+glyph(icon)+'</i>'+label)
 const notification=btn('guide','<strong>'+glyph('message')+'避難支援 AI</strong><span>'+next+'</span>'+glyph('chevron'),'notification')
 page('PHONE','王のスマホ',skyline()+'<div class="face"><small>神戸大学　／　研究棟</small><time id="wallTime">'+wallTime()+'</time></div>'+notification+'<div class="apps">'+app('ask','message','メッセージ')+app('notes','notes','謎のメモ')+app('records','file','資料'+(slip||log?' •':''))+'</div>',id=>{
   if(id==='records')return records(phone)
   if(id==='notes')return notes()
   ask(id==='guide'?0:-1)
 },close,false,'home')
}
function terminal(){
 page('4F　/　13　退室端末','暗証番号を入力',subtitle('退室用の記録　'+digits())+'<div class="display" id="inputcode">'+code.padEnd(4,'·')+'</div>'+keypad(10)+'<div class="feedback" role="status" id="err"></div>'+actions(btn('erase','消す'),btn('phone','スマホ'),btn('ok','入力','main')),id=>{
 if(id==='phone')return phone()
 if(id==='erase')code=code.slice(0,-1)
 if(id[0]==='n'&&code.length<4)code+=id.slice(1)
 if(id==='ok'){
 if(code.length<4){$('err').textContent='4桁の番号を入力してください。';return}
 if(total()===4&&code==='3371')return finish('NORMAL')
 if(total()===4&&solved.has(5)&&code==='5931')return finish('TRUE')
 code=''
 $('inputcode').textContent='····'
 if(total()<4)$('err').textContent='退室に必要な記録が足りません。'
 else mistake('認証できません。入力を確認してください。')
 return
 }else $('err').textContent=''
 $('inputcode').textContent=code.padEnd(4,'·')
 },close,false,'machine')
}
function finish(type){
 if(ending)return
 ending=type
 if(plan.open)plan.close()
 const kind=type==='NORMAL'?'normal':type==='TRUE'?'true':type==='GUARD'?'guard':san===0?'san':'time'
 if(kind==='normal'){
  deck=4;seat=0;walkStart=null;x=0;z=-2.1;yaw=0;pitch=.04
  setEndFx('normal')
 }else if(kind==='true'){
  dark=false;tone();jump(1);seat=1;yaw=-.49;pitch=-.12
  setEndFx('true')
 }else if(kind==='guard'){
  deck=4;seat=1;walkStart=null;x=2.74;z=3.58;yaw=.56;pitch=-.04
  labDoor.rotation.y=Math.PI/2
  indicator.material.color.setHex(0x54ffba)
  setEndFx('guard')
 }else if(kind==='time'){
  can.style.visibility='hidden'
  setEndFx('bad-time')
 }else{
  can.style.visibility='hidden'
  setEndFx('bad-san')
 }
 sfx.ending(kind)
 const elapsedSec=kind==='guard'?600:deadline?Math.min(600,Math.max(0,600-remaining())):0
 const elapsedText=[Math.floor(elapsedSec/60),elapsedSec%60].map(v=>String(v).padStart(2,'0')).join(':')
 const goal=unsealed||solved.has(5)?5:4
 const cleared=[1,2,3,4,5].filter(n=>solved.has(n)).length
 const stats='<div class="end-stats"><div><small>経過時間</small><b>'+elapsedText+'</b></div><div><small>最終 SAN</small><b>'+san+' / '+SAN.max+'</b></div><div><small>'+(kind==='guard'?'待機達成':'解いた謎')+'</small><b>'+(kind==='guard'?'0 / 4':cleared+' / '+goal)+'</b></div></div>'
 const replayHint=kind==='normal'&&!solved.has(5)?'<p class="end-hint">※ B501 の記録に、まだ見ぬもう一つの真実が残されているかもしれない。</p>':kind==='guard'?'<p class="end-hint">※ 誰もいない深夜の研究室で、あえて動かずに待ったあなたへ。</p>':''
 const [label,title,story]={
 normal:['NORMAL END','退室を確認しました。','扉の向こうに人影はない。夜風が頬を撫で、警報は静かに止んだ。<br>スマホには最後の一行だけが残っていた。'+note('退室を確認しました。ご協力ありがとうございました。')+'<p>王「……何に協力したんだ？」</p>'+replayHint],
 true:['TRUE END','午前零時、もう一度。','まぶしい朝の光がブラインドの隙間から差し込む。<br>目を開けると、明るい B406 のいつもの机だった。'+note('予備試行 01　／　シミュレーション終了<br>課題設計　王　　参加者　王')+'<p>研究者「AI の答えは正しかったのに、なぜ、もう一つの答えを探したんですか？」</p><p>王「……第４章、書き直しか。」</p>'],
 guard:['SECRET END　／　巡回','「まだ残ってたのか、王くん。」','コン、コン、コン──<br>静まり返った B406 の扉が開き、懐中電灯の温かい光が差し込んだ。'+note('午前 0 時 10 分　／　夜間定期巡回<br>「無理するなよ。今日はもう帰ろう。」')+'<p>警備員さんと一緒に廊下を抜けると、冷たい夜気が心地よかった。<br>……修論の続きは、また明日にしよう。</p>'+replayHint],
 time:['BAD END　／　TIME UP','00:00','照明が一斉に落ち、重いシャッターの音が廊下に響く。<br>暗闇の中で、スマホの画面だけが一度だけ光った。'+note('実験を初期状態に戻します。')+'<p>時計の針は、再び午前零時を指していた。</p>'],
 san:['BAD END　／　SAN 0','意識が遠のく。','遠ざかる足音。音が消え、指先の感覚がなくなっていく。<br>同じ廊下が、いつまでも目の前で繰り返されている。'+note('SAN　0　／　試行中断')+'<p>王「……さっきも、ここにいたような……」</p>']
 }[kind]
 page(label,title,endingScene(kind)+stats+'<div class="end-copy">'+story+'</div>'+actions(btn('reset','最初から'),type==='BAD'&&san>0?btn('retry','記録を残して再挑戦','main'):''),id=>{
 if(id==='reset')return location.reload()
 setEndFx('');ending='';can.style.visibility='';deadline=Date.now()+600000;sfx.updateHum();close()
 },null,false,'ending end-'+kind)
}
setInterval(()=>{
 if(ending||waking)return
 if(!stillBroken){
  const moved=seat<1||jumpY>0||dartsHeld>0||Math.hypot(x-2.74,z-3.58)>.08||deadline>0||state.free||modal.open||plan.open
  if(moved){stillBroken=true;stillNotice=''}
  else{
   if(!stillStart)stillStart=Date.now()
   const waited=(Date.now()-stillStart)/1000
   if(waited>=180&&stillStage<1){stillStage=1;sfx.footsteps(.35);stillNotice='廊下の奥から、かすかな足音が聞こえた気がする……';lastScan='';scan()}
   if(waited>=420&&stillStage<2){stillStage=2;sfx.footsteps(.6);stillNotice='誰かが 4 階の廊下を見回っているようだ……';lastScan='';scan()}
   if(waited>=595&&stillStage<3){stillStage=3;sfx.knock();stillNotice='コン、コン、コン── B406 の扉がノックされた！';lastScan='';scan()}
   if(waited>=600)return finish('GUARD')
  }
 }
 if(!deadline)return
 refreshVitals()
 if(remaining()===0)finish('BAD')
},250)
return Object.assign(state,{scan,validSquare,points,move,updateDoor,updatePhysics,hitsExtraDoor,sweeping,testStatus:()=>[ending,unsealed,total()],stillWaited:()=>stillStart&&!stillBroken?(Date.now()-stillStart)/1000:0})

