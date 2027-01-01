'use strict';
const box={"salt":"J+HIx1tvSMgUsru2MGFUkw==","iv":"ebwgPCX3/QvYn0wg","data":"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"};

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const by=id=>document.getElementById(id);
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const gate=by('gate'), home=by('home'), card=by('card'), panel=by('panel'), leaf=by('leaf'), turn=by('turn'), paper=by('paper');
const hint=by('hint'), files=by('files'), stage=by('stage'), slide=by('slide');
const sky=$('canvas'), ctx=sky.getContext('2d');
function stars(){
  const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,3);
  sky.width=w*r;sky.height=h*r;ctx.scale(r,r);
  for(let i=0;i<Math.min(2600,w*h/1130);i++){
    const x=Math.random()*w,y=Math.random()*h;
    ctx.fillStyle='rgba(255,221,231,'+(.12+.7*Math.random())+')';
    ctx.beginPath();ctx.arc(x,y,.19+Math.random()*.72,0,Math.PI*2);ctx.fill();
    if(i%27===0){
      const size=2+Math.random()*4;
      ctx.save();ctx.translate(x,y);ctx.scale(size,size);
      ctx.beginPath();ctx.moveTo(0,-1);ctx.quadraticCurveTo(0,0,.8,0);
      ctx.quadraticCurveTo(0,0,0,1);ctx.quadraticCurveTo(0,0,-.8,0);
      ctx.quadraticCurveTo(0,0,0,-1);ctx.fill();ctx.restore();
    }
  }
}
stars();
let resizing;
window.addEventListener('resize',()=>{clearTimeout(resizing);resizing=setTimeout(stars,180)});
for(let i=0;i<(innerWidth>700?44:23);i++){
  const rand=Math.random,t=16+rand()*19,z=9+rand()*16;
  const heart=document.createElementNS('http://www.w3.org/2000/svg','svg');
  heart.innerHTML='<use href="#love"/>';
  heart.style.cssText='left:'+rand()*98+'%;width:'+z+'px;height:'+z+'px;--a:'+(.16+rand()*.32)+';--d:-'+t*rand()+'s;--t:'+t+'s;--x:'+(rand()*66-33)+'px;--y:'+rand()*100+'%';
  by('float').append(heart);
}

const un64=str=>Uint8Array.from(atob(str),ch=>ch.charCodeAt(0));
const secret=location.hash.slice(1);
const valid=/^[a-zA-Z0-9_-]{43}$/.test(secret);
let pin='', busy=false, data, key;
if(!valid) hint.textContent='Открой личную ссылку целиком';
if(!window.crypto?.subtle) hint.textContent='Открой страницу в браузере по HTTPS';
const decode=bytes=>JSON.parse(new TextDecoder().decode(bytes));
async function authenticate(code){
  const cryptoAPI=window.crypto.subtle;
  const base=await cryptoAPI.importKey('raw',new TextEncoder().encode(secret+'.'+code),'PBKDF2',false,['deriveKey']);
  const derived=await cryptoAPI.deriveKey({name:'PBKDF2',salt:un64(box.salt),iterations:600000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt','encrypt']);
  const message=await cryptoAPI.decrypt({name:'AES-GCM',iv:un64(box.iv)},derived,un64(box.data));
  return [derived,decode(message)];
}
function dots(){all('#dots i').forEach((el,i)=>el.classList.toggle('on',i<pin.length))}
function paragraphs(el,txt){
  el.replaceChildren();
  txt.split(/\n+/).forEach((line,i)=>{
    const p=document.createElement('p');p.textContent=line;p.style.animationDelay=i*.075+'s';el.append(p);
  });
}
async function digit(n){
  if(gate.hidden||busy||!valid||!window.crypto?.subtle)return;
  pin=n==='Backspace'?pin.slice(0,-1):pin+n;
  hint.textContent='Введи пароль';dots();
  if(pin.length!==3)return;
  busy=true;hint.textContent='Открываю…';
  try{[key,data]=await authenticate(pin)}
  catch{
    hint.textContent='Пароль или ссылка не подходят';
    if(!motion.matches)by('dots').animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:130,iterations:2});
  }finally{pin='';busy=false;dots()}
  if(!data)return;
  by('name').textContent=data.name;
  $('footer span').textContent=data.sign;
  $('blockquote').textContent=data.quote;
  paragraphs(paper,data.greeting);paragraphs(by('letter'),data.letter);
  by('letter').insertAdjacentHTML('beforeend',icon('love'));
  gate.hidden=true;showCard();restore();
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
let frame;
function fold(p){
  progress=p;
  leaf.style.setProperty('--p',p);
}
function glide(to){
  cancelAnimationFrame(frame);
  if(motion.matches)return fold(to);
  const from=progress,start=performance.now();
  function animate(now){
    const t=Math.max(0,Math.min(1,(now-start)/430));
    fold(from+(to-from)*(1-(1-t)**3));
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
by('again').onclick=showCard;
function openCard(){
  if(opened)return;
  opened=true;drag=null;card.classList.add('open');leaf.style.transition='';
  glide(1);leaf.setAttribute('aria-expanded','true');
  leaf.inert=true;turn.disabled=true;
  settling=setTimeout(()=>{
    paper.inert=false;paper.removeAttribute('aria-hidden');paper.focus({preventScroll:true});
    turn.textContent='Дальше  ♡';turn.disabled=false;turn.classList.add('ready');
  },motion.matches?0:1080);
}
turn.onclick=()=>{if(!opened)return openCard();card.hidden=true;home.hidden=false;window.scrollTo(0,0)};
leaf.onpointerdown=e=>{
  if(opened||e.button!==0||drag)return;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};cancelAnimationFrame(frame);progress=0;
  leaf.setPointerCapture(e.pointerId);leaf.style.transition='none';
};
leaf.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return;
  progress=Math.max(0,Math.min(1,Math.max(drag.x-e.clientX,drag.y-e.clientY)/(by('book').clientWidth*.84)));
  if(!motion.matches)fold(progress);
};
function finish(e){
  if(drag?.id!==e.pointerId)return;
  const tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9;
  drag=null;leaf.style.transition='';
  if(e.type==='pointerup'&&(tap||progress>.22))openCard();
  else glide(0);
}
leaf.onpointerup=leaf.onpointercancel=finish;
leaf.onclick=e=>{if(e.detail===0)openCard()};
by('book').addEventListener('wheel',e=>{if(!opened&&Math.max(e.deltaY,e.deltaX)>5)openCard()},{passive:true});
let album={photos:[],messages:[],cover:0}, kind='photos',pos=0;
const menus={photos:'Фотографии',messages:'Твои слова',letter:'Для тебя',editor:'Альбом'};
function show(name){
  let section=name;
  if(name==='photos'||name==='messages'){
    kind=name;pos=name==='photos'?album.cover:0;
    section=album[kind].length?'gallery':'blank';
    by('add').textContent=name==='photos'?'Выбрать фотографии':'Выбрать скриншоты';
    if(section==='gallery'){buildStrip();picture()}
    else $('#blank p').textContent=name==='photos'?'Фотографии пока не добавлены':'Скриншоты пока не добавлены';
  }
  if(name==='editor')refresh();
  by('heading').textContent=menus[name];
  all('#body > section').forEach(el=>el.hidden=el.id!==section);
  if(!panel.open)panel.showModal();
  by('body').scrollTop=0;
}
all('nav button').forEach(el=>el.onclick=()=>show(el.dataset.open));
by('settings').onclick=()=>show('editor');by('cover').onclick=()=>show('photos');
by('dismiss').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}};
function portrait(){
  const src=album.photos[album.cover];
  $('#cover img').src=src||'heart.png';by('cover').classList.toggle('hasPhoto',!!src);
}
function buildStrip(){
  by('more').textContent=kind==='photos'?'Добавить фото':'Добавить скриншоты';
  by('strip').replaceChildren(...album[kind].map((src,i)=>{
    const button=document.createElement('button'),img=new Image();
    button.setAttribute('aria-label',menus[kind]+' '+(i+1));img.alt='';img.src=src;img.loading='lazy';
    button.append(img);button.onclick=()=>{pos=i;picture()};return button;
  }));
}
function picture(){
  all('#strip button').forEach((el,i)=>{
    el.setAttribute('aria-current',String(i===pos));
    if(i===pos)requestAnimationFrame(()=>{if(el.isConnected)by('strip').scrollTo({left:el.offsetLeft-by('strip').offsetLeft-by('strip').clientWidth/2+el.clientWidth/2,behavior:motion.matches?'instant':'smooth'})});
  });
  stage.classList.remove('zoom');const pics=album[kind];
  slide.src=pics[pos];slide.alt=menus[kind]+' · '+(pos+1);
  by('count').textContent=(pos+1)+' / '+pics.length;
  by('makeCover').hidden=kind!=='photos';by('makeCover').textContent=album.cover===pos?'На обложке ♡':'Сделать обложкой';
  by('prev').disabled=by('forward').disabled=pics.length<2;
  if(!motion.matches)slide.animate([{opacity:.4},{opacity:1}],{duration:250});
}
function move(dir){const n=album[kind].length;if(n){pos=(pos+n+dir)%n;picture()}}
by('prev').onclick=()=>move(-1);by('forward').onclick=()=>move(1);
by('makeCover').onclick=()=>{album.cover=pos;portrait();picture();storeAlbum()};
let start,swiped=false;
stage.onpointerdown=e=>{swiped=false;start=stage.classList.contains('zoom')?null:[e.clientX,e.clientY]};
stage.onpointerup=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){swiped=true;move(dx<0?1:-1)}
  start=null;
};
slide.onclick=()=>{if(swiped)return;if(stage.classList.toggle('zoom')){stage.scrollLeft=stage.clientWidth/2;stage.scrollTop=stage.clientHeight/2}};
// Both a local cache and a shared album contain only authenticated ciphertext.
const info=by('info');
function cache(mode,blob){
  return new Promise((ok,fail)=>{
    const req=indexedDB.open('postcard',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('albums');
    req.onerror=()=>fail(req.error);
    req.onsuccess=()=>{
      const db=req.result,tx=db.transaction('albums',mode),os=tx.objectStore('albums');
      const op=blob?os.put(blob,box.salt):os.get(box.salt);
      tx.oncomplete=()=>{db.close();ok(op.result)};
      tx.onabort=()=>{db.close();fail(tx.error)};
    };
  });
}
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
let edited=false;
async function restore(){
  let local,remote;
  const shared=fetch('album.vika',{cache:'no-store'}).then(r=>r.ok?r.blob():null).then(b=>b?unseal(b):null).catch(()=>null);
  try{const b=await cache('readonly');if(b)local=await unseal(b)}catch{}
  if(local&&!edited){album=local;portrait();}
  remote=await shared;
  if(!edited&&remote&&(!local||remote.updated>local.updated)){
    album=remote;portrait();if(panel.open&&(!by('gallery').hidden||!by('blank').hidden))show(kind);
  }
}
async function storeAlbum(){
  edited=true;album.updated=Date.now();
  try{await cache('readwrite',await seal());info.textContent='Сохранено в этом браузере.'}
  catch{info.textContent='Не удалось сохранить в браузере. Скачай album.vika.'}
}
function refresh(){
  by('pickPhotos').textContent='Фотографии · '+album.photos.length+' / '+data.photos.length;
  by('pickMessages').textContent='Твои слова · '+album.messages.length+' / '+data.words.length;
  by('save').disabled=!album.photos.length&&!album.messages.length;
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
function matchFile(file,group){
  const seq=file.name.match(/(?:IMG[_ -]?)?(\d{4})(?!\d)/i)?.[1];
  return group.findIndex(([name,size])=>size===file.size||seq===name.match(/\d{4}/)?.[0]);
}
function splitMedia(list){
  const photos=[],messages=[];
  for(const file of list){
    const j=matchFile(file,data.words),i=matchFile(file,data.photos);
    if(j>=0)messages.push([j,file]);else if(i>=0)photos.push([i,file]);
    else throw Error('Имя снимка изменилось. Выбери фото и скриншоты отдельно.');
  }
  const sorted=a=>a.sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  return {photos:sorted(photos),messages:sorted(messages)};
}
function choose(type,append=false){
  files.value='';files.multiple=['photos','messages','all'].includes(type);
  files.accept=type==='load'?'.vika,application/octet-stream':'image/*';
  files.onchange=async()=>{
    const list=[...files.files];if(!list.length)return;
    show('editor');info.textContent='Читаю файлы…';
    try{
      if(type==='load')album=await unseal(list[0]);
      else{
        const next={...album};
        if(list.reduce((s,f)=>s+f.size,0)>65*1024*1024)throw Error('Выбери файлы общим размером до 65 МБ.');
        {
          const groups=type==='all'?splitMedia(list):{[type]:list};
          for(const [section,group] of Object.entries(groups)){
            if(!group.length)continue;
            next[section]=append?[...album[section]]:[];
            for(const f of group)next[section].push(await readMedia(f));
            if(!append&&section==='photos')next.cover=0;
          }
        }
        if(JSON.stringify(next).length>90*1024*1024)throw Error('Слишком большой альбом. Выбери файлы меньшего размера.');
        album=next;
      }
      portrait();refresh();await storeAlbum();
      if(type==='all'&&album.photos.length)show('photos');
      if(type==='photos'||type==='messages')show(type);
    }catch(err){info.textContent=type==='load'?'Не удалось открыть этот альбом. Проверь файл и личную ссылку.':err.message}
  };
  files.click();
}
by('more').onclick=()=>choose(kind,true);
by('add').onclick=()=>choose(kind);
by('pickAll').onclick=()=>choose('all');
by('pickPhotos').onclick=()=>choose('photos');
by('pickMessages').onclick=()=>choose('messages');
by('load').onclick=()=>choose('load');
by('save').onclick=async()=>{
  try{
    const blob=await seal(),url=URL.createObjectURL(blob);
    const link=document.createElement('a');link.href=url;link.download='album.vika';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    info.textContent='Для другого устройства нужен этот файл и та же личная ссылка.';
  }catch{info.textContent='Не удалось создать файл.'}
};
