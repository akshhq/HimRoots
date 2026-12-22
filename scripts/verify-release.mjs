import fs from 'node:fs';
import path from 'node:path';
const [where='site',base='']=process.argv.slice(2);
if(!where||!/^(?:\/[\w-]+)*$/.test(base))throw Error('Usage: node verify-snapshot.mjs SITE /HimRoots');
const root=path.resolve(where), entries=[];
const unsafe=/(?:my[\s_-]*pahadi[\s_-]*duka+n|pahadi[\s_-]*duka+n|curated-by-mpd|cdn\.shopify|\.php\b|-----BEGIN .*PRIVATE KEY|rzp_(?:test|live)_[A-Za-z0-9]+|https?:\/\/checkout\.razorpay|(?:mailto:|tel:)[\s+]*[\w.+-]+@)/i;
const files=/^(?:\.nojekyll|robots\.txt|(?:index|404)\.html|(?:account(?:\/(?:login|register))?|cart|checkout|(?:collections|products|pages)(?:\/[a-z0-9-]+)?|search)\/index\.html|(?:client|catalogue|pages-guard)\.js|store\.css|missing\.svg|himroots-logo\.png|art\/(?:logo|favicon|categories|navigation|east1(?:-small)?|himalaya[0-3](?:-small)?)\.webp|art\/catalogue-pending\.svg|media\/himroots-demo\/(?:[a-z0-9-]+-[0-9]{2}|hero(?:-desktop-(?:honey|preserves)|-mobile-(?:honey|preserves|seabuckthorn))?)\.webp)$/;
for(const n of fs.readdirSync(root,{recursive:true,encoding:'utf8'})){
 const name=n.split(path.sep).join('/'); const abs=path.join(root,n),st=fs.lstatSync(abs);
 if(st.isDirectory())continue;
 if(!st.isFile()||!files.test(name)||unsafe.test(name))throw Error('Disallowed file '+name);
 entries.push(name);
 if(!/\.(?:html|css|js|svg)$/.test(name))continue;
 const txt=fs.readFileSync(abs,'utf8');
 if(unsafe.test(txt))throw Error('Disallowed content '+name);
 if(name.endsWith('.html')){
  const surface=txt.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<[^>]*>/g,' ');
  const labels=[...txt.matchAll(/<(?:meta|img|button|a|input)\b[^>]*?\b(?:aria-label|title|alt|placeholder|content)="([^"]*)"/gi)].map(m=>m[1]).join(' ');
  if(/\b(?:preview|private)\b/i.test(surface+' '+labels))throw Error('Development wording in customer-facing content '+name);
  if(!/noindex,nofollow/.test(txt))throw Error('Missing noindex '+name);
  if(name!=='404.html'&&!/connect-src 'none'/.test(txt))throw Error('Missing CSP '+name);
  for(const m of txt.matchAll(/(?:href|src|action)="([^"]+)"/ig)){
   const url=m[1];if(url.startsWith('#')||url.startsWith('data:'))continue;
   if(!url.startsWith(base+'/'))throw Error('Unexpected URL '+name+' '+url);
   const rel=url.slice(base.length+1).split(/[?#]/)[0];
   if(rel.split('/').includes('..'))throw Error('Unsafe link '+url);
   const dest=path.join(root,rel);
   if(!fs.existsSync(dest)||fs.statSync(dest).isDirectory()&&!fs.existsSync(path.join(dest,'index.html')))throw Error('Broken local URL '+name+' '+url);
  }
 }
 if(name==='client.js'&&/\bfetch\s*\(/.test(txt))throw Error('Network fetch is present');
}
for(const n of ['index.html','collections/index.html','products/seabuckthorn-01/index.html','pages/contact-us/index.html','pages/new-about/index.html','media/himroots-demo/hero.webp','.nojekyll','robots.txt','client.js','catalogue.js','pages-guard.js'])if(!entries.includes(n))throw Error('Missing '+n);
if(entries.filter(n=>n.startsWith('media/himroots-demo/')).length!==74||entries.filter(n=>n.startsWith('products/')).length!==68)throw Error('Wrong product/media count');
if(!fs.readFileSync(path.join(root,'robots.txt'),'utf8').includes('Disallow: /'))throw Error('Missing robots intent');
console.log('Verified '+entries.length+' allowlisted static files; no old reference brand, credentials, payment host or direct fetch.');
