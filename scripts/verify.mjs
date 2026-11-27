import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),dist=path.join(root,'dist');
const html=fs.readFileSync(path.join(dist,'index.html'),'utf8'),css=fs.readFileSync(path.join(dist,'styles.css'),'utf8'),js=fs.readFileSync(path.join(dist,'app.js'),'utf8');
const missing=[];
for(const text of [html,css,js])for(const match of text.matchAll(/(?:src=|href=)["']([^"']+)["']|url\(['"]?([^)'"\s]+)|['"](assets\/[^'"\s]+)['"]/g)){const value=match[1]??match[2]??match[3];if(value.startsWith('#')||/^(https?:|mailto:|data:)/.test(value))continue;if(!fs.existsSync(path.join(dist,value)))missing.push(value);}
if(missing.length)throw new Error(`Missing local assets: ${[...new Set(missing)].join(', ')}`);
for(const target of [...html.matchAll(/href="#([^"']+)"/g)].map(match=>match[1]))if(!html.includes(`id="${target}"`))throw new Error(`Broken page anchor ${target}`);
if((html.match(/<h1\b/g)||[]).length!==1)throw new Error('Expected one main heading');
const syntax=spawnSync(process.execPath,['--check',path.join(dist,'app.js')],{encoding:'utf8'});if(syntax.status!==0)throw new Error(syntax.stderr);
console.log(JSON.stringify({local_assets:'present',page_anchors:'valid',main_heading:'one',javascript_syntax:'valid'}));
