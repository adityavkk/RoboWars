import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch()
try{
const p=await b.newPage()
const errors=[];p.on('pageerror',e=>errors.push(e.message))
await p.goto(new URL('index.html',import.meta.url).href)

for(let j=0;j<3;j++){
await p.selectOption('#machine',{index:j})
const results=await p.evaluate(()=>Array.from({length:8},(_,i)=>{
config=[i>>2,i>>1&1,i&1];start('test');for(let k=0;k<600;k++)step(.01);return log.at(-1).result.split(' · ')[0]}))
console.log(results)
assert(results.includes('Delivered')&&results.includes('Too far'))
}
await p.selectOption('#mission',{index:1})
console.log(await p.evaluate(()=>{
 const out=[]
 for(let i=0;i<8;i++){
 config=[i>>2,i>>1&1,i&1]; start('test');for(let j=0;j<300;j++)step(.01);out.push(log.at(-1).result)}
 for(let i of [0,1,2]){
 config=[1,1,1];start('match');if(i!==0)keys.add('go')
 for(let j=0;j<2100;j++){if(mode=='match'&&contact&&i===2&&!finish)attempt();step(.01)}
 out.push(log.at(-1).result)}
 return out
}).then(a=>{assert.deepEqual(a.map((v,i)=>v==='Kiwi tipped'?i:-1).filter(i=>i>=0),[5,7,10]);assert.equal(a[8],'Kiwi pushed you out');assert.equal(a[9],'You pushed Kiwi out');return a}))
await p.setViewportSize({width:375,height:850});await p.reload();assert(await p.evaluate(()=>document.documentElement.scrollWidth<=375&&log.length===35));await p.click('#play');await p.keyboard.down('ArrowRight');await p.waitForTimeout(400);assert(await p.evaluate(()=>x>300));await p.click('#stop')
assert.deepEqual(errors,[])
}finally{await b.close()}
