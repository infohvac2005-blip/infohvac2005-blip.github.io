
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
  x.font='34px sans-serif';x.fillText('بطاقات الحب | Love Cards',540,1280);
  const a=document.createElement('a');a.download=D.slug+'.png';a.href=cv.toDataURL('image/png');a.click();};
 // GIF download (embedded base64, binary-safe)
 const gb=$('#dlGif');if(gb)gb.onclick=()=>{const b64=window.LOVE_GIFS[D.slug];const bin=atob(b64),arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
  const a=document.createElement('a');a.download=D.slug+'.gif';a.href=URL.createObjectURL(new Blob([arr],{type:'image/gif'}));a.click();};
 // Music: original WebAudio compositions, tap-to-play only, no autoplay, no copyrighted song.
 // 8 moods: melody + chords + bass + optional sea/river noise. Volume + loop controls.
 let ctx,master,timer,playing=false,noiseNodes=[];
 const MOODS={
  calm:{tempo:640,wave:'sine',mel:[72,76,79,84,79,76,74,72],chords:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],bass:[48,45,41,43]},
  romantic:{tempo:720,wave:'triangle',mel:[69,72,76,81,79,76,74,72,69,72,74,76],chords:[[57,60,64],[53,57,60],[55,59,62],[57,60,64]],bass:[45,41,43,45]},
  joy:{tempo:460,wave:'triangle',mel:[72,76,79,84,81,79,76,79,72,76,79,81],chords:[[60,64,67],[65,69,72],[67,71,74],[60,64,67]],bass:[48,53,55,48]},
  celebrate:{tempo:400,wave:'square',mel:[72,76,79,84,79,84,88,84,81,79,76,79],chords:[[60,64,67],[65,69,72],[67,71,74],[72,76,79]],bass:[48,53,55,60]},
  sea:{tempo:780,wave:'sine',mel:[67,72,76,79,76,72,69,72],chords:[[55,59,62],[53,57,60],[57,60,64],[55,59,62]],bass:[43,41,45,43],noise:'sea'},
  river:{tempo:560,wave:'sine',mel:[74,79,81,79,76,74,72,74,76,79,84,81],chords:[[62,66,69],[57,61,64],[59,62,66],[62,66,69]],bass:[50,45,47,50],noise:'river'},
  night:{tempo:820,wave:'sine',mel:[69,72,76,72,74,69,67,69],chords:[[57,60,64],[52,55,59],[53,57,60],[55,59,62]],bass:[45,40,41,43],noise:'sea'},
  riverlove:{tempo:620,wave:'triangle',pluck:1,mel:[62,65,69,74,69,65,64,62,65,69,72,69],chords:[[50,57,62],[53,57,60],[55,59,62],[50,57,62]],bass:[38,41,43,38],noise:'river'},
 riverwords:{tempo:520,wave:'triangle',pluck:1,mel:[69,72,74,76,74,72,69,67,69,72,74,72],chords:[[57,60,64],[55,59,62],[53,57,60],[57,60,64]],bass:[45,43,41,45],noise:'river'},
 riverbanks:{tempo:700,wave:'sine',pluck:1,mel:[64,67,71,76,71,67,66,64,67,71,74,71],chords:[[52,59,64],[50,57,62],[53,57,60],[52,59,64]],bass:[40,38,41,40],noise:'river'},
 riversong:{tempo:580,wave:'triangle',pluck:1,mel:[67,71,74,79,74,71,69,67,69,71,74,71],chords:[[55,59,62],[57,60,64],[53,57,60],[55,59,62]],bass:[43,45,41,43],noise:'river'},
 wedding:{tempo:600,wave:'triangle',mel:[72,76,79,84,83,79,81,79,76,74,72,76],chords:[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],bass:[48,45,53,55]}};
 const mf=m=>440*Math.pow(2,(m-69)/12);
 function tone(freq,dur,type,vol,when){const o=ctx.createOscillator(),g=ctx.createGain(),t=when||ctx.currentTime;
  o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.06);
  g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur+.05);}
 function startNoise(kind){const len=2*ctx.sampleRate,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
  let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2;}
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;
  const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=kind=='sea'?420:900;
  const g=ctx.createGain();g.gain.value=kind=='sea'?.16:.07;
  const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=kind=='sea'?.12:.5;lg.gain.value=kind=='sea'?.09:.03;
  lfo.connect(lg).connect(g.gain);src.connect(f).connect(g).connect(master);src.start();lfo.start();noiseNodes=[src,lfo];}
 function stopMusic(){clearInterval(timer);noiseNodes.forEach(n=>{try{n.stop()}catch(e){}});noiseNodes=[];playing=false;
  $('#playMusic').textContent='🎵 شغّل الموسيقى Play music';}
 $('#playMusic').onclick=()=>{if(playing){stopMusic();return}
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state=='suspended')ctx.resume();
  master=master||ctx.createGain();master.connect(ctx.destination);
  const volEl=$('#vol');master.gain.value=volEl?(volEl.value/100)*.9:.63;
  if(volEl)volEl.oninput=()=>{if(master)master.gain.value=(volEl.value/100)*.9};
  const M=MOODS[mus.value]||MOODS.calm;let step=0;playing=true;$('#playMusic').textContent='⏸️ إيقاف Stop';
  if(M.noise)startNoise(M.noise);
  const tick=()=>{const i=step%M.mel.length,bar=Math.floor(step/4)%M.chords.length;
   tone(mf(M.mel[i]),M.tempo/1000*(M.pluck?.9:1.7),M.wave,.15); if(M.pluck)tone(mf(M.mel[i])*2.01,M.tempo/1000*.45,'sine',.05);
   tone(mf(M.mel[i]+12),M.tempo/1000*1.2,'sine',.035);
   if(step%4==0)M.chords[bar].forEach(n=>tone(mf(n),M.tempo/1000*4.2,'sine',.045));
   if(step%2==0)tone(mf(M.bass[bar]),M.tempo/1000*2.1,'sine',.11);
   step++;const loopEl=$('#loopMusic');
   if(loopEl&&!loopEl.checked&&step>=M.mel.length*2)stopMusic();};
  tick();timer=setInterval(tick,M.tempo);};
 mus.addEventListener('change',()=>{if(playing){stopMusic();$('#playMusic').click();}});
}

// Card of the Day rotation
const dc=document.getElementById('dailyCard');
if(dc){const tiles=[...document.querySelectorAll('.tile')].filter(t=>t.querySelector('a[href]'));const day=Math.floor(Date.now()/86400000);const t=tiles[day%tiles.length];
 dc.innerHTML=t?t.innerHTML:'';dc.style.maxWidth='420px';dc.style.margin='auto';}

// River Songs standalone player: original WebAudio, tap-to-play only
$$('.riverPlay').forEach(btn=>{let ctx2,master2,timer2,noise2=[],playing2=false;
 const SONGS={
  riverlove:{tempo:620,mel:[62,65,69,74,69,65,64,62,65,69,72,69],chords:[[50,57,62],[53,57,60],[55,59,62],[50,57,62]],bass:[38,41,43,38]},
  riverwords:{tempo:520,mel:[69,72,74,76,74,72,69,67,69,72,74,72],chords:[[57,60,64],[55,59,62],[53,57,60],[57,60,64]],bass:[45,43,41,45]},
  riverbanks:{tempo:700,mel:[64,67,71,76,71,67,66,64,67,71,74,71],chords:[[52,59,64],[50,57,62],[53,57,60],[52,59,64]],bass:[40,38,41,40]},
  riversong:{tempo:580,mel:[67,71,74,79,74,71,69,67,69,71,74,71],chords:[[55,59,62],[57,60,64],[53,57,60],[55,59,62]],bass:[43,45,41,43]}};
 const mf2=m=>440*Math.pow(2,(m-69)/12);
 function stop2(){clearInterval(timer2);noise2.forEach(n=>{try{n.stop()}catch(e){}});noise2=[];playing2=false;btn.textContent='🎵 شغّل Play';}
 btn.onclick=()=>{if(playing2){stop2();return}
  $$('.riverPlay').forEach(b=>{if(b!==btn&&b._stop)b._stop()});
  ctx2=ctx2||new (window.AudioContext||window.webkitAudioContext)();if(ctx2.state=='suspended')ctx2.resume();
  master2=master2||ctx2.createGain();master2.gain.value=.63;master2.connect(ctx2.destination);
  const M=SONGS[btn.dataset.song]||SONGS.riversong;let step=0;playing2=true;btn._stop=stop2;btn.textContent='⏸️ إيقاف Stop';
  const len=2*ctx2.sampleRate,buf=ctx2.createBuffer(1,len,ctx2.sampleRate),d=buf.getChannelData(0);let last=0;
  for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+.02*w)/1.02;d[i]=last*3.2;}
  const src=ctx2.createBufferSource();src.buffer=buf;src.loop=true;
  const f=ctx2.createBiquadFilter();f.type='lowpass';f.frequency.value=900;
  const g=ctx2.createGain();g.gain.value=.07;const lfo=ctx2.createOscillator(),lg=ctx2.createGain();
  lfo.frequency.value=.5;lg.gain.value=.03;lfo.connect(lg).connect(g.gain);
  src.connect(f).connect(g).connect(master2);src.start();lfo.start();noise2=[src,lfo];
  const tone2=(fr,dur,type,vol)=>{const o=ctx2.createOscillator(),gn=ctx2.createGain(),t=ctx2.currentTime;
   o.type=type;o.frequency.value=fr;gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+.04);
   gn.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(gn).connect(master2);o.start(t);o.stop(t+dur+.05);};
  const tick=()=>{const i=step%M.mel.length,bar=Math.floor(step/4)%M.chords.length;
   tone2(mf2(M.mel[i]),M.tempo/1000*.9,'triangle',.16);tone2(mf2(M.mel[i])*2.01,M.tempo/1000*.45,'sine',.05);
   tone2(mf2(M.mel[i]+12),M.tempo/1000*1.1,'sine',.03);
   if(step%4==0)M.chords[bar].forEach(n=>tone2(mf2(n),M.tempo/1000*4.2,'sine',.045));
   if(step%2==0)tone2(mf2(M.bass[bar]),M.tempo/1000*2.1,'sine',.11);step++;};
  tick();timer2=setInterval(tick,M.tempo);};});
