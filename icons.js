/* 24×24 arcade pictograms. Each move keeps its motif across the hand, deck and replay. */
const pixelIcon=(()=>{
 const K='#241737',W='#fffbdb',Y='#ffe24e',O='#ff962e',R='#ff5055',P='#ff99af',B='#50d7ff',G='#42e3ad',V='#af85ff',N='#7660a3',S='#ffc88b';
 const rect=(x,y,w,h,c)=>'<path fill="'+c+'" d="M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z"/>';
 const path=(c,d)=>'<path fill="'+c+'" d="'+d+'"/>';
 const shape=(c,d)=>'<path fill="'+c+'" stroke="'+K+'" stroke-width="2" stroke-linejoin="round" d="'+d+'"/>';
 const star=(x,y,c=W)=>rect(x-1,y-3,2,6,c)+rect(x-3,y-1,6,2,c);
 const tilt=(d,a)=>'<g transform="rotate('+a+' 12 12)">'+d+'</g>';
 const scale=(d,x,y,a=.65)=>'<g transform="translate('+x+' '+y+') scale('+a+')">'+d+'</g>';
 const card=(c)=>rect(4,2,16,20,K)+rect(6,4,12,16,c)+rect(7,5,10,2,W)+rect(7,18,10,1,N);
 const face=(m,c=Y)=>{
  let eyes=rect(7,8,2,4,K)+rect(15,8,2,4,K);
  if(m==='wink')eyes=rect(7,8,2,4,K)+rect(14,10,4,2,K)+rect(15,9,2,1,K);
  if(m==='haha'||m==='laugh')eyes=path(K,'M6 9h1V8h3v1h1v2H9v-1H8v1H6zM13 9h1V8h3v1h1v2h-2v-1h-1v1h-2z');
  if(m==='zzz'||m==='bow')eyes=rect(6,11,5,2,K)+rect(13,11,5,2,K);
  if(m==='mad')eyes=path(K,'M5 7h3v2h3v3H8v-2H5zM19 7h-3v2h-3v3h3v-2h3z');
  let mouth=path(K,'M8 14h2v2h4v-2h2v3h-2v1h-4v-1H8Z');
  if(['haha','laugh','mad','cry'].includes(m))mouth=path(K,'M7 13h10v4h-2v2H9v-2H7Z')+rect(9,13,6,2,W)+rect(10,17,4,2,R);
  if(m==='fear')mouth=rect(10,14,4,5,K)+rect(10,18,4,1,R);
  if(m==='zzz'||m==='bow'||m==='blank')mouth=rect(10,15,4,2,K);
  return shape(c,'M8 2h8v2h3v3h2v10h-2v2h-3v2H8v-2H5v-2H3V7h2V4h3z')+path(c===Y?O:N,'M4 14h2v2h2v2h8v-1h2v-2h2v2h-2v2h-3v1H9v-1H6v-2H4z')+rect(7,5,4,1,W)+rect(5,6,2,2,W)+eyes+mouth+(m==='wink'?rect(5,13,3,2,P)+rect(16,13,3,2,P):'');
 };
 const speech=(c)=>shape(c,'M4 3h16v2h2v11h-2v2h-5v3h-3v-3H4v-2H2V5h2Z')+rect(4,14,16,2,c===W?'#e5cba6':B);
 const bang=shape(Y,'M12 1h6l-4 8h6L7 23l3-10H4Z')+path(W,'M12 3h3l-4 7H8Z')+path(O,'M12 11h5l-6 7Z');
 const bigstar=shape(Y,'M11 2h2l3 6h6v2l-5 5 2 6-7-3-7 3 2-6-5-5V8h6Z')+path(O,'M7 18l5-4 5 4-5-1Z')+rect(10,8,3,2,W);
 const heart=shape(R,'M3 5h2V3h5v2h4V3h5v2h2v8h-2v2h-2v2h-2v2h-2v2h-2v-2H9v-2H7v-2H5v-2H3Z')+rect(6,6,4,2,W)+rect(5,8,2,2,P);
 const note=path(K,'M7 5l14-3v15h-2v2h-5v-2h-2v-4h2v-1h3V9l-6 1v9H9v2H4v-2H2v-4h2v-1h3Z')+path(P,'M9 6l10-2v3L9 9Z')+rect(4,16,5,3,Y)+rect(14,14,5,3,Y);
 const mic=tilt(rect(9,9,6,13,K)+rect(11,11,2,9,B)+shape(W,'M8 2h8v2h2v7h-2v2H8v-2H6V4h2Z')+rect(7,7,10,2,N)+rect(10,4,4,1,B),34);
 const dance=rect(10,1,6,6,K)+rect(11,2,4,4,Y)+shape(R,'M9 9h5l4-6 3 2-5 8-3 1 6 5-2 3-6-4-5 4-3-3 6-6-4 1-3-5 3-2 2 3Z')+star(5,4,Y);
 const crown=shape(Y,'M3 6l5 4 4-7 4 7 5-4-2 13H5Z')+rect(6,15,12,2,O)+rect(10,11,4,3,R)+star(12,4,W);
 const hand=shape(W,'M2 10h4l4-6h4v5h7v4h-6v5h-2v2H6v-2H2Z')+rect(6,17,7,2,S)+rect(2,11,4,6,R)+rect(12,14,3,1,O);
 const loop=shape(G,'M3 12V7h2V5h10V2l6 5-6 5V9H7v3Z')+shape(Y,'M21 12v5h-2v2H9v3l-6-5 6-5v3h8v-3Z');
 const back=shape(B,'M2 10l8-8v5h6v2h3v2h2v10h-4v-6h-2v-2h-5v5Z')+rect(9,9,6,2,W);
 const book=shape(W,'M2 4h7l3 2 3-2h7v15h-7l-3 2-3-2H2Z')+rect(11,7,2,13,R)+[8,11,14].map(y=>rect(4,y,5,1,N)+rect(15,y,5,1,N)).join('');
 const z=path(W,'M14 2h8v2l-5 5h5v2h-8V9l5-5h-5Z');
 const zap=shape(R,'M10 2l4 5 7-3-2 7 4 4-7 1-2 6-5-5-7 2 3-7-3-6 7 2Z');
 const question=path(K,'M8 6h8v2h2v4h-3v2h-4v-3h3V9h-4v2H7V8h1Z')+rect(11,15,3,2,K);
 const suit=shape(B,'M6 9h12l4 4v7H2v-7Z')+shape(S,'M8 2h8v8h-2v2h-4v-2H8Z')+rect(7,2,10,3,K)+rect(7,4,2,3,K)+rect(10,13,4,5,R);
 const hands=shape(S,'M3 13l4-3V5h3v4h4V5h3v5l4 3-3 6H6Z')+rect(11,7,2,12,K)+rect(3,18,8,4,B)+rect(13,18,8,4,R);
 const cry=face('cry')+rect(6,12,3,7,B)+rect(15,12,3,7,B)+rect(6,13,1,4,W)+rect(16,13,1,4,W);
 const dots=rect(6,9,2,3,K)+rect(11,9,2,3,K)+rect(16,9,2,3,K);
 const deck=tilt(card(B),-23)+tilt(card(R),11)+scale(bigstar,6,6,.5);
 const gift=rect(3,9,18,13,K)+rect(5,10,14,10,R)+rect(1,6,22,6,K)+rect(3,8,18,3,P)+rect(10,6,4,14,Y)+shape(Y,'M11 7H6V2h3l3 3 3-3h3v5Z');
 const move={
  dice:tilt(shape(W,'M3 3h18v18H3Z')+rect(4,18,16,2,S)+rect(6,6,3,3,K)+rect(15,6,3,3,K)+rect(6,14,3,3,K)+rect(15,14,3,3,K)+rect(10,9,4,4,R),10),
  growth:rect(2,17,4,5,B)+rect(9,14,4,8,G)+rect(16,11,4,11,Y)+path(Y,'M2 10h4V8h4V6h4V4h-3V2h10v8h-3V6h-2v2h-4v2H8v2H2Z'),
  station:shape(B,'M5 2h14v2h2v14H3V4h2Z')+rect(5,6,6,5,W)+rect(13,6,6,5,W)+rect(5,14,3,2,Y)+rect(16,14,3,2,Y)+rect(6,19,3,3,K)+rect(15,19,3,3,K)+rect(9,3,6,2,R),
  walls:shape(S,'M3 3h18v18H3Z')+rect(3,8,18,2,K)+rect(3,14,18,2,K)+rect(10,3,2,5,K)+rect(14,10,2,4,K)+rect(6,10,2,4,K)+rect(10,16,2,5,K),
  owner:shape(R,'M2 10l10-9 10 9v2H2Z')+shape(W,'M5 12h14v9H5Z')+rect(10,15,5,6,O)+rect(13,17,1,1,K),
  menu:shape(W,'M2 10h20v4h-2v3h-3v3H7v-3H4v-3H2Z')+rect(5,6,14,4,O)+rect(8,4,8,4,Y)+rect(10,6,4,2,R)+rect(6,13,12,2,B),
  drink:shape(W,'M4 6h16l-2 15H6Z')+path(O,'M6 10h12l-1 10H7Z')+path(R,'M11 10V3h3V1h7v2h-6v2h-2v5Z')+rect(8,12,2,4,Y),
  robot:shape(B,'M2 5h20v13H2Z')+rect(5,8,14,6,K)+rect(7,9,2,3,G)+rect(15,9,2,3,G)+rect(11,1,2,5,K)+rect(10,1,4,3,R)+rect(6,19,12,3,K),
  boss:scale(suit,0,4)+scale(face('mad'),5,0,.61)+rect(10,15,4,6,R),
  chair:shape(R,'M4 2h16v9H4Z')+rect(6,11,2,12,K)+rect(16,11,2,12,K)+shape(S,'M2 14h20v4H2Z'),
  resume:shape(W,'M4 2h16v20H4Z')+rect(6,5,5,6,B)+rect(13,5,5,2,K)+rect(13,9,4,2,K)+rect(6,14,12,2,N)+rect(6,18,10,1,N),

  deck,gift,skills:rect(11,3,2,12,G)+rect(5,13,14,2,G)+rect(5,14,2,6,G)+rect(17,14,2,6,G)+rect(3,17,6,5,B)+rect(15,17,6,5,P)+scale(bigstar,5,-1,.6),
  hand,basicBoke:face('wink'),basicPass:speech(W)+path('#138379','M5 10l2-2 4 3 5-5 2 2-7 7Z'),
  small:face('haha'),big:zap+scale(bang,3,1,.85),ride:scale(speech(Y),0,0,.74)+scale(speech(W),7,7,.7)+scale(heart,11,9,.38),
  serious:card(W)+rect(8,2,8,5,K)+rect(10,2,4,3,R)+rect(8,9,8,2,N)+rect(8,13,8,2,N)+star(17,17,Y),
  tease:hand+star(19,5,Y),rewind:back,repeat:loop,change:tilt(loop,90),reverse:tilt(loop,180)+star(17,6,W),retract:back+scale(zap,9,10,.62),
  exaggerate:rect(3,14,4,7,G)+rect(9,11,4,10,Y)+rect(15,7,4,14,R)+path(W,'M2 10l7-5 4 1 7-5h3v6h-3V5l-6 4-4-1-6 5Z'),
  anger:face('mad',R),praise:bigstar+star(20,4),cry,bossy:crown,lecture:shape(R,'M3 8h6l9-5v15l-9-5H8l2 7H6l-2-7H3Z')+rect(5,9,4,3,W)+rect(15,6,2,9,W)+star(21,8,Y),
  fear:face('fear',B)+rect(17,10,2,5,W),song:note+star(4,6,Y),dance,sleep:scale(face('zzz'),0,5,.8)+z,
  leave:card(O)+rect(7,5,10,15,K)+path(Y,'M7 5l7 3v13l-7-2Z')+rect(11,13,2,2,K)+rect(1,20,22,2,W),
  mic,stare:shape(W,'M1 12l6-7h10l6 7-6 7H7Z')+rect(8,7,8,10,B)+rect(9,8,6,8,K)+rect(9,8,3,3,W),
  persona:scale(face('cry',B),7,0,.76)+scale(face('haha'),-1,6,.77),exist:speech(V)+question,
  clap:tilt(hands,22)+star(6,4,Y),silence:speech(W)+dots,ask:speech(W)+question,whisper:scale(face('blank'),0,5,.8)+scale(speech(W)+dots,8,0,.66),
  explain:book,restart:tilt(back,-45)+star(18,4,Y),selflaugh:tilt(face('laugh'),-17)+star(19,5),
  bow:scale(suit,2,6,.83)+scale(face('bow'),4,6,.66)+star(7,4,Y),audience:scale(suit,3,4,.85)+tilt(rect(5,2,4,10,Y),-12),
  ignore:face('zzz')+rect(3,8,8,5,S)+rect(13,8,8,5,S)+rect(5,10,5,1,O)+rect(14,10,5,1,O),
  count:rect(1,6,6,14,Y)+rect(9,4,6,14,B)+rect(17,2,6,14,P)+path(K,'M3 9h2v8H3ZM10 7h4v5h-2v2h2v1h-4v-5h2V9h-2ZM18 5h4v8h-4v-2h2v-1h-2V8h2V7h-2Z'),
  imitate:scale(suit,-1,1,.8)+scale(suit,8,5,.8),apologize:hands+star(12,3,Y),
  confess:shape(W,'M2 5h20v14H2Z')+path(O,'M3 6l9 5 9-5v3l-9 5-9-5Z')+scale(heart,6,6,.5),
  sleepAgain:tilt(face('zzz',B),-20)+z,rageWake:face('mad',R)+z,rageSong:scale(face('mad',R),0,3,.76)+scale(mic,7,5,.8),
  pillow:card(W)+scale(face('zzz'),3,4,.75),rush:scale(bang,-1,2,.88)+scale(bang,7,0,.86),musical:note+star(5,6,Y)+star(18,20),
  rageFlip:zap+scale(face('mad',R),4,4,.65),danceBow:dance+scale(hands,7,8,.7),micSolo:mic+scale(speech(W)+dots,0,0,.5),
  encore:loop+star(11,12,Y),freeze:card(B)+star(12,12,W)+star(18,5),neverStop:scale(note,0,4,.8)+scale(note,8,0,.7)
 };
 return id=>'<svg class="pix" aria-hidden="true" viewBox="0 0 24 24" shape-rendering="crispEdges">'+(move[id]||bigstar)+'</svg>';
})();
