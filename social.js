'use strict';
// No player name, deck, character or dialogue is submitted to the counter.
async function statsAPI(path,data){
 // GitHub Pages has no server: skip the counter there (the game falls back to built-in score samples).
 if(!/(\.chatgpt\.site|^localhost|^127\.0\.0\.1)$/.test(location.hostname))throw Error('Stats unavailable');
 const response=await fetch('/api/'+path,{cache:'no-store',...(data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})});
 if(!response.ok)throw Error('Stats unavailable');
 return response.json();
}
function displayCount(number){
 const p=$('plays');
 if(!Number.isSafeInteger(number)||number<0||number<Number(p.dataset.total||0))return;
 if(number<1000){p.hidden=true;return}
 p.hidden=false;p.dataset.total=number;
 p.innerHTML='累計プレイ開始数 <b>'+number.toLocaleString('ja-JP')+'</b> 回';
 p.title='集計開始後の新規挑戦・再挑戦の合計。途中の進出は含みません。';
}
function loadCount(){statsAPI('play-count').then(r=>displayCount(r.total)).catch(()=>{})}
function logStart(team){
 if(team.ticket&&team.lastRetry===(team.retries||0))return;
 team.lastRetry=team.retries||0;
 team.ticket=statsAPI('start',{stage:team.stage}).then(r=>{displayCount(r.total);return r.ticket}).catch(()=>null);
}
function comparison(score,bins){
 let count=0,top=0;
 for(const [value,freq] of bins){count+=freq;if(value>=score)top+=freq}
 return {count,percent:Math.max(1,Math.ceil(top*100/count)),actual:false};
}
function logResult(team,v){
 v.percentile=comparison(v.score,scoreSample[v.stage]);
 const update=team.ticket.then(ticket=>ticket?statsAPI('score',{ticket,stage:v.stage,score:v.score}):null).then(r=>{
  if(!v.lockRank&&r?.count>=100&&r.top>=1&&r.top<=r.count){
   v.percentile={count:r.count,percent:Math.ceil(r.top*100/r.count),actual:true};
   if(team===run&&modalMode==='result'&&v===resultOfStage())$('percentile').innerHTML=standingLabel(v);
  }
 }).catch(()=>{});
 v.rankReady=Promise.race([update,new Promise(done=>setTimeout(done,1500))]).then(()=>{v.lockRank=true});
}
function basis(v){
 const rank=v.percentile;
 return rank.actual?'実プレイ'+rank.count.toLocaleString('ja-JP')+'回比・':'';
}
function showStanding(v){return v.percentile.percent<=50}
function standingLabel(v){
 if(!showStanding(v))return '';
 return (v.percentile.actual?'この舞台で上位 ':'テストプレイと比べて上位 ')+v.percentile.percent+'%　<small>'+basis(v)+'</small>';
}

// The whole share is derived locally from the played turn, including interruptions.
function shareScene(v,turn){
 if(turn==null)return null;
 const pair=s.history[turn];
 if(!pair)return null;
 const events=s.replayEvents.filter(e=>e.turn===turn&&e.type==='speech');
 const choice=s.replayEvents.find(e=>e.turn===turn&&e.type==='choice')?.choice;
 const action=choice?.chosen.label;
 const options=(choice?.options||[]).filter(o=>o.id&&o.label!==action);
 const cards=[];
 // Favour visibly different moves, especially over two forms of a small joke.
 const group=id=>['basicBoke','small'].includes(id)?'small':['serious','poker'].includes(id)?'straight':id;
 const used=new Set([group(choice?.chosen.id)]);
 for(const o of [...options.filter(o=>!o.fixed),...options]){
  if(cards.length===2)break;
  if(!used.has(group(o.id))&&!cards.includes(o.label)){cards.push(o.label);used.add(group(o.id))}
 }
 if(action)cards.splice(turn%3,0,action);
 const prompt=events.find(e=>e.u.phase==='talk')?.u;
 const reply=events.find(e=>e.u.phase==='reply')?.u;
 let setup=castText(prompt?.line);
 if(prompt?.cut){
  const chars=Array.from(setup),n=prompt.cutSize||0;
  setup=n===0?'':n<chars.length?chars.slice(0,n).join('')+'…':setup;
 }
 return {turn,setup,action,cards,line:castText(pair.line),reply:castText(pair.reply),gain:pair.gain,hit:!!reply?.plan.hit};
}
function shareResult(v){
 const stage=venues[v.stage].name;
 if(v.rows)return stage+' '+rankText(v);
 return v.pass?venues[v.stage+1].name+'進出！':stage+'通過まであと'+(v.target-v.score)+'点';
}
function shareText(v,scene){
 const result=shareResult(v),score=v.score+'点',team='「'+duoName()+'」',style='『'+v.style.title+'』';
 const summary=team+' '+score+'・'+result;
 const topic='【'+v.topic+'】';
 const quote=line=>'「'+line.replace(/「/g,'『').replace(/」/g,'』')+'」';
 const candidates=[];
 if(scene){
  const pair=[scene.line,scene.reply].map(quote).join('\n');
  const full=scene.setup?quote(scene.setup)+'\n'+pair:pair;
  const ask=topic+(scene.setup?'\n相方'+quote(scene.setup):'')+'\nあなたなら、どの札で返す？\n'+scene.cards.map(t=>'【'+t+'】').join('');
  const invite=packs.find(p=>p.title===v.topic)?.finalOnly?'決勝限定ネタに挑戦':'同じネタで遊ぶ';
  if(scene.cards.length===3)candidates.push(ask+'\n\n'+summary+'\n'+style+'\n'+invite,ask+'\n\n'+summary+'\n'+invite,ask+'\n\n'+summary,ask+'\n'+score+'・'+result,ask);
  candidates.push(topic+'\n'+full+'\n\n'+summary+'\n'+style,
   full+'\n\n'+summary+'\n'+style,topic+'\n'+full+'\n\n'+summary,
   topic+'\n'+pair+'\n\n'+summary,pair+'\n\n'+summary);
 }else{
  const hook=v.rows&&v.pass?(v.tie?'まさかの同点優勝！':'うちのコンビ、優勝しました！'):
   v.target===v.score?'通過ライン、ぴったり！':!v.pass&&v.target-v.score<=10?'あと'+(v.target-v.score)+'点。もう一本やらせて。':
   'ふたりの芸風、こうなりました。';
  candidates.push(hook+'\n'+style+'\n\n'+summary+'\nあなたのコンビはどんな芸風？');
 }
 // Leave room for the game link. Keep whole lines and graphemes intact.
 candidates.push(style+'\n'+summary,style+'\n'+score+'・'+result);
 return candidates.map(t=>t+'\n#ローグ漫才').find(t=>Array.from(t).length<=120);
}
// A static result page has its own card, even when X only receives the URL.
// Keep the player's name, dialogue and individual score out of the path.
function resultPath(v){
 const l=['orthodox','absurd','schemer'].indexOf(run.duo.boke);
 const r=['instant','pickup','wait'].indexOf(run.duo.partner);
 const key=v.stage===0?(v.pass?'s':'q'):v.stage===1?(v.pass?'f':'m'):
  (v.tie&&v.place<5?'t':'p')+v.place;
 if(l<0||r<0||!/^(?:[qsmf]|p[1-5]|t[1-4])$/.test(key))return null;
 return 'r30/'+key+'-'+l+(r+3);
}
function playLink(v,scene){
 const path=resultPath(v),link=new URL(path?path+'.html':gameURL,gameURL);
 const id=packs.findIndex(p=>p.title===v.topic);
 if(scene&&id>=0)link.searchParams.set('n',id);
 return link.href;
}
const shareURL=(text,link)=>'https://x.com/intent/tweet?text='+encodeURIComponent(text)+'&url='+encodeURIComponent(link);

// Stay in the tap event. Waiting for a PNG or clipboard permission can cost
// the user activation needed to launch another tab in an in-app browser.
function openComposer(href){
 try{
  const tab=window.open(href,'_blank');
  if(!tab)return false;
  tab.opener=null;
  return !tab.closed;
 }catch{return false}
}

async function renderPoster(v,scene){
 const duo=duoName(),sheet=type=>sprite(type).replace('player','poses').replace('.webp','.png');
 const load=src=>new Promise((ok,fail)=>{const img=new Image();img.onload=()=>ok(img);img.onerror=fail;img.src=src});
 const [bg,logo,left,right,mic]=await Promise.all([
  ...[window.festival?.art(v.stage)||'art/stage.webp','art/title.webp?v=3',sheet(run.duo.boke),sheet(run.duo.partner),'art/mic.png'].map(load),
  document.fonts?.load('700 48px "Yose Maru"','漫才').catch(()=>{})
 ]);
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;
 const g=canvas.getContext('2d'),ink='#190e2b',gold='#ffdc62',cream='#fff6df',mint='#7cffe0';
 const font=n=>'700 '+n+'px "Yose Maru","Hiragino Sans","Yu Gothic",sans-serif';
 function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function label(txt,x,y,size,max,color=cream){
  g.font=font(size);g.textBaseline='middle';g.textAlign='center';g.fillStyle=color;
  const width=g.measureText(txt).width;
  if(width>max)g.font=font(Math.floor(size*max/width));
  g.fillText(txt,x,y,max);
 }
 function lines(txt,x,y,w,h,size,color){
  const units=speechLayout.unitsOf(txt);
  let rows;
  for(;size>=20;size-=2){
   g.font=font(size);
   const widths=[0];
   for(const u of units)widths.push(widths.at(-1)+g.measureText(u.value).width);
   const cuts=[0,...speechLayout.breaks(units,widths,w),units.length];
   rows=cuts.slice(1).map((end,i)=>units.slice(cuts[i],end).map(u=>u.value).join(''));
   if(size*1.17*rows.length<=h)break;
  }
  const step=Math.min(size*1.17,h/rows.length);
  rows.forEach((row,i)=>label(row,x,y+(i-(rows.length-1)/2)*step,size,w,color));
 }
 function bubble(txt,second){
  const x=second?225:60,y=second?551:345,w=795,h=180,c=second?'#fff2a3':'#fff9ec';
  const tail=second?792:151;
  for(const [d,fill] of [[8,ink],[0,c]]){
   box(x+16-d,y-d,w-32+d*2,h+d*2,fill);box(x-d,y+16-d,w+d*2,h-32+d*2,fill);
   for(let j=0;j<5;j++)box(tail+9*j-d,y+h+12*j-d,82-16*j+2*d,14+2*d,fill);
  }
  lines(txt,x+w/2,y+h/2+(second?0:16),w-58,h-(second?18:50),second?60:54,ink);
 }
 function sparkle(x,y,k,c){
  box(x-k,y-3*k,2*k,6*k,c);box(x-3*k,y-k,6*k,2*k,c);
 }
 box(0,0,1080,1350,ink);box(15,15,1050,1320,gold);box(22,22,1036,1306,'#27193e');
 g.drawImage(bg,28,234,1024,874);
 const shade=g.createLinearGradient(0,232,0,790);
 shade.addColorStop(0,'#27193e');shade.addColorStop(.44,'#210c32aa');shade.addColorStop(1,'#210c3200');
 box(28,232,1024,558,shade);
 g.drawImage(logo,46,34,350,117);
 label(duo,717,92,56,590);
 box(60,156,960,4,'#77537a');
 label(scene?'演目  「'+v.topic+'」':'即興漫才カードゲーム',540,201,40,940,gold);
 if(scene){
  lines(scene.setup||'〈 相方の話に割り込む 〉',540,271,920,88,38,'#ccefff');
  bubble(scene.line,false);bubble(scene.reply,true);
  if(scene.action){
   box(66,321,310,59,ink);box(72,327,298,47,'#b82e50');
   label('▶ '+scene.action,221,351,33,272);
  }
 }else{
  label('ふたりの芸風は「'+styleType(v.style)[0]+'」',540,342,45,915,mint);
  if(Array.from(v.style.title).length<=14)label(v.style.title,540,483,94,913,gold);
  else lines(v.style.title,540,495,910,216,92,gold);
 }
 g.imageSmoothingEnabled=false;
 const actor=(img,pose,x)=>{const size=scene?340:454;g.drawImage(img,128*pose+64,0,64,64,x-size/2,1092-size,size,size)};
 actor(left,scene?(scene.hit?3:2):4,scene?336:310);
 actor(right,scene?(scene.hit?2:1):v.pass?4:5,scene?744:770);
 g.drawImage(mic,505,854,70,226);
 for(const [x,y,k] of [[134,846,7],[929,893,9],[464,804,5],[989,798,5],[108,981,5],[625,951,4]])sparkle(x,y,k,k%3?gold:cream);
 box(28,1095,1024,7,gold);
 for(let x=54;x<1040;x+=38)box(x,1119,10,10,x%4?gold:cream);
 label(shareResult(v),373,1190,52,634,mint);
 label(scene?v.style.title:scoreMargin(v),373,1266,43,624);
 box(707,1160,4,127,'#765486');
 label(v.score+'点',881,1227,94,286,gold);
 return new Promise((ok,fail)=>canvas.toBlob(blob=>blob?ok(blob):fail(Error('PNG')),'image/png'));
}

// The whole act as a script: every question, answer and comeback, in order.
// Only lines already shown on stage are used; nothing about the player is added.
function scriptRecap(){return typeof stageReview==='function'&&s.history.length?stageReview():null}
function scriptText(v){
 const r=scriptRecap(),title=r?'『'+r.title+'』':'',team='「'+duoName()+'」';
 const options=[
  '【'+v.topic+'】'+title+'\n'+team+'で10往復のネタを作りました。\n'+v.score+'点・'+shareResult(v),
  '【'+v.topic+'】'+title+'\n'+team+' '+v.score+'点・'+shareResult(v),
  title+'\n'+v.score+'点・'+shareResult(v)];
 return options.map(t=>t+'\n#ローグ漫才').find(t=>Array.from(t).length<=120)||options.at(-1);
}
async function renderScript(v){
 const load=src=>new Promise((ok,fail)=>{const img=new Image();img.onload=()=>ok(img);img.onerror=fail;img.src=src});
 const [logo]=await Promise.all([load('art/title.webp?v=3'),document.fonts?.load('700 48px "Yose Maru"','漫才').catch(()=>{})]);
 const r=scriptRecap(),marks=new Map((r?.items||[]).map(x=>[x.turn,x.label]));
 const turns=s.history.map((_,t)=>shareScene(v,t)).filter(Boolean);
 const W=1080,ink='#190e2b',gold='#ffdc62',cream='#fff6df',mint='#7cffe0',sky='#bfe6ff';
 const font=n=>'700 '+n+'px "Yose Maru","Hiragino Sans","Yu Gothic",sans-serif';
 const probe=document.createElement('canvas').getContext('2d');
 function wrap(txt,size,w){
  probe.font=font(size);
  const units=speechLayout.unitsOf(txt),widths=[0];
  for(const u of units)widths.push(widths.at(-1)+probe.measureText(u.value).width);
  const cuts=[0,...speechLayout.breaks(units,widths,w),units.length];
  return cuts.slice(1).map((end,i)=>units.slice(cuts[i],end).map(u=>u.value).join('')).filter(Boolean);
 }
 // Lay out once, then draw on a canvas of the measured height.
 const L=168,TW=W-L-64,who=[actorName('R'),actorName('L'),actorName('R')];
 let size=34;
 const layout=()=>turns.map(x=>{
  const rows=[[x.setup||'（相方の話に割り込む）',size-4,sky,0],[x.line,size,cream,1],[x.reply,size,gold,2]]
   .map(([txt,n,c,k])=>({k,n,c,rows:wrap(txt,n,TW-118)}));
  return {x,rows,h:rows.reduce((a,b)=>a+b.rows.length*b.n*1.32,0)+30};
 });
 let blocks=layout(),body=blocks.reduce((a,b)=>a+b.h,0);
 while(body>2050&&size>26){size-=2;blocks=layout();body=blocks.reduce((a,b)=>a+b.h,0)}
 const head=r?.sub?380:330,WAVE=190,H=Math.ceil(head+body+210+WAVE);
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const g=canvas.getContext('2d');
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function label(txt,x,y,n,max,color,align='center'){
  g.font=font(n);g.textBaseline='middle';g.textAlign=align;g.fillStyle=color;
  const width=g.measureText(txt).width;
  if(width>max)g.font=font(Math.floor(n*max/width));
  g.fillText(txt,x,y,max);
 }
 box(0,0,W,H,ink);box(15,15,W-30,H-30,gold);box(22,22,W-44,H-44,'#27193e');
 g.drawImage(logo,46,34,300,100);
 label(duoName(),700,86,50,620,cream);
 box(60,152,W-120,4,'#77537a');
 label(r?'演目「'+v.topic+'」　ネタ台本':'ネタ台本',W/2,196,34,940,gold);
 label(r?'『'+r.title+'』':'演目「'+v.topic+'」',W/2,262,60,960,cream);
 if(r?.sub)label(r.sub,W/2,322,30,940,mint);
 let y=head;
 for(const [i,b] of blocks.entries()){
  if(i)box(L-8,y-14,W-L-56,2,'#4a3560');
  const t=b.x.turn,mark=marks.get(t);
  label('T'+(t+1),104,y+22,34,90,mark?gold:'#a98fbf');
  if(mark)label(mark,104,y+62,24,100,mint);
  for(const part of b.rows){
   const step=part.n*1.32;
   label(who[part.k],L,y+step/2,Math.round(part.n*.8),108,part.k===1?mint:'#c9b4dc','left');
   part.rows.forEach((row,j)=>label(row,L+118,y+step*(j+.5),part.n,TW-118,part.c,'left'));
   y+=step*part.rows.length;
  }
  y+=30;
 }
 // The laugh of each turn as one thin row of bars, tallest in gold.
 const wy=H-190-24,gains=s.history.map(x=>Math.max(0,x.gain)),peak=Math.max(1,...gains),slot=(W-L-64)/gains.length;
 label('ウケの波',104,wy-70,24,100,gold);
 gains.forEach((n,i)=>{const h=Math.max(4,Math.round(n/peak*104)),x=L+slot*i;box(x+8,wy-34-h,slot-16,h,n===peak?gold:marks.has(i)?mint:'#5b4580');label('T'+(i+1),x+slot/2,wy-14,22,slot,n===peak?gold:'#a98fbf')});
 box(28,H-190,W-56,6,gold);
 label(shareResult(v),360,H-126,46,600,mint);
 box(700,H-172,4,96,'#765486');
 label(v.score+'点',880,H-126,80,300,gold);
 label('#ローグ漫才',W/2,H-56,26,600,'#c9b4dc');
 return new Promise((ok,fail)=>canvas.toBlob(blob=>blob?ok(blob):fail(Error('PNG')),'image/png'));
}
function bindSharing(v){
 const button=$('sharePeek'),thumb=button.querySelector('img');
 const best=v.best.result.gain>0?v.best.turn:0;
 const initial=shareScene(v,best);
 const first=renderPoster(v,initial).catch(()=>null);
 first.then(blob=>{
  if(!blob||!button.isConnected)return;
  const url=URL.createObjectURL(blob);
  thumb.onload=thumb.onerror=()=>URL.revokeObjectURL(url);
  thumb.src=url;thumb.hidden=false;
 });
 button.onclick=()=>showShareCard(v,best,first);
}
function showShareCard(v,best,first){
 const panel=document.createElement('dialog');
 panel.className='share-card';
 panel.setAttribute('aria-labelledby','shareCaption');
 panel.innerHTML=`<button class="share-close" aria-label="閉じる">×</button>
 <h2 id="shareCaption">何をシェアする？</h2>
 <div class="share-grid">
  <div class="share-art"><img hidden alt=""><span role="status">画像を準備中…</span></div>
  <div class="share-controls">
   <div class="share-tabs"><button data-script>ネタ台本</button><button data-best>今日のベスト</button><button data-only>結果だけ</button></div>
   <div class="share-pager"><button data-prev aria-label="前の場面">‹</button><b aria-live="polite"></b><button data-next aria-label="次の場面">›</button></div>
   <div class="share-copy"><div></div><small></small></div>
   <div class="share-actions">
    <button data-send hidden disabled>この画像を共有</button>
    <button data-paste hidden disabled>画像をコピーしてXを開く</button>
    <small class="share-steps" role="status"></small>
    <button data-save disabled>画像を保存</button><button data-copy>投稿文をコピー</button>
    <button type="button" data-attach hidden>投稿文を入れてXを開く</button>
    <section class="link-card">
     <img class="link-art" alt="リンク用の大会結果画像">
     <div><b>リンク用の画像</b><p>コンビと大会結果を表示</p></div>
     <button type="button" data-post>Xで投稿（文章とリンク）</button>
    </section>
    <div class="share-retry" hidden>
     <small role="status"></small>
     <a target="_self" rel="noreferrer">このタブでXを開く</a>
     <small>ゲーム画面を離れます。画像は先に保存してください。</small>
    </div>
   </div>
   <small class="share-tip" role="status"></small>
  </div>
 </div>`;
 document.body.append(panel);
 const find=sel=>panel.querySelector(sel),img=find('img'),status=find('.share-art span'),notice=find('.share-tip');
 const save=find('[data-save]'),native=find('[data-send]'),copy=find('[data-copy]'),post=find('[data-post]');
 const retry=find('.share-retry'),direct=find('a'),feedback=find('.share-retry small');
 const top=find('[data-best]'),only=find('[data-only]'),scriptTab=find('[data-script]'),pager=find('.share-pager b'),body=find('.share-copy div');
 const total=s.history.length;
 const attach=find('[data-attach]'),linkArt=find('.link-art');
 const path=resultPath(v);
 if(path){linkArt.src=path+'.jpg';linkArt.alt=shareResult(v)+' リンク用画像'}
 else linkArt.hidden=true;

 if(!v.best.result.gain)top.textContent='最初の一幕';

 let turn=best,version=0,url='',file=null,message='';
 const paste=find('[data-paste]'),steps=find('.share-steps');
 const canPaste=!!(window.isSecureContext&&window.ClipboardItem&&navigator.clipboard?.write);
 const hint='画像を保存し、Xの写真ボタンから添付してください。';
 let png=null;
 function launch(){
  const launched=openComposer(direct.href);
  retry.hidden=false;
  feedback.textContent=launched?'Xが表示されない場合は、下のリンクをお試しください。':'新しいタブを開けませんでした。下のリンクからXを開けます。';
  if(!launched)retry.scrollIntoView({block:'nearest'});
 }
 function clear(){
  if(url)URL.revokeObjectURL(url);
  url='';file=null;png=null;img.hidden=true;img.removeAttribute('src');
 }
 async function select(index){
  const key=++version;
  clear();
  const script=index==='script';
  const scene=script?null:shareScene(v,index);
  if(scene)turn=index;
  const text=script?scriptText(v):shareText(v,scene),link=playLink(v,scene);
  find('.share-copy small').textContent=link;
  message=text+'\n'+link;
  body.textContent=text;direct.href=shareURL(text,link);
  retry.hidden=true;attach.hidden=true;
  top.setAttribute('aria-pressed',String(index===best));
  only.setAttribute('aria-pressed',String(!scene&&!script));
  scriptTab.setAttribute('aria-pressed',String(script));
  pager.textContent=script?total+'往復の台本':scene?(turn+1)+' / '+total+' ターン　＋'+scene.gain+'点':'セリフなし';
  native.hidden=paste.hidden=native.disabled=paste.disabled=save.disabled=true;copy.textContent='投稿文をコピー';
  status.textContent='画像を準備中…';status.hidden=false;
  notice.textContent='';steps.textContent='';
  const blob=await (script?renderScript(v).catch(()=>null):index===best?first:renderPoster(v,scene).catch(()=>null));
  if(key!==version||!panel.open)return;
  if(!blob){status.textContent='画像を作成できませんでした';notice.textContent='文章とリンクでシェアできます。';return}
  url=URL.createObjectURL(blob);
  png=blob;steps.textContent=hint;
  img.alt=script?duoName()+'のネタ台本　'+v.topic+'　'+s.history.map(x=>castText(x.line)+' '+castText(x.reply)).join(' '):duoName()+'　'+(scene?v.topic+'　'+[scene.setup,scene.action,scene.line,scene.reply].join(' '):'')+'　'+v.style.title+'　'+shareResult(v)+' '+v.score+'点';
  img.src=url;img.hidden=false;status.hidden=true;save.disabled=false;
  if(navigator.share&&typeof File==='function'){
   try{
    const f=new File([blob],'manzai-'+v.score+'.png',{type:'image/png'});
    const data={files:[f],text:message};
    if(navigator.canShare?.(data))file=data;
    else if(navigator.canShare?.({files:[f]}))file={files:[f]};
    if(file){
     native.disabled=native.hidden=false;
     native.textContent=file.text?'この画像と投稿文を共有':'この画像を共有';
     steps.textContent=file.text?'Xでこの縦長画像が付いているか確認。横長のリンク画像しか出ないときは、画像を保存して添付してください。':'「投稿文をコピー」してから画像を共有し、Xで本文を貼り付けてください。';
    }
   }catch{}
  }
  if(!file&&canPaste){
   paste.hidden=paste.disabled=false;
   steps.textContent='Xの投稿欄に画像を貼り付けると、この縦長画像を載せられます。';
  }
 }
 find('[data-prev]').onclick=()=>select((turn+total-1)%total);
 find('[data-next]').onclick=()=>select((turn+1)%total);
 top.onclick=()=>select(best);only.onclick=()=>select(null);scriptTab.onclick=()=>select('script');
 attach.onclick=post.onclick=launch;
 paste.onclick=async()=>{
  const key=version;
  if(!png)return;
  paste.disabled=true;
  try{
   await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);
   if(key!==version||!panel.open)return;
   steps.textContent='画像をコピーしました。Xの投稿欄で貼り付けてください。';
   launch();
  }catch{
   if(key===version)steps.textContent='画像をコピーできませんでした。'+hint;
  }finally{if(key===version)paste.disabled=false}
 };
 save.onclick=()=>{
  if(!url)return;
  const link=document.createElement('a');
  link.href=url;link.download='manzai-'+(v.stage+1)+'-'+v.score+'.png';panel.append(link);link.click();link.remove();
  attach.hidden=false;steps.textContent='次にXを開き、写真ボタンから保存した画像を添付してください。保存できないときは画像を長押し。';attach.scrollIntoView({block:'nearest'});
 };
 native.onclick=async()=>{
  if(!file)return;
  const key=version;
  try{await navigator.share(file)}
  catch(err){if(key===version&&err.name!=='AbortError')steps.textContent='画像共有を開けませんでした。'+hint}
 };
 copy.onclick=async()=>{
  const key=version;
  try{await navigator.clipboard.writeText(message);if(key===version)copy.textContent='コピーしました'}
  catch{
   if(key!==version)return;
   const range=document.createRange();range.selectNodeContents(find('.share-copy'));
   const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
   notice.textContent='選択された投稿文とリンクをコピーしてください。';
  }
 };
 find('.share-close').onclick=()=>panel.close();
 panel.onkeydown=e=>e.stopPropagation();
 panel.onclose=()=>{version++;clear();panel.remove()};
 panel.showModal();select(s.history.length>=3?'script':best);
}
