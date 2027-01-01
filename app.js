'use strict';
const box={"salt":"J+HIx1tvSMgUsru2MGFUkw==","iv":"IOYO5iBqj1NxlsZv","data":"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"};

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const by=id=>document.getElementById(id);
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const gate=by('gate'), home=by('home'), card=by('card'), panel=by('panel'), leaf=by('leaf'), turn=by('turn'), paper=by('paper');
const hint=by('hint'), files=by('files'), stage=by('stage'), slide=by('slide');
const sky=$('canvas'), ctx=sky.getContext('2d');
function stars(){
  let seed=1729;
  const starRandom=()=>((seed=seed*16807%2147483647)/2147483647);
  const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,2,Math.sqrt(6000000/(w*h)));
  sky.width=w*r;sky.height=h*r;ctx.scale(r,r);
  for(let i=0;i<Math.min(2600,w*h/1680);i++){
    const x=starRandom()*w,y=starRandom()*h;
    ctx.fillStyle='rgba(255,221,231,'+(.12+.7*starRandom())+')';
    ctx.beginPath();ctx.arc(x,y,.19+starRandom()*.72,0,Math.PI*2);ctx.fill();
    if(i%27===0){
      const size=2+starRandom()*4;
      ctx.save();ctx.translate(x,y);ctx.scale(size,size);
      ctx.beginPath();ctx.moveTo(0,-1);ctx.quadraticCurveTo(0,0,.8,0);
      ctx.quadraticCurveTo(0,0,0,1);ctx.quadraticCurveTo(0,0,-.8,0);
      ctx.quadraticCurveTo(0,0,0,-1);ctx.fill();ctx.restore();
    }
  }
}
stars();
let resizing,previousWidth=innerWidth,previousHeight=innerHeight;
window.addEventListener('resize',()=>{
  if(innerWidth===previousWidth&&Math.abs(innerHeight-previousHeight)<165)return;
  previousWidth=innerWidth;previousHeight=innerHeight;
  clearTimeout(resizing);resizing=setTimeout(stars,220);
});
for(let i=0;i<(innerWidth>700?24:15);i++){
  const rand=Math.random,t=23+rand()*18,z=9+rand()*16;
  const heart=document.createElementNS('http://www.w3.org/2000/svg','svg');
  heart.innerHTML='<use href="#love"/>';
  heart.style.cssText='left:'+rand()*98+'%;width:'+z+'px;height:'+z+'px;--a:'+(.16+rand()*.32)+';--d:-'+t*rand()+'s;--t:'+t+'s;--x:'+(rand()*66-33)+'px;--y:'+rand()*100+'%';
  by('float').append(heart);
}

// Start the flakes midway through their paths, with a quiet area in the middle.
const flakes=by('snow');
const flakeCount=Math.min(40,Math.max(16,Math.round(innerWidth/23)));
for(let i=0;i<flakeCount;i++){
  const flake=document.createElement('i'),r=Math.random;
  const x=(i+r())*100/flakeCount;
  const size=1.6+1.9*r(),duration=19+r()*14;
  const opacity=(.35+.47*r())*(x>25&&x<75 ? .52 : 1);
  flake.style.cssText='left:'+x+'%;width:'+size+'px;height:'+size+'px;--drift:'+(10+r()*15)+'px;--sway:'+(4.5+r()*4)+'s;--fall:'+duration+'s;--start:-'+r()*duration+'s;opacity:'+opacity;
  flake.append(document.createElement('b'));flakes.append(flake);
}
const un64=str=>Uint8Array.from(atob(str),ch=>ch.charCodeAt(0));
const secret=location.hash.slice(1);
const valid=/^[a-zA-Z0-9_-]{43}$/.test(secret);
let pin='', busy=false, data, key, access, identity;
async function fingerprint(input){
  const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input));
  return Array.from(new Uint8Array(d),n=>n.toString(16).padStart(2,'0')).join('');
}
if(!valid) hint.textContent='Открой личную ссылку целиком';
if(!window.crypto?.subtle) hint.textContent='Открой страницу в браузере по HTTPS';
const decode=bytes=>JSON.parse(new TextDecoder().decode(bytes));
async function authenticate(code){
  const cryptoAPI=window.crypto.subtle;
  const base=await cryptoAPI.importKey('raw',new TextEncoder().encode(secret+'.'+code),'PBKDF2',false,['deriveKey']);
  const derived=await cryptoAPI.deriveKey({name:'PBKDF2',salt:un64(box.salt),iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt','encrypt']);
  const message=await cryptoAPI.decrypt({name:'AES-GCM',iv:un64(box.iv)},derived,un64(box.data));
  return [derived,decode(message),await fingerprint('vkt-cloud-1|'+secret+'|'+code),await fingerprint('vkt-items|'+secret+'|'+code)];
}
function dots(){all('#dots i').forEach((el,i)=>el.classList.toggle('on',i<pin.length))}
function paragraphs(el,txt){
  el.replaceChildren();
  txt.split(/\n+/).forEach((line,i)=>{
    const p=document.createElement('p');p.textContent=line;p.style.animationDelay=i*.075+'s';el.append(p);
  });
}
async function digit(n){
  if(gate.hidden||data||busy||!valid||!window.crypto?.subtle)return;
  pin=n==='Backspace'?pin.slice(0,-1):pin+n;
  hint.textContent='Введи пароль';dots();
  if(pin.length!==3)return;
  busy=true;hint.textContent='Открываю…';
  try{[key,data,access,identity]=await authenticate(pin)}
  catch{
    hint.textContent='Пароль или ссылка не подходят';
    if(!motion.matches)by('dots').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:130,iterations:2});
  }finally{pin='';busy=false;dots()}
  if(!data)return;
  by('since').textContent=data.date.split('-')[0]+' — ∞';
  $('footer span').textContent=data.sign;
  $('blockquote').textContent=data.quote;
  paragraphs(paper,data.greeting);paragraphs(by('letter'),data.letter);
  by('letter').insertAdjacentHTML('beforeend',icon('love'));
  restore();
  depart(gate,showCard);
}
all('#pad button').forEach(btn=>btn.onclick=()=>digit(btn.textContent.trim()||'Backspace'));
document.addEventListener('keydown',e=>{
  if(!gate.hidden&&/^(\d|Backspace)$/.test(e.key)){e.preventDefault();digit(e.key)}
  else if(!card.hidden&&['ArrowLeft','ArrowDown','ArrowRight','ArrowUp'].includes(e.key)){e.preventDefault();turn.click()}
  else if(panel.open&&!by('gallery').hidden){
    if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1);
  }
});
by('relock').onclick=()=>location.reload();
let opened=false,drag,progress=0,settling;
let frame,leaving=false;
function depart(el,after){
  if(leaving)return;
  if(motion.matches||!el.animate){el.hidden=true;after();return}
  leaving=true;
  const anim=el.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-6px)'}],{duration:355,easing:'cubic-bezier(.36,0,.62,1)',fill:'forwards'});
  anim.finished.catch(()=>{}).then(()=>{el.hidden=true;anim.cancel();leaving=false;after()});
}
const flap=$('.flap'),inside=$('.inside'),stamp=$('.stamp');
function fold(p){
  progress=p;
  flap.style.transform='rotateX('+(p*175)+'deg)';
  inside.style.transform='translate3d(0,'+(-26*p)+'%,0)';
  stamp.style.opacity=String(Math.max(0,1-3*p));
}
function glide(to){
  cancelAnimationFrame(frame);
  if(motion.matches)return fold(to);
  const from=progress,start=performance.now(),duration=280+390*Math.abs(to-progress);
  function animate(now){
    const t=Math.max(0,Math.min(1,(now-start)/duration));
    fold(from+(to-from)*t*t*(3-2*t));
    if(t<1)frame=requestAnimationFrame(animate);
  }
  frame=requestAnimationFrame(animate);
}
function showCard(){
  clearTimeout(settling);home.hidden=true;card.hidden=false;opened=false;
  card.classList.remove('open');paper.inert=true;paper.scrollTop=0;paper.setAttribute('aria-hidden','true');
  cancelAnimationFrame(frame);fold(0);leaf.inert=false;
  $('.address').textContent=data.name.replace(/я$/,'е');
  leaf.setAttribute('aria-expanded','false');turn.classList.remove('ready');
  turn.textContent='Потяни вверх или нажми на сердце';turn.disabled=false;
  leaf.focus({preventScroll:true});
}
by('again').onclick=()=>depart(home,showCard);
function openCard(){
  if(opened)return;
  opened=true;drag=null;card.classList.add('open');leaf.style.transition='';
  glide(1);leaf.setAttribute('aria-expanded','true');
  leaf.inert=true;turn.disabled=true;
  settling=setTimeout(()=>{
    paper.inert=false;paper.removeAttribute('aria-hidden');paper.focus({preventScroll:true});
    turn.textContent='Дальше  ♡';turn.disabled=false;turn.classList.add('ready');
  },motion.matches?0:1410);
}
turn.onclick=()=>{if(!opened)return openCard();depart(card,()=>{home.hidden=false;window.scrollTo(0,0)})};
leaf.onpointerdown=e=>{
  if(opened||e.button!==0||drag)return;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,width:by('book').clientWidth*.84,from:progress};cancelAnimationFrame(frame);frame=0;
  leaf.setPointerCapture(e.pointerId);leaf.style.transition='none';
};
leaf.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return;
  progress=Math.max(0,Math.min(1,drag.from+Math.max(drag.x-e.clientX,drag.y-e.clientY)/drag.width));
  if(!motion.matches&&!frame)frame=requestAnimationFrame(()=>{frame=0;fold(progress)});
};
function finish(e){
  if(drag?.id!==e.pointerId)return;
  const tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9;
  drag=null;leaf.style.transition='';
  if(e.type==='pointerup'&&(tap||progress>.22))openCard();
  else glide(0);
}
leaf.onpointerup=leaf.onpointercancel=leaf.onlostpointercapture=finish;
leaf.onclick=e=>{if(e.detail===0)openCard()};
by('book').addEventListener('wheel',e=>{if(!opened&&Math.max(e.deltaY,e.deltaX)>5)openCard()},{passive:true});
let album={photos:[],messages:[],cover:0}, kind='photos',pos=0;
const menus={photos:'Фотографии',letter:'Для тебя',editor:'Альбом'};
function show(name){
  let section=name;
  if(name==='photos'){
    kind=name;pos=name==='photos'?album.cover:0;
    section=album[kind].length?'gallery':'blank';
    by('add').textContent='Выбрать фотографии';
    if(section==='gallery'){buildStrip();picture()}
    else $('#blank p').textContent='Фотографии пока не добавлены';
  }
  if(name==='editor')refresh();
  by('heading').textContent=menus[name];
  all('#body > section').forEach(el=>el.hidden=el.id!==section);
  if(!panel.open)panel.showModal();
  by('body').scrollTop=0;
}
all('nav button').forEach(el=>el.onclick=()=>show(el.dataset.open));
by('settings').onclick=()=>show('editor');by('cover').onclick=()=>show('photos');
function closePanel(){
  if(!panel.open||panel.classList.contains('leaving'))return;
  if(motion.matches){panel.close();return}
  panel.classList.add('leaving');
  setTimeout(()=>{panel.close();panel.classList.remove('leaving')},300);
}
panel.oncancel=e=>{e.preventDefault();closePanel()};
by('dismiss').onclick=closePanel;
panel.onclick=e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePanel()}};
function portrait(){
  const src=album.photos[album.cover];
  const img=$('#cover img'),button=by('cover');
  if(!src){img.hidden=true;button.classList.remove('hasPhoto');return}
  if(img.src===src)return;
  img.hidden=false;
  img.onload=()=>{if(img.src===src)requestAnimationFrame(()=>button.classList.add('hasPhoto'))};
  img.onerror=()=>{button.classList.remove('hasPhoto');img.hidden=true};
  img.src=src;
}
function buildStrip(){
  by('more').textContent='Добавить фото';
  by('strip').replaceChildren(...album[kind].map((src,i)=>{
    const button=document.createElement('button'),img=new Image();
    button.setAttribute('aria-label',menus[kind]+' '+(i+1));img.alt='';img.src=src;img.loading='lazy';
    button.append(img);button.onclick=()=>{pos=i;picture()};return button;
  }));
}
let pendingSlide=0,previousSlide;
function switchSlide(src,description){
  const token=++pendingSlide;
  if(motion.matches||!slide.src||!slide.decode||slide.src===src){
    slide.alt=description;slide.src=src;return;
  }
  const next=new Image();next.decoding='async';next.src=src;
  next.decode().catch(()=>{}).then(()=>{
    if(token!==pendingSlide)return;
    previousSlide?.remove();
    const old=slide.cloneNode(false);old.removeAttribute('id');old.alt='';
    old.className='previous-slide';old.setAttribute('aria-hidden','true');
    previousSlide=old;
    stage.append(old);
    slide.alt=description;slide.src=src;
    const dissolve=old.animate([{opacity:1},{opacity:0}],{duration:460,easing:'cubic-bezier(.35,0,.35,1)',fill:'forwards'});
    dissolve.finished.catch(()=>{}).then(()=>{old.remove();if(previousSlide===old)previousSlide=null});
  });
}
function picture(){
  all('#strip button').forEach((el,i)=>{
    el.setAttribute('aria-current',String(i===pos));
    if(i===pos)requestAnimationFrame(()=>{if(el.isConnected)by('strip').scrollTo({left:el.offsetLeft-by('strip').offsetLeft-by('strip').clientWidth/2+el.clientWidth/2,behavior:motion.matches?'instant':'smooth'})});
  });
  stage.classList.remove('zoom');const pics=album[kind];
  switchSlide(pics[pos],menus[kind]+' · '+(pos+1));
  by('count').textContent=(pos+1)+' / '+pics.length;
  by('makeCover').hidden=kind!=='photos';by('makeCover').textContent=album.cover===pos?'На обложке ♡':'Сделать обложкой';
  by('prev').disabled=by('forward').disabled=pics.length<2;
}
function move(dir){const n=album[kind].length;if(n){pos=(pos+n+dir)%n;picture()}}
by('prev').onclick=()=>move(-1);by('forward').onclick=()=>move(1);
by('makeCover').onclick=()=>{
  const entry=[...library.values()].find(x=>x.kind==='photos'&&x.src===album.photos[pos]);
  if(entry&&ready){album.cover=pos;portrait();by('makeCover').textContent='На обложке ♡';channel.postMessage({action:'cover',id:entry.id})}
};
let start,swiped=false;
stage.onpointerdown=e=>{swiped=false;start=stage.classList.contains('zoom')?null:[e.clientX,e.clientY]};
stage.onpointerup=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){swiped=true;move(dx<0?1:-1)}
  start=null;
};
slide.onclick=()=>{if(swiped)return;previousSlide?.remove();if(stage.classList.toggle('zoom')){stage.scrollLeft=stage.clientWidth/2;stage.scrollTop=stage.clientHeight/2}};
// Both a local cache and a shared album contain only authenticated ciphertext.
const info=by('info');
async function seal(){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const raw=new TextEncoder().encode(JSON.stringify(album));
  const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,raw);
  return new Blob([iv,bytes],{type:'application/octet-stream'});
}
async function unseal(blob){
  if(blob.size<29||blob.size>100*1024*1024)throw Error('Размер файла не поддерживается');
  const bytes=new Uint8Array(await blob.arrayBuffer());
  const obj=decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.subarray(12)));
  if(![obj.photos,obj.messages].every(a=>Array.isArray(a)&&a.every(s=>/^data:image\/(png|jpe?g|webp|heic|heif|avif|gif);base64,/i.test(s)))||

      !Number.isSafeInteger(obj.cover)||obj.cover<0||obj.cover>=Math.max(1,obj.photos.length))throw Error('Неверный формат');
  return {photos:obj.photos,messages:obj.messages,cover:obj.cover,updated:obj.updated||0};
}

let channel,ready=false,processing=false;
const library=new Map(),syncText=by('syncText');
function renderAlbum(change){
  const was=album[kind][pos], current=album.photos[album.cover];
  for(const entry of change.additions)library.set(entry.id,entry);
  const next={photos:[],messages:[],cover:0};
  for(const id of change.order){
    const v=library.get(id);if(!v)continue;
    if(id===change.cover&&v.kind==='photos')next.cover=next.photos.length;
    next[v.kind].push(v.src);
  }
  const changed=album[kind].length!==next[kind].length||album[kind].some((x,i)=>x!==next[kind][i]);
  album=next;
  if(current!==album.photos[album.cover])portrait();
  refresh();
  if(!panel.open)return;
  if(!by('blank').hidden&&album[kind].length)show(kind);
  else if(!by('gallery').hidden){
    if(changed){
      pos=Math.max(0,album[kind].indexOf(was));buildStrip();picture();
    }else by('makeCover').textContent=album.cover===pos?'На обложке ♡':'Сделать обложкой';
  }
}
function setStatus(state,extra=''){
  const notes={saving:'Шифрую снимки…',upload:'Загружаю в общий альбом',download:'Получаю снимки',synced:'Альбом синхронизирован',offline:'Нет связи с альбомом. Повторю автоматически.',uncached:'Не удалось сохранить снимки. Оставь страницу открытой и проверь связь.',failed:'Сохранить не удалось. Выбери JPEG, PNG или WebP до 12 МБ.'};
  syncText.textContent=[notes[state],extra].filter(Boolean).join(' ');
  syncText.dataset.status=state;
  by('retry').hidden=!['offline','uncached'].includes(state);
}
function restore(){
  refresh();
  try{
    channel=new Worker('album.js?v=4');
    channel.onmessage=({data:m})=>{
      if(m.state==='merge')return renderAlbum(m);
      if(m.state==='ready'){ready=true;refresh();return}
      if(m.state==='added'){
        processing=false;refresh();info.textContent='';
        if(panel.open&&!by('editor').hidden&&m.page)show(m.page);
        return;
      }
      if(m.state==='failed'){processing=false;refresh()}
      setStatus(m.state,m.extra);
    };
    channel.onerror=()=>{setStatus('uncached');processing=false;refresh()};
    channel.postMessage({action:'start',key,scope:box.salt,passkey:access,localID:identity});
    const ping=()=>{if(!document.hidden&&ready)channel.postMessage({action:'sync'})};
    window.addEventListener('online',ping);window.addEventListener('pageshow',ping);
    document.addEventListener('visibilitychange',ping);by('retry').onclick=ping;
    setInterval(ping,6000);
  }catch{setStatus('uncached')}
}
function refresh(){
  for(const id of ['pickPhotos','add','more','load'])by(id).disabled=!ready||processing;
  by('pickPhotos').textContent='Фотографии · '+album.photos.length+' / '+data.photos.length;
  by('save').disabled=!album.photos.length;
}
function readMedia(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onerror=()=>reject(Error('Не удалось прочитать файл'));
    reader.onload=()=>{
      let url=reader.result;
      const pic=new Image();pic.onerror=()=>reject(Error('Выбери изображения JPEG, WebP или PNG.'));
      pic.onload=()=>resolve(url);pic.src=url;
    };reader.readAsDataURL(file);
  });
}
function choose(type){
  if(processing||!ready)return;
  files.value='';files.multiple=type!=='load';
  files.accept=type==='load'?'.vika,application/octet-stream':'image/*';
  files.onchange=async()=>{
    const list=[...files.files];if(!list.length)return;
    processing=true;show('editor');info.textContent='Читаю файлы…';
    try{
      const entries=[];
      if(type==='load'){
        const source=await unseal(list[0]);
        for(const src of source.photos)entries.push({kind:'photos',src});
        if(!entries.length)throw Error('В копии нет фотографий');
      }else{
        if(list.some(f=>f.size>12000000))throw Error('Размер одного снимка до 12 МБ.');
        for(const f of list){
          const src=await readMedia(f);
          entries.push({kind:'photos',src});
          info.textContent='Подготовлено '+entries.length+' из '+list.length;
        }
      }
      channel.postMessage({action:'add',list:entries,page:entries[0]?.kind});
    }catch(err){
      processing=false;refresh();
      info.textContent=type==='load'?'Не удалось открыть этот альбом. Проверь файл и личную ссылку.':err.message;
    }
  };
  files.click();
}
by('more').onclick=()=>choose(kind);
by('add').onclick=()=>choose(kind);
by('pickPhotos').onclick=()=>choose('photos');
by('load').onclick=()=>choose('load');
by('save').onclick=async()=>{
  try{
    const blob=await seal(),url=URL.createObjectURL(blob);
    const link=document.createElement('a');link.href=url;link.download='album.vika';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    info.textContent='Резервная копия зашифрована.';
  }catch{info.textContent='Не удалось создать файл.'}
};
