// Copies the RULES block of dev/index.html into sketches/room.html, unchanged. Run it after the game's rules change.
const fs=require('fs'),path=require('path'),at=f=>path.join(__dirname,'../..',f);
const a=fs.readFileSync(at('dev/index.html'),'utf8'),src=a.slice(a.indexOf('// RULES ─'),a.indexOf('// END RULES'));
const p=at('sketches/room.html'),h=fs.readFileSync(p,'utf8'),i=h.indexOf('/*GAME*/')+8,j=h.indexOf('/*END GAME*/');
if(!src||i<8||j<i)throw new Error('markers not found');
fs.writeFileSync(p,h.slice(0,i)+'\n'+src+h.slice(j));console.log('copied',src.length,'characters');
