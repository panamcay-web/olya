const J=(v,status=200)=>new Response(JSON.stringify(v),{status,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"}});
const err=(message,status=400)=>J({error:message},status);
const now=()=>Date.now();
const rand=()=>crypto.randomUUID().replace(/-/g,'');
const roomcode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),v=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[v%31]).join("");
const first=(db,s,...v)=>db.prepare(s).bind(...v).first();
const all=async(db,s,...v)=>(await db.prepare(s).bind(...v).all()).results;
const run=(db,s,...v)=>db.prepare(s).bind(...v).run();
const adminName=n=>typeof n==="string"&&n.trim().toLocaleLowerCase("ru")==="саша";
const codeOk=c=>typeof c==="string"&&/^[A-Z2-9]{8}$/.test(c);
const getRoom=async(db,code)=>codeOk(code)?await first(db,"SELECT * FROM rooms WHERE code=? AND created_at>?",code,now()-86400000):null;
async function advanceIfNeeded(db,r){
 if(r.phase!=="question")return r;
 const tally=await first(db,"SELECT (SELECT COUNT(*) FROM players WHERE room=?) AS players,(SELECT COUNT(*) FROM answers WHERE room=? AND qidx=?) AS answers",r.code,r.code,r.qidx);
 if(now()>=r.deadline||(r.count<=300&&tally.players>0&&tally.answers>=tally.players)){
  await run(db,"UPDATE rooms SET phase='reveal' WHERE code=? AND qidx=? AND phase='question'",r.code,r.qidx);
  return await getRoom(db,r.code);
 }return r;
}
function selection(r){return r.count>600?r.count-600:r.count>300?r.count-300:r.count>200?r.count-200:r.count>100?r.count-100:r.count;}
function totalCount(r){return [51,52].includes(selection(r))?50:selection(r);}
function slotIndex(r){const c=selection(r);return c===52?100+r.qidx:c===51?50+r.qidx:c===10?Math.floor(r.qidx/2)*10+(r.qidx%2):c===20?Math.floor(r.qidx/4)*10+(r.qidx%4):r.qidx;}
function realIndex(r){const slot=slotIndex(r); return r.count>600&&slot>=100?179+slot:r.count>200?129+slot:r.count>100?FAMILY_MAP[slot]:slot;}
function timedSeconds(r){return r.seconds*(r.count>300&&DOUBLE_TIME.has(realIndex(r))?2:1);}
function questionCategory(r){const slot=slotIndex(r);return r.count>200?(slot>=100?(r.count>600?HUMAN_CATEGORIES:THIRD_CATEGORIES)[Math.floor((slot-100)/10)]:MEDIUM_CATEGORIES[Math.floor(slot/10)]):CATEGORIES[Math.floor(slot/10)];}
async function state(db,r,token){
 r=await advanceIfNeeded(db,r);
 const show=r.phase==="reveal"||r.phase==="finished", idx=realIndex(r), q=QUESTIONS[idx];
 const players=await all(db,"SELECT p.id,p.name,COALESCE(SUM(CASE WHEN a.qidx<? OR (?=1 AND a.qidx=?) THEN a.correct ELSE 0 END),0) AS score,COALESCE(SUM(CASE WHEN (a.qidx<? OR (?=1 AND a.qidx=?)) AND a.correct=1 THEN a.elapsed ELSE 0 END),0) AS speed,MAX(CASE WHEN a.qidx=? THEN 1 ELSE 0 END) AS answered FROM players p LEFT JOIN answers a ON a.player=p.id AND a.room=p.room WHERE p.room=? GROUP BY p.id,p.name ORDER BY score DESC,speed ASC,p.created_at ASC",r.qidx,show?1:0,r.qidx,r.qidx,show?1:0,r.qidx,r.qidx,r.code);
 let me=null;if(token&&token!==r.host_token){const p=await first(db,"SELECT id,name FROM players WHERE room=? AND token=?",r.code,token);if(p){const a=await first(db,"SELECT choice,correct FROM answers WHERE room=? AND player=? AND qidx=?",r.code,p.id,r.qidx);me={id:p.id,name:p.name,isAdmin:adminName(p.name),choice:a?a.choice:null,correct:show&&a?!!a.correct:null,score:players.find(x=>x.id===p.id)?.score??0};}}
 let counts=null,voters=null;if(show&&q){voters=[[],[],[],[]];for(const a of await all(db,"SELECT a.choice,p.name FROM answers a JOIN players p ON p.id=a.player AND p.room=a.room WHERE a.room=? AND a.qidx=? ORDER BY p.created_at,p.id",r.code,r.qidx))voters[a.choice].push(a.name);counts=voters.map(v=>v.length);}
 return {code:r.code,phase:r.phase,number:r.qidx+1,total:totalCount(r),deadline:r.deadline,seconds:r.phase==="lobby"?r.seconds:timedSeconds(r),baseSeconds:r.seconds,canChange:r.count>300,doubleTime:r.count>300&&timedSeconds(r)>r.seconds&&r.phase!=="lobby",serverTime:now(),category:questionCategory(r),question:r.phase==="question"||r.phase==="reveal"?{text:q[0],audio:(idx>=279?"/voice-v6/":idx>=229?"/voice-v5/":r.count>200?"/voice-v4/":"/voice-v3/")+idx+".m4a",speech:NARRATION[idx],options:q[1],correct:show?q[2]:null,counts,voters}:null,players:players.map(({id,name,score,answered})=>({id,name,score,answered:!!answered})),me,isHost:token===r.host_token};
}
async function api(request,env,url){
 const db=env.DB,p=url.pathname;
 if(!db)return err("База игры ещё не подключена.",503);
 if(p==="/api/state"&&request.method==="GET"){const r=await getRoom(db,url.searchParams.get("room"));if(!r)return err("Комната не найдена или закончилась.",404);return J(await state(db,r,request.headers.get("x-game-token")));}
 if(request.method!=="POST")return err("Метод не поддерживается.",405);
 if(Number(request.headers.get("content-length")||0)>8192)return err("Слишком длинный запрос.",413);
 let b;try{b=await request.json();}catch{return err("Некорректный запрос.");}if(!b||typeof b!=="object")return err("Некорректный запрос.");
 if(p==="/api/create"){
  const count=600+([10,20,50,51,52,100,150].includes(Number(b.count))?Number(b.count):50), seconds=[15,20,30,45,60].includes(Number(b.seconds))?Number(b.seconds):30;
  const code=roomcode(), token=rand();await run(db,"INSERT INTO rooms(code,host_token,created_at,count,seconds) VALUES(?,?,?,?,?)",code,token,now(),count,seconds);
  return J({code,token});
 }
 let r=await getRoom(db,b.room);if(!r)return err("Комната не найдена или закончилась.",404);
 if(p==="/api/join"){
  let name=String(b.name??"").trim().replace(/\s+/g," ").slice(0,24);if(adminName(name))name="Саша";
  if(!name)return err("Введите имя игрока.");
  if(r.phase!=="lobby")return err("Игра уже началась. Можно вернуться со своего телефона.",409);
  const id=rand().slice(0,12),token=rand();
  const result=await run(db,"INSERT INTO players(id,room,token,name,created_at) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM rooms WHERE code=? AND phase='lobby') AND (SELECT COUNT(*) FROM players WHERE room=?)<12 AND NOT EXISTS(SELECT 1 FROM players WHERE room=? AND lower(name)=lower(?))",id,r.code,token,name,now(),r.code,r.code,r.code,name);
  if(!result.meta.changes)return err("Имя уже занято, комната заполнена или игра началась.",409);
  return J({token,id});
 }
 if(p==="/api/cancel"){
  if(!Number.isInteger(b.number))return err("Некорректный номер вопроса.");
  const player=await first(db,"SELECT id FROM players WHERE room=? AND token=?",r.code,request.headers.get("x-game-token")||"");if(!player)return err("Сначала войдите в игру.",403);
  r=await advanceIfNeeded(db,r);
  if(r.count<=300||r.phase!=="question"||r.qidx+1!==b.number||now()>=r.deadline)return err("Время изменения ответа закончилось.",409);
  const result=await run(db,"DELETE FROM answers WHERE room=? AND qidx=? AND player=? AND EXISTS(SELECT 1 FROM rooms WHERE code=? AND phase='question' AND qidx=? AND deadline>?)",r.code,r.qidx,player.id,r.code,r.qidx,now());
  if(!result.meta.changes)return err("Ответ уже отменён или время вышло.",409);
  return J({cancelled:true});
 }
 if(p==="/api/answer"){
  const choice=Number(b.choice);if(!Number.isInteger(choice)||choice<0||choice>3||!Number.isInteger(b.number))return err("Выберите один ответ.");
  const player=await first(db,"SELECT id FROM players WHERE room=? AND token=?",r.code,request.headers.get("x-game-token")||"");if(!player)return err("Сначала войдите в игру.",403);
  r=await advanceIfNeeded(db,r);if(r.phase!=="question"||r.qidx+1!==b.number||now()>=r.deadline)return err("Время ответа закончилось.",409);
  const correct=Number(choice===QUESTIONS[realIndex(r)][2]), elapsed=Math.max(0,Math.min(timedSeconds(r)*1000,now()-(r.deadline-timedSeconds(r)*1000)));
  const result=await run(db,"INSERT OR IGNORE INTO answers(room,qidx,player,choice,correct,elapsed) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM rooms WHERE code=? AND phase='question' AND qidx=? AND deadline>?)",r.code,r.qidx,player.id,choice,correct,elapsed,r.code,r.qidx,now());
  if(!result.meta.changes)return err("Ответ уже принят или время вышло.",409);
  return J({accepted:true});
 }
 if(p==="/api/control"){
  const token=request.headers.get("x-game-token"),host=token===r.host_token;
  const who=token&&!host?await first(db,"SELECT name FROM players WHERE room=? AND token=?",r.code,token):null;
  const admin=!!who&&adminName(who.name);
  if(b.action==="next"&&!admin)return err("Следующий вопрос открывает Саша со своего телефона.",403);
  if(!host&&!admin)return err("Управлять может только ведущий или Саша.",403);
  r=await advanceIfNeeded(db,r);
  if(b.action==="start"&&r.phase==="lobby"){
   const c=await first(db,"SELECT COUNT(*) AS n FROM players WHERE room=?",r.code);if(c.n<1)return err("Дождитесь хотя бы одного игрока.");
   await run(db,"UPDATE rooms SET phase='question',deadline=? WHERE code=? AND phase='lobby'",now()+timedSeconds(r)*1000,r.code);
  }else if(b.action==="reveal"&&r.phase==="question"){await run(db,"UPDATE rooms SET phase='reveal' WHERE code=? AND qidx=? AND phase='question'",r.code,r.qidx);}
  else if(b.action==="next"&&r.phase==="reveal"){
   if(r.qidx+1>=totalCount(r))await run(db,"UPDATE rooms SET phase='finished' WHERE code=? AND phase='reveal' AND qidx=?",r.code,r.qidx);
   else await run(db,"UPDATE rooms SET phase='question',qidx=qidx+1,deadline=? WHERE code=? AND phase='reveal' AND qidx=?",now()+timedSeconds({...r,qidx:r.qidx+1})*1000,r.code,r.qidx);
  }else return err("Действие недоступно на этом этапе.",409);
  return J(await state(db,await getRoom(db,r.code),token));
 }
 return err("Не найдено.",404);
}
export default {async fetch(request,env){
 const url=new URL(request.url);
 try{
 if(url.pathname.startsWith("/api/"))return await api(request,env,url);
 if(url.pathname==="/qr"){const room=url.searchParams.get("room");if(!codeOk(room))return err("Неверный код.");const svg=url.searchParams.get("format")==="svg";return new Response(svg?qrSvg(url.origin+"/play?room="+room):qrPng(url.origin+"/play?room="+room),{headers:{"content-type":svg?"image/svg+xml":"image/png","cache-control":"public, max-age=3600"}});}
 if(url.pathname==="/"||url.pathname==="/play"||url.pathname==="/host")return new Response(HTML,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer","content-security-policy":"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'"}});
 return new Response("Не найдено",{status:404});
 }catch(e){console.error("Quiz request failed",String(e));return err("Не удалось выполнить запрос. Попробуйте ещё раз.",500);}
}};


