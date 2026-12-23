// node render.js  → ../final/*/poster.html 을 PNG(3720x5262)와 PDF로 출력
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{
const b=await chromium.launch(),d=path.join(__dirname,'../final');
for(const n of fs.readdirSync(d)){const f=path.join(d,n,'poster.html');if(!fs.existsSync(f))continue;
const p=await b.newPage({viewport:{width:1240,height:1754},deviceScaleFactor:3});await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:path.join(d,n+'.png')});
await p.pdf({path:path.join(d,n+'.pdf'),width:'1240px',height:'1754px',printBackground:true,pageRanges:'1'});await p.close()}
await b.close()})()
