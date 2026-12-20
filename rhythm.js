// The same line score drives the stage, the replay and the sound check.
// Times are in performance seconds. Only the clock knows the playback speed.
let pace=1, sound=true, letterSound=true, mix=.63;
function delivery(who,text,phase,cardId='',event=''){
 const chars=Array.from(text);
 const hit=who==='R' && (
  (phase==='reply' && event!=='hold' && event!=='pickup' && (event==='release'||/[！!]|なんでやねん|やろ[。？]?$|かい[。？]?$/.test(text))) ||
  (phase==='closing' && text.startsWith('もうええわ！')));
 const soft=event==='hold'||/whisper|fear|sleep|cry|silence/i.test(cardId)||/耳打ち|小声|ひそひそ|恐る恐る/.test(text);
 const rush=!soft&&(/anger|rage|lecture|neverStop|apologize/i.test(cardId)||/ちょっと待っ|待て待て|[!！].+[!！]|[!?！？]{2}/.test(text));
 const song=text.includes('♪');
 const rate=soft ? .097 : rush ? .043 : song ? .093 : phase==='opening' ? .071 : phase==='acceptReply' ? .060 : .065;
 let time=0,inside=false,at=[],sounds=[],last=0;
 for(let i=0;i<chars.length;i++){
  const ch=chars[i],next=chars[i+1]||'';
  if(ch==='（')inside=true;
  at.push(hit?0:time);
  const vowel=inside||hit?-1:vowelIndex(ch,last);
  if(vowel>=0)last=vowel;
  sounds.push(vowel);
  let step=rate;
  if(inside)step=ch==='）' ? .18:.038;
  else if(ch==='…')step=next==='…' ? .16:.32;
  else if(/[、,]/.test(ch))step=rush ? .09:.174;
  else if(/[。！？!?]/.test(ch))step=phase==='own'&&!rush ? .28:rush ? .105:.215;
  else if(/[〜ー～]/.test(ch))step=.145;
  else if(/[っッ]/.test(ch))step=.082;
  else if(/\s/.test(ch))step=.044;
  else if(/[ゃゅょャュョぁぃぅぇぉ]/.test(ch))step*=.64;
  else if(phase==='own'&&i>=chars.length-5&&!rush&&!soft)step*=1.18;
  time+=step;
  if(ch==='）')inside=false;
 }
 const end=at.at(-1)||0;
 const hold=hit?clamp(.85+chars.length*.056,1.34,3.55):Math.max(duration(text)+(phase==='opening' ? .23:0),end+(soft ? .86:phase==='own' ? .65:.75));
 return {chars,at,sounds,hit,soft,rush,song,end,hold};
}
const kanaGroups=['ぁあかがさざただなはばぱまゃやらゎわ','ぃいきぎしじちぢにひびぴみりゐ','ぅうくぐすずつづぬふぶぷむゅゆるゔ','ぇえけげせぜてでねへべぺめれゑ','ぉおこごそぞとどのほぼぽもょよろを','んっ'];
function vowelIndex(c,last){
 if(/[ー〜～]/.test(c))return last;
 if(!/[\p{L}\p{N}]/u.test(c))return -1;
 let k=c>='ァ'&&c<='ヶ'?String.fromCharCode(c.charCodeAt(0)-96):c;
 let v=kanaGroups.findIndex(row=>row.includes(k));
 return v<0?c.codePointAt(0)%5:v;
}
// A short voiced grain, with two vowel resonances and a breath at the onset.
// All sounds, including the double transient of the slap, are synthesized locally.
const timbres={
 orthodox:[267,1.07], absurd:[316,1.22], schemer:[237,.99],
 instant:[184,.91], pickup:[204,.98], wait:[216,1.04]
};
function voiceGrain(data,hz,type,v){
 const [f0,scale]=timbres[type], [a,b]=[[790,1220],[315,2190],[360,1070],[495,1830],[475,895],[260,670]][v];
 const weights=Array.from({length:Math.min(16,Math.floor(hz*.44/f0))},(_,i)=>{
  const f=f0*(i+1)/scale;
  return (i===0 ? .75:i===1 ? .19:.045)+.68*Math.exp(-(((f-a)/178)**2))+.26*Math.exp(-(((f-b)/250)**2));
 });
 let phi=0,peak=.01,seed=17;
 for(let i=0;i<data.length;i++){
  const x=i/data.length,t=i/hz;
  phi+=Math.PI*2*f0*(1.046-.11*x+.018*Math.sin(x*5))/hz;
  let sample=0;
  for(let h=0;h<weights.length;h++)sample+=weights[h]*Math.sin(phi*(h+1)+h*.39);
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  sample+=(seed/2147483648-1)*.23*Math.exp(-t*205);
  data[i]=sample*Math.min(1,t/.0035)*Math.min(1,(1-x)*2.7)*Math.exp(-x*.91);
  peak=Math.max(peak,Math.abs(data[i]));
 }
 for(let i=0;i<data.length;i++)data[i]*=.31/peak;
}
function slapGrain(data,hz){
 let prev=0,low=0,peak=.01,seed=71;
 for(let i=0;i<data.length;i++){
  let t=i/hz;
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  let noise=seed/2147483648-1;
  low+=Math.min(1,8700/hz)*(noise-low);
  const snap=(noise-prev)*.40+low*1.4;
  const edge=t<.012?0:Math.exp(-(t-.012)*43);
  const body=Math.sin(2*Math.PI*(134*t+1.65*(1-Math.exp(-t*88))));
  let y=snap*(Math.exp(-t*99)+edge*.94+.10*Math.exp(-t*23))+body*.51*Math.exp(-t*38);
  data[i]=y*Math.min(1,t/.00055)*Math.min(1,(data.length-i)/130);
  peak=Math.max(peak,Math.abs(data[i]));prev=noise;
 }
 for(let i=0;i<data.length;i++)data[i]*=.89/peak;
}
const stageAudio=(()=>{
 let ctx,master,cache=new Map(),live=new Set(),lastGrain=null;
 function open(){
  if(!sound)return false;
  try{
   if(!ctx){
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return false;
    ctx=new Audio({latencyHint:'interactive'});master=ctx.createGain();master.gain.value=mix;master.connect(ctx.destination);
   }
   if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
   return true;
  }catch{return false}
 }
 function level(){
  if(master)master.gain.setTargetAtTime(sound?mix:0,ctx.currentTime,.005);
 }
 function silence(all=false){
  if(!ctx)return;
  for(const item of live){
   if(!all&&!item.speech)continue;
   const t=ctx.currentTime;
   item.gain.gain.cancelScheduledValues(t);
   item.gain.gain.setTargetAtTime(0,t,.002);
   try{item.node.stop(t+.012)}catch{}
  }
  lastGrain=null;
 }
 function play(node,gain,speech,t,end){
  const item={node,gain,speech};
  live.add(item);
  node.connect(gain).connect(master);
  node.onended=()=>{live.delete(item);gain.disconnect();node.disconnect()};
  node.start(t);if(end)node.stop(end);
  return item;
 }
 function grain(key,type,v,pitch,level){
  if(!open())return;
  const slap=key==='slap';
  let buf=cache.get(key);
  if(!buf){
   buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*(slap ? .19:.058)),ctx.sampleRate);
   if(slap)slapGrain(buf.getChannelData(0),ctx.sampleRate);
   else voiceGrain(buf.getChannelData(0),ctx.sampleRate,type,v);
   cache.set(key,buf);
  }
  const node=ctx.createBufferSource(),amp=ctx.createGain(),t=ctx.currentTime;
  node.buffer=buf;node.playbackRate.value=pitch;amp.gain.value=level;
  if(lastGrain&&live.has(lastGrain))lastGrain.gain.gain.setTargetAtTime(0,t,.004);
  lastGrain=play(node,amp,true,t);
 }
 function letter(u,i){
  const p=u.plan,v=p.sounds[i];
  if(!sound||!letterSound||v<0)return;
  const type=u.who==='R'?run?.duo?.partner||'instant':run?.duo?.boke||'orthodox';
  const q=p.chars[i+1],accent=q==='？'?2:q==='。'?-2:0;
  const melody=p.song?[0,2,4,7,4,2][i%6]:[0,.72,1.15,.23,-.65,.41][(u.id+i)%6];
  const pitch=2**((melody+accent+(p.soft?-1:p.rush?1:0))/12);
  grain(type+v,type,v,pitch,(p.soft ? .58:.9)*(v===5 ? .68:1));
 }
 function slap(){if(sound)grain('slap',null,0,1,1)}
 function chime(event){
  if(!open())return;
  const notes={tap:[660],card:[392,587],buy:[587,740,880],draw:[392,494,587,784,988,1175],hit:[523,659,784],miss:[294,247],win:[392,494,587,784,988,1175,1568],burst:[523,784,1047,1319],ready:[784,1047]}[event]||[440];
  notes.forEach((hz,i)=>{
   const t=ctx.currentTime+i*.068,o=ctx.createOscillator(),g=ctx.createGain();
   o.type='triangle';o.frequency.value=hz;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(event==='card' ? .046:.076,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.22);
   play(o,g,false,t,t+.24);
  });
 }
 function beat(lock,n){
  if(!open())return;
  const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
  const hz=lock?[0,330,392,523][n]:139+(n%2)*26;
  o.type=lock?'triangle':'sine';
  o.frequency.setValueAtTime(hz*1.6,t);o.frequency.exponentialRampToValueAtTime(hz,t+.026);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(lock ? .21:.16,t+.003);
  g.gain.exponentialRampToValueAtTime(.0001,t+(lock ? .25:.13));
  play(o,g,true,t,t+.27);
 }
 return {open,level,silence,letter,slap,chime,beat};
})();
function chime(event){stageAudio.chime(event)}

// A bubble occupies its final size immediately, even during a pause in the middle.
// Only the visible prefix changes. Assistive technology receives the full line once.
const tracks=new WeakMap();
function spoken(u){
 return u.cutSize!=null&&u.cutSize<u.plan.chars.length?u.plan.chars.slice(0,u.cutSize).join('')+'…':u.plan.chars.join('');
}
function setWords(track,n){
 const {words,chars,box}=track;
 speechLayout.reveal(track,n);
 track.n=n;
 if(n===chars.length){
  track.finished=true;
  words.parentNode.classList.remove('writing');
  if(box.id==='dialogue')$('nextLine').textContent='次のセリフ';
 }
}
function writeLetters(box,t){
 const tr=tracks.get(box);
 if(!tr||tr.finished)return t;
 const p=tr.u.plan;
 let j=tr.n,syllable=-1;
 while(j<tr.chars.length && (p.at[j]??p.end)<=t){
  // Don't drop syllables on a slow frame. Carry the next onset into the next paint.
  if(p.sounds[j]>=0){
   if(syllable>=0){t=p.at[j]-.001;break}
   syllable=j;
  }
  j++;
 }
 if(j===tr.n)return t;
 setWords(tr,j);
 if(syllable>=0)stageAudio.letter(tr.u,syllable);
 return t;
}
function revealText(box){
 const tr=tracks.get(box);
 if(!tr||tr.finished)return false;
 setWords(tr,tr.chars.length);
 stopVoice();
 return true;
}
function displayDialogue(box,list,animate=true,redraw=false){
 const cur=list.at(-1);
 if(!cur)return;
 const old=tracks.get(box);
 if(!redraw&&old?.u===cur){
  if(!animate&&!old.finished)setWords(old,old.chars.length);
  return;
 }
 const hit=cur.plan.hit, typing=animate&&!hit;
 const mood=hit?'punch':cur.plan.soft?'soft':cur.plan.song?'song':cur.plan.rush?'rush':'plain';
 box.dataset.delivery=mood;
 const size=Array.from(spoken(cur)).length;
 box.dataset.length=size<=14?'short':size>30?'long':'normal';
 box.innerHTML=list.map((u,i)=>{
  const active=i===list.length-1,partner=u.who==='R',line=esc(spoken(u));
  const role=box.id==='testDialogue'?(partner?'相方':'自分'):actorName(u.who)+(partner?'（相方）':'（自分）');
  const caption=active?(hit?'ツッコミ！':''):u.cut?'割り込み':'ひとつ前';
  const state=active?'current'+(animate?' newUtterance':'')+(hit?' retort':'')+(typing?' writing':''):'previous';
  return '<div class="bubble '+(partner?'partner ':'')+state+(u.cut?' cut':'')+'"><small><span>'+role+'</span><em>'+caption+'</em></small><span class="read-line">'+line+'</span><span class="words" aria-hidden="true">'+(active?'':line)+'</span></div>';
 }).join('');
 const chars=Array.from(spoken(cur));
 const tr={box,u:cur,words:box.querySelector('.current .words'),chars,n:typing?0:chars.length,finished:!typing};
 tracks.set(box,tr);
 speechLayout.prepare(tr);
 if(box.id==='dialogue')$('nextLine').textContent=typing?'全文表示':'次のセリフ';
 if(!animate)return;
 stageAudio.silence();
 if(hit)stageAudio.slap();
 else writeLetters(box,0);
 if(box.id!=='repDialogue'&&voice)say(spoken(cur),cur.who==='R');
}
function renderSpeech(){
 if(s.skipIntro&&s.opening)return;
 displayDialogue($('dialogue'),s.transcript.slice(-2),!['ready','reaction'].includes(s.phase));
}
function revealOnStage(){
 if(!s||paused||modalMode||s.ended||!revealText($('dialogue')))return false;
 // Give the player a beat to read after tapping to show a line.
 s.phaseLeft=Math.max(.65,Math.min(s.phaseLeft,1.25));
 return true;
}

let sample=null;
function demoStart(){
 stopVoice();stageAudio.open();
 const make=(who,line,id,phase)=>({who,line,id,plan:delivery(who,line,phase)});
 const a=make('L','毎朝、目覚ましが鳴る前に……僕が起こします。',1,'own');
 const b=make('R','お前が起こすんかい！',2,'reply');
 sample={list:[a,b],elapsed:0};
 $('testDialogue').classList.remove('untested');
 $('tryTempo').textContent='もう一度試す';
 displayDialogue($('testDialogue'),[a]);
}
function demoTick(dt){
 if(!sample||modalMode!=='sound')return;
 const sampleBox=$('testDialogue');
 sample.elapsed=writeLetters(sampleBox,sample.elapsed+dt*pace);
 if(sample.elapsed>=sample.list[0].plan.end+.48){
  displayDialogue(sampleBox,sample.list);
  sample=null;
 }
}
function syncSound(){
 for(const id of ['welcomeSound','voice','repVoice']){
  const b=$(id);if(!b)continue;
  b.classList.toggle('on',sound);b.textContent='音 '+(sound?'ON':'OFF');
  b.setAttribute('aria-label',id==='repVoice'?(sound?'消音する':'音を出す'):'音声・演出の設定');
 }
}
function setAudio(on){
 sound=on;if(sound&&mix===0)mix=.63;
 if(sound)stageAudio.open();else {stopVoice();stageAudio.silence(true)}
 stageAudio.level();syncSound();
 if($('sfx')){
  $('sfx').checked=sound;
  $('volume').value=Math.round(mix*100);
  $('amount').textContent=$('volume').value+'%';
 }
}
function soundPanel(){
 modal(`<h2>音とテンポ</h2>
 <div class="setting"><label for="sfx">ゲーム音</label><input type="checkbox" id="sfx" ${sound?'checked':''}></div>
 <div class="setting"><label for="volume">音量</label><input type="range" min="0" max="100" value="${Math.round(mix*100)}" id="volume"><output id="amount" for="volume">${Math.round(mix*100)}%</output></div>
 <div class="setting"><label for="lineMode">セリフの声</label><select id="lineMode"><option value="letter" ${letterSound?'selected':''}>一文字ずつ</option><option value="tts" ${voice?'selected':''} ${'speechSynthesis'in window?'':'disabled'}>端末で読み上げ</option><option value="none" ${!letterSound&&!voice?'selected':''}>声なし</option></select></div>
 <div class="setting"><label for="pace">会話の速さ</label><select id="pace">${[.75,1,1.25,1.5,2].map(n=>'<option value="'+n+'" '+(pace===n?'selected':'')+'>'+n+' 倍</option>').join('')}</select></div>
 <div class="dialogue untested" id="testDialogue" aria-live="polite"><div class="audition"><img src="${sprite(run?.duo?.boke||'orthodox')}" alt="">${glyph('mic')}<img src="${sprite(run?.duo?.partner||'instant')}" alt=""></div></div>
 <button class="secondary" id="tryTempo">掛け合いを試す</button>${backButton()}`,'sound');
 $('sfx').onchange=e=>{setAudio(e.target.checked);if(sound)chime('tap')};
 $('volume').oninput=e=>{mix=Number(e.target.value)/100;setAudio(mix>0)};
 $('volume').onchange=()=>{if(!sample)chime('tap')};
 $('lineMode').onchange=e=>{stopVoice();voice=e.target.value==='tts';letterSound=e.target.value==='letter'};
 $('pace').onchange=e=>pace=Number(e.target.value);
 $('tryTempo').onclick=demoStart;
 $('back').onclick=goBack;
}
