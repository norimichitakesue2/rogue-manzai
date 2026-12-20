'use strict';
// 決勝の審査発表を、5位から順に1組ずつ発表する（encore.js の後に読み込む）
// もとは決勝でも予選と同じく、自分の点数が回って決まり、順位は結果画面にまとめて出ていた。
// ・5位 → 4位 → 3位 と、下から1組ずつ発表する。1組ごとに、ドラムロールで点数を0から数え上げ、点数が決まってからコンビ名を出す
// ・残り2組になったら「残り2組。優勝は……」でためて、1位の点数をゆっくり数え上げ、間を置いてコンビ名を出す。続けて2位。自分の行は発表されたときに金色の枠
// ・最後に結果（優勝・◯位）を出し、「結果を見る」で結果画面へ。「結果をすぐ見る」でいつでも飛ばせる
// ・予選と準決勝はもとの発表のまま。「動きを減らす」設定の端末でももとのまま
// 点数や順位の計算には触れない。見た目だけ。
(function(){
 const original=revealResult;
 revealResult=function(...a){
  const v=resultOfStage();
  if(!v||!v.rows||matchMedia('(prefers-reduced-motion: reduce)').matches)return original.apply(this,a);
  const rows=v.rows; // 点数の高い順（1位が先頭）
  modal('<div class="announce-top">'+esc(venues[run.stage].name)+'　◆　最終結果発表</div>'
   +'<div class="fn-board"><ol>'+rows.map((x,i)=>'<li class="fn-row'+(x.place===1?' top':'')+'" data-i="'+i+'"><b>'+x.place+'位'+(x.tie?'タイ':'')+'</b><span class="fn-name">？？？</span><strong class="fn-pt">—点</strong></li>').join('')+'</ol></div>'
   +'<div role="status" class="announce-status" id="announceStatus">'+rows.length+'位から発表します</div>'
   +'<button class="quiet" id="skipReveal">結果をすぐ見る</button>','announcement');
  const items=[...$('modal').querySelectorAll('.fn-row')];
  const status=$('announceStatus');
  let done=false;const timers=[];
  const alive=()=>!done&&modalMode==='announcement'&&v===resultOfStage();
  const later=(ms,f)=>timers.push(setTimeout(()=>{if(alive())f()},ms));
  // 1組の発表：点数を0から数え上げる（ドラムロール）→ 点数が決まる → 少し置いてコンビ名
  function reveal(i,countMs,nameDelay,after){
   const x=rows[i],li=items[i],pt=li.querySelector('.fn-pt'),t0=performance.now();let beat=-1;
   li.classList.add('counting');
   const step=now=>{
    if(!alive())return;
    const k=Math.min(1,(now-t0)/countMs),e=1-Math.pow(1-k,2);
    pt.textContent=Math.round(x.score*e)+'点';
    const b=Math.floor((now-t0)/90);if(b!==beat){beat=b;try{stageAudio.beat(false,b)}catch(e){}}
    if(k<1){requestAnimationFrame(step);return}
    pt.textContent=x.score+'点';li.classList.remove('counting');li.classList.add('locked');
    try{stageAudio.beat(true,rows.length-i)}catch(e){}
    later(nameDelay,()=>{
     li.querySelector('.fn-name').innerHTML=esc(x.name)+(x.self?'<small>自分</small>':'');
     li.classList.add('on');if(x.self)li.classList.add('mine');
     if(after)after();
    });
   };
   requestAnimationFrame(step);
  }
  function show(i){const x=rows[i],li=items[i];li.querySelector('.fn-pt').textContent=x.score+'点';li.querySelector('.fn-name').innerHTML=esc(x.name)+(x.self?'<small>自分</small>':'');li.classList.add('on','locked');if(x.self)li.classList.add('mine')}
  function settle(){
   if(done)return;
   done=true;timers.forEach(clearTimeout);try{stageAudio.silence()}catch(e){}
   if(modalMode==='announcement'&&v===resultOfStage()){showResult();guardReveal()}
  }
  $('skipReveal').onclick=settle;
  // 下の順位から3位まで発表し、残り2組になったら「優勝は……」でためて、1位、続けて2位を出す
  // （2位を先に出すと、その時点で優勝が分かってしまうため）
  // 5位・4位・3位：ドラムロールで点数を数え上げ、決まったらコンビ名（1組約1.8秒）
  let t=700;
  for(let i=rows.length-1;i>=2;i--){const k=i;later(t,()=>{status.textContent=rows[k].place+'位は……';reveal(k,900,380)});t+=1800}
  // 残り2組：「優勝は……」でためてから、1位の点数をゆっくり数え上げ、間を置いてコンビ名。続けて2位
  later(t,()=>{status.textContent=rows.length>=2?'残り2組。優勝は……':'優勝は……';status.classList.add('fn-drum')});
  t+=1500;
  later(t,()=>{reveal(0,1700,700,()=>{
   status.classList.remove('fn-drum');
   status.textContent='優勝　'+rows[0].name;
   if(v.pass)confetti($('modal'),28);
   try{chime(v.pass?'burst':'card')}catch(e){}
  })});
  t+=1700+700+900;
  if(rows.length>=2)later(t,()=>{reveal(1,600,250)});
  t+=600+250+700;
  later(t,()=>{
   status.textContent=verdictText(v);
   status.classList.add('land',v.pass?'win':'out');
   if(!v.pass)try{chime('miss')}catch(e){}
  });
  t+=1300;
  later(t,()=>{const b=$('skipReveal');b.textContent='結果を見る';b.className='primary';b.focus({preventScroll:true})});
 };
})();
