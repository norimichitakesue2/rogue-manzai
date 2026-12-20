'use strict';
// 吹き出しの口先（しっぽ）を、話している人の口元に向ける（rhythm.js の後に読み込む）
// もとは口先の位置が「吹き出しの幅の44%」で決まっていたため、セリフの長さで吹き出しの幅が変わると、
// 口先が話している人からずれていた（長いセリフだと、ふたりの間やもう一人の方を指していた）。
// 吹き出しを描くたびに、話している人の立ち位置を測って、口先の横位置（--tail-x）を決める。
(function(){
 const TOWARD=0.06; // 顔は相方の方を向いているので、口元は体の中心から少し内側（幅の6%）
 const BOXES={dialogue:'#stage',repDialogue:'#repStage'};
 function place(box){
  if(!box||!(box.id in BOXES))return;
  const b=box.querySelector('.bubble.current');if(!b)return;
  const stage=document.querySelector(BOXES[box.id]),actors=stage&&stage.querySelector('.actors');
  const partner=b.classList.contains('partner');
  const actor=actors&&actors.querySelector(partner?'.actor.right':'.actor:not(.right)');
  if(!actor||!actor.offsetWidth||!b.offsetWidth){b.classList.remove('tail-set');return}
  // 登場の歩き（translate）やポーズの動きに左右されないよう、変形前の位置（offset）で測る
  const ar=actors.getBoundingClientRect(),dr=box.getBoundingClientRect();
  const mouth=ar.left+actors.clientLeft+actor.offsetLeft+actor.offsetWidth*(partner?.5-TOWARD:.5+TOWARD);
  const left=dr.left+box.clientLeft+b.offsetLeft;
  const tail=getComputedStyle(b,'::after');
  const tw=parseFloat(tail.width)||22;
  // 口先の三角は、自分は右寄り（88%）、相方は左右反転して左寄り（12%）がとがっている
  let x=mouth-left-tw*(partner?.12:.88);
  x=Math.max(10,Math.min(b.offsetWidth-tw-10,x));
  b.style.setProperty('--tail-x',Math.round(x)+'px');
  b.classList.add('tail-set');
 }
 const all=()=>{speechLayout.refit();Object.keys(BOXES).forEach(id=>place(document.getElementById(id)))};
 const original=displayDialogue;
 displayDialogue=function(box,...a){
  const r=original.call(this,box,...a);
  place(box);
  return r;
 };
 let raf=0;
 addEventListener('resize',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(all)});
 // 文字の大きさが変わる設定や、フォントの読み込み後にも合わせ直す
 if(document.fonts){document.fonts.ready.then(all);document.fonts.addEventListener?.('loadingdone',all)}
})();
