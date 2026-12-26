// How much of the 3x3 board you can see in sketches/room.html, over bot-played games on the real rules, with special
// trays and obstacles standing under the piles.   node tools/sim/room-see.js [--games 12] [--deals 40] [--t .15] [--up 50] [--gap 1.14] [--r .4 coin radius] [--min .3 = share of a coin that must show]
// --up = how high the camera is, in degrees (35.3 = true isometric)
const {loadRules}=require('./load.js');
const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:+process.argv[i+1]};
const T=arg('t',.15),R=arg('r',.4),TAN=Math.tan(arg('up',50)*Math.PI/180),EB=.24,HB=.14; // heights as in the sketch: stand(), lift0()
const GAP=arg('gap',1.14),pos=i=>[(i%3-1)*GAP,((i/3|0)-1)*GAP],dir=v=>{const a=(v+.5)*Math.PI/2;return [Math.cos(a),Math.sin(a)]};
const foot=(S,i)=>{const h=S.hz[i],n=S.slots[i].length;return (S.ench[i]?EB:0)+(h?HB+({narrow:4*T,shrink:h.n*T,sticky:.3-(h.n&&n?Math.min(2,n-1)*T:0),lode:.14,decay:.16,disp:.36}[h.t]||0):0)};
function disc(px,py,d,x,y){const ex=x-px,ey=y-py,m=ex*d[0]+ey*d[1],q=R*R-(ex*ex+ey*ey-m*m);return q>0&&m>0?Math.max(0,m-Math.sqrt(q)):-1}
const clear=(S,i,px,py,h,d,own)=>S.slots.every((s,j)=>{if(j===i&&!own)return true;const H=foot(S,j)+s.length*T;if(H<=h)return true;const t=disc(px,py,d,...pos(j));return !(t>=0&&h+t*TAN<H)});
const share=a=>a.filter(Boolean).length/a.length;
function coin(S,i,j,v){const d=dir(v),[x,y]=pos(i),z=foot(S,i),n=S.slots[i].length,o=[];
  if(j===n-1)for(let q=0;q<12;q++){const a=q*Math.PI/6,k=q%2?.18:.34;o.push(clear(S,i,x+k*Math.cos(a),y+k*Math.sin(a),z+n*T,d))}
  else{const a0=Math.atan2(d[1],d[0]);for(let q=-4;q<=4;q++){const a=a0+q*.33;o.push(clear(S,i,x+R*Math.cos(a),y+R*Math.sin(a),z+(j+.5)*T,d))}}
  return share(o)>=arg('min',.3)}
// the two near sides of the base
function base(S,i,v){const d=dir(v),[x,y]=pos(i),o=[];for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]])if(a*d[0]+b*d[1]>0)for(const s of [-.4,-.2,0,.2,.4])o.push(clear(S,i,x+a*.47-b*s,y+b*.47+a*s,.1,d));return share(o)>=arg('min',.3)}
const st={coins:0,c1:0,c4:0,bases:0,b1:0,b4:0};
for(let g=0;g<arg('games',12);g++){
  const G=loadRules({seed:g+1});G.C={...G.modeCfg('classic'),ench:1,haz:100,ice:3};G.shapeCfg();G.newState();const S=()=>G.S;
  let r=g*7+3;const rnd=n=>(r=(r*1103515245+12345)&0x7fffffff)%n;
  for(let k=0;k<2;k++){const i=G.open()[rnd(7)];G.S.hz[i]={t:['wall','lane','sticky','narrow','odd','decay'][rnd(6)],b:0,lv:3,n:0,d:0,v:2}}
  const settle=()=>{for(let k=0;k<20&&G.mergeable().length;k++){G.doMerge();while(G.S.pick.length&&G.locked().length)G.openGroove(G.locked()[0])}};
  const look=()=>S().slots.forEach((s,i)=>{const V=[0,1,2,3];s.forEach((_,j)=>{const a=V.map(v=>coin(S(),i,j,v));st.coins++;st.c1+=share(a);st.c4+=a.some(Boolean)});if(S().ench[i]||S().hz[i]){const a=V.map(v=>base(S(),i,v));st.bases++;st.b1+=share(a);st.b4+=a.some(Boolean)}});
  settle();for(let k=0;k<arg('deals',40)&&!G.isOver();k++){
    for(let m=0;m<40;m++){let b=null;for(const f of G.open())for(const t of G.open()){const n=G.pourCount(f,t);if(!n)continue;const A=S().slots[f],B=S().slots[t],w=B.length?G.runLen(B)*2+(n===A.length?6:0)+(G.runLen(B)>=G.runLen(A)?3:-20):n<A.length&&G.open().filter(i=>!S().slots[i].length).length>1?1:-9;if(w>0&&(!b||w>b[0]))b=[w,f,t,n]}
      if(!b)break;G.doMove(b[1],b[2],b[3]);settle()}
    look();if(!G.canDealNow())break;G.doDeal();settle();look()}}
const p=(a,b)=>(100*a/b).toFixed(0)+'%';console.log(`t=${T} camera ${arg('up',50)}°: coins from one side ${p(st.c1,st.coins)}, after turning ${p(st.c4,st.coins)} | tray bases from one side ${p(st.b1,st.bases)}, after turning ${p(st.b4,st.bases)} (${st.bases} bases)`);
