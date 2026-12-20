'use strict';
// Use the whole utterance to choose line endings. The clock still counts code
// points, including pauses and punctuation; never add markup to the script.
const speechLayout=(()=>{
 const segmenter=kind=>typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter('ja',{granularity:kind}):null;
 const tokenizer=segmenter('word'),graphemes=segmenter('grapheme');
 const open=/[（「『【〈《〔［“‘(]$/u;
 const close=/^[、。，．：；？！!?）」』】〉》〕］”’)…ー〜～・々ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヵヶ]/u;
 const numeral=/[0-9０-９]/u;
 const unit=/^[人名点円歳年週月日秒分時個本階回枚杯組軒度位割匹泊倍万円％%]/u;
 const particle=/^(?:は|が|の|も|に|へ|を|で|と|や|か|な|ね|わ|ぞ|よ|ん|って|だけ|ほど|くらい|まで|から|ので|です|ます|たい|た|て|だ|でし|まし|ませ|ちゃう|ない|れる|られる|やろ|けど|ところ|ください|ました|ません|んで|しか|より|なら|ば|ねん|じゃ|ず|たり|ですか|やん|ねえ|かい)$/u;
 function unitsOf(text){
  const units=[];let pos=0;
  const glyphs=graphemes?Array.from(graphemes.segment(text),part=>part.segment):Array.from(text);
  const starts=new Map();
  if(tokenizer)for(const part of tokenizer.segment(text))starts.set(part.index,part.segment);
  // The Japanese tokenizer can split Kansai endings and compound numerals.
  const locked=new Set(),heads=new Set();
  for(const m of text.matchAll(/よろしく|お願い(?:します|しましょう|して)?|ありがと(?:うございます|う)?|ございます|おはよう|すみません|いらっしゃい|こっち|そっち|あっち|どっち|ましょう|でした|やります|やろ(?:う|って)?|やないか|やねん|なんで|ちゃう|ません|ください|[0-9０-９]+(?:[.,，．][0-9０-９]+)*(?:[人名点円歳年週月日秒分時個本階回枚杯組軒度位割匹泊倍％%])?/gu)){
   if(m[0]==='やります'||m[0]==='こっち')heads.add(m.index);
   for(let i=1;i<m[0].length;i++)locked.add(m.index+i);
  }
  let index=0;
  for(const value of glyphs){
   const word=starts.get(index);
   units.push({value,word,from:pos,locked:locked.has(index),head:heads.has(index)});pos+=Array.from(value).length;index+=value.length;
  }
  return units;
 }
 function penalty(units,i){
  const before=units[i-1],after=units[i],l=before.value,r=after.value;
  if(open.test(l)||close.test(r)||/^\s$/u.test(r))return 1e6;
  if(after.locked)return 8000;
  if(after.head)return 0;
  if(numeral.test(l)&&(numeral.test(r)||unit.test(r)))return 5000;
  if(/[.!！?？。]\s*$/u.test(l))return -28;
  if(/[、，,」』）…\s]/u.test(l))return -16;
  if(/^[「『（]/u.test(r))return -8;
  if(/^[おご]$/u.test(before.word||l)&&/\p{Script=Han}/u.test(r))return 700;
  if(after.word&&particle.test(after.word))return 260;
  if(/^(てる|てた|てん|ってる|やろ|へん|ねん|しまう|そうです|させる|ほしい)/u.test(after.word||''))return 180;
  if(/[\u30a1-\u30fe]/u.test(l)&&/[\u30a1-\u30fe]/u.test(r))return 400;
  if(/[\p{Script=Han}]/u.test(l)&&/[\p{Script=Han}]/u.test(r))return after.word?68:500;
  if(tokenizer&&!after.word)return 320;
  if(particle.test(before.word||l))return 0;
  if(/\p{Script=Han}/u.test(l)&&/[ぁ-ん]/u.test(r))return 100;
  return 8;
 }
 // widths[i] is the measured start of glyph i, widths[n] the end of the line.
 // Prefer punctuation, then a phrase boundary. Avoid a nearly empty last line.
 function breaks(units,widths,limit){
  const n=units.length;
  if(!n||widths[n]<=limit||limit<=0)return [];
  const best=Array(n+1).fill(Infinity),prior=Array(n+1);
  best[0]=0;
  for(let end=1;end<=n;end++){
   const cut=end===n?0:penalty(units,end);
   for(let start=end-1;start>=0;start--){
    const width=widths[end]-widths[start];
    if(width>limit&&start<end-1)break;
    const fill=width/limit;
    const cost=best[start]+105+cut+85*(1-fill)**2+(end-start<3?130:0);
    if(cost<best[end]){best[end]=cost;prior[end]=start}
   }
  }
  const points=[];
  for(let i=prior[n];i>0;i=prior[i])points.unshift(i);
  return points;
 }
 function fit(track){
  const {words,units}=track;
  if(!words.isConnected||!units.length)return;
  words.querySelectorAll('br').forEach(el=>el.remove());
  // Measure in local CSS pixels, independent of the punch-line transform.
  const limit=words.clientWidth;
  if(!limit)return;
  const starts=units.map(g=>g.node.offsetLeft);
  starts.push(starts.at(-1)+units.at(-1).node.offsetWidth);
  const points=breaks(units,starts,limit);
  for(const i of points)words.insertBefore(document.createElement('br'),units[i].node);
 }
 function prepare(track){
  const {words,chars,n}=track;
  const units=track.units=unitsOf(chars.join(''));
  const frag=document.createDocumentFragment();
  for(const g of units){
   const span=g.node=document.createElement('span');
   span.textContent=g.value;
   if(g.from>=n)span.style.visibility='hidden';
   frag.append(span);
  }
  words.replaceChildren(frag);
  fit(track);
  if(!track.box.speechObserver&&typeof ResizeObserver!=='undefined'){
   let width=track.box.clientWidth;
   track.box.speechObserver=new ResizeObserver(entries=>{
    const box=entries[0].target;
    if(width===box.clientWidth)return;
    width=box.clientWidth;
    const current=tracks.get(box);if(current)fit(current);
   });
   track.box.speechObserver.observe(track.box);
  }
 }
 function reveal(track,n){
  for(const g of track.units){
   if(g.from>=n)break;
   if(g.from>=track.n)g.node.style.visibility='';
  }
 }
 function refit(){
  for(const id of ['dialogue','repDialogue','testDialogue']){
   const tr=tracks.get(document.getElementById(id));if(tr)fit(tr);
  }
 }
 return {prepare,reveal,refit,breaks,unitsOf};
})();
