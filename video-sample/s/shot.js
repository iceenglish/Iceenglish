const{chromium}=require('playwright'),fs=require('fs');(async()=>{const[,,mode,a,b]=process.argv;const br=await chromium.launch();const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+process.cwd()+'/r/i.html');await p.evaluate(()=>document.fonts.ready);
const L=mode=='t'?a.split(',').map(Number):[...Array(b-a)].map((_,i)=>(+a+i)/30);
await p.evaluate(()=>render(0));await p.waitForTimeout(300);
for(const[i,t]of L.entries()){await p.evaluate(t=>render(t),t);await p.screenshot({path:mode=='t'?`p/s${i}.jpg`:`r/fr/${String(+a+i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}
await br.close()})()
