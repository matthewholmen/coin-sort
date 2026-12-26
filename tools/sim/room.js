// Boards for sketches/room-puzzle.html. Reads the page's own rules block.
//   node tools/sim/room.js            check the baked boards
//   node tools/sim/room.js --find 1   look for boards for level 1 (0, 1, 2); --tries, --seed
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../../sketches/room-puzzle.html'),'utf8').split('// RULES ─')[1].split('// END RULES')[0];
const X=new Function('//'+src+';return {LEVELS,start,canSee,fits,doMove,full,finish,won,run,SET}')();
const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:+process.argv[i+1]};
let s=arg('seed',1);const rnd=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const copy=S=>({...S,cells:S.cells.map(c=>c.slice()),done:S.done.slice()});
const key=S=>S.cells.map((c,i)=>S.done[i]>=0?'#'+S.done[i]:c.join('')).join();
// mode: 'sight' = pick up and put down from the same side; 'free' = no sight rule; a number = that side only
function next(S,mode){const out=[],N=S.cells.length,see=[];
  if(mode!=='free')for(let v=0;v<4;v++)see.push(mode==='sight'||mode===v?S.cells.map((c,i)=>S.done[i]<0&&X.canSee(S,i,v)):null);
  for(let a=0;a<N;a++)if(S.cells[a].length)for(let b=0;b<N;b++){if(!X.fits(S,a,b))continue;
    const vs=mode==='free'?[0]:[0,1,2,3].filter(v=>see[v]&&see[v][a]&&see[v][b]);if(!vs.length)continue;
    const T=copy(S);X.doMove(T,a,b);if(X.full(T,b))X.finish(T,b);out.push([T,a,b,vs])}
  return out}
// lower bound on moves: blocks of matching coins, less one per kind still out
const h=S=>{let k=0;const kinds=new Set;S.cells.forEach(c=>c.forEach((v,j)=>{if(!j||c[j-1]!==v)k++;kinds.add(v)}));return k-kinds.size};
function solve(S0,mode,w=1,max=40000){const q=[],seen=new Map([[key(S0),0]]);const add=n=>{(q[n.f]??=[]).push(n)};add({S:S0,g:0,f:h(S0),p:null});let c=0;
  for(let f=0;f<q.length;f++)while(q[f]&&q[f].length){const n=q[f].pop();if(X.won(n.S)){const r=[];for(let m=n;m.p;m=m.p)r.unshift(m.m);return r}
    if(++c>max)return null;
    for(const [T,a,b,vs] of next(n.S,mode)){const k=key(T),g=n.g+1;if((seen.get(k)??99)<=g)continue;seen.set(k,g);const F=Math.max(f,Math.round(g+w*h(T)));add({S:T,g,f:F,p:n,m:[a,b,vs]})}}
  return false}
// fewest turns for one solution, starting on side 0
const turns=r=>{let c=[0,1,2,3].map(v=>Math.min(v,4-v));for(const m of r)c=[0,1,2,3].map(v=>m[2].includes(v)?Math.min(...c.map((x,u)=>x+Math.min((u-v+4)%4,(v-u+4)%4))):99);return Math.min(...c)};
const SHAPE=[{n:3,walls:[],k:[0,1,3],piles:6},{n:3,walls:['x0','x3','x6'],k:[2,3,4,5],piles:7},{n:4,walls:['x1','x5','x9','x13','y4','y5','y6','y7'],k:[0,1,2,3,5],piles:10}];
const report=L=>{const S=X.start(L),r=solve(S,'sight',1.5,60000),f=solve(S,'free',1.5,60000),one=[0,1,2,3].map(v=>{const q=solve(S,v,1.5,20000);return q?q.length:q===null?'?':'no'});return {sight:r&&r.length,turns:r&&turns(r),free:f&&f.length,oneSide:one.join(' '),r}};
const find=arg('find',-1);
if(find<0)X.LEVELS.forEach(L=>{const o=report(L);console.log(L.name,JSON.stringify({...o,r:undefined}),o.r&&o.r.map(m=>m[0]+'>'+m[1]+'@'+m[2].join('')).join(' '))});
else{const F=SHAPE[find];for(let t=0;t<arg('tries',30);t++){
  const bag=F.k.flatMap(k=>Array(X.SET).fill(k));for(let i=bag.length;i--;){const j=rnd()*(i+1)|0;[bag[i],bag[j]]=[bag[j],bag[i]]}
  const at=[...Array(F.n*F.n).keys()].sort(()=>rnd()-.5).slice(0,F.piles),cells=Array(F.n*F.n).fill('');
  // uneven piles in short runs, so some stand in front of others
  const runs=[];while(bag.length){const v=bag.pop();let m=1+(rnd()*3|0),k=1;for(let j=bag.length-1;j>=0&&k<m;j--)if(bag[j]===v){bag.splice(j,1);k++}runs.push(String(v).repeat(k))}
  let ok=true;for(const x of runs){const c=at.filter(i=>cells[i].length+x.length<=7&&cells[i].at(-1)!==x[0]);if(!c.length){ok=false;break}cells[c[rnd()*c.length*(rnd()<.5?1:.5)|0]]+=x}
  if(!ok)continue;const o=report({...F,cells});if(o.sight)console.log(JSON.stringify(cells),JSON.stringify({...o,r:undefined}))}}
