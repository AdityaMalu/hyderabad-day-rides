{
const D=window.DATA,$=i=>document.getElementById(i),B=$('body'),wide=()=>innerWidth>=800;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const sun=new Date();sun.setDate(sun.getDate()+(7-sun.getDay())%7);
const COVER=['pillalamarri','bidar','warangal','somasila','ethipothala','srisailamdam','laknavaram','medak','rachakonda','bhongir','ananthagiri','devarakonda'];
const O={short:'Short to long',easy:'Easy to hard',best:'Best for this day'};
let S={start:'financial',date:iso(sun),leave:'06:00',pace:'1.4',sort:'short',live:null,hint:true};
try{Object.assign(S,JSON.parse(localStorage.getItem('dayrides')||'{}'))}catch(e){}
if(!D.starts[S.start])S.start='financial';if(!O[S.sort])S.sort='short';if(S.date<iso(new Date()))S.date=iso(sun);
const save=()=>{try{localStorage.setItem('dayrides',JSON.stringify(S))}catch(e){}};
const by=id=>D.rides.find(r=>r.id===id),day=()=>new Date(S.date+'T12:00');
const clock=h=>{let m=Math.round(h*12)*5;const nx=m>=1440;m=(m+1440)%1440;const H=Math.floor(m/60);return(H%12||12)+':'+String(m%60).padStart(2,'0')+(H<12?' am':' pm')+(nx?' next day':'')};
const dur=h=>{const m=Math.round(h*12)*5;return(m>=60?Math.floor(m/60)+' h ':'')+(m%60?m%60+' min':m<60?'0 min':'')};
const kms=k=>k<1?Math.round(k*100)*10+' m':k<10?k.toFixed(1)+' km':Math.round(k)+' km';
function sunset(d){const n=Math.round((d-new Date(d.getFullYear(),0,0,12))/864e5),r=Math.PI/180,b=r*360/365*(n-81),dec=23.45*Math.sin(b)*r,eq=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b),la=17.4*r,ha=Math.acos((Math.sin(-.833*r)-Math.sin(la)*Math.sin(dec))/(Math.cos(la)*Math.cos(dec)))/r;return 12+ha/15-eq/60+4/15}
const legs=r=>[r.ends[S.start][0],...r.core,r.ends[S.start][1]];
function plan(r){const L=legs(r),f=+S.pace,[a,b]=S.leave.split(':').map(Number),t0=a+b/60;let t=t0,km=0,rd=0;const w=[];
 const st=r.stops.map((s,i)=>{km+=L[i][0];rd+=L[i][1]*f;t+=L[i][1]*f;const ar=t;t+=s.dw/60;let bad='';if(s.o!=null&&ar<s.o-.05)bad='Opens about '+clock(s.o);else if(s.c!=null&&ar>s.c-.4)bad='Likely closed by then; closes about '+clock(s.c);if(bad)w.push(s.n+': '+bad[0].toLowerCase()+bad.slice(1)+'.');return{ar,bad}});
 const e=L[L.length-1],last=t;km+=e[0];rd+=e[1]*f;t+=e[1]*f;const d=day(),ss=sunset(d),season=r.best.includes(d.getMonth()+1),late=t-ss;let miss=0;
 if(r.gate){const h=last+r.core.slice(r.gate[0]).reduce((x,l)=>x+l[1]*f,0);miss=h>r.gate[1];w.unshift((miss?'Too late for the forest gate: ':'Forest gate on the way back: ')+'you would reach Mannanur about '+clock(h)+', and it shuts around 9 pm.')}
 if(d.getDay()==1&&r.mon)w.push(r.mon);if(d.getDay()==5&&r.fri)w.push(r.fri);if(late>.25)w.push('You would get home about '+dur(late)+' after sunset ('+clock(ss)+').');if(!season)w.push('Not the best month for this ride.');
 const hs=km/50+(5-r.road)*.6+r.ex;return{km,rd,t0,home:t,st,w,hs,level:hs<5.7?'Easy':hs<8?'Moderate':hs<9.6?'Hard':'Very hard',score:r.scenery*10+r.road*2+(season?15:0)-Math.max(0,late)*9-st.filter(x=>x.bad).length*8-(miss?40:0)}}
const cache={};const dec=s=>{if(cache[s])return cache[s];const o=[];let i=0,la=0,lo=0;while(i<s.length){for(const k of[0,1]){let r=0,h=0,b;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<h;h+=5}while(b>31);const v=r&1?~(r>>1):r>>1;k?lo+=v:la+=v}o.push([lo/1e5,la/1e5])}return cache[s]=o};
const dist=(a,b)=>{const r=Math.PI/180,x=(b[0]-a[0])*Math.cos((a[1]+b[1])/2*r),y=b[1]-a[1];return Math.hypot(x,y)*111.2};
const gm=(q,o)=>'https://www.google.com/maps/dir/?api=1&'+(o?'origin='+o+'&':'')+q+'&travelmode=two-wheeler';
const toast=(t,ms=4500)=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').hidden=true,ms)};
// ---- panel
const snaps=()=>[150,innerHeight*.46,innerHeight*.9];let snap=1;
const setSnap=i=>{snap=i;document.documentElement.style.setProperty('--h',snaps()[i]+'px')};
{let y0=null,h0=0,mv=0;const g=$('grip');g.onpointerdown=e=>{y0=e.clientY;h0=$('sheet').offsetHeight;mv=0;g.setPointerCapture(e.pointerId);$('sheet').classList.add('drag')};
 g.onpointermove=e=>{if(y0==null)return;mv=Math.max(mv,Math.abs(e.clientY-y0));document.documentElement.style.setProperty('--h',Math.min(innerHeight*.9,Math.max(120,h0+y0-e.clientY))+'px')};
 const up=()=>{if(y0==null)return;y0=null;$('sheet').classList.remove('drag');const h=$('sheet').offsetHeight,s=snaps();setSnap(s.reduce((b,v,i)=>Math.abs(v-h)<Math.abs(s[b]-h)?i:b,0))};g.onpointerup=up;g.onpointercancel=up;g.onclick=()=>{if(mv<5)setSnap(snap==2?0:snap+1)}}
// ---- map
let map=null,ready=false,marks=[],cur=null,me=null,meM=null,watch=null,follow=false;
const pad=()=>wide()?{left:460,top:50,right:70,bottom:50}:{left:36,right:60,top:S.live?120:60,bottom:Math.min($('sheet').offsetHeight,innerHeight*.58)+30};
const line=c=>({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:c}}),FC=f=>({type:'FeatureCollection',features:f});
try{map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:[78.45,17.3],zoom:7.2,attributionControl:{compact:true},maxZoom:18});
 map.on('load',()=>{map.addSource('all',{type:'geojson',data:FC([])});map.addSource('route',{type:'geojson',data:FC([])});map.addSource('acc',{type:'geojson',data:FC([])});
  const lay=(id,source,color,width,o=1)=>map.addLayer({id,type:'line',source,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':color,'line-width':width,'line-opacity':o}});
  lay('all','all','#5b6467',2.5,.7);lay('case','route','#fff',9);lay('route','route','#c8102e',5.5);map.addLayer({id:'acc',type:'fill',source:'acc',paint:{'fill-color':'#1a73e8','fill-opacity':.13}});ready=true;paint(true);setTimeout(()=>document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'),6000)});
 map.on('dragstart',()=>{follow=false;$('loc').classList.remove('on')});
 let warned=0;map.on('error',()=>{if(!navigator.onLine&&!warned++)toast('You are offline. Saved map areas still work.')});
}catch(e){toast('The map could not start on this browser. Routes and photos still work.',8000)}
function mark(ll,cls,txt,fn,label){const b=document.createElement(fn?'button':'div');b.className='pin '+cls;b.textContent=txt;if(fn){b.onclick=e=>{e.stopPropagation();fn()};b.setAttribute('aria-label',label||txt)}marks.push(new maplibregl.Marker({element:b}).setLngLat(ll).addTo(map));b.setAttribute('aria-label',label||(txt=='H'?'Start and finish':String(txt)))}
function paint(fit){if(!ready)return;marks.forEach(m=>m.remove());marks=[];const s=D.starts[S.start];
 map.getSource('all').setData(FC(cur?[]:D.rides.map(r=>line(legs(r).flatMap(l=>dec(l[2]))))));
 const L=cur?legs(cur):[];map.getSource('route').setData(FC(L.length?[line((S.live?L.slice(Math.min(S.live.i,L.length-1)):L).flatMap(l=>dec(l[2])))]:[]));
 mark([s[2],s[1]],'h','H');
 if(cur)cur.stops.forEach((z,i)=>mark([z.ll[1],z.ll[0]],'',i+1,()=>photo(z),z.n));
 else rank().forEach((r,i)=>{const z=r.stops[r.stops.length>1&&!['nagarjuna','srisailam','somasila','ramappa'].includes(r.id)?1:r.stops.length-1];mark([z.ll[1],z.ll[0]],'r',i+1,()=>open(r.id),r.name)});
 if(fit)fitAll()}
function fitAll(){if(!ready)return;const b=new maplibregl.LngLatBounds(),s=D.starts[S.start];b.extend([s[2],s[1]]);(cur?legs(cur).flatMap(l=>dec(l[2])):D.rides.flatMap(r=>r.stops.map(z=>[z.ll[1],z.ll[0]]))).forEach(p=>b.extend(p));follow=false;$('loc').classList.remove('on');map.easeTo({pitch:0,bearing:0,duration:0});map.fitBounds(b,{padding:pad(),duration:600})}
$('fit').onclick=fitAll;
// ---- location: stays on the phone
function start(){if(!('geolocation'in navigator)){toast('This browser cannot share your location.');return}if(watch!=null)return;
 watch=navigator.geolocation.watchPosition(p=>{const c=p.coords;me={ll:[c.longitude,c.latitude],acc:c.accuracy,hd:c.speed>1.5&&c.heading!=null&&!isNaN(c.heading)?c.heading:null,sp:c.speed};showMe();if(S.live)live()},
 e=>{if(e.code==1){navigator.geolocation.clearWatch(watch);watch=null;follow=false;$('loc').classList.remove('on');toast('Location is off. On iPhone: Settings, Privacy & Security, Location Services, then Safari Websites or Day rides, and choose While Using.',9000)}else toast('Waiting for a GPS signal.')},{enableHighAccuracy:true,maximumAge:3000,timeout:20000})}
function showMe(){if(!ready||!me)return;if(!meM){const d=document.createElement('div');d.className='me';d.innerHTML='<i hidden></i>';meM=new maplibregl.Marker({element:d,rotationAlignment:'map'}).setLngLat(me.ll).addTo(map)}
 meM.setLngLat(me.ll);const a=meM.getElement().firstChild;a.hidden=me.hd==null;if(me.hd!=null)meM.setRotation(me.hd);
 const c=[],k=me.acc/111200;for(let i=0;i<=40;i++){const t=i/40*2*Math.PI;c.push([me.ll[0]+k*Math.cos(t)/Math.cos(me.ll[1]*Math.PI/180),me.ll[1]+k*Math.sin(t)])}map.getSource('acc').setData({type:'Feature',properties:{},geometry:{type:'Polygon',coordinates:[c]}});
 if(follow)map.easeTo({center:me.ll,zoom:Math.max(map.getZoom(),S.live?15:13),pitch:S.live?45:0,bearing:S.live&&me.hd!=null?me.hd:map.getBearing(),padding:wide()?{left:420,top:0,right:0,bottom:0}:{top:S.live?90:0,bottom:Math.min($('sheet').offsetHeight,innerHeight*.58),left:0,right:0},duration:700})}
$('loc').onclick=()=>{follow=true;$('loc').classList.add('on');start();showMe()};
let lock=null;const wake=async()=>{try{if(S.live&&document.visibilityState=='visible')lock=await navigator.wakeLock?.request('screen')}catch(e){}};document.addEventListener('visibilitychange',wake);
// nearest point on one leg: [km off the road, km left on the leg]
function along(pts,p){let best=1e9,at=0,run=0;const k=Math.cos(p[1]*Math.PI/180);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=(b[0]-a[0])*k,dy=b[1]-a[1],n=dx*dx+dy*dy,t=n?Math.max(0,Math.min(1,((p[0]-a[0])*k*dx+(p[1]-a[1])*dy)/n)):0,d=dist(p,[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]),l=dist(a,b);if(d<best){best=d;at=run+l*t}run+=l}return[best,run-at,run]}
function live(){const v=S.live,r=by(v.id);if(!r)return;const L=legs(r),n=r.stops.length;
 if(me&&v.i<=n){const t=v.i<n?[r.stops[v.i].ll[1],r.stops[v.i].ll[0]]:[D.starts[S.start][2],D.starts[S.start][1]],d=dist(me.ll,t);
  if(v.at){if(d>.7)next(false)}else if(d<.4){v.at=Date.now();save()}}
 const home=v.i>=n,s=r.stops[v.i],bn=$('banner');bn.hidden=false;const name=home?'Home, '+D.starts[S.start][0]:s.n;
 if(!me){bn.className='';bn.innerHTML=`<b>${esc(name)}</b><span>Finding your location</span>`}
 else{const leg=L[v.i],pts=dec(leg[2]),[off,left,run]=along(pts,me.ll),now=new Date(),h=now.getHours()+now.getMinutes()/60,eta=h+left/Math.max(.1,run)*leg[1]*S.pace;
  bn.className=off>.5&&!v.at?'off':'';
  if(v.at&&home)bn.innerHTML='<b>You are home</b><span>Ride complete</span>';
  else if(v.at)bn.innerHTML=`<b>You are at ${esc(name)}</b><span>Planned stay ${s.dw} min</span>`;
  else if(off>.5)bn.innerHTML=`<b>${kms(off)} off the route</b><span>Heading to ${esc(name)}. Tap Navigate for directions.</span>`;
  else bn.innerHTML=`<b>${kms(left)} to ${esc(name)}</b><span>Arrive about ${clock(eta)}</span>`;
  const rest=(v.at?0:left)+L.slice(v.i+1).reduce((a,l)=>a+l[0],0),tot=L.reduce((a,l)=>a+l[0],0);const b=$('lb');if(b){b.firstChild.style.width=Math.min(100,Math.max(1,(1-rest/tot)*100))+'%';$('lr').textContent=kms(rest)+' left of '+kms(tot)}}
}
function next(tell=true){const r=by(S.live.id);S.live.at=0;if(S.live.i<r.stops.length)S.live.i++;save();paint();liveView();if(tell)live()}
function go(id){S.live={id,i:0,at:0};save();cur=by(id);follow=true;$('loc').classList.add('on');start();wake();paint();setSnap(0);liveView();showMe();live()}
function end(){S.live=null;save();$('banner').hidden=true;lock?.release?.().catch(()=>{});lock=null;if(ready)map.easeTo({pitch:0,bearing:0});open(cur.id)}
function liveView(){const r=by(S.live.id),n=r.stops.length,i=S.live.i,s=r.stops[i],o=D.starts[S.start],to=s?s.ll.join(','):o[1]+','+o[2];
 B.innerHTML=`<div class="act" style="margin-top:0"><a class="go" href="${gm('destination='+to)}" target="_blank" rel="noopener">Navigate in Google Maps</a><button id="end">End ride</button></div><div class="bar" id="lb"><i></i></div><p class="mut" id="lr"></p>
 ${s?`<h3>Next: ${s.n}</h3>${pic(s)}<p style="margin-top:8px">${s.note}</p><button class="save" id="skip" style="margin-top:14px">Skip to the next stop</button>`:'<h3>Heading home</h3><p>Ride safe. Take a tea break if you feel tired.</p>'}<h3>Watch out</h3><div class="al"><p>${r.warn}</p></div><p class="mut" style="margin-top:14px">Emergency 112. National highway help 1033.</p>`;
 B.scrollTop=0;$('end').onclick=end;if($('skip'))$('skip').onclick=()=>next()}
// ---- screens
const ph=s=>D.photos[s.p],pic=s=>ph(s)?`<button class="ph" data-p="${s.p}" aria-label="Photo of ${esc(s.n)}"><img loading="lazy" src="${ph(s).f}" alt="${esc(ph(s).a||s.n)}"></button>`:'';
function photo(s){const p=ph(s);if(!p){toast(s.n+': '+s.note,6000);return}$('view').innerHTML=`<button id="vx">Close</button><img src="${p.f}" alt="${esc(p.a||s.n)}"><p><strong>${esc(s.n)}</strong><br>${p.a?esc(p.a)+'<br>':''}Photo: ${esc(p.by)}, <a href="${esc(p.lu||p.u)}" target="_blank" rel="noopener">${esc(p.l)}</a>, <a href="${esc(p.u)}" target="_blank" rel="noopener">Wikimedia Commons</a></p>`;$('view').hidden=false;$('vx').onclick=()=>$('view').hidden=true;$('vx').focus()}
B.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)photo(D.rides.flatMap(r=>r.stops).find(s=>s.p===b.dataset.p))});
addEventListener('keydown',e=>{if(e.key=='Escape')$('view').hidden=true});
let P={};function rank(){D.rides.forEach(r=>P[r.id]=plan(r));return[...D.rides].sort((a,b)=>S.sort=='short'?P[a.id].km-P[b.id].km:S.sort=='easy'?P[a.id].hs-P[b.id].hs:P[b.id].score-P[a.id].score)}
function cards(){const v=rank(),top=v.reduce((x,r)=>P[r.id].score>P[x.id].score?r:x);$('cards').innerHTML=v.map((r,i)=>{const c=r.stops.find(s=>COVER.includes(s.p)&&ph(s))||r.stops.find(ph),p=P[r.id];return`<button class="card" data-id="${r.id}">${c&&ph(c)?`<img loading="lazy" src="${ph(c).f}" alt="">`:'<div class="no"></div>'}<div>${r===top?'<em>Best for this day</em>':''}<b>${i+1}. ${r.name}</b><span>${r.tag}</span><span>${Math.round(p.km)} km, ${p.level.toLowerCase()}, home by ${clock(p.home)}</span></div></button>`}).join('')}
function home(fit=true){cur=null;const ios=/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone;
 B.innerHTML=`<h1>Hyderabad day rides</h1>${ios&&S.hint?'<div class="hint">To install: open this in Safari, tap Share, then <strong>Add to Home Screen</strong>.</div>':''}
 <div class="ctl"><label for="start">Starting from<select id="start">${Object.entries(D.starts).map(([k,s])=>`<option value="${k}">${s[0]}</option>`).join('')}</select></label><label for="date">Ride date<input id="date" type="date"></label><label for="leave">Leave at<input id="leave" type="time" step="900"></label><label for="pace">Pace<select id="pace"><option value="1.6">Relaxed</option><option value="1.4">Steady</option><option value="1.2">Brisk</option></select></label></div>
 <div class="seg" role="group" aria-label="Rank rides">${Object.entries(O).map(([k,t])=>`<button data-s="${k}" aria-pressed="${k===S.sort}">${t}</button>`).join('')}</div><div id="cards"></div><p class="mut" style="margin-top:16px">Times are estimates without traffic. Opening hours come from travel guides, so call ahead. Your GPS position stays on this phone; the map service only sees which map areas you load.</p>`;
 for(const k of['start','date','leave','pace']){$(k).value=S[k];$(k).onchange=e=>{if(!e.target.value)return;S[k]=e.target.value;save();cards();paint(k=='start')}}
 B.querySelector('.seg').onclick=e=>{const k=e.target.dataset.s;if(!k)return;S.sort=k;save();B.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===k));cards();paint()};
 $('cards').onclick=e=>{const b=e.target.closest('[data-id]');if(b)open(b.dataset.id)};cards();paint(fit);B.scrollTop=0}
function open(id){cur=by(id);const r=cur,p=P[id]=plan(r),s=D.starts[S.start],o=s[1]+','+s[2];if(snap==0||snap==2)setSnap(1);
 B.innerHTML=`<div class="top"><button class="back" id="back" aria-label="All rides"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><h1>${r.name}</h1></div>
 <div class="strip">${r.stops.filter(ph).map(z=>`<button data-p="${z.p}"><img loading="lazy" src="${ph(z).f}" alt="${esc(ph(z).a||z.n)}"><span>${z.n}</span></button>`).join('')}</div>
 <div class="act"><button class="go" id="go">Start ride</button><a href="${esc(gm('destination='+o+'&waypoints='+encodeURIComponent(r.stops.map(z=>z.ll.join(',')).join('|')),o))}" target="_blank" rel="noopener">Google Maps</a></div>
 <div class="fig"><div><b>${Math.round(p.km)} km</b><span>round trip</span></div><div><b>${dur(p.rd)}</b><span>riding</span></div><div><b>${p.level}</b><span>${r.why}</span></div></div>
 <p>${r.desc}</p><h3>Know before you go</h3><div class="al">${p.w.map(x=>`<p><strong>${esc(x)}</strong></p>`).join('')}<p>${r.warn}</p></div>
 <h3>Your day</h3><div class="stop"><u class="h">H</u><div><b>${clock(p.t0)} Leave ${s[0]}</b></div></div>${r.stops.map((z,i)=>`<div class="stop"><u>${i+1}</u><div><b>${clock(p.st[i].ar)} ${z.n}</b><small>${kms(legs(r)[i][0])} from the last point, stay about ${z.dw} min${p.st[i].bad?` <span class="bad">${p.st[i].bad}</span>`:''}</small>${z.note}${pic(z)}</div></div>`).join('')}<div class="stop"><u class="h">H</u><div><b>${clock(p.home)} Home</b></div></div>
 <h3>Climbs and descents</h3><svg id="prof" viewBox="0 0 320 120" preserveAspectRatio="none" role="img" aria-label="Elevation ${Math.min(...r.prof)} to ${Math.max(...r.prof)} metres"></svg><p class="mut">Lowest ${Math.min(...r.prof)} m, highest ${Math.max(...r.prof)} m</p>
 <h3>Food</h3><p>${r.eat}</p><h3>No signal out there?</h3><button class="save" id="off">Save this map for offline</button><h3>Read more</h3><div class="src">${r.src.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join('')}</div>`;
 const hi=Math.max(...r.prof)*1.1;$('prof').innerHTML=`<path fill="#c8102e" opacity=".2" d="M0 120L${r.prof.map((v,i)=>(i/(r.prof.length-1)*320).toFixed(1)+' '+(120-v/hi*120).toFixed(1)).join('L')}L320 120Z"/>`;
 $('back').onclick=()=>home();$('go').onclick=()=>go(id);$('off').onclick=()=>offline(r);B.scrollTop=0;paint(true)}
// ---- offline map: vector tiles along the route
function tiles(r){const T=new Set(),pts=legs(r).flatMap(l=>dec(l[2])),P2=[];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n=Math.max(1,Math.ceil(dist(a,b)/.8));for(let j=0;j<n;j++)P2.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}
 for(let z=6;z<=14;z++){const n=2**z;for(const[lo,la]of P2){const x=Math.floor((lo+180)/360*n),y=Math.floor((1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI)/2*n);T.add(z+'/'+x+'/'+y);if(z<12)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])T.add(z+'/'+(x+a)+'/'+(y+b))}}return[...T]}
async function offline(r){const b=$('off');if(!navigator.serviceWorker?.controller){toast('Offline saving needs the app installed from its web link. Reload once and try again.');return}b.disabled=true;
 try{navigator.storage?.persist?.();const j=await(await fetch('https://tiles.openfreemap.org/planet')).json(),q=tiles(r),n=q.length;let d=0,bad=0;
  await Promise.all([1,2,3,4].map(async()=>{let t;while(t=q.pop()){const[z,x,y]=t.split('/');try{const u=await fetch(j.tiles[0].replace('{z}',z).replace('{x}',x).replace('{y}',y));if(!u.ok)bad++;await u.arrayBuffer()}catch(e){bad++}d++;if(b.isConnected)b.textContent='Saving map, '+Math.round(d/n*100)+'%'}}));
  if(b.isConnected)b.textContent=bad?`Saved, ${bad} of ${n} pieces failed. Tap to retry`:'Saved for offline'}catch(e){if(b.isConnected)b.textContent='Could not save. Tap to retry'}b.disabled=false}
setSnap(1);addEventListener('resize',()=>setSnap(snap));
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(S.live&&by(S.live.id)){cur=by(S.live.id);setSnap(0);follow=true;$('loc').classList.add('on');liveView();live();start();wake()}else{S.live=null;home()}
}
