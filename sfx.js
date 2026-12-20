'use strict';
// 効果音・拍手・「ポコポコ」演出（judges.js の後に読み込む）
// ・ボケがウケたとき、ゲージがたまるように「ぽよっ」という音が下から上へ順に上っていき、最後に鈴が鳴る
//   小は3段、中は5段＋キラキラ、大は9段＋シャーン＋拍手。音はド・レ・ミ・ソ・ラだけを使う
//   ゲーム本体のウケたときのチャイムは、この音に置き換える
// ・導入と終演の「パチパチパチ！」で拍手を鳴らす
// ・自分の番になったとき、ボタンと札をポコポコと順に出し、ポコッという音を重ねる
// 音はすべてブラウザの中で合成する（音声ファイル不要）。ゲームの「音 ON/OFF」と音量に従う。
// 録音素材を使いたいときは、FILES に「キー: ファイルのパス」を書くと、そのキーは合成音の代わりにファイルを鳴らす。
(function(){
 const FILES={/* 例：'hit-big':'sfx/hit-big.mp3','hit-mid':'sfx/hit-mid.mp3','hit-small':'sfx/hit-small.mp3','applause':'sfx/applause.mp3' */};
 let ctx=null,out=null;const cache=new Map(),files=new Map();
 function open(){
  if(typeof sound!=='undefined'&&!sound)return false;
  try{
   if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;ctx=new A();out=ctx.createGain();out.connect(ctx.destination)}
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   out.gain.value=typeof mix==='number'?mix:.6;
   return true;
  }catch(e){return false}
 }
 // ---- 合成 ----
 const SR=22050;
 function rnd(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296}}
 function bandpass(sig,f,q){ // 2次のバンドパス（RBJ）
  const w=2*Math.PI*f/SR,a=Math.sin(w)/(2*q),c=Math.cos(w),b0=a/(1+a),b2=-a/(1+a),a1=-2*c/(1+a),a2=(1-a)/(1+a);
  const o=new Float32Array(sig.length);let x1=0,x2=0,y1=0,y2=0;
  for(let i=0;i<sig.length;i++){const x=sig[i],y=b0*x+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;o[i]=y}
  return o;
 }
 // 楽器の音（すべて SR のサンプル列で作る）
 function room(buf){ // 残響の代わりに、軽くなめらかにするだけ（遅延の響きは音程を生むので使わない）
  const o=new Float32Array(buf.length);let y=0;
  for(let i=0;i<buf.length;i++){y+=0.55*(buf[i]-y);o[i]=y}
  return o;
 }
 function finish(sig,peak){
  let m=0;for(const v of sig)m=Math.max(m,Math.abs(v));
  const k=m?peak/m:0,fade=Math.floor(0.25*SR);
  for(let i=0;i<sig.length;i++){sig[i]*=k;const r=sig.length-i;if(r<fade)sig[i]*=r/fade}
  const b=ctx.createBuffer(1,sig.length,SR);b.getChannelData(0).set(sig);return b;
 }
 function add(sig,at,part,amp=1){const t=Math.floor(at*SR);for(let i=0;i<part.length&&t+i<sig.length;i++)sig[t+i]+=part[i]*amp}
 function bell(f,dur=0.7){ // 鈴・グロッケン：基音と整数倍の倍音だけ（濁らない）
  const n=Math.floor(dur*SR),o=new Float32Array(n);
  for(let i=0;i<n;i++){const t=i/SR,env=Math.min(1,t/0.002)*Math.exp(-t/(dur*0.28));o[i]=env*(Math.sin(2*Math.PI*f*t)+0.35*Math.sin(2*Math.PI*2*f*t)*Math.exp(-t/0.08)+0.12*Math.sin(2*Math.PI*3*f*t)*Math.exp(-t/0.04))}
  return o;
 }
 function clap(R){ // 手拍子：短いノイズを3回重ねる
  const n=Math.floor(0.14*SR),o=new Float32Array(n);
  for(const d of [0,0.009,0.018]){const t0=Math.floor(d*SR);for(let i=t0;i<n;i++){const t=(i-t0)/SR;o[i]+=(R()*2-1)*Math.exp(-t/(d===0.018?0.03:0.006))}}
  return bandpass(o,1300,0.8);
 }
 function shaker(R,dur=0.18){ // シャカッ
  const n=Math.floor(dur*SR),o=new Float32Array(n);let y=0;
  for(let i=0;i<n;i++){const t=i/SR,x=R()*2-1;y=0.6*y+0.4*x;o[i]=(x-y)*Math.sin(Math.PI*t/dur)}
  return o;
 }
 function cymbal(R,dur=1.1){ // シャーン（高い音だけのノイズ）
  const n=Math.floor(dur*SR),o=new Float32Array(n);let y=0;
  for(let i=0;i<n;i++){const t=i/SR,x=R()*2-1;y=0.75*y+0.25*x;o[i]=(x-y)*Math.min(1,t/0.004)*Math.exp(-t/(dur*0.3))}
  return o;
 }
 function bubble(f,dur=0.075){ // 「ぽよっ」：下から上へ一気に上がる短い音（泡がはじけるような音）
  const n=Math.floor(dur*SR),o=new Float32Array(n);let ph=0;
  for(let i=0;i<n;i++){const t=i/SR,fr=f*Math.pow(1.5,t/dur)*0.82;ph+=fr/SR;const env=Math.min(1,t/0.003)*Math.exp(-t/(dur*0.45));o[i]=env*(Math.sin(2*Math.PI*ph)+0.22*Math.sin(4*Math.PI*ph))}
  return o;
 }
 // ド・レ・ミ・ソ・ラ（明るい音だけの音階）を下から順に上る
 const STEPS=[523.3,587.3,659.3,784,880,1046.5,1174.7,1318.5,1568,1760,2093];
 const C6=1046.5,E6=1318.5,G6=1568,C7=2093;
 function hit(kind,seed){
  const R=rnd(seed),k={small:{n:3,len:0.7,peak:0.42},mid:{n:5,len:1.0,peak:0.55},big:{n:9,len:1.8,peak:0.65}}[kind];
  const o=new Float32Array(Math.floor(k.len*SR));
  // ゲージがポコポコたまるように：だんだん速く、だんだん大きく、だんだん高く
  let t=0,gap=0.075;
  for(let i=0;i<k.n;i++){add(o,t,bubble(STEPS[i],0.075),0.35+0.65*(i+1)/k.n);t+=gap;gap*=0.9}
  if(kind==='small')add(o,t,bell(STEPS[k.n],0.5),0.18);
  if(kind==='mid'){[C6,E6,G6].forEach(f=>add(o,t,bell(f,0.8),0.12));add(o,t,shaker(R),0.22)}
  if(kind==='big'){[C6,E6,G6,C7].forEach(f=>add(o,t,bell(f,1.0),0.12));add(o,t,cymbal(R),0.3);add(o,t+0.02,clap(R),0.4);add(o,t+0.14,clap(R),0.4)}
  return finish(o,k.peak);
 }
 function applause(seed,secs=2.2,dense=160){
  const R=rnd(seed),len=Math.floor(secs*SR),sig=new Float32Array(len);
  for(let k=0;k<dense;k++){
   const u=R(),t=Math.floor((u*u*0.4+R()*0.6)*(secs-0.3)*SR),n=Math.floor((0.006+R()*0.008)*SR),a=0.4+R()*0.6;
   const burst=new Float32Array(n);for(let i=0;i<n;i++)burst[i]=(R()*2-1)*Math.exp(-i/(0.0025*SR));
   const f=bandpass(burst,1100+R()*1400,0.9);
   for(let i=0;i<n&&t+i<len;i++)sig[t+i]+=f[i]*a;
  }
  return finish(room(sig),0.5);
 }
 function get(key,make){if(!cache.has(key))cache.set(key,make());return cache.get(key)}
 async function loadFile(key){
  if(files.has(key))return files.get(key);
  const p=FILES[key]?fetch(FILES[key]).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(a=>ctx.decodeAudioData(a)).catch(()=>null):Promise.resolve(null);
  files.set(key,p);return p;
 }
 async function play(key,make,vol=1,when=0,v=0){
  if(!open())return;
  const file=FILES[key]?await loadFile(key):null;
  const b=file||get(key+'#'+(v===0?'w':v),make);
  const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=vol;s.connect(g).connect(out);s.start(ctx.currentTime+when);
 }
 let variant=0,lastClap=0;
 window.sfxHit=function(kind){
  const v=(variant++)%3;
  play('hit-'+kind,()=>hit(kind,1234+v*977),1,0,v);
  if(kind==='big')play('applause',()=>applause(77+v),0.6,0.6,v);
 };
 window.sfxApplause=function(){const now=performance.now();if(now-lastClap<2500)return;lastClap=now;play('applause',()=>applause(99),0.8,0,0)};
 function pop(i){ // 自分の番のポコポコ：ボタンと札1つにつき1音、下から上へ
  if(!open())return;
  const hz=STEPS[Math.min(i,STEPS.length-1)],t=ctx.currentTime+i*0.055,o=ctx.createOscillator(),g=ctx.createGain();
  o.type='sine';o.frequency.setValueAtTime(hz*0.82,t);o.frequency.exponentialRampToValueAtTime(hz*1.23,t+0.06);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.07,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+0.09);
  o.connect(g).connect(out);o.start(t);o.stop(t+0.1);
 }
 // ---- ゲームへのつなぎ ----
 // ゲーム本体のウケたときのチャイム（hit・burst）は、この効果音に置き換える（2つのメロディが重ならないように）
 const bell0=chime;
 chime=function(ev){if(ev==='hit'||ev==='burst')return;return bell0(ev)};
 const cele=celebrate;
 celebrate=function(res){
  cele(res);
  // スベり（bad）は静かにする。受けて続けるなどの小さな加点（4pt以下）では鳴らさない
  if(!res||res.bad||!(res.gain>=5))return;
  const big=$('stage')?.classList.contains('big-hit')||res.gain>=23;
  sfxHit(big?'big':res.gain>=12?'mid':'small');
 };
 function watch(){
  const reaction=$('reaction'),desk=$('desk');
  if(!reaction||!desk)return setTimeout(watch,300);
  let last=reaction.textContent;
  new MutationObserver(()=>{const t=reaction.textContent;if(t!==last){if(/パチパチ/.test(t)&&!(typeof paused!=='undefined'&&paused))sfxApplause();last=t}}).observe(reaction,{childList:true,characterData:true,subtree:true});
  let prev=desk.dataset.state;
  new MutationObserver(()=>{
   const st=desk.dataset.state;
   if(st!==prev&&prev==='wait'&&(st==='ready'||st==='cut')){
    const items=[...desk.querySelectorAll('.basicbtn'),...desk.querySelectorAll('#hand .action:not(.slotempty)')];
    items.forEach((el,i)=>el.style.setProperty('--pk',(i*0.055)+'s'));
    desk.classList.remove('pk-pop');void desk.offsetWidth;desk.classList.add('pk-pop');
    clearTimeout(desk._pk);desk._pk=setTimeout(()=>desk.classList.remove('pk-pop'),900);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)items.forEach((el,i)=>pop(i));
   }
   prev=st;
  }).observe(desk,{attributes:true,attributeFilter:['data-state']});
 }
 // 最初の操作のあとに、効果音と拍手を少しずつ先に作っておく（初回に鳴るまでの遅れを防ぐ）
 addEventListener('pointerdown',function warm(){
  removeEventListener('pointerdown',warm);
  const jobs=[['hit-small',()=>hit('small',1234)],['hit-mid',()=>hit('mid',1234)],['hit-big',()=>hit('big',1234)],['applause',()=>applause(99)]];
  const step=()=>{if(!open())return;const j=jobs.shift();if(!j)return;if(!FILES[j[0]])get(j[0]+'#w',j[1]);setTimeout(step,120)};
  setTimeout(step,400);
 },{passive:true});
 watch();
})();
