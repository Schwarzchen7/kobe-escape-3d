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
const status=()=>p.evaluate(()=>game.testStatus())
const text=()=>p.locator('.game').innerText()
const input=async code=>{for(let digit of code)await hit('n'+digit);await hit('ok')}
if(process.argv.includes('normal'))await p.setViewportSize({width:1060,height:720})
await p.goto(url);await p.waitForFunction(()=>!waking)
console.log('ready',await p.evaluate(()=>[x,z,valid(x,z),valid(1.4,1.6)]))
assert.equal(await p.evaluate(()=>{let n=0;function solve(a){if(a.length===9){if(game.validSquare(a))n++;return}for(let i=1;i<=9;i++)if(!a.includes(i))solve([...a,i])}solve([]);return n}),8)
if(process.argv.includes('bad')){
 await near(0);await hit('start')
 await p.evaluate(()=>{let real=Date.now();Date.now=()=>real+602000})
 await p.waitForTimeout(600)
 assert.equal((await status())[0],'BAD')
 await hit('retry');await near(0);await input('294753618');assert.match(await text(),/扉が開いた/)
 console.log('PASS timeout and retry');return
}
await near(0);await hit('start');await shot('square');await hit('ok');assert.match(await text(),/空いて/)
await input('816357492')
await hit('ok')
console.log('valid',await p.evaluate(()=>game.points.map((a,i)=>{game.move(i);return valid(x,z)})))
await warp(7);await near(7);await input('5931');assert.match(await text(),/足りません/);await hit('back')
for(let [q,d] of [[3,7],[1,3],[2,3],[4,1]]){
 await warp(q);await shot('q'+q)
 await near(q);if(q===4)await hit('run')
 await shot('screen'+q)
 await hit('n2');assert.match(await text(),/もう一度/)
 if(q===1||q===3){
 await hit('ai');await hit('more');await hit('zoom'+(q===1?3:7));await hit('back');await hit('more');await hit('more');await hit('more');await hit('return')
 }
 await hit('n'+d);console.log('solved',q,await status());await hit('ok')
}
await warp(7);await near(7);await input('5931');assert.match(await text(),/認証できません/);await hit('back')
if(process.argv.includes('normal')){
 await near(7);await input('3371');assert.equal((await status())[0],'NORMAL')
}else{
 await warp(6);await near(6);await hit('records');assert.doesNotMatch(await text(),/原稿|照合する/);await hit('back')
 await warp(5);await near(5);await hit('records');await shot('records');assert.equal((await status())[1],false)
 await hit('compare');await hit('open');await hit('n1');await hit('memo');await shot('mem');await hit('back')
 assert.equal((await status())[1],true)
 await warp(7);await near(7);await input('5931');assert.equal((await status())[0],'TRUE')
}
console.log('PASS',await status(),errors);assert.deepEqual(errors,[])
} catch(e){console.error(e);process.exitCode=1}finally{await b.close()}
})()
