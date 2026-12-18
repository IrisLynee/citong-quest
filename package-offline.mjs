// Build a file:// edition from the individual models used by the hosted game.
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const base=fileURLToPath(new URL('.',import.meta.url));
const output=resolve(base,'dist');
const read=file=>readFileSync(resolve(base,file));
const manifest=JSON.parse(read('assets/scene.json'));
for (const [name,file] of Object.entries(manifest.models)) {
  if (file) manifest.models[name]=read(file).toString('base64');
}
manifest.ground='data:image/webp;base64,'+read(manifest.ground).toString('base64');
const html=read('index.html').toString().replace('<!-- offline-assets -->','<script defer src="./assets.pack.js"></script>');
if (!html.includes('assets.pack.js')) throw new Error('Missing offline script slot');
mkdirSync(output,{recursive:true});
writeFileSync(resolve(output,'assets.pack.js'),'window.QUANZHOU_ASSETS='+JSON.stringify(manifest)+';');
writeFileSync(resolve(output,'index.html'),html);
for(const file of ['game.bundle.js','THREE-LICENSE.txt',...Array.from(html.matchAll(/href="\.\/([^"]+\.css)"/g),m=>m[1])]) {
  copyFileSync(resolve(base,file),resolve(output,file));
}
console.log('Offline edition ready in dist/');
