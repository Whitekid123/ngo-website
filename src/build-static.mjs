import { publishMetadata } from './public-metadata.mjs';
import { cp, mkdir, readdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const pages = (await readdir(root)).filter((file) => file.endsWith('.html'));

await mkdir(output, { recursive: true });
for (const item of [...pages, 'styles.css', 'editorial.css', 'cinematic.css', 'site.js', 'assets', 'programmes', 'projects']) {
  await cp(new URL(item, root), new URL(item, output), { recursive: true });
}

// Only index the published HTML body. Exclude redirects, system pages and any private source material.
const {readFile, writeFile} = await import('node:fs/promises');
const records = [];
const clean = html => html.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();
for(const dir of ['', 'programmes/', 'projects/']){
  for(const file of (await readdir(new URL(dir,output))).sort()){
    if(!file.endsWith('.html') || ['404.html','500.html','search.html','concerns.html'].includes(file)) continue;
    const source = await readFile(new URL(dir+file,output),'utf8');
    const main = source.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1];
    if(!main || !source.includes('site-header')) continue;
    const path = dir+file;
    const title = clean(source.match(/<title>(.*?)\s*\|/)?.[1] || main.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1] || file);
    const summary = clean(source.match(/name="description" content="([^"]*)"/)?.[1] || '');
    records.push({path,title,summary,type:dir==='projects/'?'Projects':dir?'Programmes':'Pages',body:clean(main)});
    if(['updates.html','resources.html'].includes(file)){
      for(const [,id,body] of main.matchAll(/<article id="([^"]+)">([\s\S]*?)<\/article>/g)){
        const heading=clean(body.match(/<h[23][^>]*>(.*?)<\/h[23]>/)?.[1]||'');
        const lead=clean(body.match(/<p>(.*?)<\/p>/)?.[1]||'');
        records.push({path:path+'#'+id,type:file==='updates.html'?'News':'Worksheets',title:heading,summary:lead,body:clean(body)});
      }
    }
  }
}
await writeFile(new URL('search-index.json',output), JSON.stringify(records));
await publishMetadata(output,records);
