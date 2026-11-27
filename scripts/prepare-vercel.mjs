import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = new URL('../', import.meta.url);
const output = fileURLToPath(new URL('.vercel/output/static/',root));
if(path.relative(fileURLToPath(root),path.resolve(output))!==path.join('.vercel','output','static'))throw Error('Unexpected build output path');
fs.rmSync(output,{recursive:true,force:true});
fs.mkdirSync(output, {recursive:true});
for(const name of ['index.html','styles.css','app.js','assets','dayflow-releases.json']){
 const source=new URL('dist/'+name,root);
 if(fs.existsSync(source))fs.cpSync(source,path.join(output,name),{recursive:true});
}
let bytes=0;
function verify(directory){for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
 const file=path.join(directory,entry.name);
 if(entry.isDirectory())verify(file);
 else{if(/\.(?:exe|apk|zip|part\d+)$/i.test(entry.name))throw Error('Release binaries belong in file storage: '+entry.name);bytes+=fs.statSync(file).size;}
}}
verify(output);
fs.writeFileSync(new URL('.vercel/output/config.json', root), JSON.stringify({version:3}));
console.log(JSON.stringify({output,bytes,releaseBinaries:'excluded',publish:'vercel deploy --prebuilt --prod'}));
