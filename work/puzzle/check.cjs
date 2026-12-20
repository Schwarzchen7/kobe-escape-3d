const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
const url=require('url').pathToFileURL(require('path').resolve('../../outputs/V6-Puzzles/Midnight.html')).href
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});p.setDefaultTimeout(12000)
let errors=[]
p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
const tap=s=>p.tap(s), hit=id=>tap('.game [data-do="'+id+'"]'),near=id=>tap('#near [data-do="'+id+'"]'),warp=async id=>{await tap('#warp');await hit(id);await p.waitForTimeout(230)}
const shot=async name=>p.screenshot({path:name+'.jpg',quality:86})
const san=async()=>Number(await p.locator('#vital [data-san]').innerText())
const status=()=>p.evaluate(()=>game.testStatus())
const text=()=>p.locator('.game').innerText()
const input=async code=>{for(let digit of code)await hit('n'+digit);await hit('ok')}
if(process.argv.includes('normal'))await p.setViewportSize({width:1060,height:720})
await p.goto(url);await p.waitForFunction(()=>!waking)
console.log('ready',await p.evaluate(()=>[x,z,valid(x,z),valid(1.4,1.6)]))
assert.equal(await p.evaluate(()=>{let n=0;function solve(a){if(a.length===9){if(game.validSquare(a))n++;return}for(let i=1;i<=9;i++)if(!a.includes(i))solve([...a,i])}solve([]);return n}),8)
const waitDoor=async open=>p.waitForFunction(open=>labDoor.rotation.y===(open?Math.PI/2:0),open)
const position=(a,b)=>p.evaluate(([a,b])=>{
 if(!valid(a,b))throw Error('Invalid test point '+[a,b])
 x=a;z=b;game.scan()
},[a,b])
const pass=()=>p.evaluate(()=>{
 // Walk straight through the centre of the threshold from either side.
 const sign=x>1.46?-1:1
 for(let i=0;i<30;i++)stepTo(x+sign*.045,z)
 return x
})
await near(0);await shot('door-locked')
assert(await p.evaluate(()=>labDoor.rotation.y===0&&!valid(1.46,1.55)&&valid(2.1,1)))
if(process.argv.includes('bad')){
 await near(0);await hit('start')
 await input('123456789');assert.equal(await san(),80)
 assert(await p.locator('.game [data-do="ok"]').isDisabled())
 await p.evaluate(()=>{let real=Date.now();Date.now=()=>real+602000})
 await p.waitForTimeout(600)
 assert.equal((await status())[0],'BAD')
 await hit('retry');assert.equal(await san(),80)
 await near(0);await hit('reset');await input('294753618');assert.equal(await san(),85);assert.match(await p.locator('#near').innerText(),/扉を開ける/)
 console.log('PASS timeout and retry')
 await near(0);await waitDoor(true)
 await warp(1);await near(1)
 for(const v of [65,45,25,5,0]){
   await hit('n1');await hit('ok');assert.equal(await san(),v)
 }
 assert.equal((await status())[0],'BAD')
 assert.equal(await p.locator('.game [data-do="retry"]').count(),0)
 await shot('zero');await Promise.all([p.waitForEvent('load'),hit('reset')]);await p.waitForFunction(()=>!waking)
 assert.equal(await san(),100);assert.equal(await p.evaluate(()=>game.free),false)
 assert.deepEqual(errors,[]);console.log('PASS SAN exhaustion and reset');return
}
await p.touchscreen.tap(Math.round(p.viewportSize().width/2),Math.round(p.viewportSize().height/2))
await shot('alarm');await hit('start');await shot('square');await hit('ok');assert.match(await text(),/空いて/)
assert(!await p.evaluate(()=>valid(1.46,1.55)))
assert.equal(await san(),100);await input('816357492');assert.equal(await san(),100)
await shot('door-ready')
assert(await p.evaluate(()=>game.free&&labDoor.rotation.y===0&&!valid(1.46,1.55)))
await near(0)
await p.waitForFunction(()=>labDoor.rotation.y>.52&&labDoor.rotation.y<1.27&&!valid(1.46,1.55))
await shot('door-moving')
await waitDoor(true);await shot('door-open')
assert(await p.evaluate(()=>valid(1.46,1.55)&&!valid(2.1,1)))
await position(1.48,1.55);await near(0)
assert(await p.locator('#near button').isDisabled())
await position(2.1,1.55);assert(await pass()<1)
await p.keyboard.press('e');await waitDoor(false)
assert(await pass()<1.3)
await position(.75,1.55);await near(0);await waitDoor(true)
assert(await pass()>2)
await position(2.18,2.38);await near(0);await waitDoor(false)
await near(0);await waitDoor(true)
console.log('PASS door lock, hinge, obstruction, two-way crossing, reopening')
console.log('valid',await p.evaluate(()=>game.points.map((a,i)=>{game.move(i);return valid(x,z)})))
await tap('#phone');await shot('home')
 if(!process.argv.includes('normal')){
   await p.setViewportSize({width:740,height:360});await shot('landscape')
   await hit('ask');await hit('2');assert.match(await text(),/どの順番でも/)
   await hit('back');await p.setViewportSize({width:390,height:844})
 }
 await hit('guide');await hit(1);await shot('chat')
 assert.match(await text(),/管理システム/);await hit('home');await hit('notes');await hit('dismiss')
 await tap('#night');await tap('#night')
 await tap('#mapBtn');await shot('map');await tap('#closeMap')
 await warp(7);await near(7);await input('5931');assert.match(await text(),/足りません/);await hit('back');assert.equal(await san(),100)
for(let [q,d] of [[3,7],[1,3],[2,3],[4,1]]){
 await warp(q);await shot('q'+q)
 await near(q);if(q===4)await hit('run')
 await shot('screen'+q)
 const before=await san()
 await hit('n1');await hit('n2');assert.equal(await san(),before)
 if(q===2){
   await hit('zoom5');await hit('back')
   assert.equal(await p.locator('.game [aria-pressed="true"]').getAttribute('data-do'),'n2')
 }
 await hit('ok');assert.match(await text(),/もう一度/);assert.equal(await san(),before-20)
 assert(await p.locator('.game [data-do="ok"]').isDisabled())
 await shot('wrong'+q)
 if(q===1||q===3){
 await hit('ai');await hit('more');await shot('hint');await hit('zoom'+(q===1?3:7));await hit('back');await hit('more');await hit('more');await hit('more');await hit('return')
 }
 assert.equal(await san(),before-20)
 await hit('n'+d);await hit('ok');assert.equal(await san(),before-15)
 console.log('solved',q,await status());await hit('ok')
 await near(q);assert.equal(await p.locator('.game [data-do="ok"]').count(),0);await hit('back')
 assert.equal(await san(),before-15)
}
await warp(7);await near(7);await input('5');assert.equal(await san(),40);await hit('erase');await input('5931');assert.equal(await san(),20);assert.match(await text(),/認証できません/);await hit('back')
if(process.argv.includes('normal')){
 await near(7);await input('3371');assert.equal((await status())[0],'NORMAL')
}else{
 await warp(6);await near(6);await hit('records');assert.doesNotMatch(await text(),/原稿|照合する/);await hit('back')
 await warp(5);await near(5);await hit('records');await shot('records');assert.equal((await status())[1],false)
 await hit('compare');await hit('open');await hit('n1');await hit('ok');assert.equal(await san(),25);await hit('memo');await shot('mem');await hit('back')
 assert.equal((await status())[1],true)
 await warp(7);await near(7);await input('5931');assert.equal((await status())[0],'TRUE')
}
console.log('PASS',await status(),errors);assert.deepEqual(errors,[])
} catch(e){console.error(e);process.exitCode=1}finally{await b.close()}
})()
