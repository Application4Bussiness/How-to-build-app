const {chromium,devices}=require('playwright');(async()=>{
const b=await chromium.launch();const mob=process.argv[2]==='m';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1440,height:900}});
await ctx.addInitScript(()=>localStorage.setItem('a4b_seen','1'));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://localhost:8765/'+(process.argv[3]||''));await p.waitForTimeout(3000);
const H=await p.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<H;y+=400){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(120);}
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800);
await p.screenshot({path:'./_out/shots/'+(mob?'m':'d')+'-full'+(process.argv[4]||'')+'.png',fullPage:true});
console.log('H',H,'sw',await p.evaluate(()=>document.documentElement.scrollWidth),'errs',errs.join('|'));await b.close()})();
