'use strict';
// 結果画面の下のほうの演出を、画面に入りきってから始める（first.js の後に読み込む）
// もとは結果画面を開いた瞬間に、経験値バーがたまる動き・LEVEL UP・スキル獲得のポンが約1.3秒で終わっていた。
// スマホでは「ふたりの成長」が画面の下のほうにあるので、スクロールして見たときには終わっていた。
// ・それぞれの枠は、枠全体が画面に入りきるまで隠して待つ（枠が画面より高いときは、見える高さいっぱいに入ったとき）
// ・ふたりの成長：①枠がふわっと出る → ②経験値バーがたまる（「+◯ EXP」も0から数え上げる）→ LEVEL UP → ③スキル獲得がポンと出て、光が横切る
// ・今日のベスト：結果と同時に表示し、「＋◯点」を0から数え上げる
// ・一度見たら繰り返さない（スキルの説明から結果に戻ったときなど）。「動きを減らす」設定の端末では何もしない
(function(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function countUp(el,to,ms,fmt){
  const t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(to*e));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
 }
 // 枠全体が見えたら go を呼ぶ。枠が見える範囲より高いときは、見える範囲いっぱいに入ったときに呼ぶ
 function whenFullyIn(box,go){
  const view=document.getElementById('modal');
  const fit=()=>{const vh=Math.min(innerHeight,view?view.clientHeight:innerHeight),h=box.offsetHeight||1;return Math.min(.98,vh*.95/h)};
  const io=new IntersectionObserver(es=>{
   if(!es.some(e=>e.intersectionRatio>=fit()))return;
   io.disconnect();
   go();
  },{threshold:[...Array(21).keys()].map(i=>i/20).concat(.98)});
  io.observe(box);
 }
 function growth(){
  const box=document.querySelector('#modal .two-xp:not(.settled)');
  if(!box)return;
  box.classList.add('gx-wait');
  for(const b of box.querySelectorAll('.xp-number b')){
   const n=parseInt(b.textContent.replace(/[^\d]/g,''),10);
   if(n>0){b.dataset.exp=n;b.textContent='+0 EXP'}
  }
  whenFullyIn(box,()=>{
   box.classList.remove('gx-wait');box.classList.add('gx-go');
   // 枠が出きったあと（0.55秒）に、バーと同時に数え始める
   setTimeout(()=>{for(const b of box.querySelectorAll('.xp-number b[data-exp]'))countUp(b,+b.dataset.exp,800,n=>'+'+n+' EXP')},550);
  });
 }
 function best(){
  const box=document.querySelector('#modal #moment:not(.gx-seen)');
  if(!box)return;
  box.classList.add('gx-seen');
  const pt=box.querySelector('strong'),n=pt?parseInt(pt.textContent.replace(/[^\d]/g,''),10):0;
  if(n>0)countUp(pt,n,630,k=>'＋'+k+'点');
 }
 const original=showResult;
 showResult=function(...a){
  const first=!(run&&resultOfStage()&&resultOfStage().celebrated);
  original.apply(this,a);
  if(reduce||!('IntersectionObserver' in window))return;
  growth();
  if(first)best();
 };
})();
