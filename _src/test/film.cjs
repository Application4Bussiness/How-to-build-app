const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const W=+process.argv[2]||1440,H=+process.argv[3]||900,tag=process.argv[4]||'d';
const p=await b.newPage({viewport:{width:W,height:H}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://localhost:8765/');await p.waitForTimeout(1200);
const D='./_out/shots/';
await p.screenshot({path:D+tag+'-gate.png'});
await p.click('#playFilm');await p.waitForTimeout(1500);
for(const t of (process.argv[5]||'2,4.6,8.6,12.8,16.4,20.6,23.3,27,30.5,35.5,39.5,44.2,48').split(',').map(Number)){
 await p.evaluate(t=>{const a=document.getElementById('fa');a.pause();a.currentTime=t;},t);
 await p.waitForTimeout(1500);await p.screenshot({path:D+tag+'-f'+String(t).replace('.','_')+'.png'});}
await p.click('#skipFilm');await p.waitForTimeout(2600);await p.screenshot({path:D+tag+'-hero.png'});
console.log('errs',errs.join('\n'));await b.close()})();
