'use strict';
// 初回ガイド（gauge.js の後に読み込む）
// 最初の「あなたの番」で、ゲージ・ボタン・札の意味だけを4ステップで案内する。勝ち方は書かない。
// 画面のどこをタップしても次へ。スキップ可。表示は最初のプレイだけ（「遊び方」から見直せる）。
(function(){
 const KEY='manzai.firstGuide.v1';
 const seen=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
 const remember=()=>{try{localStorage.setItem(KEY,'1')}catch(e){}};
 const steps=[
  {target:'expectInfo',title:'期待',body:'お客さんが次のボケを待つ気持ち。<br>「受けて続ける」や自然な小ボケの直後なら、<b>期待35以上</b>で大ボケのチャンス。'},
  {target:'tensionInfo',title:'ズレ',body:'「乗っかる」などで話を広げるとたまるよ。<br><b>ズレ23以上</b>で大ボケ・回収系の札が来やすくなる。<br>さらに<b>期待50以上</b>なら、話に合う大ボケに<b>最大＋26点</b>！'},
  {target:'.basicbar',title:'2つのボタン',body:'<b>軽くボケる</b>　手札の小ボケと合わせて3連続目から客席が慣れる。<br><b>受けて続ける</b>　ボケずに相方の話を受けて、期待を上げる。'},
  {target:'hand',title:'札',body:'タップで説明、もう一度タップで使う。<br>大ボケの札で大きな笑いを狙おう。'}
 ];
 let layer=null,index=0,done=seen();
 const find=t=>t.startsWith('.')?document.querySelector(t):$(t);
 function place(){
  if(!layer)return;
  const st=steps[index],el=find(st.target);if(!el)return close();
  const spot=layer.querySelector('.fg-spot'),tip=layer.querySelector('.fg-tip');
  const r=el.getBoundingClientRect(),pad=6,vw=innerWidth,vh=innerHeight;
  Object.assign(spot.style,{left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'});
  const w=Math.min(330,vw-24);tip.style.width=w+'px';
  const left=Math.max(12,Math.min(vw-w-12,r.left+r.width/2-w/2));tip.style.left=left+'px';
  const below=r.top+r.height/2<vh/2;
  tip.style.top=below?Math.min(vh-tip.offsetHeight-12,r.bottom+pad+12)+'px':Math.max(12,r.top-pad-12-tip.offsetHeight)+'px';
  tip.classList.toggle('below',below);
 }
 function show(){
  const st=steps[index],el=find(st.target);
  if(el)el.scrollIntoView({block:'nearest'});
  const tip=layer.querySelector('.fg-tip');
  tip.querySelector('.fg-title').textContent=st.title;
  tip.querySelector('.fg-body').innerHTML=st.body;
  tip.querySelector('.fg-count').textContent=(index+1)+' / '+steps.length;
  tip.querySelector('.fg-next').textContent=index<steps.length-1?'次へ':'はじめる';
  requestAnimationFrame(place);
  tip.querySelector('.fg-next').focus({preventScroll:true});
 }
 function next(){if(index<steps.length-1){index++;show()}else close()}
 function close(){
  if(!layer)return;
  layer.remove();layer=null;remember();done=true;
  removeEventListener('keydown',keys,true);removeEventListener('resize',place);removeEventListener('scroll',place,true);
 }
 function keys(e){
  if(!layer)return;
  e.stopPropagation();
  if(['Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();next()}
  else if(e.key==='ArrowLeft'&&index>0){e.preventDefault();index--;show()}
  else if(e.key==='Escape'){e.preventDefault();close()}
  else if(e.key!=='Tab')e.preventDefault();
 }
 window.startFirstGuide=function(){
  if(layer||!s||!$('expectInfo'))return;
  index=0;
  layer=document.createElement('div');layer.className='fg-layer';
  layer.innerHTML='<div class="fg-spot"></div><div class="fg-tip" role="dialog" aria-modal="true" aria-labelledby="fgTitle"><div class="fg-head"><b class="fg-title" id="fgTitle"></b><span class="fg-count"></span></div><p class="fg-body"></p><div class="fg-foot"><button type="button" class="fg-skip">スキップ</button><button type="button" class="fg-next"></button></div></div>';
  layer.addEventListener('click',e=>{if(e.target.closest('.fg-skip'))close();else next()});
  document.body.append(layer);
  addEventListener('keydown',keys,true);addEventListener('resize',place);addEventListener('scroll',place,true);
  show();
 };
 const original=updateMeters;
 updateMeters=function(live){
  original(live);
  if(!window.festival?.demo&&!done&&!layer&&s&&s.phase==='ready'&&!s.opening&&canAct())queueMicrotask(()=>{if(!done&&!layer&&s?.phase==='ready'&&canAct())startFirstGuide()});
 };
 const book=openPlaybook;
 openPlaybook=function(){
  book();
  const box=document.querySelector('.book');
  if(box&&s&&!s.ended){
   const b=document.createElement('button');b.className='secondary';b.type='button';b.textContent='ゲージとボタンの説明をもう一度見る';
   b.onclick=()=>{goBack();setTimeout(startFirstGuide,60)};
   box.insertBefore(b,box.querySelector('#back'));
  }
 };
})();
