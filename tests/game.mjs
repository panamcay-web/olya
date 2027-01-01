import assert from 'node:assert/strict';
import {createClient} from '@libsql/client';
import {initialize} from '../lib/db.mjs';
import {handler} from '../lib/handler.mjs';
const client=createClient({url:'file::memory:',intMode:'number'});
const db=await initialize(client);
await initialize(client); // idempotent startup
const worker={fetch:(request)=>handler(new URL(request.url).pathname,async()=>db).fetch(request)};
const env={};
async function call(path,body,token){const r=await worker.fetch(new Request('https://family-newyear-quiz-2027.agreeableforge2049.chatgpt.site'+path,{method:body===undefined?'GET':'POST',headers:{'content-type':'application/json','x-game-token':token??''},body:body===undefined?undefined:JSON.stringify(body)}),env);return [r.status,await r.json()];}
const [created,host]=await call('/api/create',{count:50,seconds:30});assert.equal(created,200);const room=host.code;
const playerTokens=[];for(const name of ['Саша','Девушка','Мама','Папа']){const [status,p]=await call('/api/join',{room,name});assert.equal(status,200);playerTokens.push(p.token)}
assert.equal((await call('/api/join',{room,name:'САША'}))[0],409);
let st=(await call('/api/state?room='+room,undefined,host.token))[1];assert.equal(st.players.length,4);assert.equal(st.phase,'lobby');
assert.equal((await call('/api/control',{room,action:'start'},playerTokens[1]))[0],403);
st=(await call('/api/control',{room,action:'start'},host.token))[1];assert.equal(st.phase,'question');assert.equal(st.question.correct,null);assert.equal(st.question.voters,null);
const [s1,v1]=await call('/api/state?room='+room,undefined,playerTokens[0]);assert.equal(s1,200);assert.equal(v1.me.name,'Саша');assert.equal(v1.me.isAdmin,true);assert.equal(v1.question.audio,'/voice-v4/129.m4a');assert.equal(v1.question.correct,null);
assert.equal((await call('/api/join',{room,name:'Гость'}))[0],409);
assert.equal((await call('/api/answer',{room,number:2,choice:2},playerTokens[0]))[0],409);
for(let i=0;i<4;i++){assert.equal((await call('/api/answer',{room,number:1,choice:i===0?0:1},playerTokens[i]))[0],200)}
assert.equal((await call('/api/answer',{room,number:1,choice:2},playerTokens[0]))[0],409);
st=(await call('/api/state?room='+room,undefined,host.token))[1];assert.equal(st.phase,'question');assert.equal(st.question.correct,null);assert.equal(st.question.voters,null);assert.equal((await call('/api/cancel',{room,number:1},playerTokens[1]))[0],200);let changed=(await call('/api/state?room='+room,undefined,playerTokens[1]))[1];assert.equal(changed.me.choice,null);assert.equal((await call('/api/answer',{room,number:1,choice:3},playerTokens[1]))[0],200);assert.equal((await call('/api/cancel',{room,number:2},playerTokens[0]))[0],409);st=(await call('/api/control',{room,action:'reveal'},host.token))[1];assert.equal(st.phase,'reveal');assert.equal((await call('/api/cancel',{room,number:1},playerTokens[1]))[0],409);assert.equal(st.question.correct,0);assert.equal(st.players[0].name,'Саша');assert.equal(st.players[0].score,1);assert.deepEqual(st.question.counts,[1,2,0,1]);assert.deepEqual(st.question.voters[0],['Саша']);assert.deepEqual(new Set(st.question.voters[1]),new Set(['Мама','Папа']));assert.deepEqual(st.question.voters[2],[]);assert.deepEqual(st.question.voters[3],['Девушка']);
assert.equal((await call('/api/control',{room,action:'next'},host.token))[0],403);assert.equal((await call('/api/control',{room,action:'next'},playerTokens[1]))[0],403);
for(let n=2;n<=50;n++){let [status,state]=await call('/api/control',{room,action:'next'},playerTokens[0]);assert.equal(status,200);assert.equal(state.number,n);assert.equal(state.question.correct,null);assert.equal((await call('/api/answer',{room,number:n,choice:0},playerTokens[0]))[0],200);[status,state]=await call('/api/control',{room,action:'reveal'},host.token);assert.equal(status,200);assert.equal(state.phase,'reveal');assert.notEqual(state.question.correct,null)}
st=(await call('/api/control',{room,action:'next'},playerTokens[0]))[1];assert.equal(st.phase,'finished');assert.equal(st.total,50);
for (const [count,total,start,last] of [[51,50,179,228],[100,100,129,228],[10,10,129,170],[20,20,129,172],[52,50,279,328],[150,150,129,328]]) {
const [status,h]=await call('/api/create',{count,seconds:60});assert.equal(status,200);
const [join,admin]=await call('/api/join',{room:h.code,name:'Саша'});assert.equal(join,200);
let [init,v]=await call('/api/control',{room:h.code,action:'start'},admin.token);assert.equal(init,200);assert.equal(v.total,total);assert.equal(v.question.audio,(start>=279?'/voice-v6/':start>=229?'/voice-v5/':'/voice-v4/')+start+'.m4a');assert(!/[«»"\\\\]/.test(v.question.speech));
for(let n=1;n<=total;n++){assert.equal(v.question.correct,null);assert.equal((await call('/api/answer',{room:h.code,number:n,choice:0},admin.token))[0],200);let [s,r]=await call('/api/control',{room:h.code,action:'reveal'},h.token);assert.equal(s,200);assert.equal(r.phase,'reveal');if(n===total)assert.equal(r.question.audio,(last>=279?'/voice-v6/':last>=229?'/voice-v5/':'/voice-v4/')+last+'.m4a');[s,v]=await call('/api/control',{room:h.code,action:'next'},admin.token);assert.equal(s,200);}
assert.equal(v.phase,'finished');assert.equal(v.total,total);
}
for (const [count,firstIdx] of [[50,0],[51,50],[150,0],[151,110],[200,0],[250,129],[251,179],[300,129]]) {
 const [status,h]=await call('/api/create',{count:50,seconds:60}); assert.equal(status,200);
 await db.prepare("UPDATE rooms SET count=? WHERE code=?").bind(count,h.code).run();
 const [,a]=await call('/api/join',{room:h.code,name:'Саша'});
 const [start,v]=await call('/api/control',{room:h.code,action:'start'},a.token);
 assert.equal(start,200);assert.equal(v.question.audio,(count>200?'/voice-v4/':'/voice-v3/')+firstIdx+'.m4a');assert.equal(v.canChange,false);
 assert.equal(v.total,[200,300].includes(count)?100:50);
}

for(const base of [15,20,30,45,60]){
 const [status,h]=await call('/api/create',{count:52,seconds:base});assert.equal(status,200);
 await db.prepare('UPDATE rooms SET count=352 WHERE code=?').bind(h.code).run();
 const [,a]=await call('/api/join',{room:h.code,name:'Саша'});
 const [,b]=await call('/api/join',{room:h.code,name:'Мама'});
 let [st,v]=await call('/api/control',{room:h.code,action:'start'},h.token);
 assert.equal(st,200);assert.equal(v.total,50);assert.equal(v.seconds,base*2);assert.equal(v.doubleTime,true);assert.equal(v.baseSeconds,base);
 assert(v.deadline-v.serverTime<=base*2000&&v.deadline-v.serverTime>base*2000-1000);
 // Advance clock beyond base, within doubled time; answer must be accepted and elapsed reflects actual time.
 const clock=Date.now; const shifted=v.serverTime+base*1000+1000;
 try {Date.now=()=>shifted;assert.equal((await call('/api/answer',{room:h.code,number:1,choice:1},a.token))[0],200);
 const rec=await db.prepare('SELECT elapsed FROM answers WHERE room=? AND qidx=0').bind(h.code).first();
 assert(rec.elapsed>=base*1000&&rec.elapsed<=base*2000);
 }finally{Date.now=clock;}
 assert.equal((await call('/api/cancel',{room:h.code,number:1},h.token))[0],403);
 assert.equal((await call('/api/cancel',{room:h.code,number:1},a.token))[0],200);
 assert.equal((await call('/api/cancel',{room:h.code,number:1},a.token))[0],409);
 assert.equal((await call('/api/answer',{room:h.code,number:1,choice:0},a.token))[0],200);
 const origNow=Date.now;try{Date.now=()=>v.deadline+1;assert.equal((await call('/api/cancel',{room:h.code,number:1},a.token))[0],409);let t=(await call('/api/state?room='+h.code,undefined,h.token))[1];assert.equal(t.phase,'reveal');}finally{Date.now=origNow;}
 for(let n=2;n<=24;n++){[st,v]=await call('/api/control',{room:h.code,action:'next'},a.token);assert.equal(st,200);assert.equal(v.number,n);assert.equal(v.seconds,n<=23?base*2:base);assert.equal(v.doubleTime,n<=23);await call('/api/control',{room:h.code,action:'reveal'},h.token);}
}
for(const base of [15,20,30,45,60]){
 const [,h]=await call('/api/create',{count:52,seconds:base});
 const [,a]=await call('/api/join',{room:h.code,name:'Саша'});
 let [st,v]=await call('/api/control',{room:h.code,action:'start'},h.token);
 const seen=new Set();
 for(let n=1;n<=50;n++){
  assert.equal(st,200);assert.equal(v.number,n);assert.equal(v.seconds,base);assert.equal(v.doubleTime,false);assert.equal(v.question.audio,'/voice-v6/'+(278+n)+'.m4a');assert.equal(v.canChange,true);assert(!seen.has(v.question.text));seen.add(v.question.text);
  assert.equal((await call('/api/answer',{room:h.code,number:n,choice:1},a.token))[0],200);
  assert.equal((await call('/api/cancel',{room:h.code,number:n},a.token))[0],200);
  assert.equal((await call('/api/answer',{room:h.code,number:n,choice:0},a.token))[0],200);
  await call('/api/control',{room:h.code,action:'reveal'},h.token);
  [st,v]=await call('/api/control',{room:h.code,action:'next'},a.token);
 }
 assert.equal(v.phase,'finished');
}
const qr=await worker.fetch(new Request('https://family-newyear-quiz-2027.agreeableforge2049.chatgpt.site/qr?room='+room),env);assert.equal(qr.status,200);assert.equal(qr.headers.get('content-type'),'image/png');assert.deepEqual([...new Uint8Array(await qr.arrayBuffer()).slice(0,8)],[137,80,78,71,13,10,26,10]);
const h=await worker.fetch(new Request('https://example.com/play'),env);const html=await h.text();assert.match(html,/Семейная битва/);assert(!html.includes('виноградин по традиции'));
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(script);
assert.equal((await handler('/api/state',async()=>undefined).fetch(new Request('https://quiz.example/api/state?room='+room))).status,503);
const publicHtml=await (await import('node:fs/promises')).readFile('public/index.html','utf8');
assert.match(publicHtml,/ПРАВИЛЬНЫЙ ОТВЕТ/);assert(!publicHtml.includes('виноградин по традиции'));
client.close();
console.log('OK: four players, duplicate protection, room isolation/auth, all new modes and legacy mapping, timer/reveal, final ranking, QR PNG, no answer in client HTML, JS parse.');


