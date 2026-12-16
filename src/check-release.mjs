// Static release smoke tests. Run after the Vercel build.
import { strict as assert } from 'node:assert';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const base='https://ngo-website-iota-ten.vercel.app/';
const read=name=>readFileSync(join('dist',name),'utf8');
const pages=['','programmes/','projects/'].flatMap(dir=>readdirSync('dist/'+dir)
  .filter(file=>file.endsWith('.html')).map(file=>dir+file));
let redirects=0;
for(const path of pages){
  const html=read(path);
  const redirect=html.includes('Page moved');
  if(redirect)redirects++;
  assert.equal(html.match(/<h1\b/g)?.length,1,path);
  for(const [,value] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=new URL(value,new URL(path,base));
    if(url.origin!==new URL(base).origin)continue;
    const target=url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'');
    assert(existsSync(join('dist',target)),path+' missing '+target);
    if(url.hash)assert(read(target).includes('id="'+url.hash.slice(1)+'"'),path+' broken fragment '+value);
  }
  if(redirect)continue;
  assert(!/Empowering People\. Transforming|CAC IT|SCUML|Download enquiry draft|seven programmes/i.test(html),path);
  if(!['concerns.html','404.html','500.html','search.html'].includes(path)){
    const img=html.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert(img && existsSync(join('dist',new URL(img).pathname)),path+' missing social image');
  }
}
assert.equal(read('index.html').match(/data-orbit-choice=/g).length,8);
assert.equal(pages.filter(file=>file.startsWith('projects/')).length,6);
const records=JSON.parse(read('search-index.json'));
for(const [type,count] of [['News',9],['Worksheets',6],['Projects',6]]){
  assert.equal(records.filter(record=>record.type===type && record.title).length,count);
}
for(const file of readdirSync('dist/assets/worksheets').filter(file=>file.endsWith('.pdf'))){
  assert(read('assets/worksheets/'+file).startsWith('%PDF'));
  assert(read('resources.html').includes(file));
}
console.log(pages.length-redirects,'pages and',redirects,'redirects passed. Verified static links, section IDs, metadata and directory counts.');
