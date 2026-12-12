import fs from 'node:fs/promises';import path from 'node:path';import {createHash} from 'node:crypto';
const manifest=JSON.parse(await fs.readFile('website/asset-manifest.json','utf8'));
const root=path.resolve('website/public');let next=0,done=0;
async function worker(){while(next<manifest.length){const item=manifest[next++];const file=path.resolve(root,item.path);if(!file.startsWith(root+path.sep))throw Error('Invalid asset path');
 let saved=false;
 try{const b=await fs.readFile(file);saved=createHash('sha256').update(b).digest('hex')===item.sha256;}catch{}
 if(!saved){
  const cached=`https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/site-public/${item.path.split('/').map(encodeURIComponent).join('/')}`;
  for(const url of [cached,item.sourceUrl]){
   for(let retry=0;retry<3&&!saved;retry++)try{const r=await fetch(url,{signal:AbortSignal.timeout(90000)});if(r.status===404)break;if(!r.ok)throw Error('HTTP '+r.status);const bytes=Buffer.from(await r.arrayBuffer());if(bytes.length!==item.bytes||createHash('sha256').update(bytes).digest('hex')!==item.sha256)throw Error('Asset checksum mismatch');await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,bytes);saved=true;}catch(error){if(retry===2)console.log('Asset source unavailable: '+item.path);}
   if(saved)break;
  }
 }
 if(!saved)throw Error('Cannot restore public asset: '+item.path);
 done++;if(done%50===0||done===manifest.length)console.log(`Prepared ${done}/${manifest.length} public assets`);
}}
await Promise.all(Array.from({length:6},worker));
