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
 signal:'M3 18v-3m5 3v-7m5 7V7m5 11V3',
 soundOn:'M11 5 6 9H2v6h4l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
 soundOff:'M11 5 6 9H2v6h4l5 4V5Zm5.5 4.5 5 5m0-5-5 5',
 eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
 jump:'M12 19V6m0 0-5 5m5-5 5 5M5 20h14',
 dart:'M19 5 5 19m14-14h-6m6 0v6M8 16l-3 3m0-3 3 3'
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
// 効果音と深夜の環境音（Web Audio API・外部ファイル不要）
const sfx=(()=>{
 let ctx=null,master=null,humGain=null,muted=false,started=false,tickId=null
 const ready=()=>{
  if(muted)return null
  try{
   if(!ctx){
    const A=window.AudioContext||window.webkitAudioContext
    if(!A)return null
    ctx=new A()
    master=ctx.createGain();master.gain.value=.55;master.connect(ctx.destination)
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
   return ctx
  }catch{return null}
 }
 const tone=(freq,dur,type='sine',vol=.06,delay=0,slide=0)=>{
  const c=ready();if(!c)return
  const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain()
  o.type=type;o.frequency.setValueAtTime(freq,t)
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t+dur)
  g.gain.setValueAtTime(.0001,t)
  g.gain.linearRampToValueAtTime(vol,t+.016)
  g.gain.exponentialRampToValueAtTime(.0001,t+dur)
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.03)
 }
 const thud=(freq,dur,vol=.12,delay=0)=>tone(freq,dur,'triangle',vol,delay,32)
 const startHum=()=>{
  if(started||muted)return
  const c=ready();if(!c)return
  started=true
  humGain=c.createGain();humGain.gain.value=.014;humGain.connect(master)
  for(const f of [60,120]){
   const o=c.createOscillator();o.type='sine';o.frequency.value=f;o.connect(humGain);o.start()
  }
  tickId=setInterval(()=>{
   if(!ctx||muted||ctx.state!=='running'||!dark||real||ending||modal.open)return
   tone(1180,.024,'triangle',.018,0,260)
  },1000)
 }
 const updateHum=()=>{
  if(!humGain||!ctx)return
  const target=(muted||!dark||ending==='TRUE')?0:.014
  humGain.gain.cancelScheduledValues(ctx.currentTime)
  humGain.gain.linearRampToValueAtTime(target,ctx.currentTime+.2)
 }
 addEventListener('pointerdown',startHum,{once:true})
 addEventListener('keydown',startHum,{once:true})
 return {
  get muted(){return muted},
  toggle(){
   muted=!muted
   if(!muted)startHum()
   if(master&&ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.linearRampToValueAtTime(muted?0:.55,ctx.currentTime+.08)}
   updateHum()
   return muted
  },
  updateHum,
  alarm(){tone(784,.16,'square',.05,0);tone(784,.16,'square',.05,.24);tone(587,.24,'sawtooth',.04,.48)},
  door(){thud(150,.11,.08,0);tone(98,.26,'triangle',.045,.12,68)},
  solve(){tone(523,.18,'sine',.075,0);tone(659,.20,'sine',.075,.09);tone(784,.32,'sine',.08,.18)},
  wrong(){thud(135,.22,.11,0);thud(92,.28,.09,.15)},
  tap(){tone(620,.08,'sine',.045,0,500)},
  water(){
   const c=ready();if(!c)return
   const len=Math.floor(c.sampleRate*.42),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/len)*.5
   const src=c.createBufferSource();src.buffer=buf
   const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1900;bp.Q.value=.9
   const g=c.createGain();g.gain.value=.14
   src.connect(bp);bp.connect(g);g.connect(master);src.start()
  },
  footsteps(vol=.4){
   for(let i=0;i<3;i++)thud(88,.14,.09*vol,i*.52)
  },
  knock(){
   for(let i=0;i<3;i++)thud(165,.09,.14,i*.24)
  },
  jump(){tone(190,.12,'sine',.05,0,340)},
  land(){thud(110,.09,.07,0)},
  whoosh(){tone(680,.14,'triangle',.045,0,180)},
  dartHit(){thud(260,.06,.11,0);tone(920,.035,'triangle',.04,0,420)},
  evDoor(){tone(140,.42,'sine',.035,0,115);tone(880,.28,'sine',.03,.36)},
  kick(){thud(125,.16,.13,0)},
  drink(){
   const c=ready();if(!c)return
   const len=Math.floor(c.sampleRate*.28),buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)*.45
   const src=c.createBufferSource();src.buffer=buf
   const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=2600
   const g=c.createGain();g.gain.value=.09
   src.connect(hp);hp.connect(g);g.connect(master);src.start()
   tone(440,.14,'sine',.04,.2,560)
  },
  ending(kind){
   updateHum()
   if(kind==='normal'){
    ;[293.66,440,587.33,659.25].forEach((f,i)=>tone(f,1.65,'sine',.048,i*.11))
   }else if(kind==='true'){
    ;[261.63,329.63,392,493.88,587.33,659.25,783.99].forEach((f,i)=>tone(f,1.9,'sine',.052,i*.13))
   }else if(kind==='guard'){
    for(let i=0;i<3;i++)thud(165,.09,.13,i*.22)
    thud(120,.14,.09,.88)
    ;[293.66,369.99,440,587.33].forEach((f,i)=>tone(f,1.8,'sine',.05,1.08+i*.14))
   }else if(kind==='time'){
    thud(82,.55,.15,0);tone(1180,.03,'triangle',.035,.32,210)
    ;[220,207.65,164.81,130.81].forEach((f,i)=>tone(f,1.3,'triangle',.048,.48+i*.18))
   }else{
    thud(74,.24,.14,0);thud(62,.28,.12,.22);thud(54,.36,.09,.78)
    tone(196,2.1,'sine',.04,1.15,82)
   }
  }
 }
})()
const endFx=document.createElement('div')
endFx.id='endFx';endFx.setAttribute('aria-hidden','true');document.body.append(endFx)
function setEndFx(cls){endFx.className=cls||''}
function endingScene(kind){
 if(kind==='normal')return '<svg class="end-art" aria-hidden="true" viewBox="0 0 420 148" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="enG" x2="0" y2="1"><stop stop-color="#0b1729"/><stop offset=".68" stop-color="#233d57"/><stop offset="1" stop-color="#4e7080"/></linearGradient></defs><rect width="420" height="148" fill="url(#enG)"/><circle cx="348" cy="34" r="14" fill="#edf2dc" opacity=".88"/><path fill="#101d2d" d="M0 104 68 88 148 96 226 84 316 95 420 79V148H0Z"/><rect x="148" y="42" width="116" height="82" fill="#0d1724" stroke="#47667a" stroke-width="1"/><g fill="#1d3044"><rect x="159" y="53" width="16" height="11"/><rect x="181" y="53" width="16" height="11"/><rect x="203" y="53" width="16" height="11"/><rect x="225" y="53" width="16" height="11"/><rect x="159" y="71" width="16" height="11"/><rect x="181" y="71" width="16" height="11"/><rect x="225" y="71" width="16" height="11"/><rect x="159" y="89" width="16" height="11"/><rect x="181" y="89" width="16" height="11"/><rect x="203" y="89" width="16" height="11"/><rect x="225" y="89" width="16" height="11"/></g><rect x="203" y="71" width="16" height="11" fill="#ffe19e"/><path fill="#081018" d="M0 120H420V148H0Z"/><circle cx="72" cy="118" r="1.5" fill="#9ec5ff"/><circle cx="322" cy="116" r="1.8" fill="#ffd98a"/><circle cx="364" cy="122" r="1.4" fill="#ffd98a"/></svg>'
 if(kind==='true')return '<svg class="end-art" aria-hidden="true" viewBox="0 0 420 148" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="etG" x2="0" y2="1"><stop stop-color="#4e79a8"/><stop offset=".52" stop-color="#d7a879"/><stop offset="1" stop-color="#fcebc4"/></linearGradient><linearGradient id="etRay" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff4cc" stop-opacity=".68"/><stop offset="1" stop-color="#fff4cc" stop-opacity="0"/></linearGradient></defs><rect width="420" height="148" fill="url(#etG)"/><circle cx="298" cy="74" r="34" fill="#fff6d6" opacity=".92"/><path fill="#a37a68" opacity=".55" d="M0 98 92 78 190 92 276 74 420 88V148H0Z"/><polygon points="260,0 420,0 420,148 165,148" fill="url(#etRay)"/><rect x="0" y="102" width="420" height="46" fill="#5e4b3c"/><rect x="44" y="110" width="96" height="24" rx="2" fill="#f7f2e8" transform="rotate(-3 92 122)"/><line x1="56" y1="118" x2="124" y2="115" stroke="#998b78" stroke-width="2"/><line x1="56" y1="125" x2="108" y2="123" stroke="#b5a894" stroke-width="2"/><g stroke="#3f332b" stroke-width="3" opacity=".32"><line x1="0" y1="22" x2="420" y2="22"/><line x1="0" y1="42" x2="420" y2="42"/><line x1="0" y1="62" x2="420" y2="62"/></g></svg>'
 if(kind==='time')return '<svg class="end-art" aria-hidden="true" viewBox="0 0 420 148" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ebG" x2="0" y2="1"><stop stop-color="#04070d"/><stop offset="1" stop-color="#0d1522"/></linearGradient></defs><rect width="420" height="148" fill="url(#ebG)"/><g stroke="#223144" stroke-width="1.5" fill="none"><path d="M0 12 152 54H268L420 12M0 136 152 94H268L420 136"/><rect x="152" y="54" width="116" height="40" fill="#06090f"/></g><g stroke="#1b2635" stroke-width="2"><line x1="152" y1="63" x2="268" y2="63"/><line x1="152" y1="72" x2="268" y2="72"/><line x1="152" y1="81" x2="268" y2="81"/></g><rect x="186" y="58" width="48" height="32" rx="4" fill="#0c1320" stroke="#e8ca92" stroke-opacity=".7"/><text x="210" y="79" text-anchor="middle" fill="#e8ca92" font-family="monospace" font-size="13" font-weight="700">00:00</text></svg>'
 if(kind==='guard')return '<svg class="end-art" aria-hidden="true" viewBox="0 0 420 148" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="egG" x2="0" y2="1"><stop stop-color="#0a121f"/><stop offset="1" stop-color="#192533"/></linearGradient><linearGradient id="egBeam" x1="0" y1="0" x2="1" y2=".3"><stop stop-color="#ffe7ad" stop-opacity=".72"/><stop offset="1" stop-color="#ffe7ad" stop-opacity="0"/></linearGradient></defs><rect width="420" height="148" fill="url(#egG)"/><rect x="148" y="16" width="104" height="132" fill="#212d3a" stroke="#536878" stroke-width="2"/><polygon points="212,72 420,18 420,148 206,88" fill="url(#egBeam)"/><rect x="158" y="24" width="38" height="124" fill="#0f1722"/><circle cx="196" cy="54" r="11" fill="#0b111a"/><path d="M181 51c0-9 30-9 30 0z" fill="#1d2f45"/><rect x="181" y="49" width="30" height="3" fill="#e8ca92"/><path d="M174 148V82c0-10 8-16 22-16s22 6 22 16v66z" fill="#0b111a"/><circle cx="212" cy="78" r="4.5" fill="#fff2c9"/><text x="394" y="132" text-anchor="end" fill="#f3d492" font-family="monospace" font-size="12" letter-spacing="2">00:10</text></svg>'
 return '<svg class="end-art" aria-hidden="true" viewBox="0 0 420 148" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="esG" x2="0" y2="1"><stop stop-color="#130508"/><stop offset=".6" stop-color="#27090e"/><stop offset="1" stop-color="#0a0305"/></linearGradient></defs><rect width="420" height="148" fill="url(#esG)"/><g stroke="#7c202a" stroke-width="1.2" opacity=".48" fill="none"><path d="M24 0 165 62H255L396 0M24 148 165 86H255L396 148"/><rect x="128" y="42" width="164" height="64"/><rect x="165" y="62" width="90" height="24"/></g><path d="M0 78H122L134 52L148 104L162 64L172 78H420" fill="none" stroke="#ff7867" stroke-width="2.4"/><text x="394" y="132" text-anchor="end" fill="#ff9487" font-family="monospace" font-size="13" letter-spacing="2">SAN 0</text></svg>'
}
function mistake(reason){
 sfx.wrong()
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
 nav.insertAdjacentHTML('beforeend','<button id="mute" aria-label="音声を消音" title="音">'+glyph('soundOn')+'<span>音</span></button>')
 const muteBtn=$('mute')
 muteBtn.onclick=()=>{
   const m=sfx.toggle()
   const label=m?'消音':'音'
   muteBtn.title=label
   muteBtn.setAttribute('aria-label',m?'音声をオン':'音声を消音')
   muteBtn.innerHTML=glyph(m?'soundOff':'soundOn')+'<span>'+label+'</span>'
 }
 const lamp=$('night')

 function drawBulb(){
   const label=dark?'点灯':'消灯'
   lamp.title=label;lamp.setAttribute('aria-label',label);lamp.innerHTML=glyph('light')+'<span>'+label+'</span>'
   sfx.updateHum()
 }
 // tone() also rewrites the label when the opening scene starts.
 new MutationObserver(()=>{if(!lamp.querySelector('svg'))drawBulb()}).observe(lamp,{childList:true})
 window.onPlayerJump=()=>sfx.jump()
 window.onPlayerLand=()=>sfx.land()
 hud.insertAdjacentHTML('beforeend','<div id="toast" role="status" aria-live="polite"></div><div id="actPad"><button id="throwBtn" type="button" hidden aria-label="ダーツを投げる (F)">'+glyph('dart')+'<span>投げる</span></button><button id="jumpBtn" type="button" aria-label="ジャンプ (Space)" title="ジャンプ (Space)">'+glyph('jump')+'<span>跳</span></button></div>')
 $('jumpBtn').onclick=()=>doJump()
 plan.querySelector('.tabs').insertAdjacentHTML('beforeend','<span id="mapTime">00:00</span>'+sanLabel())
 $('closeMap').setAttribute('aria-label','地図を閉じる')
}
let toastTimer=0
function showToast(msg){
 const el=$('toast');if(!el)return
 el.textContent=msg;el.classList.add('show')
 clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>el.classList.remove('show'),2600)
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
