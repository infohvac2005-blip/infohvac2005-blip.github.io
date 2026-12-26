
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// filter
$$('.chip').forEach(ch=>ch.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('active'));ch.classList.add('active');const f=ch.dataset.f;$$('.tile').forEach(t=>t.style.display=(f=='all'||t.dataset.cat==f)?'':'none')});
// sparkles
$$('.spark').forEach(sp=>{for(let i=0;i<26;i++){const d=document.createElement('i');d.style.left=Math.random()*100+'%';d.style.animationDelay=(Math.random()*4)+'s';d.style.background=['#fff','#fbbf24','#f9a8d4','#86efac'][i%4];sp.appendChild(d)}});
// personalize + share
const cardEl=$('#cardData');
if(cardEl){const D=JSON.parse(cardEl.textContent),q=new URLSearchParams(location.search);
 const to=$('#to'),from=$('#from'),msg=$('#msg'),mus=$('#music');
 to.value=q.get('to')||'';from.value=q.get('from')||'';msg.value=q.get('msg')||(D.msgAr+(D.msgEn?'\n'+D.msgEn:''));if(q.get('music'))mus.value=q.get('music');
 function link(){const p=new URLSearchParams({to:to.value,from:from.value,msg:msg.value,music:mus.value});return location.origin+location.pathname+'?'+p}
 function upd(){$('#pTo').textContent=to.value?('إلى: '+to.value+' | To: '+to.value):'';$('#pMsg').textContent=msg.value;$('#pFrom').textContent=from.value?('من: '+from.value+' | From: '+from.value):'';
  const L=link(),T=D.titleAr+' | '+D.titleEn,body=msg.value+'\n\n'+L;
  $('#shareWa').href='https://wa.me/?text='+encodeURIComponent(T+'\n'+body);
  $('#shareTg').href='https://t.me/share/url?url='+encodeURIComponent(L)+'&text='+encodeURIComponent(T+'\n'+msg.value);
  $('#shareFb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(L);
  $('#shareX').href='https://twitter.com/intent/tweet?text='+encodeURIComponent(T+'\n'+msg.value)+'&url='+encodeURIComponent(L);
  $('#sharePin').href='https://pinterest.com/pin/create/button/?url='+encodeURIComponent(L)+'&description='+encodeURIComponent(T+' '+msg.value);
  $('#shareMail').href='mailto:?subject='+encodeURIComponent(T)+'&body='+encodeURIComponent(body);
  $('#copyLink').dataset.link=L;}
 [to,from,msg,mus].forEach(e=>e.addEventListener('input',upd));upd();
 $('#copyLink').onclick=async e=>{try{await navigator.clipboard.writeText(e.target.dataset.link);e.target.textContent='✅ تم النسخ Copied'}catch(_){prompt('Copy link',e.target.dataset.link)}};
 $('#flash').onclick=()=>$('#flash').classList.toggle('flipped');
 // PNG download via canvas
 $('#dlPng').onclick=()=>{const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,D.c1);g.addColorStop(1,D.c2);x.fillStyle=g;x.fillRect(0,0,1080,1350);
  x.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<70;i++){x.beginPath();x.arc(Math.random()*1080,Math.random()*1350,3+Math.random()*7,0,7);x.fill()}
  x.textAlign='center';x.font='240px serif';x.fillText(D.emoji,540,430);
  x.fillStyle='#fff';x.font='bold 92px sans-serif';x.fillText(D.titleAr,540,600);x.font='bold 58px sans-serif';x.fillText(D.titleEn,540,685);
  x.font='44px sans-serif';const words=msg.value.split(' ');let line='',yy=790;
  for(const w of words){if(x.measureText(line+' '+w).width>880){x.fillText(line,540,yy);yy+=62;line=w}else line=line?line+' '+w:w} x.fillText(line,540,yy);
  x.font='40px sans-serif';if(to.value)x.fillText('إلى: '+to.value,540,yy+100);if(from.value)x.fillText('من: '+from.value,540,yy+165);
  x.font='34px sans-serif';x.fillText('بطاقات هورايزون | Horizon Cards',540,1280);
  const a=document.createElement('a');a.download=D.slug+'.png';a.href=cv.toDataURL('image/png');a.click();};
 // GIF download (embedded base64, binary-safe)
 const gb=$('#dlGif');if(gb)gb.onclick=()=>{const b64=window.HORIZON_GIFS[D.slug];const bin=atob(b64),arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
  const a=document.createElement('a');a.download=D.slug+'.gif';a.href=URL.createObjectURL(new Blob([arr],{type:'image/gif'}));a.click();};
 // Music: original WebAudio tones, tap-to-play only, no autoplay, no copyrighted song
 let ctx,timer,playing=false;
 const tunes={calm:[261.6,329.6,392,523.3,392,329.6],joy:[523.3,587.3,659.3,784,659.3,587.3],romantic:[349.2,440,523.3,440,392,329.6],celebrate:[523.3,659.3,784,1046.5,784,659.3,784,1046.5]};
 $('#playMusic').onclick=()=>{if(playing){clearInterval(timer);playing=false;$('#playMusic').textContent='🎵 شغّل الموسيقى Play music';return}
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();let i=0;playing=true;$('#playMusic').textContent='⏸️ إيقاف Stop';
  const note=()=>{const notes=tunes[mus.value]||tunes.calm;const o=ctx.createOscillator(),gn=ctx.createGain();o.type=mus.value=='calm'?'sine':'triangle';o.frequency.value=notes[i++%notes.length];
   gn.gain.setValueAtTime(.0001,ctx.currentTime);gn.gain.exponentialRampToValueAtTime(.16,ctx.currentTime+.05);gn.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.85);
   o.connect(gn).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.9)};
  note();timer=setInterval(note,620);};}

// Card of the Day rotation
const dc=document.getElementById('dailyCard');
if(dc){const tiles=[...document.querySelectorAll('.tile')];const day=Math.floor(Date.now()/86400000);const t=tiles[day%tiles.length];
 dc.innerHTML=t?t.innerHTML:'';dc.style.maxWidth='420px';dc.style.margin='auto';}
