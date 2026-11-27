import fs from 'node:fs';
import crypto from 'node:crypto';
const manifest=JSON.parse(fs.readFileSync(new URL('../dist/dayflow-releases.json',import.meta.url),'utf8'));
const platform=process.argv.find(value=>value.startsWith('--platform='))?.split('=')[1];
for(const release of manifest.releases.filter(release=>!platform||release.platform===platform)){
 const response=await fetch(release.url,{method:process.argv.includes('--hash')?'GET':'HEAD',headers:{'accept-encoding':'identity'},signal:AbortSignal.timeout(180000)});
 if(!response.ok)throw Error(`${release.platform} download returned ${response.status}`);
 if(Number(response.headers.get('content-length'))!==release.bytes)throw Error(`${release.platform} download size differs: expected ${release.bytes}, received ${response.headers.get('content-length')}`);
 if(!response.headers.get('content-disposition')?.includes(release.file))throw Error(`${release.platform} filename differs`);
 if(process.argv.includes('--hash')){
  const hash=crypto.createHash('sha256');for await(const chunk of response.body)hash.update(chunk);
  if(hash.digest('hex')!==release.sha256)throw Error(`${release.platform} download checksum differs`);
 }
 console.log(JSON.stringify({platform:release.platform,version:release.version,status:response.status,bytes:release.bytes,sha256:process.argv.includes('--hash')?'verified':'not requested',url:release.url}));
}
