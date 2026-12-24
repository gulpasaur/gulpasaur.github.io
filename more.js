// Gulp extras. Every part is switched on by flags.json ("released": {id: ISO time}). Nothing here invents numbers:
// all counts come from the live launch feed, the Solana chain, or this browser's own history.
(()=>{
const F=[
['menu','1.1',"Today's menu","Gulp now keeps count: coins eaten today, how fast they are falling, and the biggest first bite of the day."],
['name','1.2','Name your Gulp',"Give your Gulp a name. It answers to it and signs its pictures with it."],
['card','1.3','Share card',"One button makes a picture of your Gulp with today's real numbers on it, ready to post."],
['pick','1.4','Pick the favourite',"Gulp deals you three coins that launched seconds ago. Pick one. Two minutes later the chain says which one got the most SOL."],
['streak','1.5','Pick record',"Your picks are now scored: wins, plays, streak and best streak, with a post button for bragging."],
['spit','1.6','Spit it out',"Tap a falling coin before Gulp swallows it and Gulp spits it out instead."],
['sound','1.7','Chomp sound',"Gulp can chew out loud now. Off until you turn it on."],
['diary','1.8',"Gulp's diary","Every hour Gulp writes a diary page from what it really ate. You can also ask for a page right now."],
['grads','1.9','Graduates',"Gulp notices when a coin it ate as a baby graduates from the curve, and keeps a list."],
['copycat','1.10','Copycat alarm',"When the same ticker launches three or more times in ten minutes, Gulp calls it out."],
['flavour','1.11','Flavour of the hour',"The three tickers Gulp tasted most in the last sixty minutes."],
['mood','1.12','Appetite gauge',"Launches per minute right now against Gulp's own half-hour average: starving, peckish, fed or stuffed."],
['bites','1.13','Big bites board',"The five biggest first buys Gulp saw today, each with a link to the coin."],
['find','1.14','Look inside, with a link',"Search a ticker and Gulp now hands you the link to the newest coin it ate with that name."],
['week','1.15','Seven-day record',"A bar for each of your last seven days with Gulp."],
['badges','1.16','Badges',"Nine badges for real things: a thousand coins in a day, a pick streak, a graduate in the belly and more."],
['night','1.17','Night mode',"A dark room for Gulp, for late-night launches."],
['stream','1.18','Big screen',"Full-screen Gulp with live counters, made for streams and second monitors."],
['visits','1.19','Gulp remembers you',"Gulp counts your visits and your days in a row."],
['lock','2.1','Lock countdown',"A live countdown to the second the maker's locked coins could first move.",1],
['next','2.2','Growth bar',"A bar showing how far the curve is from Gulp's next body part.",1],
['fed','2.3','Fed today',"How much SOL of GULPASAUR buys this page watched Gulp swallow today, and the biggest one.",1],
['holders','2.4','Where the coins are',"How much of GULPASAUR sits unsold in the curve, in the maker's lock, in the trading pool and in everyone else's hands, read from the chain.",1],
['jar','2.5','Fee jar',"The creator fees waiting in the vault right now, read from the chain. No guessing.",1],
['goldcard','2.6','Coin on the card',"The share card now shows Gulp's growth stage and the coin address.",1]
];
window.GULP_FEATURES=F;
const G=window.gulp;if(!G)return;
const $=i=>document.getElementById(i),qs=new URLSearchParams(location.search),box=$('more');if(!box)return;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const SITE=location.origin+location.pathname.replace(/index\.html$/,'');
let S={};try{S=JSON.parse(localStorage.getItem('gulp2'))||{}}catch{}
S.day=S.day||{};S.pick=S.pick||{w:0,p:0,st:0,best:0};S.diary=S.diary||[];S.bad=S.bad||{};S.mints=S.mints||[];S.vis=S.vis||{n:0,last:'',run:0};
const keep=()=>{try{S.mints=[...mints].slice(-1500);localStorage.setItem('gulp2',JSON.stringify(S))}catch{}};
const dk=(d=new Date())=>d.toLocaleDateString('en-CA');
const today=()=>{const k=dk();if(!S.day[k]){S.day[k]={n:0,big:[],gr:0,grm:[],fed:0,fedmax:0,spat:0};const ks=Object.keys(S.day).sort();while(ks.length>14)delete S.day[ks.shift()]}return S.day[k]};
if(S.pick.cur)delete S.pick.cur.busy;
const mints=new Map(S.mints),recent=[],gradT=[],t0=Date.now();
const hm=t=>new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
const sol=k=>(k>=10?k.toFixed(1):k.toFixed(2))+' SOL';
const pf=m=>'https://pump.fun/coin/'+m;

// ---- switches
let rel={},first=true;const force=qs.get('all')?F.map(f=>f[0]):(qs.get('on')||'').split(',').filter(Boolean);
const on=id=>force.includes(id)||(rel[id]&&Date.parse(rel[id])<=Date.now());
const title=id=>F.find(f=>f[0]===id)[2];
async function flags(){try{const r=await fetch('flags.json?t='+Math.floor(Date.now()/30000),{cache:'no-store'});if(r.ok){const j=await r.json(),was=F.filter(f=>on(f[0])).map(f=>f[0]);rel=j.released||{};
  const now=F.filter(f=>on(f[0])).map(f=>f[0]),fresh=now.filter(x=>!was.includes(x));if(fresh.length||first){const f0=first;first=false;build();if(f0)return;if(!first&&fresh.length)G.talk('New trick: '+title(fresh[fresh.length-1])+'.',6)}}}catch{}
  if(first){first=false;build()}}

// ---- what Gulp hears from the page
window.gulpHook=(what,a,quiet)=>{const d=today();
  if(what==='grad'){d.gr++;gradT.push(Date.now());const s=mints.get(a.mint);if(s){d.grm.unshift([s,a.mint]);d.grm=d.grm.slice(0,8);badge('grad');if(on('grads'))G.talk(s+' graduated. I ate it as a baby.',6)}return}
  if(what!=='eat')return;const f=a;
  if(f[2]){d.fed+=f[1];d.fedmax=Math.max(d.fedmax,f[1]);badge('fed');return}
  const x=f[3]||{},now=Date.now();d.n++;recent.push({s:f[0],k:f[1],m:x.m,c:x.c,t:now});while(recent.length>4000||(recent[0]&&now-recent[0].t>66*60000))recent.shift();
  if(x.m){mints.set(x.m,f[0]);if(mints.size>6000)mints.delete(mints.keys().next().value)}
  if(f[1]>0&&x.m&&(d.big.length<5||f[1]>d.big[d.big.length-1][1])){d.big.push([f[0],f[1],x.m]);d.big.sort((p,q)=>q[1]-p[1]);d.big=d.big.slice(0,5)}
  if(f[1]>=50)badge('whale');if(d.n>=100)badge('b100');if(d.n>=1000)badge('b1k');
  if(!quiet&&S.sound&&on('sound'))blip();
  if(on('copycat')&&f[0]!=='???'){const c=recent.filter(r=>r.s===f[0]&&now-r.t<600000).length;if(c===3&&!quiet)G.talk('Copycats. Three '+f[0]+' in ten minutes.',4)}};
const BADGES=[['b100','100 in a day'],['b1k','1,000 in a day'],['grad','Ate a graduate'],['whale','Saw a 50 SOL first bite'],['p3','3 picks in a row'],['p5','5 picks in a row'],['spit10','Spat out 10'],['d3','3 days in a row'],['fed','Saw Gulp get fed']];
function badge(id){if(S.bad[id])return;S.bad[id]=dk();if(on('badges'))G.talk('Badge: '+BADGES.find(b=>b[0]===id)[1]+'.',5)}
let ac;function blip(){try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.setValueAtTime(190,ac.currentTime);o.frequency.exponentialRampToValueAtTime(70,ac.currentTime+.09);g.gain.setValueAtTime(.05,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.1);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.11)}catch{}}

// ---- numbers
const rate=(ms)=>{const now=Date.now(),span=Math.min(ms,now-t0);if(span<20000)return null;return recent.filter(r=>now-r.t<span).length/(span/60000)};
function mood(){const now=Date.now();if(!G.live()||!recent.length||now-recent[recent.length-1].t>60000)return['Starving','No coin for a minute.'];const a=rate(120000),b=rate(1800000);if(a==null)return['Sniffing','Give it a minute.'];
  if(now-t0<600000)return['Fed',a.toFixed(1)+' a minute. Gulp needs ten minutes to know what is usual.'];const r=a/b;return[r>1.3?'Stuffed':r<.7?'Peckish':'Fed',a.toFixed(1)+' a minute now, '+b.toFixed(1)+' usual.']}
const tops=(ms,min=1)=>{const now=Date.now(),c={};for(const r of recent)if(now-r.t<ms&&r.s!=='???')c[r.s]=(c[r.s]||0)+1;return Object.entries(c).filter(e=>e[1]>=min).sort((p,q)=>q[1]-p[1])};
function page(){const now=Date.now(),from=Math.max(t0,S.diary.length?S.diary[0].t:0,now-3600000),w=recent.filter(r=>r.t>from),mins=Math.max(1,Math.round((now-from)/60000)),mt=mins+(mins===1?' minute':' minutes');let x;
  if(!w.length)x='Nothing fell in for '+mt+'. I checked twice.';
  else{const c={};let big=w[0];for(const r of w){if(r.s!=='???')c[r.s]=(c[r.s]||0)+1;if(r.k>big.k)big=r}const t=Object.entries(c).sort((p,q)=>q[1]-p[1])[0],gr=gradT.filter(g=>g>from).length;
    x='Ate '+w.length.toLocaleString('en-US')+' coins in '+mt+'.'+(t&&t[1]>1?' '+t[0]+' came '+t[1]+' times.':'')+(big.k>0?' Biggest first bite: '+sol(big.k)+' ('+big.s+').':'')+(gr?' '+gr+(gr===1?' coin':' coins')+' somewhere graduated.':' Nobody graduated.')+' Mood: '+mood()[0].toLowerCase()+'.'}
  S.diary.unshift({t:now,x});S.diary=S.diary.slice(0,48);keep();return x}

// ---- panels
const css=`#more{margin-top:28px}#more h2 small{display:inline;font:800 12px Nunito,sans-serif;margin:0 0 0 6px;opacity:.6}.num{font:400 30px/1.1 Chango,Impact,sans-serif;font-variant-numeric:tabular-nums}
.li{display:flex;justify-content:space-between;gap:10px;font-weight:800;margin:5px 0;border-bottom:2px dotted currentColor;padding-bottom:3px}.li a{text-decoration:underline}
.opt{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.opt button{flex:1 1 30%;min-width:88px}.opt button[aria-pressed=true]{background:var(--red)}.opt button:disabled{opacity:.75;cursor:default}
.ghost{background:none!important;color:var(--ink)!important;border:3px solid var(--ink)!important}.pill{display:inline-block;border:3px solid var(--ink);border-radius:16px;padding:1px 10px;margin:3px 3px 0 0;font-weight:800;font-size:14px;opacity:.4}.pill.got{background:var(--ink);color:var(--sun);opacity:1}
.bars{display:flex;align-items:flex-end;gap:6px;height:90px}.bars div{flex:1;background:var(--green);border-radius:6px 6px 0 0;min-height:3px;position:relative}.bars span{position:absolute;bottom:-22px;left:0;right:0;text-align:center;font-size:12px;font-weight:800}
.bar{height:22px;border:3px solid var(--ink);border-radius:11px;overflow:hidden;margin-top:8px}.bar i{display:block;height:100%;background:var(--green)}
.dy{max-height:230px;overflow:auto;margin-top:8px}.dy p{margin:0 0 8px}.dy b{font-weight:800}
body.night{--sun:#14233b;--ink:#f4ead2}body.night button{color:#14233b}body.night input{background:#f4ead2;color:#14233b;border-color:#f4ead2}body.night #coin{background:#1d3252}body.night .pill.got{color:#14233b}
body.stream main>:not(#stage){display:none}body.stream #stage{position:fixed;inset:0;height:100dvh;margin:0;background:var(--sun);z-index:5}
#hud{position:fixed;left:14px;top:10px;z-index:6;font:400 clamp(20px,4vw,34px)/1.15 Chango,Impact,sans-serif;color:var(--ink)}#hud button{display:block;margin-top:8px;height:38px;font-size:14px}`;
document.head.append(el('<style>'+css+'</style>'));
const P={
menu:()=>`<div id="p-menu"><h2>Today's menu</h2><div class="num" id="m-n">0</div><p id="m-r"></p><p id="m-b"></p></div>`,
pick:()=>`<div id="p-pick"><h2>Pick the favourite</h2><p id="k-t">Three coins that launched seconds ago. Pick one. In two minutes the chain says which got the most SOL.</p><div class="opt" id="k-o"></div><p class="b"><button id="k-d" type="button">Deal three</button></p><p id="k-s" role="status"></p><p style="font-size:13px">A game, no prizes. A pick is not advice to buy anything.</p></div>`,
diary:()=>`<div id="p-diary"><h2>Gulp's diary</h2><div class="dy" id="d-l"></div><p class="b"><button id="d-w" type="button">Write a page now</button><button id="d-c" type="button" class="ghost">Copy diary</button></p></div>`,
name:()=>`<div id="p-name"><h2>Name your Gulp</h2><form id="n-f"><input id="n-i" maxlength="12" placeholder="Name" aria-label="Name for your Gulp" autocomplete="off"><button>Name it</button></form><p id="n-s" role="status"></p></div>`,
card:()=>`<div id="p-card"><h2>Share card</h2><p>A picture of your Gulp with today's real numbers.</p><p class="b"><button id="c-m" type="button">Make my card</button><a id="c-x" target="_blank" rel="noopener">Post it</a></p></div>`,
grads:()=>`<div id="p-grads"><h2>Graduates</h2><p id="g-n"></p><div id="g-l"></div></div>`,
copycat:()=>`<div id="p-copycat"><h2>Copycat alarm</h2><div id="cc-l"></div></div>`,
flavour:()=>`<div id="p-flavour"><h2>Flavour of the hour</h2><div id="fl-l"></div></div>`,
mood:()=>`<div id="p-mood"><h2>Appetite</h2><div class="num" id="mo-n"></div><p id="mo-t"></p></div>`,
bites:()=>`<div id="p-bites"><h2>Big bites today</h2><div id="bb-l"></div></div>`,
week:()=>`<div id="p-week"><h2>Seven days</h2><div class="bars" id="w-b"></div><p style="margin-top:28px" id="w-t"></p></div>`,
badges:()=>`<div id="p-badges"><h2>Badges</h2><div id="ba-l"></div></div>`,
visits:()=>`<div id="p-visits"><h2>Gulp remembers you</h2><p id="v-t"></p></div>`,
room:()=>`<div id="p-room"><h2>Gulp's room</h2><p class="b">${on('sound')?'<button id="r-s" type="button" class="ghost"></button>':''}${on('night')?'<button id="r-n" type="button" class="ghost"></button>':''}${on('stream')?'<button id="r-b" type="button">Big screen</button>':''}</p>${on('spit')?'<p id="r-p"></p>':''}</div>`,
lock:()=>`<div id="p-lock"><h2>Maker's lock</h2><div class="num" id="l-n"></div><p id="l-t"></p></div>`,
next:()=>`<div id="p-next"><h2>Next body part</h2><div class="bar"><i id="x-b"></i></div><p id="x-t"></p></div>`,
fed:()=>`<div id="p-fed"><h2>Fed today</h2><div class="num" id="f-n"></div><p id="f-t"></p></div>`,
holders:()=>`<div id="p-holders"><h2>Where the coins are</h2><div id="h-l">Reading the chain.</div></div>`,
jar:()=>`<div id="p-jar"><h2>Fee jar</h2><div class="num" id="j-n">…</div><p id="j-t">Creator fees waiting in the vault right now.</p></div>`
};
const ORDER=['pick','menu','diary','name','card','mood','flavour','copycat','bites','grads','week','badges','visits','room','lock','next','fed','holders','jar'];
function build(){const c=G.coin(),show=ORDER.filter(id=>id==='room'?['sound','night','stream','spit'].some(on):on(id)&&(!F.find(f=>f[0]===id)[4]||(c&&(!c.test||qs.get('all')||force.includes(id)))));
  box.hidden=!show.length;box.replaceChildren(...show.map(id=>el(P[id]())));wire();upd();if(on('holders')&&c)holders();if(on('jar')&&c)jar()}
const set=(id,t)=>{const e=$(id);if(e&&e.textContent!==t)e.textContent=t};
const list=(id,rows,empty)=>{const e=$(id);if(!e)return;const h=rows.length?rows.map(r=>`<div class="li"><span>${r[2]?`<a href="${esc(r[2])}" target="_blank" rel="noopener">${esc(r[0])}</a>`:esc(r[0])}</span><span>${esc(r[1])}</span></div>`).join(''):`<p>${esc(empty)}</p>`;if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}};
function upd(){const d=today(),c=G.coin();
  if($('p-menu')){set('m-n',d.n.toLocaleString('en-US'));const r=rate(300000);set('m-r',r==null?'Counting how fast they fall.':r.toFixed(1)+' coins a minute right now.');set('m-b',d.big[0]?'Biggest first bite today: '+sol(d.big[0][1])+' on '+d.big[0][0]+'.':'No first bite to speak of yet.')}
  if($('p-mood')){const m=mood();set('mo-n',m[0]);set('mo-t',m[1])}
  list('fl-l',tops(3600000).slice(0,3).map(e=>[e[0],e[1]+(e[1]===1?' time':' times')]),'Still tasting.');
  list('cc-l',tops(600000,3).slice(0,5).map(e=>[e[0],e[1]+' in 10 min']),'No copycats in the last ten minutes.');
  list('bb-l',d.big.map(b=>[b[0],sol(b[1]),pf(b[2])]),'Nothing big yet today.');
  if($('p-grads')){set('g-n',d.gr+(d.gr===1?' coin has':' coins have')+' graduated today while this page was open. '+(d.grm.length?'Gulp ate these ones as babies:':'None of them were in Gulp yet.'));list('g-l',d.grm.map(g=>[g[0],'graduated',pf(g[1])]),'')}
  if($('p-week')){const ks=[...Array(7)].map((_,i)=>dk(new Date(Date.now()-(6-i)*864e5))),v=ks.map(k=>(S.day[k]||{}).n||0),m=Math.max(1,...v),h=ks.map((k,i)=>`<div style="height:${Math.round(v[i]/m*100)}%" title="${v[i]}"><span>${k.slice(8)}</span></div>`).join(''),e=$('w-b');if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}set('w-t','Best day: '+m.toLocaleString('en-US')+' coins. Counted in this browser only.')}
  if($('p-badges')){const h=BADGES.map(b=>`<span class="pill${S.bad[b[0]]?' got':''}">${b[1]}</span>`).join(''),e=$('ba-l');if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}}
  if($('p-visits'))set('v-t','Visit number '+S.vis.n+'. '+(S.vis.run>1?S.vis.run+' days in a row.':'Come back tomorrow to start a run.'));
  if($('r-s'))set('r-s','Chomp sound: '+(S.sound?'on':'off'));if($('r-n'))set('r-n','Night: '+(S.night?'on':'off'));if($('r-p'))set('r-p','Tap a falling coin to make Gulp spit it out. Spat out today: '+(d.spat||0)+'.');
  if($('p-diary')){const h=S.diary.length?S.diary.slice(0,12).map(p=>`<p><b>${esc(dk(new Date(p.t)).slice(5)+' '+hm(p.t))}</b> ${esc(p.x)}</p>`).join(''):'<p>First page comes on the hour, or ask for one.</p>',e=$('d-l');if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}}
  if($('p-name')&&!$('n-s').textContent)set('n-s',S.name?'Your Gulp is called '+S.name+'.':'It has no name yet.');
  if($('c-x'))$('c-x').href='https://x.com/intent/post?text='+encodeURIComponent((S.name?S.name+', my Gulp,':'My Gulp')+' ate '+d.n.toLocaleString('en-US')+' new coins today.')+'&url='+encodeURIComponent(SITE);
  if($('p-pick'))pickUpd();
  if(c){if($('p-lock')){const s=Math.floor((+c.lockedUntil||0)-Date.now()/1000);if(!c.lockedUntil)set('l-n','No lock on file'),set('l-t','');else if(s<=0)set('l-n','Unlocked'),set('l-t','The lock ended '+new Date(c.lockedUntil*1000).toUTCString().slice(5,22)+' UTC.');else{set('l-n',Math.floor(s/86400)+'d '+String(Math.floor(s%86400/3600)).padStart(2,'0')+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'));set('l-t','Until '+new Date(c.lockedUntil*1000).toUTCString().slice(5,22)+' UTC the maker\'s '+(+c.devBuy||0)+' SOL buy cannot be sold.')}}
    if($('p-next')){const so=G.sold(),st=G.grown(),a=st?G.STEPS[st-1]:0,b=G.STEPS[st];$('x-b').style.width=(st>=5?100:Math.max(0,Math.min(100,(so-a)/(b-a)*100)))+'%';set('x-t',st>=5?'Fully grown. The curve is sold out.':'Curve '+so.toFixed(1)+'% sold. '+G.PARTS[st]+' at '+b+'%, so '+(b-so).toFixed(1)+' points to go.')}
    if($('p-fed')){set('f-n',sol(d.fed||0));set('f-t',d.fedmax?'Biggest single buy this page saw today: '+sol(d.fedmax)+'. Only counts while the page is open.':'No buys seen yet today. Only counts while the page is open.')}}
  if($('hud'))$('hud').firstChild.textContent=(S.name?S.name+' ':'')+'ate '+d.n.toLocaleString('en-US')+' today';}

// ---- pick game
let dealt=null;
function pickUpd(){const p=S.pick,cur=p.cur,o=$('k-o'),now=Date.now();
  if(on('streak')&&!cur)set('k-s',p.p?p.w+' right out of '+p.p+'. Streak '+p.st+', best '+p.best+'.':'');
  if(cur){const left=Math.ceil((cur.due-now)/1000);$('k-d').disabled=true;if(left>0)set('k-t','You picked '+cur.o[cur.i].s+'. Checking the chain in '+left+' s.');else if(!cur.busy){cur.busy=1;settle()}}
  const src=cur?cur.o:dealt,h=src?src.map((x,i)=>`<button type="button" data-i="${i}" aria-pressed="${!!cur&&cur.i===i}" ${cur?'disabled':''}>${esc(x.s)}</button>`).join(''):'';if(o.dataset.h!==h){o.dataset.h=h;o.innerHTML=h}}
function deal(){const now=Date.now(),seen={},out=[];for(let i=recent.length-1;i>=0&&out.length<3;i--){const r=recent[i];if(now-r.t>90000)break;if(r.c&&r.m&&r.s!=='???'&&!seen[r.s]){seen[r.s]=1;out.push({s:r.s,m:r.m,c:r.c})}}
  if(out.length<3){set('k-t','Fewer than three fresh coins in the last 90 seconds. Try again in a moment.');return}dealt=out;set('k-t','Which one will have the most SOL in its curve two minutes from now?');pickUpd()}
async function settle(){const p=S.pick,cur=p.cur;try{const r=await G.rpc('getMultipleAccounts',[cur.o.map(x=>x.c),{encoding:'base64',commitment:'confirmed'}]);
    const v=r.value.map(a=>{if(!a)return 0;const b=Uint8Array.from(atob(a.data[0]),c=>c.charCodeAt(0)),d=new DataView(b.buffer);return b.length<49?0:d.getUint8(48)?1e9:Number(d.getBigUint64(32,true))/1e9}),mx=Math.max(...v),nd=[...v].sort((p,q)=>q-p)[1],win=mx>=.01&&mx-nd>=.01?v.indexOf(mx):-1;
    const line=cur.o.map((x,i)=>x.s+' '+(v[i]>=1e9?'graduated':v[i].toFixed(2)+' SOL')).join(', ')+'.';let t;
    if(win<0)t='No clear favourite (it has to lead by 0.01 SOL), so no score. '+line;else{p.p++;if(win===cur.i){p.w++;p.st++;p.best=Math.max(p.best,p.st);if(p.st>=3)badge('p3');if(p.st>=5)badge('p5');t='Right. '+line;G.talk('Good nose. '+cur.o[win].s+' it is.',5)}else{p.st=0;t='No. It was '+cur.o[win].s+'. '+line;G.talk('I liked '+cur.o[win].s+' better.',5)}}
    delete p.cur;dealt=null;keep();$('k-d').disabled=false;set('k-t',t);
    if(on('streak')){const a=$('k-x')||$('k-d').parentNode.appendChild(el('<a id="k-x" target="_blank" rel="noopener">Post my record</a>'));a.href='https://x.com/intent/post?text='+encodeURIComponent('I picked Gulp\'s favourite '+p.w+' times out of '+p.p+'. Best streak '+p.best+'.')+'&url='+encodeURIComponent(SITE)}
  }catch{cur.busy=0;cur.due=Date.now()+15000;set('k-t','The chain did not answer. Trying again in 15 s.')}}

// ---- card
function card(){const cv=G.cv,o=document.createElement('canvas'),d=today(),c=G.coin();o.width=1200;o.height=675;const x=o.getContext('2d');x.fillStyle='#ffd23f';x.fillRect(0,0,1200,675);
  const s=Math.min(640/cv.width,640/cv.height);x.drawImage(cv,20,(675-cv.height*s)/2,cv.width*s,cv.height*s);x.fillStyle='#10291c';x.textBaseline='top';
  x.font='400 58px Chango,Impact,sans-serif';x.fillText(S.name||'My Gulp',680,70,490);x.font='800 34px Nunito,sans-serif';let y=165;const L=t=>{x.fillText(t,680,y,490);y+=52};
  L('ate '+d.n.toLocaleString('en-US')+' new coins today');if(d.big[0])L('biggest bite '+sol(d.big[0][1])+' ('+d.big[0][0]+')');if(S.pick.p&&on('streak'))L('picks '+S.pick.w+'/'+S.pick.p+', best streak '+S.pick.best);if(d.grm.length)L('ate '+d.grm.length+(d.grm.length===1?' coin':' coins')+' that graduated');
  if(on('goldcard')&&c&&!c.test){L('growth '+G.grown()+' of 5, curve '+G.sold().toFixed(0)+'% sold');x.font='800 19px ui-monospace,monospace';x.fillText(c.mint,680,y+6,490);y+=40}
  x.font='800 26px Nunito,sans-serif';x.fillText(dk()+'  '+SITE.replace(/^https?:\/\//,'').replace(/\/$/,''),680,590,490);return o}
function makeCard(){card().toBlob(async b=>{const f=new File([b],'gulp-'+dk()+'.png',{type:'image/png'});try{if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'My Gulp'});return}}catch{}const a=document.createElement('a');a.download=f.name;a.href=URL.createObjectURL(b);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)})}

// ---- coin panels that read the chain
let hT=0,jT=0;
const extra=async()=>{if(!extra.x){const r=await fetch('extra.json',{cache:'no-store'});if(!r.ok)return null;extra.x=await r.json()}return extra.x};
async function holders(){if(Date.now()-hT<55000)return;hT=Date.now();try{const x=await extra();if(!x||!x.parts){set('h-l','The addresses are added after launch.');return}
    const a=await G.rpc('getMultipleAccounts',[x.parts.map(p=>p[1]),{encoding:'jsonParsed',commitment:'confirmed'}]),v=a.value.map(o=>o&&o.data.parsed?+o.data.parsed.info.tokenAmount.uiAmount:0),rest=Math.max(0,1e9-v.reduce((p,q)=>p+q,0));
    list('h-l',[...x.parts.map((p,i)=>[p[0],(v[i]/1e7).toFixed(2)+'%','https://solscan.io/account/'+p[1]]).filter(r=>r[1]!=='0.00%'),['Everyone else',(rest/1e7).toFixed(2)+'%']],'')}catch{hT=Date.now()-45000;if($('h-l')&&!$('h-l').dataset.h)set('h-l','The chain did not answer. Trying again shortly.')}}
async function jar(){if(Date.now()-jT<55000)return;jT=Date.now();try{jar.x=await extra();if(!jar.x){set('j-n','Not set up');set('j-t','The vault address is added after launch.');return}
    let v=0;if(jar.x.vault){const b=await G.rpc('getBalance',[jar.x.vault,{commitment:'confirmed'}]);v+=Math.max(0,(b.value||0)-(jar.x.rent||890880))/1e9}
    if(jar.x.ammVault){try{const b=await G.rpc('getTokenAccountBalance',[jar.x.ammVault,{commitment:'confirmed'}]);v+=+b.value.amount/1e9}catch{}}
    set('j-n',v.toFixed(4)+' SOL');set('j-t','Creator fees waiting in the vault right now, read from the chain. It drops to zero each time they are collected.')}catch{jT=Date.now()-45000}}

// ---- buttons
function wire(){const h=(id,ev,fn)=>{const e=$(id);if(e)e.addEventListener(ev,fn)};
  h('k-d','click',deal);h('k-o','click',e=>{const b=e.target.closest('button');if(!b||S.pick.cur||!dealt)return;S.pick.cur={o:dealt,i:+b.dataset.i,due:Date.now()+120000};keep();pickUpd()});
  h('d-w','click',()=>{if(S.diary[0]&&Date.now()-S.diary[0].t<60000){G.talk('I just wrote one. Give me a minute.',4);return}G.talk('Dear diary.',3);page();upd()});
  h('d-c','click',()=>navigator.clipboard.writeText(S.diary.map(p=>dk(new Date(p.t))+' '+hm(p.t)+' '+p.x).join('\n')).then(()=>set('d-c','Copied')));
  h('n-f','submit',e=>{e.preventDefault();const v=G.clean($('n-i').value);if(v==='???'){set('n-s','Gulp will not answer to that.');return}S.name=v;keep();set('n-s','Your Gulp is called '+v+'.');G.talk('Call me '+v+'.',4)});
  h('c-m','click',makeCard);
  h('r-s','click',()=>{S.sound=!S.sound;keep();if(S.sound)blip();upd()});h('r-n','click',()=>{S.night=!S.night;keep();night();upd()});h('r-b','click',()=>stream(true))}
const night=()=>document.body.classList.toggle('night',!!S.night&&on('night'));
let wl;function stream(go){document.body.classList.toggle('stream',go);const old=$('hud');if(old)old.remove();if(go){const hd=el('<div id="hud"><span></span><button type="button">Close big screen</button></div>');hd.lastChild.addEventListener('click',()=>stream(false));document.body.append(hd);try{document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}catch{}try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>wl=w).catch(()=>{})}catch{}}else{try{document.fullscreenElement&&document.exitFullscreen()}catch{}try{wl&&wl.release()}catch{}}upd()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('stream'))stream(false)});
G.cv.addEventListener('pointerdown',e=>{if(!on('spit'))return;const r=G.cv.getBoundingClientRect(),f=G.spit(e.clientX-r.left,e.clientY-r.top);if(!f)return;const d=today();d.spat=(d.spat||0)+1;if(d.spat>=10)badge('spit10');G.talk('Ptooey. No '+f[0]+' for me.',3)});
$('f').addEventListener('submit',()=>{if(!on('find'))return;const s=$('q').value.trim().toUpperCase().replace(/[^\p{L}\p{N}]/gu,'');for(let i=recent.length-1;i>=0;i--)if(recent[i].s===s&&recent[i].m){const a=el('<a target="_blank" rel="noopener"> Open the newest one on pump.fun.</a>');a.href=pf(recent[i].m);$('a').append(a);return}});

// ---- start
{const k=dk();if(S.vis.last!==k){S.vis.run=S.vis.last===dk(new Date(Date.now()-864e5))?S.vis.run+1:1;S.vis.last=k}S.vis.n++;if(S.vis.run>=3)badge('d3')}
let hour=new Date().getHours();
setInterval(()=>{const h=new Date().getHours();if(h!==hour){hour=h;if(on('diary'))page()}if(on('holders')&&G.coin()&&$('p-holders'))holders();if(on('jar')&&G.coin()&&$('p-jar'))jar();upd()},1000);
setInterval(keep,5000);addEventListener('pagehide',keep);setInterval(flags,60000);
flags().then(()=>{night();if(S.name&&on('name'))G.talk(S.name+' is hungry.',3);if(qs.get('stream')&&on('stream'))stream(true)});
let cT=0;const again=setInterval(()=>{if(G.coin()){clearInterval(again);build()}else if(++cT>20)clearInterval(again)},1000);
window.gulpMore={S,recent,page,card,on,build};
})();
