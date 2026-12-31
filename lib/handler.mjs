import game from './game.mjs';
import {database} from './db.mjs';
const generic=()=>new Response(JSON.stringify({error:'Не удалось подключиться к базе игры. Проверьте настройки Turso.'}),{status:503,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
export function handler(path,getDb=database){
 return {async fetch(request){
  try{
   // Fixed route per Vercel function: the public request query and origin remain intact.
   const url=new URL(request.url);url.pathname=path;
   const db=path.startsWith('/api/')?await getDb():undefined;
   return await game.fetch(new Request(url,request),{DB:db});
  }catch(e){console.error('Quiz database error:',e?.name||'Error');return generic();}
 }};
}
