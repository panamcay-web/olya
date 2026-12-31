import {createClient} from '@libsql/client/web';
const statements=[
"CREATE TABLE IF NOT EXISTS rooms (code TEXT PRIMARY KEY, host_token TEXT NOT NULL, created_at INTEGER NOT NULL, phase TEXT NOT NULL DEFAULT 'lobby', qidx INTEGER NOT NULL DEFAULT 0, count INTEGER NOT NULL, seconds INTEGER NOT NULL, deadline INTEGER NOT NULL DEFAULT 0)",
"CREATE TABLE IF NOT EXISTS players (id TEXT PRIMARY KEY, room TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE, token TEXT NOT NULL, name TEXT NOT NULL, created_at INTEGER NOT NULL)",
"CREATE INDEX IF NOT EXISTS players_room ON players(room)",
"CREATE TABLE IF NOT EXISTS answers (room TEXT NOT NULL, qidx INTEGER NOT NULL, player TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE, choice INTEGER NOT NULL, correct INTEGER NOT NULL, elapsed INTEGER NOT NULL, PRIMARY KEY(room,qidx,player))"
];
export async function initialize(client){await client.batch(statements,'write');return adapt(client);}
export function adapt(client){return {prepare(sql){return {bind(...args){return {
  async first(){return (await client.execute({sql,args})).rows[0]??null},
  async all(){return {results:(await client.execute({sql,args})).rows}},
  async run(){return {meta:{changes:(await client.execute({sql,args})).rowsAffected}}}
}}}}}}
let pending;
export async function database(){
 const url=process.env.TURSO_DATABASE_URL,authToken=process.env.TURSO_AUTH_TOKEN;
 if(!url||!authToken)return undefined;
 if(!pending){pending=Promise.resolve().then(()=>initialize(createClient({url,authToken,intMode:'number'}))).catch(e=>{pending=undefined;throw e})}
 return pending;
}
