"use strict";
/* Smart Stars نجوم الذكاء — silent, no data collection, score on device only */
function mulberry(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dateSeed(d){d=d||new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function shuffle(a,rng){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(rng()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function mathQuestion(rng,level){var ops=level>=3?["+","-","×"]:level>=2?["+","×"]:["+","-"];var op=ops[Math.floor(rng()*ops.length)];var max=level>=3?30:level>=2?15:10;
 var a=2+Math.floor(rng()*max),b=2+Math.floor(rng()*max);if(op==="-"){if(b>=a){var t=a;a=b+1;b=t}}if(op==="×"){a=2+Math.floor(rng()*9);b=2+Math.floor(rng()*9)}
 var ans=op==="+"?a+b:op==="-"?a-b:a*b;var opts=new Set([ans]);while(opts.size<4){var d=ans+(Math.floor(rng()*11)-5);if(d>=0&&d!==ans)opts.add(d)}
 return{q:a+" "+op+" "+b+" = ؟",options:shuffle([...opts],rng),answer:ans}}
var ENG=[
["ما الذي يبرّد هواء الغرفة؟ What cools room air?",["المكيف Air conditioner","الثلاجة المفتوحة Open fridge","المصباح Lamp","التلفاز TV"],0],
["قبل لمس أي سلك كهربائي يجب… Before touching a wire…",["قطع الكهرباء Switch power off","بلل اليدين Wet hands","الوقوف على ماء Stand in water","الإسراع Hurry"],0],
["وحدة قياس التيار الكهربائي؟ Unit of electric current?",["الأمبير Ampere","المتر Meter","الكيلوغرام Kg","اللتر Liter"],0],
["ماذا يفعل فلتر المكيف؟ AC filter does what?",["ينقّي الهواء Cleans air","يزيد الحرارة Heats","يصنع الماء Makes water","يوقف الشمس Stops sun"],0],
["عند شم رائحة غاز قوية… Strong gas smell…",["اخرج واتصل بالطوارئ Leave & call emergency","أشعل شمعة Light candle","شغّل المروحة فقط Fan only","نم Sleep"],0],
["الطاقة الشمسية تأتي من… Solar energy comes from…",["الشمس Sun","القمر فقط Moon only","المطر Rain","الرياح فقط Wind only"],0],
["أي أداة تقيس الجهد الكهربائي؟ Measures voltage?",["الملتيميتر Multimeter","المطرقة Hammer","المسطرة Ruler","الميزان Scale"],0],
["لماذا نرتدي خوذة في موقع البناء؟ Helmet on site?",["حماية الرأس Protect head","للزينة Decoration","للنوم Sleep","للسرعة Speed"],0],
["الماء يغلي عند… Water boils at…",["١٠٠°م 100°C","٠°م 0°C","٢٠°م 20°C","٥٠٠°م 500°C"],0],
["أي مادة توصل الكهرباء جيدًا؟ Good conductor?",["النحاس Copper","الخشب Wood","البلاستيك Plastic","المطاط Rubber"],0],
["مطفأة الحريق تُستخدم على… Fire extinguisher for…",["حريق صغير في بدايته Small early fire","حريق ضخم Huge fire","اللعب Play","غسل السيارة Wash car"],0],
["الترموستات يتحكم في… Thermostat controls…",["درجة الحرارة Temperature","لون الجدار Wall color","صوت الباب Door sound","حجم النافذة Window size"],0]];
var ISL=[
["كم عدد أركان الإسلام؟ Pillars of Islam?",["٥ Five","٣ Three","٧ Seven","١٠ Ten"],0],
["أول سورة في المصحف؟ First surah?",["الفاتحة Al-Fatiha","البقرة Al-Baqarah","يس Ya-Sin","الكهف Al-Kahf"],0],
["كم عدد الصلوات في اليوم؟ Daily prayers?",["٥ Five","٢ Two","٧ Seven","١٠ Ten"],0],
["شهر الصيام هو… Month of fasting?",["رمضان Ramadan","شعبان Shaban","محرم Muharram","رجب Rajab"],0],
["أطول سورة في القرآن؟ Longest surah?",["البقرة Al-Baqarah","الكوثر Al-Kawthar","الإخلاص Al-Ikhlas","الفيل Al-Fil"],0],
["قبلة المسلمين في الصلاة؟ Qibla direction?",["الكعبة في مكة Kaaba in Makkah","المدينة Madinah","القدس Jerusalem","الطائف Taif"],0],
["كم عدد أجزاء القرآن؟ Parts (juz) of Quran?",["٣٠ Thirty","١٠ Ten","٢٠ Twenty","٤٠ Forty"],0],
["عيد بعد رمضان؟ Eid after Ramadan?",["عيد الفطر Eid al-Fitr","عيد الأضحى Eid al-Adha","يوم عرفة Arafah","ليلة القدر Laylat al-Qadr"],0],
["سورة تُسمى قلب القرآن؟ Heart of Quran?",["يس Ya-Sin","الملك Al-Mulk","الرحمن Ar-Rahman","مريم Maryam"],0],
["الوضوء قبل… Wudu is before…",["الصلاة Prayer","النوم فقط Sleep only","الأكل فقط Eating only","السفر فقط Travel only"],0],
["كم عدد سور القرآن؟ Surahs in Quran?",["١١٤","٩٩","٥٠","٢٠٠"],0],
["أقصر سورة في القرآن؟ Shortest surah?",["الكوثر Al-Kawthar","العصر Al-Asr","الناس An-Nas","قريش Quraysh"],0]];
function patternQuestion(rng,level){var kind=Math.floor(rng()*3);var start=1+Math.floor(rng()*9);var seq=[],ans;
 if(kind===0){var step=2+Math.floor(rng()*(level+2));for(var i=0;i<4;i++)seq.push(start+i*step);ans=start+4*step}
 else if(kind===1){for(var i2=0;i2<4;i2++)seq.push(start*Math.pow(2,i2));ans=start*16}
 else{var a=start,b=start+1;seq=[a,b];for(var i3=0;i3<2;i3++){var n=seq[seq.length-1]+seq[seq.length-2];seq.push(n)}ans=seq[3]+seq[2]}
 var opts=new Set([ans]);while(opts.size<4){var d=ans+(Math.floor(rng()*9)-4);if(d>0&&d!==ans)opts.add(d)}
 return{q:"أكمل النمط Complete: "+seq.join(" ، ")+" ، ؟",options:shuffle([...opts],rng),answer:ans}}
function quizQuestion(bank,rng){var item=bank[Math.floor(rng()*bank.length)];var correct=item[1][item[2]];
 return{q:item[0],options:shuffle(item[1],rng),answer:correct}}
function makeRound(mode,rng){var qs=[];var seen=new Set();var guard=0;
 while(qs.length<10&&guard++<300){var level=1+Math.floor(qs.length/4);var q;
  if(mode==="math"||mode==="daily")q=mathQuestion(rng,level);
  else if(mode==="engineering")q=quizQuestion(ENG,rng);
  else if(mode==="islamic")q=quizQuestion(ISL,rng);
  else q=patternQuestion(rng,level);
  if(!seen.has(q.q)){seen.add(q.q);qs.push(q)}}return qs}
var ICONS=["⭐","🌙","🕌","🚀","🐪","🌴","🍎","⚙️"];
function memoryDeck(rng){return shuffle(ICONS.concat(ICONS),rng)}
if(typeof module!=="undefined"&&module.exports){module.exports={mulberry,dateSeed,shuffle,mathQuestion,patternQuestion,quizQuestion,makeRound,memoryDeck,ENG,ISL,ICONS}}
if(typeof document!=="undefined"){
var $=function(id){return document.getElementById(id)};
var store={get:function(k,d){try{var v=localStorage.getItem("smartstars_"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set:function(k,v){try{localStorage.setItem("smartstars_"+k,JSON.stringify(v))}catch(e){}}};
if(store.get("dark",false))document.body.classList.add("dark");
$("darkBtn").onclick=function(){document.body.classList.toggle("dark");store.set("dark",document.body.classList.contains("dark"))};
function refreshStats(){$("high").textContent=store.get("high",0);$("totalStars").textContent=store.get("stars",0);
 $("dailyState").textContent=store.get("daily_"+dateSeed(),null)===null?"جديد New":"✔ "+store.get("daily_"+dateSeed(),0)}
refreshStats();
var deferred=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;$("installBtn").hidden=false});
$("installBtn").onclick=function(){if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null;$("installBtn").hidden=true})}};
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
var TITLES={math:"➕ نجوم الرياضيات",memory:"🧠 بطاقات الذاكرة",engineering:"⚙️ مهندس صغير",islamic:"🕌 نور المعرفة",pattern:"🔷 النمط الذكي",daily:"📅 تحدي اليوم"};
var S=null;
document.querySelectorAll(".mode").forEach(function(b){b.onclick=function(){start(b.dataset.mode)}});
function start(mode){var rng=mode==="daily"?mulberry(dateSeed()):mulberry(Date.now()%2147483647);
 S={mode:mode,rng:rng,qs:mode==="memory"?[]:makeRound(mode,rng),i:0,score:0,stars:0,lives:3,streak:0,time:60,lock:false,matched:0,open:[]};
 $("menu").hidden=true;$("result").hidden=true;$("play").hidden=false;$("modeTitle").textContent=TITLES[mode];
 $("board").hidden=mode!=="memory";$("answers").hidden=mode==="memory";$("question").hidden=mode==="memory";
 if(mode==="memory")buildBoard();else showQ();hud();
 clearInterval(S.tick);S.tick=setInterval(function(){S.time--;hud();if(S.time<=0)finish()},1000);
 window.scrollTo({top:$("play").offsetTop-70,behavior:"smooth"})}
function hud(){$("score").textContent=S.score;$("stars").textContent=S.stars;$("timer").textContent=Math.max(0,S.time);
 $("lives").textContent="❤️".repeat(Math.max(0,S.lives))+"🖤".repeat(3-Math.max(0,S.lives));
 $("level").textContent=1+Math.floor(S.streak/3);
 $("progress").style.width=(S.mode==="memory"?S.matched/8*100:S.i/10*100)+"%"}
function showQ(){var q=S.qs[S.i];$("question").textContent="("+(S.i+1)+"/10) "+q.q;$("feedback").textContent="";
 var box=$("answers");box.innerHTML="";q.options.forEach(function(opt){var b=document.createElement("button");b.textContent=opt;
  b.onclick=function(){answer(b,opt)};box.appendChild(b)});S.lock=false;hud()}
function answer(btn,opt){if(S.lock)return;S.lock=true;var q=S.qs[S.i];var right=String(opt)===String(q.answer);
 btn.classList.add(right?"right":"wrong");
 if(right){S.score+=10+Math.floor(S.streak/3)*5;S.stars++;S.streak++;$("feedback").textContent="✅ أحسنت! Correct +⭐"}
 else{S.lives--;S.streak=0;$("feedback").textContent="❌ الإجابة: "+q.answer;
  document.querySelectorAll("#answers button").forEach(function(b){if(String(b.textContent)===String(q.answer))b.classList.add("right")})}
 hud();setTimeout(function(){S.i++;if(S.lives<=0||S.i>=10)finish();else showQ()},1100)}
function buildBoard(){var deck=memoryDeck(S.rng);var board=$("board");board.innerHTML="";$("feedback").textContent="طابق الأزواج! Match the pairs";
 deck.forEach(function(icon,idx){var b=document.createElement("button");b.textContent="⭐";b.dataset.icon=icon;b.dataset.idx=idx;
  b.onclick=function(){flip(b)};board.appendChild(b)})}
function flip(b){if(S.lock||b.classList.contains("open")||b.classList.contains("done"))return;
 b.textContent=b.dataset.icon;b.classList.add("open");S.open.push(b);
 if(S.open.length===2){S.lock=true;var a=S.open[0],c=S.open[1];
  if(a.dataset.icon===c.dataset.icon){a.classList.add("done");c.classList.add("done");S.matched++;S.score+=15;S.stars++;S.open=[];S.lock=false;
   $("feedback").textContent="✅ زوج صحيح! Pair! ⭐";hud();if(S.matched===8)finish()}
  else{S.lives=Math.max(0,S.lives);setTimeout(function(){a.textContent="⭐";c.textContent="⭐";a.classList.remove("open");c.classList.remove("open");S.open=[];S.lock=false},800)}}}
function finish(){if(!S||S.done)return;S.done=true;clearInterval(S.tick);
 if(S.mode==="memory"&&S.matched===8)S.score+=S.time;
 var high=Math.max(store.get("high",0),S.score);store.set("high",high);
 store.set("stars",store.get("stars",0)+S.stars);
 if(S.mode==="daily")store.set("daily_"+dateSeed(),S.score);
 $("play").hidden=true;$("result").hidden=false;
 $("resultTitle").textContent=S.score>=80?"🏆 بطل النجوم! Star Champion!":S.score>=50?"🎉 أحسنت! Well done!":"💪 حاول مرة أخرى! Try again!";
 $("resultText").innerHTML=TITLES[S.mode]+"<br>النقاط Score: <b>"+S.score+"</b> ⭐ "+S.stars+"<br>أعلى نتيجة High score: "+high;
 refreshStats()}
$("quit").onclick=finish;
$("againBtn").onclick=function(){start(S.mode)};
$("menuBtn").onclick=function(){$("result").hidden=true;$("menu").hidden=false;refreshStats()};
$("shareBtn").onclick=function(){var text="⭐ نجوم الذكاء Smart Stars — نتيجتي "+S.score+" نقطة! العب مجانًا: https://infohvac2005-blip.github.io/little-stars/game/";
 if(navigator.share)navigator.share({title:"Smart Stars",text:text,url:"https://infohvac2005-blip.github.io/little-stars/game/"}).catch(function(){});
 else if(navigator.clipboard)navigator.clipboard.writeText(text).then(function(){$("feedback").textContent="نُسخ! Copied"})};
}
