// HUD と携帯端末。模擬会話はゲーム内だけに保存する。
const SAN={max:100,penalty:20,recovery:5,warning:30}
let san=SAN.max
const icons={
 phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM10 5h4M11 19h2',
 map:'m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17',
 arrow:'M3 4v4m0 0h12a5 5 0 0 1 0 10H7m4-4-4 4 4 4',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 light:'M9 17v-1C9 13 5 13 5 9a7 7 0 0 1 14 0c0 4-4 4-4 7v1ZM10 21h4M12 17v-6l-2-2m2 2 2-2',
 hand:'M8 12V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7a7 7 0 0 1-7 7h-1c-4 0-6-3-10-9-1.2-2 1-3 2.5-1.5L8 14Z',
 pulse:'M1 13h5l3-9 4 16 3-10 2 3h5',
 message:'M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4v-4a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
 notes:'M5 3h14a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM8 2v3M16 2v3M8 10h8M8 14h8M8 18h4',
 file:'M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20',
 alert:'M12 2 1 21h22ZM12 9v5m0 3v.5',
 close:'m6 6 12 12M6 18 18 6',back:'m15 5-7 7 7 7',chevron:'m9 5 7 7-7 7',
 battery:'M2 7h18v10H2Zm20 3v4M5 10h11v4H5Z',
 signal:'M3 18v-3m5 3v-7m5 7V7m5 11V3'
}
function glyph(key){
 return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[key]+'"/></svg>'
}
function rules(){
 return '<p class="rules">誤答で SAN −'+SAN.penalty+'、初回正解で ＋'+SAN.recovery+'。<br>0 になると最初からやり直しです。</p>'
}
function sanLabel(){
 return '<span class="health">'+glyph('pulse')+' SAN <strong data-san>'+san+'</strong></span>'
}
function wallTime(){
 const minutes=deadline?Math.floor((600-remaining())/60):0
 return '00:'+String(minutes).padStart(2,'0')
}
function refreshVitals(){
 if($('wallTime')&&$('wallTime').textContent!==wallTime())$('wallTime').textContent=wallTime()
 const t=timer()
 for(const el of document.querySelectorAll('#counter,#clock,#mapTime')){
   if(el.textContent!==t)el.textContent=t
   el.classList.toggle('urgent',!!deadline&&remaining()<60)
 }
}
function adjustSAN(delta){
 const old=san
 san=Math.max(0,Math.min(SAN.max,san+delta))
 document.body.classList.toggle('distress',san<=SAN.warning)
 document.documentElement.style.setProperty('--reserve',san/SAN.max)
 document.querySelectorAll('[data-san]').forEach(el=>el.textContent=san)
 return san-old
}
function mistake(reason){
 const diff=adjustSAN(-SAN.penalty)
 if(!san)return finish('BAD')
 $('err').textContent='SAN −'+Math.abs(diff)+'　'+reason+(san<=SAN.warning?'　残りわずか。':'')
 $('err').scrollIntoView({block:'nearest'})
 const counter=modal.querySelector('.health')
 if(counter&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  counter.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'translateX(0)'}],{duration:200})
 }
}
function flashGain(amount){
 const el=document.createElement('span')
 el.className='gain';el.textContent='＋'+amount
 $('vital').append(el);setTimeout(()=>el.remove(),1900)
}
function setupHud(){
 const head=hud.querySelector('header>div')
 head.innerHTML='<div id="place"><span id="level">4F</span>研究棟</div><div id="counter">00:00</div><div id="vital">'+sanLabel()+'<i></i></div>'
 for(const [id,icon,label] of [['phone','phone','スマホ'],['mapBtn','map','地図'],['warp','pin','移動'],['night','light','点灯']]){
   const b=$(id)
   b.setAttribute('aria-label',label);b.title=label
   b.innerHTML=glyph(icon)+'<span>'+label+'</span>'
 }
 const lamp=$('night')

 function drawBulb(){
   const label=dark?'点灯':'消灯'
   lamp.title=label;lamp.setAttribute('aria-label',label);lamp.innerHTML=glyph('light')+'<span>'+label+'</span>'
 }
 // tone() also rewrites the label when the opening scene starts.
 new MutationObserver(()=>{if(!lamp.querySelector('svg'))drawBulb()}).observe(lamp,{childList:true})
 plan.querySelector('.tabs').insertAdjacentHTML('beforeend','<span id="mapTime">00:00</span>'+sanLabel())
 $('closeMap').setAttribute('aria-label','地図を閉じる')
}
function renderPage(label,title,body,ret,wide,style){
 const mobile=style.includes('phone')||label.startsWith('PHONE')
 const home=style.includes('home')
 const navBack=ret?btn('back',glyph(mobile&&!home?'back':'close')+'<span class="sr">戻る</span>','dismiss'):''
 const status=sanLabel()+'<span id="clock" aria-label="残り時間">'+timer()+'</span>'
 let head='<div class="bar"><div><small>'+label+'</small><b>'+title+'</b></div><div class="meters">'+status+'</div>'+navBack+'</div>'
 if(mobile){
   head='<div class="status">'+status+'<i></i>'+glyph('signal')+glyph('battery')+'</div>'+
    '<div class="contact">'+navBack+'<b>'+title+'</b>'+(ret&&!home?btn('dismiss',glyph('close')+'<span class="sr">閉じる</span>','dismiss'):'')+'</div>'
 }
 modal.className='game '+(wide?'wide ':'')+(mobile?'device ':'')+style
 modal.setAttribute('aria-label',title)
 modal.innerHTML=head+'<section>'+body+'</section>'+(mobile&&ret?btn(home?'dismiss':'home','<span class="sr">ホーム</span>','homebar'):'')
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 refreshVitals()
}
// Original lock screen illustration. A row of lit windows overlooks the bay.
function skyline(){
 let windows=''
 for(let y=0;y<6;y++)for(let x=0;x<14;x++){
  const lit=x===8&&y===1||x===9&&y===1||x===3&&y===4
  windows+='<rect x="'+(x*19+4)+'" y="'+(y*28+4)+'" width="14" height="19" fill="'+(lit?'#ffe4a8':'#3d5263')+'" opacity="'+(lit?1:.23+.19*Math.sin(x*7+y))+'"/>'
 }
 return '<svg class="wallpaper" aria-hidden="true" viewBox="0 0 360 700" preserveAspectRatio="xMidYMid slice">'+
 '<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#081423"/><stop offset=".56" stop-color="#426480"/><stop offset=".7" stop-color="#d8a47e"/><stop offset="1" stop-color="#081422"/></linearGradient></defs>'+
 '<path fill="url(#sky)" d="M0 0H360V700H0Z"/><circle fill="#f7edd5" cx="273" cy="214" r="26"/>'+
 '<path fill="#384b61" d="M0 433 45 412 99 429 138 406 172 396 250 428 360 382V700H0Z"/>'+
 '<path fill="#192739" d="M0 451 88 419 248 454 310 421 360 414V700H0Z"/>'+
 '<path fill="#0f1a28" d="M0 324 210 370 288 354 288 700H0ZM33 300l54 11v44l-54-12Z"/>'+
 '<g transform="matrix(.86 .19 0 1 -15 335)">'+windows+'</g>'+
 '<path stroke="#101928" stroke-width="2" fill="none" d="M48 310v-68m-9 18h18M323 335v250m-22-233h46m-41 14h36M-5 233Q161 376 366 350M-5 249Q154 390 366 363"/>'+
 '<path fill="#09121c" d="M0 523 210 546 360 502V700H0Z"/></svg>'
}
