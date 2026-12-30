'use strict';
const $ = id => document.getElementById(id);
const config = BIRTHDAY;
const pages = ['wish','memories','music','letter','reply'];
const titles = {
  wish:'Birthday wish', memories:'Our memories', music:'Our song',
  letter:'Love letter', reply:'Leave a note'
};
let activePage = 'wish';
let letterTimer = null;
let letterComplete = false;
let confettiTimer = null;
let photoIndex = 0;
let localSongURL = null;
const folders = [...document.querySelectorAll('[data-page]')];
const panels = [...document.querySelectorAll('[data-panel]')];
const photos = Array.isArray(config.photos) ? config.photos : [];
const letter = String(config.message || '');
const media = $('audioPlayer');
const launchBox = document.querySelector('.launch-window');
const POP_CLICKS = 4;
let launchClicks = 0;
let launchPopping = false;
let launchTimer = null;

document.title = 'Birthday.exe — For ' + config.recipient + ' ♡';
document.querySelectorAll('[data-recipient]').forEach(el => el.textContent = config.recipient);
document.querySelectorAll('[data-sender]').forEach(el => el.textContent = config.sender);

function setLaunch(open) {
  $('launchOverlay').hidden = !open;
  $('desktop').inert = open;
  document.querySelector('.topbar').inert = open;
  if (open) {
    if (launchTimer !== null) {
      clearTimeout(launchTimer);
      launchTimer = null;
    }
    launchClicks = 0;
    launchPopping = false;
    launchBox.classList.remove('growing', 'popping');
    launchBox.style.setProperty('--launch-scale', '1');
    launchBox.style.setProperty('--pop-scale', '1');
    $('openSurprise').disabled = false;
    $('openSurprise').textContent = 'Open my surprise →';
    $('openSurprise').focus();
  }
}
setLaunch(true);

function updateProgress() {
  $('folderProgress').replaceChildren();
  pages.forEach(page => {
    const dot = document.createElement('span');
    dot.className = 'progress-dot' + (page === activePage ? ' active' : '');
    $('folderProgress').appendChild(dot);
  });
  $('folderProgress').setAttribute('aria-label', 'Folder ' + (pages.indexOf(activePage)+1) + ' of ' + pages.length);
  $('previousFolder').disabled = activePage === pages[0];
  $('nextFolder').textContent = activePage === pages[pages.length-1] ? 'Back to start ↻' : 'Next →';
}
function stopTyping() {
  if (letterTimer !== null) {
    clearInterval(letterTimer);
    letterTimer = null;
  }
}
function showWholeLetter() {
  stopTyping();
  $('letterText').textContent = letter;
  $('letterSignature').hidden = false;
  $('skipTyping').hidden = true;
  letterComplete = true;
}
function typeLetter() {
  stopTyping();
  if (letterComplete || window.matchMedia('(prefers-reduced-motion: reduce)').matches || letter.length === 0) {
    showWholeLetter(); return;
  }
  $('letterText').textContent = '';
  $('letterSignature').hidden = true;
  $('skipTyping').hidden = false;
  let index = 0;
  // Reveal three characters per step; the skip button reveals everything instantly.
  letterTimer = setInterval(() => {
    index += 3;
    $('letterText').textContent = letter.slice(0,index);
    if (index >= letter.length) showWholeLetter();
  }, 13);
}
function showPage(page) {
  if (!pages.includes(page)) return;
  const previous = activePage;
  stopTyping();
  activePage = page;
  $('mainWindow').hidden = false;
  $('closedWindow').hidden = true;
  panels.forEach(panel => panel.hidden = panel.dataset.panel !== page);
  folders.forEach(button => {
    const selected = button.dataset.page === page;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  $('windowTitle').textContent = titles[page];
  updateProgress();
  if (page === 'letter') typeLetter();
  if (previous !== page && window.matchMedia('(max-width: 800px)').matches && $('launchOverlay').hidden) {
    $('mainWindow').scrollIntoView({block:'start',behavior:'smooth'});
  }
}
function closeWindow() {
  stopTyping();
  $('mainWindow').hidden = true;
  $('closedWindow').hidden = false;
  folders.forEach(button => {
    button.classList.remove('active');
    button.setAttribute('aria-pressed','false');
  });
}
folders.forEach(button => button.addEventListener('click',()=>showPage(button.dataset.page)));
$('previousFolder').addEventListener('click',()=>showPage(pages[Math.max(0,pages.indexOf(activePage)-1)]));
$('nextFolder').addEventListener('click',()=>showPage(pages[(pages.indexOf(activePage)+1)%pages.length]));
$('minimize').addEventListener('click',closeWindow);
$('closeWindow').addEventListener('click',closeWindow);
$('skipTyping').addEventListener('click',showWholeLetter);
// Opening animation: the window grows with each click, then pops.
// Limit the size to the available viewport so the button stays reachable.
function revealBirthdayDesktop() {
  launchTimer = null;
  setLaunch(false);
  showPage('wish');
  celebrate(100);
  document.querySelector('[data-page="wish"]').focus({preventScroll:true});
}
function growBirthdayWindow() {
  if ($('launchOverlay').hidden || launchPopping) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealBirthdayDesktop();
    return;
  }

  launchClicks++;
  const availableWidth = Math.max(1, window.innerWidth - 24);
  const availableHeight = Math.max(1, window.innerHeight - 24);
  const maxScale = Math.max(1, Math.min(
    1.78,
    availableWidth / Math.max(1, launchBox.offsetWidth),
    availableHeight / Math.max(1, launchBox.offsetHeight)
  ));
  const scale = 1 + (maxScale - 1) * Math.min(launchClicks / POP_CLICKS, 1);

  launchBox.classList.add('growing');
  launchBox.style.setProperty('--launch-scale', scale.toFixed(3));
  launchBox.style.setProperty('--pop-scale', (scale * 1.18).toFixed(3));

  if (launchClicks < POP_CLICKS) {
    $('openSurprise').textContent = launchClicks === POP_CLICKS - 1
      ? 'One more click! ♡'
      : 'Keep clicking! ♡ (' + launchClicks + '/' + POP_CLICKS + ')';
    return;
  }

  // Let the last increase finish before the window bursts and disappears.
  launchPopping = true;
  $('openSurprise').textContent = 'Surprise! ✨';
  $('openSurprise').disabled = true;
  launchTimer = setTimeout(() => {
    launchBox.classList.add('popping');
    launchTimer = setTimeout(revealBirthdayDesktop, 420);
  }, 290);
}

$('openSurprise').addEventListener('click', growBirthdayWindow);
// A tap on the window itself also grows it (only one click is counted).
launchBox.addEventListener('click', event => {
  if (!event.target.closest('button')) growBirthdayWindow();
});
$('restartButton').addEventListener('click',()=>{
  stopTyping(); letterComplete = false;
  media.pause();
  resetWish();
  showPage('wish');
  setLaunch(true);
});

// Birthday candles and an original confetti animation.
const confettiColors=['#a26482','#f2b6c5','#ffe0a4','#c7ddeb','#a9cdb3','#ddd0f0'];
function celebrate(count = 65) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = $('confetti');
  layer.replaceChildren();
  if (confettiTimer !== null) clearTimeout(confettiTimer);
  for (let i=0;i<count;i++) {
    const node=document.createElement('i');
    node.className='confetti';
    node.style.left=Math.random()*100+'%';
    node.style.width=(5+Math.random()*7)+'px';
    node.style.height=(6+Math.random()*9)+'px';
    node.style.borderRadius=i%3===0?'50%':'1px';
    node.style.background=confettiColors[i%confettiColors.length];
    node.style.setProperty('--duration',(2.1+Math.random()*1.8)+'s');
    node.style.setProperty('--delay',(Math.random()*.38)+'s');
    node.style.setProperty('--drift',(Math.random()*250-125)+'px');
    node.style.setProperty('--spin',(Math.random()*1000-500)+'deg');
    layer.appendChild(node);
  }
  confettiTimer=setTimeout(()=>layer.replaceChildren(),5000);
}
$('blowCandle').addEventListener('click',()=>{
  $('cakeScene').classList.add('blown');
  $('wishHeading').textContent='May your wish come true, love!';
  $('wishText').textContent='I hope this new year of your life brings you happiness, peace, and every beautiful thing you deserve.';
  $('blowCandle').textContent='Wish made ♥';
  $('blowCandle').disabled=true;
  $('relight').hidden=false;
  celebrate();
});
function resetWish() {
  $('cakeScene').classList.remove('blown');
  $('wishHeading').replaceChildren();
  $('wishHeading').append(document.createTextNode('Make a wish,'),document.createElement('br'));
  const em=document.createElement('em');em.textContent=config.recipient+'.';
  $('wishHeading').appendChild(em);
  $('wishText').textContent='Close your eyes and think of all the beautiful things you want this year to bring you.';
  $('blowCandle').textContent='Blow out candles ✦';
  $('blowCandle').disabled=false;
  $('relight').hidden=true;
}
$('relight').addEventListener('click',()=>{resetWish();$('blowCandle').focus();});

// Photo gallery with replaceable local JPG files.
function fallback(image) {
  if (!image.src.endsWith('/images/placeholder.jpg')) image.src='images/placeholder.jpg';
}
$('mainPhoto').addEventListener('error',()=>fallback($('mainPhoto')));
function renderPhoto(index) {
  if (!photos.length) {
    $('mainPhoto').src='images/placeholder.jpg';
    $('photoCaption').textContent='Add your pictures in js/config.js.';
    $('photoCounter').textContent='No photos';
    $('prevPhoto').disabled=$('nextPhoto').disabled=true;
    return;
  }
  photoIndex=(index+photos.length)%photos.length;
  const item=photos[photoIndex];
  $('mainPhoto').src=item.src||'images/placeholder.jpg';
  $('mainPhoto').alt=item.caption||'A memory together';
  $('photoCaption').textContent=item.caption||'';
  $('photoCounter').textContent=String(photoIndex+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0');
  [...$('thumbnails').children].forEach((button,i)=>{
    button.classList.toggle('active',i===photoIndex);
    button.setAttribute('aria-pressed',String(i===photoIndex));
  });
  $('prevPhoto').disabled=$('nextPhoto').disabled=photos.length<2;
}
photos.forEach((item,i)=>{
  const button=document.createElement('button');
  button.className='thumb';button.type='button';
  button.setAttribute('aria-label','Open memory '+(i+1));
  const image=document.createElement('img');
  image.alt='Memory '+(i+1);
  image.addEventListener('error',()=>fallback(image));
  image.src=item.src||'images/placeholder.jpg';
  button.appendChild(image);
  button.addEventListener('click',()=>renderPhoto(i));
  $('thumbnails').appendChild(button);
});
$('prevPhoto').addEventListener('click',()=>renderPhoto(photoIndex-1));
$('nextPhoto').addEventListener('click',()=>renderPhoto(photoIndex+1));
renderPhoto(0);

// Vinyl player. No music is bundled; play a file the user provides.
function setTrack(src,title) {
  media.pause();
  media.src=src;
  media.load();
  $('trackTitle').textContent=title||'Our song';
  $('trackStatus').textContent='Your track is ready. Press play to listen.';
}
if(config.song?.src) setTrack(config.song.src,config.song.title);
else $('trackTitle').textContent=config.song?.title||'Our little soundtrack';
$('songFile').addEventListener('change',event=>{
  const file=event.target.files?.[0];
  if(!file)return;
  if(localSongURL)URL.revokeObjectURL(localSongURL);
  localSongURL=URL.createObjectURL(file);
  setTrack(localSongURL,file.name.replace(/\.[^/.]+$/,''));
});
media.addEventListener('play',()=>{
  $('record').classList.add('playing');
  $('trackStatus').textContent='Now playing ♫';
});
media.addEventListener('pause',()=>{
  $('record').classList.remove('playing');
  if(media.hasAttribute('src')&&!media.ended) $('trackStatus').textContent='Paused. Press play to continue.';
});
media.addEventListener('ended',()=>{
  $('record').classList.remove('playing');
  $('trackStatus').textContent='Song finished. Play it again if you like.';
});
media.addEventListener('error',()=>{
  $('record').classList.remove('playing');
  $('trackStatus').textContent='This song could not be played. Choose another supported audio file.';
});
window.addEventListener('beforeunload',()=>{if(localSongURL)URL.revokeObjectURL(localSongURL);});

// Reply form. No automatic sending or external storage.
function replyMessage() {
  const note=$('replyText').value.trim();
  if(!note){$('replyStatus').textContent='Write your message first.';$('replyText').focus();return null;}
  return 'Dear '+config.sender+',\n\n'+note+'\n\nLove, '+config.recipient;
}
async function copyText(text) {
  try { if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return true;} } catch {}
  const area=document.createElement('textarea');
  area.value=text;area.style.position='fixed';area.style.left='-9999px';
  document.body.appendChild(area);area.focus();area.select();
  let result=false;try{result=document.execCommand('copy');}catch{}
  area.remove();return result;
}
function saveText(filename,value) {
  const url=URL.createObjectURL(new Blob([value],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=filename;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('replyText').addEventListener('input',()=>{
  $('replyCount').textContent=$('replyText').value.length+' / 2000';
  $('replyStatus').textContent='';
});
$('replyForm').addEventListener('submit',async event=>{
  event.preventDefault();
  const text=replyMessage();if(!text)return;
  const ok=await copyText(text);
  $('replyStatus').textContent=ok
    ? 'Copied! Paste this into your chat with '+config.sender+'.'
    : 'Copying is unavailable. Select the text manually or choose Save note.';
});
$('shareReply').addEventListener('click',async()=>{
  const text=replyMessage();if(!text)return;
  if(navigator.share){
    try{await navigator.share({title:'A little note for '+config.sender,text});
      $('replyStatus').textContent='Share menu completed. Check the app you chose.';return;
    }catch(error){if(error.name==='AbortError'){$('replyStatus').textContent='Sharing canceled. Your message is still here.';return;}}
  }
  const ok=await copyText(text);
  $('replyStatus').textContent=ok?'Copied! Send it using your favorite messaging app.':'Sharing is unavailable. Choose Save note instead.';
});
$('saveReply').addEventListener('click',()=>{
  const text=replyMessage();if(!text)return;
  saveText('Birthday_note.txt',text);
  $('replyStatus').textContent='Your note is ready to save and send.';
});
updateProgress();
