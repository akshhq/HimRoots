import {readdir,readFile,lstat} from 'node:fs/promises';
import {join} from 'node:path';
const out=process.argv[2]||'.pages-export';
const base=(process.argv[3]||'').replace(/\/$/,'');
const forbidden=/(?:my[\s_-]*pahadi[\s_-]*duka+n|pahadi[\s_-]*duka+n|curated-by-mpd|razorpay|shiprocket|api[\/](?:checkout|account|payment)|(?:client_secret|private_key)|<form\b)/i;
let pages=0,art=0;
async function walk(rel=''){
for(const d of await readdir(join(out,rel))){
 const n=rel+d, f=join(out,n), s=await lstat(f);
 if(forbidden.test(n)||s.isSymbolicLink()) throw Error('Forbidden file: '+n);
 if(s.isDirectory()){await walk(n+'/');continue}
 if(!s.isFile()) throw Error('Non-file entry: '+n);
 if(/^media\/himroots-demo\/[a-z0-9-]+\.webp$/.test(n)){art++;continue}
 if(['.nojekyll','robots.txt','preview.js','preview.css','himroots-logo.png','art/categories.png'].includes(n)){
  if(n.endsWith('.js')&&/(?:fetch\s*\(|XMLHttpRequest|WebSocket|https?:|sendBeacon)/i.test(await readFile(f,'utf8'))) throw Error('Network-capable frontend script');
  continue;
 }
 if(!/^(?:index\.html|404\.html|(?:about|collections|collections\/[a-z0-9-]+|products\/[a-z0-9-]+|regions\/[a-z0-9-]+)\/index\.html)$/.test(n)) throw Error('Unallowlisted entry: '+n);
 const html=await readFile(f,'utf8');
 if(forbidden.test(html)||!/noindex, nofollow/.test(html)||!/Not for sale/.test(html)||/https?:\/\//i.test(html)) throw Error('Unexpected content in '+n);
 for(const hit of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 const url=hit[1];if(url.startsWith('#')) continue;
 const prefix=base+'/'; if(!url.startsWith(prefix)) throw Error('Incorrect Pages base: '+url);
 const target=url.slice(prefix.length).split('#')[0];
 if(target.split('/').includes('..')) throw Error('Unsafe URL');
 await lstat(join(out,target.endsWith('/')||!target?target+'index.html':target));
 }
 pages++;
}}
await walk();
if(pages!==94||art!==69) throw Error(`Wrong export inventory: ${pages} pages, ${art} WebPs`);
const robots=await readFile(join(out,'robots.txt'),'utf8');if(!robots.includes('Disallow: /')) throw Error('Missing non-indexing intent');
console.log(`Verified clean allowlisted Pages artifact: ${pages} pages, ${art} WebPs, no commerce endpoints`);
