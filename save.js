// 舞台と舞台の間の状態を保存する（ページが読み込み直されても、続きから遊べるように）
// ・予選/準決勝を通過して結果画面が出たとき → 「持ちネタを選ぶ」から再開
// ・開演前の画面（準決勝・決勝）を開いたとき → その舞台の開演前から再開
// ・決勝の結果が出たら、または新しいコンビを組んだら消す
// 既存の関数を包むだけで、ゲームの処理そのものは変えない。読み込みに失敗したら黙って破棄する。
(()=>{
 const KEY='manzai.run.v1',MAX_AGE=14*24*60*60*1000;
 const venueName=i=>venues[i]?.name||'';
 const store={
  read(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');return d&&d.v===1&&Date.now()-d.t<MAX_AGE?d:null}catch{return null}},
  write(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch{}},
  clear(){try{localStorage.removeItem(KEY)}catch{}}
 };
 const demo=()=>document.documentElement.classList.contains('stage-demo')||new URL(location.href).searchParams.has('demo');

 function pack(){
  // 通信中の記録（Promise）は保存しない。再開後の開演で新しく取り直される
  const keep=(k,v)=>v instanceof Promise?undefined:v;
  const plain=JSON.parse(JSON.stringify({...run,ticket:undefined,discoveries:[...run.discoveries],skills:[...run.skills],order:run.order.map(p=>packs.indexOf(p))},keep));
  const bits=run.deck.map(c=>D(c.id)?.bit).filter(Boolean);
  return {run:plain,bits:JSON.parse(JSON.stringify(bits))};
 }
 function unpack(d){
  for(const bit of d.bits||[]){def(bit.id,bit.title,'★','持ちネタ','recall',9,'','');defs[bit.id].bit=bit}
  const r=d.run;
  if(r.order.some(i=>i<0||!packs[i]))throw Error('order');
  run={...r,order:r.order.map(i=>packs[i]),discoveries:new Set(r.discoveries),skills:new Set(r.skills)};
  for(const c of run.deck)if(!D(c.id))throw Error('card '+c.id);
 }

 function saveLobby(){
  if(!run||demo()||!run.stage)return;
  store.write({v:1,t:Date.now(),at:'lobby',label:venueName(run.stage)+' 開演前',...pack()});
 }
 function saveResult(){
  if(!run||!s?.ended||demo())return;
  const v=resultOfStage();
  if(!v)return;
  if(v.rows){store.clear();return}                // 決勝の結果が出たら、この挑戦はおしまい
  if(!v.pass||!v.bits||v.received)return;        // 不合格のときは開演前の保存（やり直し用）を残す
  store.write({v:1,t:Date.now(),at:'result',label:venueName(run.stage+1)+' 持ちネタ選び',...pack(),
   stage:{discoveries:[...s.discoveries],history:s.history.map(h=>({id:h.id}))}});
 }

 const _showLobby=showLobby;
 showLobby=function(...a){const out=_showLobby.apply(this,a);saveLobby();return out};
 const _showResult=showResult;
 showResult=function(...a){const out=_showResult.apply(this,a);saveResult();return out};
 const _newRun=newRun;
 newRun=function(...a){store.clear();return _newRun.apply(this,a)};

 function resume(){
  const d=store.read();
  if(!d){refresh();return}
  try{
   stopVoice();unpack(d);recruitment={drawn:true,boke:null,partner:null};
   if(d.at==='result'){
    s={ended:true,discoveries:new Set(d.stage.discoveries),history:d.stage.history};
    pickMaterial();
    $('backResult')?.remove();
   }else{
    s=null;showLobby();
   }
  }catch(e){
   console.warn('続きを読み込めませんでした',e);store.clear();run=null;s=null;refresh();
  }
 }

 // タイトル画面の「続きから」
 const btn=document.createElement('button');
 btn.type='button';btn.className='resume-run';btn.hidden=true;
 btn.onclick=()=>{chime?.('tap');resume()};
 $('recruitDraw')?.after(btn);
 function refresh(){
  const d=store.read();
  btn.hidden=!d||demo();
  if(d)btn.innerHTML='続きから<small>'+esc(d.label)+'</small>';
 }
 refresh();
 const welcome=$('welcome');
 if(welcome)new MutationObserver(refresh).observe(welcome,{attributes:true,attributeFilter:['hidden']});
})();
