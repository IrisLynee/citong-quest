import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const read=file=>readFile(new URL(file,import.meta.url),'utf8');
const [html,js,license]=await Promise.all(['index.html','night.js','THREE-LICENSE.txt'].map(read));
const css=(await Promise.all(['style.css','story.css','dial.css','tail.css'].map(read))).join('\n');
if(/<\/script/i.test(js)||/<\/style/i.test(css))throw Error('Cannot inline unescaped HTML end tags');
const inline=html.replace(/<link rel="stylesheet" href="(?:story|dial|tail)\.css">/g,'').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
  .replace('<script defer src="night.js"></script>','')
  .replace('</body>',()=>'<!--\n'+license+'\n-->\n<script>'+js+'</script>\n</body>');
const dest=new URL('./试玩版/刺桐夜渡-2.7.html',import.meta.url);
await mkdir(new URL('.',dest),{recursive:true});
await writeFile(dest,inline);
console.log(fileURLToPath(dest));
