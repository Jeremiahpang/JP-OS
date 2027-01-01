const desktop=document.getElementById('desktop');
const windows=[...document.querySelectorAll('.window')];let z=10;
// Real constellation charts for the Galaxy desktop. A chart is picked at random
// whenever Galaxy is selected; star positions and connecting lines are schematic.
const constellations = [
  {name:'ORION', stars:[[18,25],[31,39],[46,53],[60,38],[76,23],[48,70],[45,84],[52,94],[67,74]], edges:[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[5,8],[3,8]]},
  {name:'URSA MAJOR', stars:[[12,27],[29,19],[47,25],[60,42],[78,55],[88,73],[64,78]], edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]},
  {name:'CASSIOPEIA', stars:[[15,62],[31,32],[49,59],[68,25],[87,54]], edges:[[0,1],[1,2],[2,3],[3,4]]},
  {name:'CYGNUS', stars:[[15,50],[34,50],[51,50],[70,50],[90,50],[51,14],[51,83]], edges:[[0,1],[1,2],[2,3],[3,4],[5,2],[2,6]]},
  {name:'LEO', stars:[[15,37],[30,20],[45,31],[60,47],[77,40],[88,65],[60,75],[38,66]], edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,3]]},
  {name:'SCORPIUS', stars:[[13,19],[28,34],[42,47],[58,52],[72,66],[83,83],[69,92],[51,87]], edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]}
];
function renderConstellation(){
  const host=document.getElementById('constellationArt'); if(!host)return;
  const c=constellations[Math.floor(Math.random()*constellations.length)];
  const lines=c.edges.map(([a,b])=>`<line x1="${c.stars[a][0]}" y1="${c.stars[a][1]}" x2="${c.stars[b][0]}" y2="${c.stars[b][1]}"/>`).join('');
  const stars=c.stars.map(([x,y],i)=>`<circle class="star star-${i%3}" cx="${x}" cy="${y}" r="${i%3===0?1.35:0.9}"/>`).join('');
  const dust=Array.from({length:34},(_,i)=>{const x=(i*37+13)%100,y=(i*61+7)%100;return `<circle class="dust" cx="${x}" cy="${y}" r="${i%4===0?.55:.28}"/>`}).join('');
  host.innerHTML=`<svg viewBox="0 0 100 100" role="img" aria-label="${c.name} constellation">${dust}<g class="constellation-lines">${lines}</g><g>${stars}</g></svg><span class="constellation-name">${c.name} · CONSTELLATION</span>`;
}


function front(w){z++;w.style.zIndex=z}
const jpBlessings=[
  'May today bring you something worth smiling about.',
  "Whatever you're going through, I hope you remember that you are doing better than you think.",
  "Take your time. Good things don't always happen in a hurry.",
  'I hope a small, unexpected moment makes your day a little brighter.',
  'Keep being yourself. The world needs more of your kind of light.',
  'May you find the courage to try, and the patience to grow.',
  'Even on quiet days, I hope you find a reason to feel grateful.',
  "You don't have to have everything figured out. One step at a time is enough.",
  'I hope the people you meet today are kind, and the moments you keep are lovely.',
  'Rest when you need to. You deserve gentleness, too.',
  'May your plans go well, your worries feel lighter, and your coffee taste just right.',
  'A little reminder from me: you matter, and your presence makes a difference.',
  'I hope something beautiful finds its way into your ordinary day.',
  "Be proud of how far you've come, even if you're not where you want to be yet.",
  'May you have more laughter than worries and more good surprises than bad ones.',
  'Whatever your next chapter looks like, I hope it brings you closer to happiness.',
  "Don't forget to look after yourself while you're busy chasing your dreams.",
  'I hope today gives you a fresh start, a clear mind, and a peaceful heart.',
  'Thank you for visiting my little corner of the internet. I hope you feel welcome here.',
  'Sending you a little kindness from this side of the screen. Have a lovely day!',
  '愿你今天遇见的每一件小事，都能成为让你微笑的理由。',
  '不管最近过得怎么样，都希望你记得：你已经比自己想象中更加努力了。',
  '别着急，慢慢来。属于你的美好，不会因为晚一点到来就失去意义。',
  '愿生活偶尔给你一点意外的惊喜，让平凡的一天也闪闪发光。',
  '希望你一直保留自己的温柔和独特，因为这样的你已经很好。',
  '愿你有勇气开始，有耐心坚持，也有信心等待花开。',
  '即使今天只是平凡的一天，也希望你能找到值得感恩的小事。',
  '不需要一次过想清楚所有事情，先走好眼前的一步就很棒了。',
  '愿你遇见善良的人，也把今天值得珍藏的瞬间带回家。',
  '累了就好好休息吧，你不需要时时刻刻都表现得很坚强。',
  '愿你的计划顺利，烦恼少一点，快乐多一点，喝到的咖啡也刚刚好。',
  '想悄悄告诉你：你的存在是有意义的，也许你比自己知道的更能带给别人温暖。',
  '希望有一件美好的事情，在你没特别期待的时候悄悄发生。',
  '别忘了为走到今天的自己感到骄傲，即使还有很多目标没有完成。',
  '愿你今天的笑声比烦恼多，收到的好消息比意外多。',
  '无论下一段旅程会带你去哪里，都希望它让你离幸福更近一点。',
  '忙着追逐梦想的时候，也别忘了照顾好自己。',
  '愿今天的你拥有新的开始、清晰的思绪，以及平静柔软的心。',
  '谢谢你来到我的小小网络角落，希望这里能让你感到自在和欢迎。',
  '从屏幕的另一端送你一点善意，愿你今天平安、顺心，也有好心情。'
];
let lastBlessingIndex=-1;
function showRandomJPBlessing(){
  const target=document.getElementById('jpBlessing');if(!target)return;
  let index=Math.floor(Math.random()*jpBlessings.length);
  if(jpBlessings.length>1&&index===lastBlessingIndex)index=(index+1+Math.floor(Math.random()*(jpBlessings.length-1)))%jpBlessings.length;
  lastBlessingIndex=index;target.textContent=jpBlessings[index];
}
function openWindow(id){const w=document.getElementById(id);if(!w)return;if(id==='contactWin')showRandomJPBlessing();w.classList.remove('minimized');w.style.display='block';requestAnimationFrame(()=>{const r=w.getBoundingClientRect();const maxLeft=Math.max(8,window.innerWidth-Math.min(r.width,window.innerWidth-16)-8);const maxTop=Math.max(34,window.innerHeight-Math.min(r.height,window.innerHeight-64)-8);if(r.left<8||r.left>maxLeft){w.style.left=Math.min(maxLeft,Math.max(8,r.left))+'px';w.style.right='auto'}if(r.top<34||r.top>maxTop){w.style.top=Math.min(maxTop,Math.max(34,r.top))+'px';w.style.bottom='auto'}});front(w)}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openWindow(b.dataset.open)}));
windows.forEach(w=>{
 w.querySelector('.close')?.addEventListener('click',()=>w.style.display='none');
 w.querySelector('.min')?.addEventListener('click',()=>w.classList.add('minimized'));
 w.querySelector('.max')?.addEventListener('click',()=>w.classList.toggle('maximized'));
 w.addEventListener('pointerdown',()=>front(w));
 const bar=w.querySelector('.titlebar');let sx=0,sy=0,left=0,top=0;
 bar?.addEventListener('pointerdown',e=>{if(e.target.closest('button')||w.classList.contains('maximized'))return;sx=e.clientX;sy=e.clientY;const r=w.getBoundingClientRect();left=r.left;top=r.top;bar.setPointerCapture(e.pointerId)});
 bar?.addEventListener('pointermove',e=>{if(!bar.hasPointerCapture(e.pointerId))return;w.style.left=Math.max(0,left+e.clientX-sx)+'px';w.style.top=Math.max(30,top+e.clientY-sy)+'px';w.style.right='auto';w.style.bottom='auto'});
 bar?.addEventListener('pointerup',e=>{if(bar.hasPointerCapture(e.pointerId))bar.releasePointerCapture(e.pointerId)});
 const directions=['n','s','e','w','ne','nw','se','sw'];
 directions.forEach(direction=>{
  const grip=document.createElement('span');grip.className='resize-handle resize-'+direction;grip.dataset.direction=direction;grip.setAttribute('aria-label','Resize window');grip.title='Drag window edge to resize';w.appendChild(grip);
  let startX=0,startY=0,startLeft=0,startTop=0,startWidth=0,startHeight=0;
  grip.addEventListener('pointerdown',e=>{
   if(w.classList.contains('maximized'))return;
   e.preventDefault();e.stopPropagation();front(w);
   const r=w.getBoundingClientRect();startX=e.clientX;startY=e.clientY;startLeft=r.left;startTop=r.top;startWidth=r.width;startHeight=r.height;
   w.classList.add('resizing');grip.setPointerCapture(e.pointerId);
  });
  grip.addEventListener('pointermove',e=>{
   if(!grip.hasPointerCapture(e.pointerId))return;
   const dx=e.clientX-startX,dy=e.clientY-startY,dir=grip.dataset.direction;
   const minW=250,minH=170,maxRight=window.innerWidth-6,maxBottom=window.innerHeight-42;
   let left=startLeft,top=startTop,width=startWidth,height=startHeight;
   if(dir.includes('e'))width=Math.min(maxRight-startLeft,Math.max(minW,startWidth+dx));
   if(dir.includes('s'))height=Math.min(maxBottom-startTop,Math.max(minH,startHeight+dy));
   if(dir.includes('w')){width=Math.min(startWidth+startLeft-6,Math.max(minW,startWidth-dx));left=startLeft+startWidth-width}
   if(dir.includes('n')){height=Math.min(startHeight+startTop-32,Math.max(minH,startHeight-dy));top=startTop+startHeight-height}
   w.style.left=left+'px';w.style.top=top+'px';w.style.right='auto';w.style.bottom='auto';w.style.width=width+'px';w.style.height=height+'px';
  });
  const finish=e=>{if(grip.hasPointerCapture(e.pointerId)){grip.releasePointerCapture(e.pointerId);w.classList.remove('resizing')}};
  grip.addEventListener('pointerup',finish);grip.addEventListener('pointercancel',finish);
 });
});
document.getElementById('clock').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
setInterval(()=>document.getElementById('clock').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),10000);

// Artwork archive: public files come from media.json; Add Pictures also
// restores the original instant local-preview upload interaction.
const artGrid=document.getElementById('artGrid');
const defaultArtworks=Array.from({length:12},(_,i)=>({src:`assets/art-${String(i+1).padStart(2,'0')}.svg`,name:`artwork_${String(i+1).padStart(2,'0')}.png`,category:['Illustration','Random','Background','Animation'][i%4],kind:'default'}));
let publicArtworks=[],localArtworks=[],activeArtFilter='All';
function renderArt(filter=activeArtFilter){
  activeArtFilter=filter;artGrid.innerHTML='';
  const source=[...localArtworks,...(publicArtworks.length?publicArtworks:defaultArtworks)];
  const shown=source.filter(a=>filter==='All'||a.category===filter);
  if(!shown.length){artGrid.innerHTML='<p class="gallery-subtitle">No pictures in this category yet.</p>';return;}
  shown.forEach(a=>{
    const card=document.createElement('button');card.className='art-thumb';card.type='button';
    const img=document.createElement('img');img.src=a.src;img.alt=a.name;img.loading='lazy';
    const label=document.createElement('small');label.textContent=a.name;
    card.append(img,label);card.addEventListener('click',()=>showLightbox(a.src,a.name));artGrid.append(card);
  });
}
async function loadPublicPictures(){
  try{
    const response=await fetch('media.json',{cache:'no-store'});
    if(!response.ok)throw new Error('media.json not found');
    const manifest=await response.json();
    publicArtworks=(manifest.pictures||[]).map(item=>({src:'pictures/'+item.file,name:item.name||item.file,category:item.category||'Illustration',kind:'public'}));
  }catch(error){console.warn('Could not load public pictures:',error);}
  renderArt('All');
}
loadPublicPictures();
const imageUpload=document.getElementById('imageUpload');
imageUpload?.addEventListener('change',e=>{
  const files=[...e.target.files].filter(file=>file.type.startsWith('image/'));
  files.forEach(file=>localArtworks.unshift({src:URL.createObjectURL(file),name:file.name,category:'Illustration',kind:'local'}));
  renderArt('All');e.target.value='';
});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.folder').forEach(item=>item.classList.remove('active'));
  button.classList.add('active');renderArt(button.dataset.filter);
}));
document.querySelector('.folder.active')?.addEventListener('click',()=>{document.querySelectorAll('.folder').forEach(item=>item.classList.remove('active'));document.querySelector('.folder.active')?.classList.add('active');renderArt('All')});
const lightbox=document.getElementById('lightbox');
function showLightbox(src,name){document.getElementById('lightboxImg').src=src;document.getElementById('lightboxCaption').textContent=name;lightbox.classList.add('show')}
document.getElementById('lightboxClose').addEventListener('click',()=>lightbox.classList.remove('show'));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.classList.remove('show')});

// Community feed buttons
let paused=false;document.getElementById('pauseFeed').addEventListener('click',e=>{paused=!paused;e.target.textContent=paused?'▶ Resume feed':'Ⅱ Pause feed';document.querySelector('.feed').style.opacity=paused?'.45':'1'});
document.getElementById('refreshFeed').addEventListener('click',()=>{const feed=document.getElementById('feed');feed.prepend(feed.lastElementChild);});

// Sketchbook drawing
const canvas=document.getElementById('sketchCanvas'),ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
let drawing=false,tool='pen',last=null,undoStack=[];
function snapshot(){try{undoStack.push(ctx.getImageData(0,0,canvas.width,canvas.height));if(undoStack.length>20)undoStack.shift()}catch(e){}}
function pos(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}}
canvas.addEventListener('pointerdown',e=>{drawing=true;last=pos(e);snapshot();canvas.setPointerCapture(e.pointerId);if(tool==='dot'){ctx.fillStyle=document.getElementById('brushColor').value;ctx.beginPath();ctx.arc(last.x,last.y,Number(document.getElementById('brushSize').value),0,Math.PI*2);ctx.fill()}});
canvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=pos(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.lineWidth=Number(document.getElementById('brushSize').value);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=tool==='eraser'?'#fff':document.getElementById('brushColor').value;ctx.stroke();last=p});
canvas.addEventListener('pointerup',()=>drawing=false);canvas.addEventListener('pointercancel',()=>drawing=false);
document.querySelectorAll('.tool').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tool').forEach(x=>x.classList.remove('active'));b.classList.add('active');tool=b.dataset.tool}));
document.getElementById('undoDraw').addEventListener('click',()=>{const im=undoStack.pop();if(im)ctx.putImageData(im,0,0)});
document.getElementById('clearDraw').addEventListener('click',()=>{snapshot();ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height)});
document.getElementById('saveSketch').addEventListener('click',()=>{const a=document.createElement('a');a.download='my-sketch.png';a.href=canvas.toDataURL('image/png');a.click()});

// Public music library from /music plus optional browser-local additions
const audio=document.getElementById('audio'),video=document.getElementById('musicVideo'),audioFile=document.getElementById('audioFile');
let activeMedia=audio;
const musicVolume=document.getElementById('musicVolume');
function setActiveMedia(media){if(activeMedia!==media){activeMedia.pause();activeMedia.currentTime=0;activeMedia=media;}activeMedia.volume=Number(musicVolume.value)/100;}
function isVideoTrack(track){return /\.(mp4|m4v)$/i.test(track?.src||track?.name||'');}
function syncMediaUI(){const isVideo=activeMedia===video;video.hidden=!isVideo;document.getElementById('vinylDisc').hidden=isVideo;}
const trackList=document.getElementById('musicTrackList'),musicDrop=document.getElementById('musicDrop');
let musicTracks=[],publicMusicTracks=[],localMusicTracks=[],currentTrack=-1,currentObjectUrl=null,shuffleMusic=false;
const musicDB=new Promise((resolve,reject)=>{
  if(!('indexedDB' in window)){reject(new Error('Local music storage is unavailable'));return}
  const req=indexedDB.open('JPOSMusicLibrary',1);
  req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains('tracks'))db.createObjectStore('tracks',{keyPath:'id',autoIncrement:true})};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
});
function formatMusicTime(seconds){if(!Number.isFinite(seconds))return '0:00';return `${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`}
async function saveMusicFiles(files){
  const accepted=[...files].filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|ogg|m4a|flac|aac|opus|mp4|m4v)$/i.test(f.name));if(!accepted.length)return;
  try{const db=await musicDB;await new Promise((resolve,reject)=>{const tx=db.transaction('tracks','readwrite'),store=tx.objectStore('tracks');accepted.forEach(file=>store.add({name:file.name,size:file.size,type:file.type,blob:file,added:Date.now()}));tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});await loadMusicLibrary();}
  catch(err){document.getElementById('songArtist').textContent='Could not save files in this browser. Try another browser.';console.error(err)}
}
async function loadMusicLibrary(){
  try{const db=await musicDB;localMusicTracks=await new Promise((resolve,reject)=>{const req=db.transaction('tracks').objectStore('tracks').getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error)});musicTracks=[...publicMusicTracks,...localMusicTracks.map(track=>({...track,local:true}))];renderMusicTracks()}
  catch(err){trackList.innerHTML='<div class="music-empty"><b>Local storage unavailable</b><span>Your browser may have disabled site storage.</span></div>';console.error(err)}
}
function renderMusicTracks(){
  document.getElementById('musicCount').textContent=`${musicTracks.length} TRACK${musicTracks.length===1?'':'S'}`;trackList.innerHTML='';
  if(!musicTracks.length){trackList.innerHTML='<div class="music-empty"><span class="music-empty-note">♫</span><b>Your music library is empty</b><span>Add MP3, WAV, M4A and other audio files to get started.</span></div>';return}
  musicTracks.forEach((track,index)=>{const row=document.createElement('div');row.className='music-track'+(index===currentTrack?' playing':'');row.tabIndex=0;row.setAttribute('role','button');row.setAttribute('aria-label',`Play ${track.name}`);
    const number=document.createElement('span');number.className='track-number';number.textContent=index===currentTrack&&!audio.paused?'♫':String(index+1).padStart(2,'0');
    const info=document.createElement('span');info.className='track-info';const name=document.createElement('b');name.textContent=track.name;const meta=document.createElement('small');meta.textContent=track.public?'PUBLIC · JP.OS MUSIC FOLDER':`${track.type||'AUDIO'} · ${(track.size/1048576).toFixed(1)} MB`;info.append(name,meta);
    const play=document.createElement('span');play.className='track-play';play.textContent=index===currentTrack&&!audio.paused?'Ⅱ':'▶';
    const remove=document.createElement('button');remove.className='track-remove';remove.type='button';remove.textContent='×';remove.title=track.public?'Public songs are removed from media.json':'Remove local song';if(track.public)remove.disabled=true;else remove.addEventListener('click',e=>{e.stopPropagation();deleteMusicTrack(track.id)});
    row.append(number,info,play,remove);row.addEventListener('click',()=>playMusicTrack(index));row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();playMusicTrack(index)}});trackList.append(row);
  });
}
async function playMusicTrack(index){if(index<0||index>=musicTracks.length)return;const track=musicTracks[index];currentTrack=index;
  if(currentObjectUrl){URL.revokeObjectURL(currentObjectUrl);currentObjectUrl=null;}
  const target=isVideoTrack(track)?video:audio;setActiveMedia(target);
  const source=track.public?track.src:(currentObjectUrl=URL.createObjectURL(track.blob));
  target.src=source;target.load();syncMediaUI();
  document.getElementById('songName').textContent=track.name;
  document.getElementById('songArtist').textContent=target===video?'VIDEO · JP.OS MUSIC LIBRARY':'PERSONAL SOUNDTRACK';
  document.getElementById('toggleAudio').textContent='▶';document.getElementById('vinylDisc').classList.remove('spinning');
  document.getElementById('musicSeek').value=0;document.getElementById('musicCurrent').textContent='0:00';document.getElementById('musicDuration').textContent='0:00';
  renderMusicTracks();try{await target.play()}catch(err){document.getElementById('songArtist').textContent='Press play to start this track.'}
}
async function deleteMusicTrack(id){const index=musicTracks.findIndex(t=>t.id===id);if(index<0)return;const wasCurrent=index===currentTrack;try{const db=await musicDB;await new Promise((resolve,reject)=>{const tx=db.transaction('tracks','readwrite');tx.objectStore('tracks').delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});if(wasCurrent){activeMedia.pause();activeMedia.removeAttribute('src');activeMedia.load();if(currentObjectUrl)URL.revokeObjectURL(currentObjectUrl);currentObjectUrl=null;currentTrack=-1;document.getElementById('songName').textContent='NO TRACK SELECTED';document.getElementById('songArtist').textContent='Choose a song from your library';document.getElementById('toggleAudio').textContent='▶';document.getElementById('vinylDisc').classList.remove('spinning')}else if(index<currentTrack)currentTrack--;await loadMusicLibrary()}catch(e){console.error(e)}}
function nextMusicTrack(direction=1){if(!musicTracks.length)return;let next;if(shuffleMusic&&musicTracks.length>1){do{next=Math.floor(Math.random()*musicTracks.length)}while(next===currentTrack)}else next=(currentTrack+direction+musicTracks.length)%musicTracks.length;playMusicTrack(next)}
audioFile.addEventListener('change',async()=>{await saveMusicFiles(audioFile.files);audioFile.value=''});
document.getElementById('toggleAudio').addEventListener('click',async()=>{if(currentTrack<0){if(musicTracks.length)await playMusicTrack(0);else audioFile.click();return}if(activeMedia.paused){try{await activeMedia.play()}catch(e){}}else activeMedia.pause();renderMusicTracks()});
document.getElementById('musicPrev').addEventListener('click',()=>{if(activeMedia.currentTime>3){activeMedia.currentTime=0}else nextMusicTrack(-1)});
document.getElementById('musicNext').addEventListener('click',()=>nextMusicTrack(1));
document.getElementById('musicShuffle').addEventListener('click',e=>{shuffleMusic=!shuffleMusic;e.currentTarget.classList.toggle('active',shuffleMusic)});
document.getElementById('musicSeek').addEventListener('input',e=>{if(Number.isFinite(activeMedia.duration))activeMedia.currentTime=activeMedia.duration*Number(e.target.value)/100});
musicVolume.addEventListener('input',()=>{const value=Number(musicVolume.value);audio.volume=value/100;video.volume=value/100;document.getElementById('musicVolumeValue').textContent=value+'%'});
audio.volume=video.volume=Number(musicVolume.value)/100;
[ audio, video ].forEach(media=>{
 media.addEventListener('timeupdate',()=>{if(media!==activeMedia)return;const seek=document.getElementById('musicSeek');if(Number.isFinite(media.duration)){seek.value=media.currentTime/media.duration*100;document.getElementById('musicCurrent').textContent=formatMusicTime(media.currentTime);document.getElementById('musicDuration').textContent=formatMusicTime(media.duration)}});
 media.addEventListener('ended',()=>{if(media===activeMedia)nextMusicTrack(1)});
 media.addEventListener('play',()=>{if(media!==activeMedia)return;document.getElementById('toggleAudio').textContent='Ⅱ';document.getElementById('vinylDisc').classList.toggle('spinning',media===audio);renderMusicTracks()});
 media.addEventListener('pause',()=>{if(media!==activeMedia)return;document.getElementById('toggleAudio').textContent='▶';document.getElementById('vinylDisc').classList.remove('spinning');renderMusicTracks()});
});
['dragenter','dragover'].forEach(type=>musicDrop.addEventListener(type,e=>{e.preventDefault();musicDrop.classList.add('drag-over')}));
['dragleave','drop'].forEach(type=>musicDrop.addEventListener(type,e=>{e.preventDefault();musicDrop.classList.remove('drag-over')}));musicDrop.addEventListener('drop',e=>saveMusicFiles(e.dataTransfer.files));
async function loadPublicMusic(){
  try{
    const response=await fetch('media.json',{cache:'no-store'});if(!response.ok)throw new Error('media.json not found');
    const manifest=await response.json();
    publicMusicTracks=(manifest.music||[]).map(item=>({id:'public-'+item.file,name:item.name||item.file,type:'AUDIO',size:0,public:true,src:'music/'+item.file}));
    await loadMusicLibrary();
  }catch(error){console.warn('Could not load public music:',error);document.getElementById('songArtist').textContent='Add songs to the /music folder and list them in media.json.';loadMusicLibrary();}
}
loadPublicMusic();

// Tiny glints on desktop clicks, purely decorative.
document.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,input,textarea,label'))return;
  const glint=document.createElement('span');glint.className='cursor-glint';glint.textContent='✧';
  glint.style.left=e.clientX+'px';glint.style.top=e.clientY+'px';document.body.appendChild(glint);
  setTimeout(()=>glint.remove(),650);
});

// Switch between three complete desktop atmospheres.
function setTheme(theme){
  document.body.classList.remove('theme-arcade','theme-galaxy','theme-rain');
  document.body.classList.add('theme-'+theme);
  const constellation=document.getElementById('constellationArt');
  if(theme==='galaxy') renderConstellation();
  document.querySelectorAll('[data-theme]').forEach(b=>b.classList.toggle('active',b.dataset.theme===theme));
  document.querySelectorAll('[data-boot-theme]').forEach(b=>b.classList.toggle('active',b.dataset.bootTheme===theme));
  try{localStorage.setItem('retroArchiveTheme',theme)}catch(e){}
}
document.querySelectorAll('[data-theme]').forEach(b=>b.addEventListener('click',()=>setTheme(b.dataset.theme)));
let savedTheme='arcade';try{savedTheme=localStorage.getItem('retroArchiveTheme')||'arcade'}catch(e){}
setTheme(savedTheme);

// Welcome screen: choose a mood, then enter the desktop.
document.querySelectorAll('[data-boot-theme]').forEach(b=>{
  b.addEventListener('click',()=>setTheme(b.dataset.bootTheme));
});
const visitorNameInput=document.getElementById('visitorName');
const desktopWelcome=document.getElementById('desktopWelcome');
try{const rememberedVisitor=localStorage.getItem('jpOsVisitorName');if(visitorNameInput&&rememberedVisitor)visitorNameInput.value=rememberedVisitor;}catch(e){}
function enterArchive(){
  const screen=document.getElementById('bootScreen');
  if(!screen||screen.classList.contains('leaving'))return;
  const visitorName=(visitorNameInput?.value||'').trim().replace(/\s+/g,' ').slice(0,24);
  if(!visitorName){
    visitorNameInput?.focus();
    visitorNameInput?.classList.add('name-needed');
    if(visitorNameInput)visitorNameInput.placeholder='Please enter your name first';
    return;
  }
  try{localStorage.setItem('jpOsVisitorName',visitorName);}catch(e){}
  if(desktopWelcome){
    desktopWelcome.textContent='WELCOME, '+visitorName+' ✧';
    const sub=document.createElement('span');sub.textContent='GLAD YOU’RE HERE ♡';desktopWelcome.append(sub);
  }
  screen.classList.add('leaving');
  document.body.classList.remove('booting');
  setTimeout(()=>screen.remove(),750);
}
document.getElementById('enterDesktop')?.addEventListener('click',enterArchive);
visitorNameInput?.addEventListener('input',()=>visitorNameInput.classList.remove('name-needed'));
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&document.getElementById('bootScreen')&&!document.getElementById('bootScreen').classList.contains('leaving'))enterArchive();
});

// Desktop app icons: single click opens the selected application window.
document.querySelectorAll('.app-icon[data-open]').forEach(icon=>{
  icon.addEventListener('click',()=>{
    document.querySelectorAll('.app-icon').forEach(x=>x.classList.remove('selected'));
    icon.classList.add('selected');
  });
});
