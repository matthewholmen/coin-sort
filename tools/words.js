// node tools/words.js [file]: lists every string literal and piece of HTML text in the page that still has game jargon (CLAUDE.md, Words). What is left should be code keys and XP in the old modes.
const fs=require('fs');const h=fs.readFileSync(process.argv[2]||require('path').join(__dirname,'..','dev','index.html'),'utf8');
const re=/groove|curse|hazard|vow|enchant|compendium|pour|overtime|lodestone|siphon|undertaker|top run|deck|\bxp\b/i;
const out=[];
// 1. HTML outside script/style
let html=h.replace(/<script>[\s\S]*?<\/script>/g,'').replace(/<style>[\s\S]*?<\/style>/g,'');
for(const m of html.matchAll(/>([^<>]+)</g))if(re.test(m[1]))out.push(['html',m[1].trim()]);
for(const m of html.matchAll(/(?:aria-label|title|content|placeholder)="([^"]*)"/g))if(re.test(m[1]))out.push(['attr',m[1]]);
// 2. script string literals
const scripts=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
for(const s of scripts){
  let i=0;const n=s.length;
  while(i<n){const c=s[i];
    if(c==='/'&&s[i+1]==='/'){while(i<n&&s[i]!=='\n')i++;continue}
    if(c==='/'&&s[i+1]==='*'){i=s.indexOf('*/',i)+2;continue}
    if(c==="'"||c==='"'){let j=i+1;while(j<n&&s[j]!==c){if(s[j]==='\\')j++;j++}const t=s.slice(i+1,j);if(re.test(t))out.push(['str',t]);i=j+1;continue}
    if(c==='`'){let j=i+1,d=0;while(j<n){if(s[j]==='\\'){j+=2;continue}if(s[j]==='$'&&s[j+1]==='{'){d++;j+=2;continue}if(d&&s[j]==='}'){d--;j++;continue}if(!d&&s[j]==='`')break;j++}
      const t=s.slice(i+1,j);if(re.test(t))out.push(['tpl',t]);i=j+1;continue}
    if(c==='/'&&/[=(,:;!&|?{}\[]\s*$/.test(s.slice(Math.max(0,i-3),i))){ // regex literal
      let j=i+1;while(j<n&&s[j]!=='/'){if(s[j]==='\\')j++;j++}i=j+1;continue}
    i++}}
for(const [k,t] of out)console.log(k+': '+t.replace(/\s+/g,' ').slice(0,260));
console.log('TOTAL',out.length);
