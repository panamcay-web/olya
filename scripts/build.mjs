import {readFile,writeFile,mkdir} from 'node:fs/promises';
const read=name=>readFile(new URL('../src/'+name,import.meta.url),'utf8');
const [questions,qr,server,page]=await Promise.all(['questions.js','qr.js','server.js','page.html'].map(read));
await mkdir(new URL('../public/',import.meta.url),{recursive:true});
await mkdir(new URL('../lib/',import.meta.url),{recursive:true});
await writeFile(new URL('../lib/game.mjs',import.meta.url),questions+'\n'+qr+'\nconst HTML='+JSON.stringify(page)+';\n'+server);
await writeFile(new URL('../public/index.html',import.meta.url),page);
