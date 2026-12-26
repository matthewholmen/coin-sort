#!/usr/bin/env node
// Makes room/ from sketches/room.html: the turning room as its own home-screen app ("Turning Room"), apart from Tenfold.
// GitHub Pages serves it at /tenfold/room/ once pushed. It has its own name, icon and saves (coinsort.room2, coinsort.roomlook), and nothing
// in the game links to it. Never commits or pushes. Run after changing the sketch: node tools/room-app.js (needs Chrome).
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const ROOT=path.join(__dirname,'..'),OUT=path.join(ROOT,'room'),CHROME=process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const src=fs.readFileSync(path.join(ROOT,'sketches/room.html'),'utf8');
const swap=(t,a,b)=>{if(t.split(a).length!==2)throw new Error('expected once: '+a);return t.replace(a,()=>b)};
fs.mkdirSync(OUT,{recursive:true});

let h=swap(src,'<meta name="viewport" content="width=device-width,initial-scale=1">',`<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" type="image/png" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Turning Room"><meta name="apple-mobile-web-app-status-bar-style" content="default">`);
// #topedge: a solid strip, or iOS 26 blurs the top of home-screen apps (see CLAUDE.md)
h=swap(h,'</style></head><body>','#topedge{position:fixed;top:0;left:0;right:0;height:12px;background:var(--bg);z-index:9;pointer-events:none}\nfooter{padding-bottom:max(12px,env(safe-area-inset-bottom))!important}\n</style></head><body><div id="topedge"></div>');
fs.writeFileSync(path.join(OUT,'index.html'),h);
fs.writeFileSync(path.join(OUT,'manifest.webmanifest'),JSON.stringify({name:'Turning Room',short_name:'Turning Room',start_url:'./',scope:'./',display:'standalone',background_color:'#120a20',theme_color:'#120a20',icons:[{src:'icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]},null,2)+'\n');

// icon: the serpent and a pile of gems, drawn by the page's own code
let ic=swap(src,'const go=()=>{if(!raf)raf=requestAnimationFrame(tick)};','const go=()=>{};');
ic=swap(ic,'}</script></body></html>',`
ro.disconnect();setLook(true);const paint=()=>{cv.width=cv.height=1024;g.setTransform(1,0,0,1,0,0);g.lineJoin=g.lineCap='round';W=H=1024;S1=520;ox=530;oy=700;ang=Math.PI/4;aim();LW=7;hk=.62;tm=0;
const bg=g.createRadialGradient(512,470,60,512,512,760);bg.addColorStop(0,'#6b3fb0');bg.addColorStop(1,'#1c0f33');g.fillStyle=bg;g.fillRect(0,0,1024,1024);
TEMPLE.stand('spring',null,0,0,0,5);TEMPLE.tall.spring(-r[0]*.3-d[0]*.3,-r[1]*.3-d[1]*.3,EB,1.12);
const c=[3,3,1,1,2];c.forEach((v,j)=>TEMPLE.coin(v,0,0,EB+j*T,1,j<4,j>0&&c[j-1]===v));};
paint();document.fonts.load('700 20px Skranji').then(paint)}</script></body></html>`);
ic=swap(ic,'</style></head><body>','#c{position:fixed!important;inset:0!important;width:1024px!important;height:1024px!important;z-index:99}</style></head><body>');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'room-icon-')),f=path.join(tmp,'i.html'),big=path.join(tmp,'big.png');
fs.writeFileSync(f,ic);
execFileSync(CHROME,['--headless=new','--hide-scrollbars',`--user-data-dir=${path.join(tmp,'p')}`,'--virtual-time-budget=4000','--force-device-scale-factor=1','--window-size=1024,1024',`--screenshot=${big}`,'file://'+f],{stdio:'ignore',timeout:60000});
for(const [n,px] of [['apple-touch-icon.png',180],['icon-192.png',192],['icon-512.png',512]])execFileSync('sips',['-z',px,px,big,'--out',path.join(OUT,n)],{stdio:'ignore'});
fs.rmSync(tmp,{recursive:true});console.log('room/ written. Nothing is committed or pushed.');
