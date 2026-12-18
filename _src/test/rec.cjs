const {chromium}=require('playwright');(async()=>{
const D='./_out/rec/';
const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
const t0=Date.now();
const ctx=await b.newContext({viewport:{width:1280,height:720},recordVideo:{dir:D,size:{width:1280,height:720}}});
const p=await ctx.newPage();
await p.goto('http://localhost:8765/');await p.waitForTimeout(1500);
await p.evaluate(()=>{const a=document.getElementById('fa');a.addEventListener('playing',()=>{window.__ps=Date.now()},{once:true});});
await p.click('#playFilm');
await p.waitForFunction(()=>window.__ps,null,{timeout:15000});
const ps=await p.evaluate(()=>window.__ps);
await p.waitForFunction(()=>{const a=document.getElementById('fa');return a.ended||a.currentTime>52.4},null,{timeout:90000,polling:500});
await p.waitForTimeout(800);
const v=await p.video().path();await ctx.close();await b.close();
console.log(JSON.stringify({v,off:(ps-t0)/1000}));})();
