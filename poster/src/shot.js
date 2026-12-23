const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const s=+process.argv[2]||1;const p=await b.newPage({viewport:{width:1240,height:1754},deviceScaleFactor:s});
await p.goto('file://'+__dirname+'/poster.html');await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:'out.png'});
if(s>1)await p.pdf({path:'out.pdf',width:'1240px',height:'1754px',printBackground:true,pageRanges:'1'});
await b.close()})()
