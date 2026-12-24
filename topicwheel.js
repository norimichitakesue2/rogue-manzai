'use strict';
// お題ルーレット。舞台ごとに、ネタ合わせの前に1回まわしてお題を決める。
// ・盤に並ぶのは、この大会でまだやっていないお題。決勝だけ「コンビ解散」が大きめの枠で入る
// ・当たる確率は枠の広さどおり。まわすたびに、その場で決める
// ・舞台ごとに1回だけまわし直せる（外れたお題は盤から消える）
// ・決まったお題は run.wheel に残るので、開演前に戻っても、再挑戦しても変わらない
// ・シェアのリンクで届いたお題の舞台は、まわさずにそのお題で始める
const wheelNames=['物件の内見','ファミレス','会社の面接','温泉旅館','無人島','結婚式','タイムマシン','昨日の話','スポーツ','コンビ解散'];
const wheelColors=['#e2574c','#f0a63a','#3f9e8c','#4a78c9','#8d5bc0','#e27da0','#58a84f','#c9683a','#3d8fb0','#ffd24a'];
let wheelInvite=null;
const wheelDone=()=>!!run?.wheel?.[run.stage]?.done;
function wheelSlots(skip){
 const played=run.order.slice(0,run.stage);
 const list=packs.map((p,i)=>({p,i,w:p.finalOnly?3:1})).filter(x=>x.p!==skip&&!played.includes(x.p)&&(!x.p.finalOnly||isFinal()));
 const total=list.reduce((n,x)=>n+x.w,0);
 let at=0;
 for(const x of list){x.from=at/total;at+=x.w;x.to=at/total}
 return list;
}
function wheelSet(p){
 const i=run.order.indexOf(p);
 if(i>run.stage)run.order[i]=run.order[run.stage];
 run.order[run.stage]=p;
}
function drawWheel(canvas,list){
 const n=680,c=n/2,R=c-10,g=canvas.getContext('2d');
 canvas.width=canvas.height=n;
 const disc=(r,color)=>{g.fillStyle=color;g.beginPath();g.arc(c,c,r,0,7);g.fill()};
 disc(R+8,'#160d24');disc(R+2,'#ffcf5b');disc(R-22,'#6b2b35');
 for(let i=0;i<32;i++){const a=i*Math.PI/16;g.fillStyle=i%2?'#fff7cf':'#c8542f';g.beginPath();g.arc(c+Math.cos(a)*(R-10),c+Math.sin(a)*(R-10),6.5,0,7);g.fill()}
 const inner=R-26;
 for(const x of list){
  const a=x.from*2*Math.PI-Math.PI/2,b=x.to*2*Math.PI-Math.PI/2;
  g.fillStyle=wheelColors[x.i];g.beginPath();g.moveTo(c,c);g.arc(c,c,inner,a,b);g.closePath();g.fill();
  g.strokeStyle='#241232';g.lineWidth=6;g.stroke();
 }
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 for(const x of list){
  g.save();g.translate(c,c);g.rotate((x.from+x.to)*Math.PI);
  const text=[...wheelNames[x.i]],size=Math.min(x.w>1?44:37,205/text.length),gold=x.p.finalOnly;
  g.font='700 '+size+'px "Yose Maru","Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans CJK JP",sans-serif';
  text.forEach((ch,k)=>{
   g.save();g.translate(0,-inner+18+size*(k+.5));
   if(ch==='ー')g.rotate(Math.PI/2);
   g.lineWidth=8;g.strokeStyle=gold?'#fff3b8':'#241232';g.fillStyle=gold?'#7a1f2b':'#fffbe8';
   g.strokeText(ch,0,0);g.fillText(ch,0,0);g.restore();
  });
  g.restore();
 }
 disc(62,'#160d24');disc(55,'#ffcf5b');disc(44,'#8f2f3b');
}
function showWheel(){
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 run.wheel??={};
 const state=run.wheel[run.stage]??={done:false,left:1};
 let list=wheelSlots(),turned=0,frame=0,spinning=null;
 modal(`<header class="rh-head"><button id="twBack" type="button">‹ 戻る</button><h2>お題ルーレット</h2><span>${venues[run.stage].name}</span></header>
 <div class="tw-board"><i class="tw-pin" aria-hidden="true"></i><canvas class="tw-wheel" role="img"></canvas></div>
 <div class="tw-result" role="status" aria-live="polite"><small>${isFinal()?'決勝だけのお題も入ってるで！':'何のネタになるかは、まわしてのお楽しみ！'}</small><strong>お題は？？？</strong></div>
 <button class="primary" id="twSpin">ルーレットをまわす</button>
 <button class="secondary" id="twAgain" hidden>もう1回だけまわし直す</button>
 ${window.topicPick?`<label class="tw-test">確認用：お題を選ぶ<select id="pickTopic"><option value="">―</option>${list.map(x=>`<option value="${x.i}">${esc(x.p.title)}</option>`).join('')}</select></label>`:''}`,'wheel');
 const wheel=document.querySelector('.tw-wheel'),pin=document.querySelector('.tw-pin'),box=document.querySelector('.tw-result'),go=$('twSpin'),again=$('twAgain'),back=$('twBack'),pickBox=$('pickTopic');
 const live=()=>modalMode==='wheel'&&wheel.isConnected;
 const paint=()=>{drawWheel(wheel,list);wheel.setAttribute('aria-label','お題の盤：'+list.map(x=>wheelNames[x.i]).join('、'))};
 const turn=deg=>{turned=deg;wheel.style.transform='rotate('+deg+'deg)'};
 paint();document.fonts?.load('700 20px "Yose Maru"').then(()=>{if(live())paint()}).catch(()=>{});
 function land(x,quiet=false){
  cancelAnimationFrame(frame);spinning=null;
  wheelSet(x.p);state.done=true;
  box.classList.add('hit');
  box.innerHTML='<small>'+(x.p.finalOnly?'決勝限定のお題！':'今回のお題は')+'</small><strong>'+esc(x.p.title)+'</strong>';
  go.textContent='このお題でネタ合わせ';go.disabled=false;back.disabled=false;
  again.hidden=state.left<1;
  if(pickBox)pickBox.disabled=false;
  if(!quiet){chime('win');if(!calm)confetti($('modal'),18)}
  go.focus({preventScroll:true});
 }
 function spin(){
  if(spinning)return;
  const at=Math.random(),x=list.find(q=>at<q.to)||list.at(-1);
  const from=turned%360,goal=from+360*5+((360-at*360-from)%360+360)%360;
  if(calm){turn(goal);land(x);return}
  box.classList.remove('hit');
  box.innerHTML='<small>タップで止める</small><strong>何が出るかな…</strong>';
  go.textContent='ストップ！';again.hidden=true;back.disabled=true;if(pickBox)pickBox.disabled=true;
  // 枠の境目を越えるたびに、針がはねて音が鳴る
  const slot=deg=>{const q=((360-deg%360)%360)/360;return list.findIndex(z=>q<z.to)};
  let start=performance.now(),last=slot(from),sounded=0,length=4300,a=from;
  spinning={x,stop(){
   // 早く止めても、行き先は変えない。残りを短く回して止める
   if(this.stopped)return;this.stopped=true;
   a=turned;start=performance.now();
   const rest=((goal-a)%360+360)%360;
   a=goal-rest-(rest<140?360:0);length=1150;
  }};
  chime('buy');
  const step=now=>{
   if(!live())return;
   const k=Math.min(1,Math.max(0,(now-start)/length)),e=1-(1-k)**(spinning.stopped?2.4:3.4);
   turn(a+(goal-a)*e);
   const here=slot(turned);
   if(here!==last){
    last=here;
    if(now-sounded>55){sounded=now;stageAudio.beat(false,here);pin.animate([{transform:'rotate(-17deg)'},{transform:'none'}],{duration:110,easing:'ease-out'})}
   }
   if(k<1)frame=requestAnimationFrame(step);else land(x);
  };
  frame=requestAnimationFrame(step);
 }
 go.onclick=()=>{
  if(spinning){spinning.stop();return}
  if(state.done){chime('tap');showRehearsal();return}
  spin();
 };
 document.querySelector('.tw-board').onclick=()=>{if(spinning)spinning.stop();else if(!state.done)spin()};
 again.onclick=()=>{
  if(spinning||state.left<1)return;
  state.left--;
  list=wheelSlots(run.order[run.stage]);state.done=false;paint();spin();
 };
 back.onclick=()=>{if(spinning)return;chime('tap');showLobby()};
 if(pickBox)pickBox.onchange=()=>{const x=wheelSlots().find(q=>q.i===+pickBox.value);if(pickBox.value!==''&&x&&!spinning){list=wheelSlots();paint();turn(360-(x.from+x.to)*180);land(x,true)}};
}
(()=>{
 // ルーレットの前は、控えのお題を画面に出さない
 const order=tourOrder;
 tourOrder=function(){
  const p=invitedTopic,list=order.apply(this,arguments);
  wheelInvite=p?list.indexOf(p):null;
  return list;
 };
 const lobby=showLobby;
 showLobby=function(...a){
  if(run&&wheelInvite!=null){(run.wheel??={})[wheelInvite]={done:true,left:0,invited:true};wheelInvite=null}
  const out=lobby.apply(this,a);
  if(!wheelDone())$('stageStart').textContent='お題ルーレットへ';
  return out;
 };
 const room=showRehearsal;
 showRehearsal=function(...a){return wheelDone()?room.apply(this,a):showWheel()};
})();
