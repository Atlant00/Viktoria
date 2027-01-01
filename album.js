'use strict';
// A single private album. The network receives encrypted objects and opaque IDs.
const endpoint='https://oxincivuxcponxqissca.supabase.co/rest/v1/rpc/vkt_sync_v1';
const publicKey='sb_publishable_PjA_QsX7_b1NrXcQlOgjmw_brR5m_ZL';
let scope,key,passkey,mac,cover='',coverRev='',pendingCover=false;
let mergeNeeded=false,syncing=false,again=false,restored=false,dirty=false,localOK=true,saving;
const items=new Map(),encoder=new TextEncoder(),decoder=new TextDecoder();
const hex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
const status=(state,extra='')=>postMessage({state,extra});
function cache(mode,blob){
  return new Promise((ok,fail)=>{
    const req=indexedDB.open('postcard',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('albums');
    req.onerror=()=>fail(req.error);
    req.onsuccess=()=>{
      const db=req.result,tx=db.transaction('albums',mode),os=tx.objectStore('albums');
      const op=blob?os.put(blob,scope):os.get(scope);
      tx.oncomplete=()=>{db.close();ok(op.result)};
      tx.onabort=()=>{db.close();fail(tx.error)};
    };
  });
}

function pack64(buf){
  const u=new Uint8Array(buf);
  if(u.toBase64)return u.toBase64();
  let s='';for(let i=0;i<u.length;i+=16384)s+=String.fromCharCode(...u.subarray(i,i+16384));
  return btoa(s);
}
function unpack64(str){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(str);
  const bin=atob(str),u=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return u;
}
async function encode(value,id){
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const result=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:encoder.encode(id)},key,encoder.encode(JSON.stringify(value)));
  const bytes=new Uint8Array(12+result.byteLength);
  bytes.set(iv);bytes.set(new Uint8Array(result),12);return bytes;
}
async function decode(bytes,id){
  const decoded=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.subarray(0,12),additionalData:encoder.encode(id)},key,bytes.subarray(12));
  return JSON.parse(decoder.decode(decoded));
}
function valid(value){
  return /^(photos|messages)$/.test(value.kind)&&typeof value.src==='string'&&/^data:image\/(png|jpe?g|webp|heic|heif|avif|gif);base64,/i.test(value.src);
}
async function itemID(value){
  return hex(await crypto.subtle.sign('HMAC',mac,encoder.encode(value.kind+'|'+value.src)));
}
function report(additions){
  postMessage({state:'merge',additions,order:Array.from(items.keys()),cover});
}
async function persist(){
  dirty=true;
  if(saving)return saving;
  saving=(async()=>{
    while(dirty){
      dirty=false;
      try{
        const list=Array.from(items,([id,v])=>({id,...v}));
        const bytes=await encode({list,cover,coverRev,pendingCover},'cache-v2');
        await cache('readwrite',new Blob([bytes]));localOK=true;
      }catch{localOK=false}
    }
  })();
  try{await saving}finally{saving=null}
}
async function rpc(op,photo_id=null,body64=null){
  const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),45000);
  try{
    const res=await fetch(endpoint,{method:'POST',headers:{apikey:publicKey,'Content-Type':'application/json'},
      credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal,
      body:JSON.stringify({passkey,op,photo_id,body64})});
    if(!res.ok)throw Error('Network '+res.status);
    return await res.json();
  }finally{clearTimeout(timeout)}
}
async function sync(){
  if(!restored)return;
  if(syncing){again=true;return}
  syncing=true;
  try{
    const rows=await rpc('index');
    if(!Array.isArray(rows))throw Error('Index');
    const remote=new Map(rows),adds=[];
    const queue=rows.filter(([id])=>id!=='cover'&&!items.has(id));
    const uploads=[...items].filter(([id])=>!remote.has(id));
    const total=queue.length+uploads.length;
    let done=0;
    for(const [id,v] of uploads){
      status('upload',++done+' / '+total);
      const rev=await rpc('put',id,pack64(await encode(v,id)));
      if(!rev)throw Error('Write');
      remote.set(id,rev);
    }
    let coverChanged=false;
    if(pendingCover&&remote.has(cover)){
      const target=cover;
      coverRev=await rpc('put','cover',pack64(await encode(target,'cover')));
      if(cover===target&&coverRev)pendingCover=false;
      coverChanged=true;
    }else if(!pendingCover&&remote.has('cover')&&coverRev!==remote.get('cover')){
      const [sealed,rev]=await rpc('get','cover');
      const target=await decode(unpack64(sealed),'cover');
      if(!pendingCover&&remote.has(target)){cover=target;coverRev=rev;coverChanged=true;mergeNeeded=true}
    }
    for(const [id] of queue){
      status('download',++done+' / '+total);
      const [sealed]=await rpc('get',id);
      const v=await decode(unpack64(sealed),id);
      if(!valid(v)||await itemID(v)!==id)throw Error('Invalid item');
      if(!items.has(id)){
        items.set(id,v);mergeNeeded=true;adds.push({...v,id});
        if(adds.length===1||adds.length%4===0)report(adds.splice(0));
      }
    }
    // Keep the same order across devices, including concurrent additions.
    const before=[...items.keys()].join(',');
    for(const id of remote.keys())if(items.has(id)){const v=items.get(id);items.delete(id);items.set(id,v)}
    if(adds.length||coverChanged||before!==[...items.keys()].join(',')||queue.length||uploads.length){
      report(adds);mergeNeeded=false;await persist();
    }
    status('synced');
  }catch{
    if(mergeNeeded){report([...items].map(([id,v])=>({id,...v})));mergeNeeded=false;await persist()}
    status(localOK?'offline':'uncached');
  }finally{
    syncing=false;
    if(again){again=false;setTimeout(sync,100)}
  }
}
async function add(list,preferred=-1){
  const added=[];
  for(const [idx,v] of list.entries()){
    if(!valid(v)||v.src.length>16500000)throw Error('Unsupported file');
    const id=await itemID(v);
    if(!items.has(id)){items.set(id,v);added.push({id,...v})}
    if(preferred===idx&&v.kind==='photos')cover=id;
  }
  report(added);
  await persist();
}
async function init(m){
  key=m.key;scope=m.scope;passkey=m.passkey;
  mac=await crypto.subtle.importKey('raw',encoder.encode(m.localID),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  try{
    const blob=await cache('readonly');
    if(blob){
      const bytes=new Uint8Array(await blob.arrayBuffer());
      let old;
      try{old=await decode(bytes,'cache-v2')}catch{old=await decode(bytes,'')}
      if(old.list){
        for(const {id,kind,src} of old.list)items.set(id,{kind,src});
        cover=old.cover;coverRev=old.coverRev;pendingCover=old.pendingCover;
        report(old.list);
      }else{
        await add(['photos','messages'].flatMap(kind=>old[kind].map(src=>({kind,src}))),old.cover);
        if(cover&&old.cover!==0)pendingCover=true;
      }
    }
  }catch{localOK=false}
  restored=true;status('ready');sync();
}
let chain=Promise.resolve();
self.onmessage=({data:m})=>{
  chain=chain.then(async()=>{
    if(m.action==='start')return init(m);
    if(m.action==='add'){
      status('saving');await add(m.list);postMessage({state:'added',page:m.page});
    }
    if(m.action==='cover'&&items.has(m.id)){
      cover=m.id;pendingCover=true;report([]);await persist();
    }
    sync();
  }).catch(()=>status('failed'));
};
