'use strict';
const box={"salt":"J+HIx1tvSMgUsru2MGFUkw==","iv":"1CHGJdW4Fs67A3f5","data":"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"};

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const by=id=>document.getElementById(id);
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const gate=by('gate'), home=by('home'), card=by('card'), panel=by('panel'), leaf=by('leaf'), turn=by('turn'), paper=by('paper');
const hint=by('hint'), audio=by('audio'), files=by('files'), stage=by('stage'), slide=by('slide');
const sky=$('canvas'), ctx=sky.getContext('2d');
function stars(){
  const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio||1,3);
  sky.width=w*r;sky.height=h*r;ctx.scale(r,r);
  for(let i=0;i<Math.min(2600,w*h/1130);i++){
    const x=Math.random()*w,y=Math.random()*h;
    ctx.fillStyle='rgba(236,212,255,'+(.12+.7*Math.random())+')';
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
  gate.hidden=true;showCard();initPlayer();restore();
}
all('#pad button').forEach(btn=>btn.onclick=()=>digit(btn.textContent.trim()||'Backspace'));
document.addEventListener('keydown',e=>{
  if(!gate.hidden&&/^(\d|Backspace)$/.test(e.key)){e.preventDefault();digit(e.key)}
  else if(!card.hidden&&['ArrowLeft','ArrowDown','ArrowRight'].includes(e.key)){e.preventDefault();turn.click()}
  else if(panel.open&&!by('gallery').hidden){
    if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1);
  }
});
by('relock').onclick=()=>location.reload();
let opened=false,drag,progress=0,settling;
function showCard(){
  clearTimeout(settling);home.hidden=true;card.hidden=false;opened=false;
  card.classList.remove('open');paper.inert=true;paper.scrollTop=0;paper.setAttribute('aria-hidden','true');
  leaf.style.transition='none';leaf.style.transform='rotateY(0deg)';leaf.inert=false;
  leaf.setAttribute('aria-expanded','false');turn.classList.remove('ready');
  turn.textContent='Листай влево или нажми на сердце';turn.disabled=false;
  void leaf.offsetWidth;leaf.style.transition='';leaf.focus({preventScroll:true});
}
by('again').onclick=showCard;
function openCard(){
  if(opened)return;
  opened=true;drag=null;card.classList.add('open');leaf.style.transition='';
  leaf.style.transform='rotateY(-168deg)';leaf.setAttribute('aria-expanded','true');
  leaf.inert=true;turn.disabled=true;
  settling=setTimeout(()=>{
    paper.inert=false;paper.removeAttribute('aria-hidden');paper.focus({preventScroll:true});
    turn.textContent='Дальше  ♡';turn.disabled=false;turn.classList.add('ready');
  },motion.matches?0:700);
}
turn.onclick=()=>{if(!opened)return openCard();card.hidden=true;home.hidden=false;window.scrollTo(0,0)};
leaf.onpointerdown=e=>{
  if(opened||e.button!==0||drag)return;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};progress=0;
  leaf.setPointerCapture(e.pointerId);leaf.style.transition='none';
};
leaf.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return;
  progress=Math.max(0,Math.min(1,Math.max(drag.x-e.clientX,drag.y-e.clientY)/(by('book').clientWidth*.84)));
  if(!motion.matches)leaf.style.transform='rotateY('+(-164*progress)+'deg)';
};
function finish(e){
  if(drag?.id!==e.pointerId)return;
  const tap=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9;
  drag=null;leaf.style.transition='';
  if(e.type==='pointerup'&&(tap||progress>.22))openCard();
  else leaf.style.transform='rotateY(0deg)';
}
leaf.onpointerup=leaf.onpointercancel=finish;
leaf.onclick=e=>{if(e.detail===0)openCard()};
by('book').addEventListener('wheel',e=>{if(!opened&&Math.max(e.deltaY,e.deltaX)>5)openCard()},{passive:true});
let album={photos:[],messages:[],music:[null,null,null,null],cover:0}, kind='photos',pos=0;
const menus={photos:'Фотографии',messages:'Твои слова',music:'Музыка',letter:'Для тебя',editor:'Альбом'};
function show(name){
  let section=name;
  if(name==='photos'||name==='messages'){
    kind=name;pos=name==='photos'?album.cover:0;
    section=album[kind].length?'gallery':'blank';
    if(section==='gallery')picture();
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
function picture(){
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
let current=0;
function trackInfo(i,has){
  const btn=document.createElement('button'),txt=document.createElement('span'),who=document.createElement('small');
  btn.innerHTML=icon(has?'play':'notes');txt.textContent=data.tracks[i][0];who.textContent=data.tracks[i][1];
  txt.append(who);btn.append(txt);
  btn.onclick=()=>{if(current!==i)selectSong(i);if(album.music[i])togglePlay()};
  return btn;
}
function initPlayer(){
  by('tracks').replaceChildren(...data.tracks.map((_,i)=>trackInfo(i,!!album.music[i])));
  selectSong(Math.max(0,album.music.findIndex(Boolean)));
}
function selectSong(i){
  audio.pause();current=i;let clip=album.music[i];
  if(clip)audio.src=clip;else audio.removeAttribute('src');
  audio.load();by('seek').value=0;
  by('now').textContent=data.tracks[i][0];by('artist').textContent=data.tracks[i][1];
  by('toggle').disabled=by('seek').disabled=!clip;
  by('playerNote').textContent=clip?'':'Отрывок пока не добавлен';
  by('duration').textContent=by('elapsed').textContent='0:00';
  all('#tracks button').forEach((el,j)=>el.setAttribute('aria-current',String(i===j)));
  playback();
}
function playback(){
  const playing=!audio.paused;
  by('music').classList.toggle('playing',playing);
  by('toggle').innerHTML=icon(playing?'pause':'play');
  by('toggle').setAttribute('aria-label',playing?'Пауза':'Играть');
  const nav=$('[data-open="music"]');nav.innerHTML=icon(playing?'pause':'notes')+(playing?'Пауза':'Музыка');
  nav.onclick=()=>playing?audio.pause():show('music');
}
function togglePlay(){
  if(!album.music[current])return;
  if(audio.paused)audio.play().catch(()=>{by('playerNote').textContent='Не удалось воспроизвести. Выбери MP3, WAV или M4A.'});
  else audio.pause();
}
function skip(d){
  const keep=!audio.paused||audio.ended,any=album.music.some(Boolean);
  let i=current;do{i=(i+4+d)%4}while(any&&!album.music[i]);
  selectSong(i);if(keep&&any)togglePlay();
}
by('toggle').onclick=togglePlay;
by('previous').onclick=()=>skip(-1);by('nextSong').onclick=()=>skip(1);
audio.onplay=audio.onpause=playback;
audio.onended=()=>{if(album.music.filter(Boolean).length>1)skip(1)};
const time=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
audio.ontimeupdate=audio.onloadedmetadata=()=>{
  if(Number.isFinite(audio.duration)&&audio.duration>0){
    by('elapsed').textContent=time(audio.currentTime);
    by('duration').textContent=time(audio.duration);
    by('seek').value=audio.currentTime/audio.duration*1000;
  }
};
by('seek').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*e.target.value/1000};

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
      !Array.isArray(obj.music)||obj.music.length!==4||!obj.music.every(s=>s===null||/^data:audio\/[a-z0-9.+-]+;base64,/i.test(s))||
      !Number.isSafeInteger(obj.cover)||obj.cover<0||obj.cover>=Math.max(1,obj.photos.length))throw Error('Неверный формат');
  return obj;
}
let edited=false;
async function restore(){
  let local,remote;
  const shared=fetch('album.vika',{cache:'no-store'}).then(r=>r.ok?r.blob():null).then(b=>b?unseal(b):null).catch(()=>null);
  try{const b=await cache('readonly');if(b)local=await unseal(b)}catch{}
  if(local&&!edited){album=local;portrait();initPlayer()}
  remote=await shared;
  if(!edited&&remote&&(!local||remote.updated>local.updated)){
    album=remote;portrait();initPlayer();if(panel.open)show('editor');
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
  by('songPick').replaceChildren(...data.tracks.map(([name],i)=>{
    const btn=document.createElement('button');btn.className='pick';btn.textContent=(album.music[i]?'✓ ':'＋ ')+name;
    btn.onclick=()=>choose('music',i);return btn;
  }));
  by('save').disabled=!album.photos.length&&!album.messages.length&&!album.music.some(Boolean);
}
function readMedia(file,type){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onerror=()=>reject(Error('Не удалось прочитать файл'));
    reader.onload=()=>{
      let url=reader.result;
      if(type==='music'){
        if(!/^data:audio\//i.test(url))url=url.replace(/^data:[^;]*;/,'data:audio/mp4;');
        return resolve(url);
      }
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
function choose(type,index){
  files.value='';files.multiple=['photos','messages','all'].includes(type);
  files.accept=type==='load'?'.vika,application/octet-stream':type==='music'?'audio/*,.m4a,.mp3,.wav':'image/*';
  files.onchange=async()=>{
    const list=[...files.files];if(!list.length)return;
    show('editor');info.textContent='Читаю файлы…';
    try{
      if(type==='load')album=await unseal(list[0]);
      else{
        const next={...album,music:album.music.slice()};
        if(list.reduce((s,f)=>s+f.size,0)>65*1024*1024)throw Error('Выбери файлы общим размером до 65 МБ.');
        if(type==='music')next.music[index]=await readMedia(list[0],type);
        else{
          const groups=type==='all'?splitMedia(list):{[type]:list};
          for(const [section,group] of Object.entries(groups)){
            if(!group.length)continue;
            next[section]=[];
            for(const f of group)next[section].push(await readMedia(f,type));
            if(section==='photos')next.cover=0;
          }
        }
        if(JSON.stringify(next).length>90*1024*1024)throw Error('Слишком большой альбом. Выбери файлы меньшего размера.');
        album=next;
      }
      portrait();initPlayer();refresh();await storeAlbum();
      if(type==='music'){selectSong(index);show('music')}
      if(type==='photos'||type==='messages')show(type);
    }catch(err){info.textContent=type==='load'?'Не удалось открыть этот альбом. Проверь файл и личную ссылку.':err.message}
  };
  files.click();
}
by('addSong').onclick=()=>choose('music',current);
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
