import {createServer} from 'node:http';
import {createClient} from '@libsql/client';
import {initialize} from '../lib/db.mjs';
import {handler} from '../lib/handler.mjs';
const db=await initialize(createClient({url:'file:local-quiz.db',intMode:'number'}));
const port=Number(process.env.PORT||3000);
const route=req=>new URL(req.url,'http://localhost').pathname;
createServer(async(req,res)=>{
 try{
  const parts=[];for await(const chunk of req)parts.push(chunk);
  const method=req.method||'GET';
  const origin='http://'+(req.headers.host||('localhost:'+port));
  const request=new Request(new URL(req.url,origin),{method,headers:req.headers,body:method==='GET'||method==='HEAD'?undefined:Buffer.concat(parts)});
  const response=await handler(route(req),async()=>db).fetch(request);
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }catch(e){res.writeHead(500);res.end('Local error')}
}).listen(port,'0.0.0.0',()=>console.log('Local quiz: http://localhost:'+port));
