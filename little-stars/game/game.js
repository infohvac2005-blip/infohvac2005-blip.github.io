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

/* ---- Arabic Letters الحروف العربية ---- */
var LETTERS=[
["ا","ألف Alif","أسد Lion 🦁"],["ب","باء Ba","باب Door 🚪"],["ت","تاء Ta","تفاح Apple 🍎"],
["ث","ثاء Tha","ثعلب Fox 🦊"],["ج","جيم Jeem","جمل Camel 🐪"],["ح","حاء Ha","حصان Horse 🐴"],
["خ","خاء Kha","خبز Bread 🍞"],["د","دال Dal","دجاجة Hen 🐔"],["ر","راء Ra","رمان Pomegranate"],
["س","سين Seen","سمكة Fish 🐟"],["ش","شين Sheen","شمس Sun ☀️"],["ص","صاد Sad","صقر Falcon 🦅"],
["ط","طاء Ta","طائرة Plane ✈️"],["ع","عين Ain","عنب Grapes 🍇"],["ف","فاء Fa","فيل Elephant 🐘"],
["ق","قاف Qaf","قمر Moon 🌙"],["ك","كاف Kaf","كتاب Book 📖"],["ل","لام Lam","ليمون Lemon 🍋"],
["م","ميم Meem","موز Banana 🍌"],["ن","نون Noon","نجمة Star ⭐"],["ه","هاء Ha","هلال Crescent 🌙"],
["و","واو Waw","وردة Rose 🌹"],["ي","ياء Ya","يد Hand ✋"]];
function pickOthers(rng,arr,idx,n){var pool=arr.map(function(_,i){return i}).filter(function(i){return i!==idx});return shuffle(pool,rng).slice(0,n)}
function lettersQuestion(rng,level){var idx=Math.floor(rng()*LETTERS.length);var it=LETTERS[idx];var kind=Math.floor(rng()*(level>=2?3:2));var others=pickOthers(rng,LETTERS,idx,3);
 if(kind===0)return{q:"ما اسم هذا الحرف؟ What letter is this?  « "+it[0]+" »",options:shuffle([it[1]].concat(others.map(function(i){return LETTERS[i][1]})),rng),answer:it[1]};
 if(kind===1)return{q:"أي كلمة تبدأ بحرف « "+it[0]+" »؟ Which word starts with « "+it[0]+" »?",options:shuffle([it[2]].concat(others.map(function(i){return LETTERS[i][2]})),rng),answer:it[2]};
 return{q:"ما أول حرف في كلمة « "+it[2].split(" ")[0]+" »؟ First letter of this word?",options:shuffle([it[0]].concat(others.map(function(i){return LETTERS[i][0]})),rng),answer:it[0]}}
/* ---- Shapes & Colors الأشكال والألوان ---- */
var SHAPES=[
["🔴","دائرة","Circle","أحمر","Red"],["🔵","دائرة","Circle","أزرق","Blue"],["🟢","دائرة","Circle","أخضر","Green"],
["🟦","مربع","Square","أزرق","Blue"],["🟥","مربع","Square","أحمر","Red"],["🟨","مربع","Square","أصفر","Yellow"],
["🟩","مربع","Square","أخضر","Green"],["🟪","مربع","Square","بنفسجي","Purple"],["🟧","مربع","Square","برتقالي","Orange"],
["🔺","مثلث","Triangle","أحمر","Red"],["⭐","نجمة","Star","أصفر","Yellow"],["❤️","قلب","Heart","أحمر","Red"],
["🧡","قلب","Heart","برتقالي","Orange"],["💚","قلب","Heart","أخضر","Green"],["💜","قلب","Heart","بنفسجي","Purple"],
["🟠","دائرة","Circle","برتقالي","Orange"],["🟡","دائرة","Circle","أصفر","Yellow"],["🟣","دائرة","Circle","بنفسجي","Purple"]];
function shapesQuestion(rng,level){var idx=Math.floor(rng()*SHAPES.length);var it=SHAPES[idx];var kind=Math.floor(rng()*(level>=3?4:3));
 var uniq=function(vals){return shuffle([...new Set(vals)],rng).slice(0,3)};
 if(kind===0){var o=uniq(SHAPES.filter(function(x){return x[1]!==it[1]}).map(function(x){return x[1]+" "+x[2]}));
   return{q:"ما هذا الشكل؟ "+it[0]+"  What shape is this?",options:shuffle([it[1]+" "+it[2]].concat(o),rng),answer:it[1]+" "+it[2]}}
 if(kind===1){var o2=uniq(SHAPES.filter(function(x){return x[3]!==it[3]}).map(function(x){return x[3]+" "+x[4]}));
   return{q:"ما لون هذا الشكل؟ "+it[0]+"  What color is this?",options:shuffle([it[3]+" "+it[4]].concat(o2),rng),answer:it[3]+" "+it[4]}}
 if(kind===2){var others=pickOthers(rng,SHAPES,idx,3);
   return{q:"اختر: "+it[1]+" "+it[3]+"  Choose the "+it[4].toLowerCase()+" "+it[2].toLowerCase(),options:shuffle([it[0]].concat(others.map(function(i){return SHAPES[i][0]})),rng),answer:it[0]}}
 var others2=pickOthers(rng,SHAPES,idx,3);var label=function(x){return x[1]+" "+x[3]+" "+x[4]+" "+x[2]};
 return{q:"ماذا ترى؟ "+it[0]+"  What do you see?",options:shuffle([label(it)].concat(others2.map(function(i){return label(SHAPES[i])})),rng),answer:label(it)}}
/* levels & star rating المستويات والنجوم */
function playerLevel(totalStars){return 1+Math.floor(totalStars/20)}
function starsToNext(totalStars){return 20-(totalStars%20)}
function roundRating(stars,mode){var max=mode==="memory"?8:10;var r=stars/max;return r>=0.8?3:r>=0.5?2:r>0?1:0}

function makeRound(mode,rng,baseLevel){var qs=[];var seen=new Set();var guard=0;
 while(qs.length<10&&guard++<300){var level=Math.min(3,(baseLevel||1)+Math.floor(qs.length/5));var q;
  if(mode==="math"||mode==="daily")q=mathQuestion(rng,level);
  else if(mode==="engineering")q=quizQuestion(ENG,rng);
  else if(mode==="islamic")q=quizQuestion(ISL,rng);
  else if(mode==="letters")q=lettersQuestion(rng,level);
  else if(mode==="shapes")q=shapesQuestion(rng,level);
  else q=patternQuestion(rng,level);
  if(!seen.has(q.q)){seen.add(q.q);qs.push(q)}}return qs}
var ICONS=["⭐","🌙","🕌","🚀","🐪","🌴","🍎","⚙️"];
function memoryDeck(rng){return shuffle(ICONS.concat(ICONS),rng)}
if(typeof module!=="undefined"&&module.exports){module.exports={mulberry,dateSeed,shuffle,mathQuestion,patternQuestion,quizQuestion,lettersQuestion,shapesQuestion,playerLevel,starsToNext,roundRating,makeRound,memoryDeck,ENG,ISL,LETTERS,SHAPES,ICONS}}
if(typeof document!=="undefined"){
var $=function(id){return document.getElementById(id)};
var store={get:function(k,d){try{var v=localStorage.getItem("smartstars_"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set:function(k,v){try{localStorage.setItem("smartstars_"+k,JSON.stringify(v))}catch(e){}}};
if(store.get("dark",false))document.body.classList.add("dark");
$("darkBtn").onclick=function(){document.body.classList.toggle("dark");store.set("dark",document.body.classList.contains("dark"))};
/* sound: OFF by default, opt-in short tones only (no music) الصوت صامت افتراضيًا */
var soundOn=store.get("sound",false);var audioCtx=null;
function paintSound(){$("soundBtn").innerHTML=soundOn?"🔊 <span>الصوت يعمل Sound on</span>":"🔇 <span>الصوت صامت Sound off</span>";$("soundBtn").setAttribute("aria-pressed",soundOn)}
paintSound();
$("soundBtn").onclick=function(){soundOn=!soundOn;store.set("sound",soundOn);paintSound();if(soundOn)beep(880,0.12)};
function beep(freq,dur){if(!soundOn)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
 var o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=freq;o.type="sine";
 g.gain.setValueAtTime(0.15,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+dur);
 o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+dur)}catch(e){}}
function jingle(ok){if(ok){beep(880,0.12);setTimeout(function(){beep(1174,0.16)},130)}else beep(220,0.2)}
/* chosen difficulty level المستوى المختار */
var chosenLevel=store.get("level",1);
function paintLevels(){document.querySelectorAll(".lvl").forEach(function(b){b.classList.toggle("on",+b.dataset.level===chosenLevel)})}
document.querySelectorAll(".lvl").forEach(function(b){b.onclick=function(){chosenLevel=+b.dataset.level;store.set("level",chosenLevel);paintLevels()}});
paintLevels();
function refreshStats(){$("high").textContent=store.get("high",0);$("totalStars").textContent=store.get("stars",0);
 $("dailyState").textContent=store.get("daily_"+dateSeed(),null)===null?"جديد New":"✔ "+store.get("daily_"+dateSeed(),0);
 var ts=store.get("stars",0);$("playerLevel").textContent=playerLevel(ts);
 $("levelProgress").style.width=((ts%20)/20*100)+"%";
 $("levelHint").textContent="⭐ "+starsToNext(ts)+" نجمة للمستوى التالي · "+starsToNext(ts)+" stars to next level";
 document.querySelectorAll("[data-best]").forEach(function(el){var b=store.get("best_"+el.dataset.best,0);el.textContent=b?"★".repeat(b)+"☆".repeat(3-b):""})}
refreshStats();
var deferred=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;$("installBtn").hidden=false});
$("installBtn").onclick=function(){if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null;$("installBtn").hidden=true})}};
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
var TITLES={math:"➕ نجوم الرياضيات",memory:"🧠 بطاقات الذاكرة",engineering:"⚙️ مهندس صغير",islamic:"🕌 نور المعرفة",pattern:"🔷 النمط الذكي",letters:"🔤 الحروف العربية Arabic Letters",shapes:"🎨 الأشكال والألوان Shapes & Colors",daily:"📅 تحدي اليوم"};
var S=null;
document.querySelectorAll(".mode").forEach(function(b){b.onclick=function(){start(b.dataset.mode)}});
function start(mode){var rng=mode==="daily"?mulberry(dateSeed()):mulberry(Date.now()%2147483647);
 S={mode:mode,rng:rng,level:chosenLevel,qs:mode==="memory"?[]:makeRound(mode,rng,chosenLevel),i:0,score:0,stars:0,lives:3,streak:0,time:chosenLevel===1?75:chosenLevel===3?45:60,lock:false,matched:0,open:[]};
 $("menu").hidden=true;$("result").hidden=true;$("play").hidden=false;$("modeTitle").textContent=TITLES[mode];
 $("board").hidden=mode!=="memory";$("answers").hidden=mode==="memory";$("question").hidden=mode==="memory";
 if(mode==="memory")buildBoard();else showQ();hud();
 clearInterval(S.tick);S.tick=setInterval(function(){S.time--;hud();if(S.time<=0)finish()},1000);
 window.scrollTo({top:$("play").offsetTop-70,behavior:"smooth"})}
function hud(){$("score").textContent=S.score;$("stars").textContent=S.stars;$("timer").textContent=Math.max(0,S.time);
 $("lives").textContent="❤️".repeat(Math.max(0,S.lives))+"🖤".repeat(3-Math.max(0,S.lives));
 $("level").textContent=S.level+" (+"+Math.floor(S.streak/3)+")";
 $("progress").style.width=(S.mode==="memory"?S.matched/8*100:S.i/10*100)+"%"}
function showQ(){var q=S.qs[S.i];$("question").textContent="("+(S.i+1)+"/10) "+q.q;$("feedback").textContent="";
 var box=$("answers");box.innerHTML="";q.options.forEach(function(opt){var b=document.createElement("button");b.textContent=opt;
  b.onclick=function(){answer(b,opt)};box.appendChild(b)});S.lock=false;hud()}
function answer(btn,opt){if(S.lock)return;S.lock=true;var q=S.qs[S.i];var right=String(opt)===String(q.answer);
 btn.classList.add(right?"right":"wrong");jingle(right);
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
   $("feedback").textContent="✅ زوج صحيح! Pair! ⭐";jingle(true);hud();if(S.matched===8)finish()}
  else{S.lives=Math.max(0,S.lives);setTimeout(function(){a.textContent="⭐";c.textContent="⭐";a.classList.remove("open");c.classList.remove("open");S.open=[];S.lock=false},800)}}}
function finish(){if(!S||S.done)return;S.done=true;clearInterval(S.tick);
 if(S.mode==="memory"&&S.matched===8)S.score+=S.time;
 var high=Math.max(store.get("high",0),S.score);store.set("high",high);
 var beforeLevel=playerLevel(store.get("stars",0));
 store.set("stars",store.get("stars",0)+S.stars);
 var rating=roundRating(S.stars,S.mode);S.rating=rating;
 if(rating>store.get("best_"+S.mode,0))store.set("best_"+S.mode,rating);
 var afterLevel=playerLevel(store.get("stars",0));S.levelUp=afterLevel>beforeLevel;S.playerLevel=afterLevel;
 jingle(S.score>=50);
 if(S.mode==="daily")store.set("daily_"+dateSeed(),S.score);
 $("play").hidden=true;$("result").hidden=false;
 $("resultTitle").textContent=S.score>=80?"🏆 بطل النجوم! Star Champion!":S.score>=50?"🎉 أحسنت! Well done!":"💪 حاول مرة أخرى! Try again!";
 $("resultStars").textContent="★".repeat(S.rating)+"☆".repeat(3-S.rating);
 $("shareMsg").textContent="";
 $("resultText").innerHTML=TITLES[S.mode]+"<br>النقاط Score: <b>"+S.score+"</b> ⭐ "+S.stars+" · المستوى Level "+S.level+
 "<br>مستواي العام My level: <b>"+S.playerLevel+"</b>"+(S.levelUp?" 🎉 ارتقيت مستوى! Level up!":"")+
 "<br>أعلى نتيجة High score: "+high;
 $("waBtn").href="https://wa.me/?text="+encodeURIComponent(shareText());
 refreshStats()}
$("quit").onclick=finish;
$("againBtn").onclick=function(){start(S.mode)};
$("menuBtn").onclick=function(){$("result").hidden=true;$("menu").hidden=false;refreshStats()};
function shareText(){return "⭐ نجوم الذكاء Smart Stars — "+TITLES[S.mode]+"\nنتيجتي My score: "+S.score+" نقطة points · "+"★".repeat(S.rating||0)+"☆".repeat(3-(S.rating||0))+" · مستواي Level "+(S.playerLevel||1)+"\nالعب مجانًا Play free: https://infohvac2005-blip.github.io/little-stars/game/"}
function copyScore(){var text=shareText();
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){$("shareMsg").textContent="📋 نُسخت نتيجتك! Score copied — الصقها أين تريد Paste it anywhere"});
 else $("shareMsg").textContent=text}
$("shareBtn").onclick=function(){var text=shareText();
 if(navigator.share)navigator.share({title:"نجوم الذكاء Smart Stars",text:text,url:"https://infohvac2005-blip.github.io/little-stars/game/"}).catch(function(){});
 else copyScore()};
$("copyBtn").onclick=copyScore;
}
