import { readFile,writeFile } from 'node:fs/promises';

const origin='https://ngo-website-iota-ten.vercel.app';
const org={
  '@context':'https://schema.org','@type':'NGO',
  name:'Victoria Educational and Welfare Foundation',
  url:origin+'/',logo:origin+'/assets/mark.webp',
  email:'vew.foundation@gmail.com',telephone:'+2347031666190',
  address:{'@type':'PostalAddress',addressLocality:'Port Harcourt',addressRegion:'Rivers State',addressCountry:'NG'},
  sameAs:['https://www.linkedin.com/company/victoria-educational-and-welfare-foundation/home/']
};
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
export async function publishMetadata(output,records){
  const urls=[];
  for(const record of records){
    if(record.path.includes('#')||record.path==='search.html') continue;
    const htmlFile=new URL(record.path,output);
    const page=await readFile(htmlFile,'utf8');
    const url=origin+'/'+record.path.replace(/index\.html$/,'');
    const image=page.split('<main')[1].match(/<img [^>]*src="([^"]+\.webp)"/)?.[1]||'/assets/cinematic/portrait.webp';
    const tags=[
      '<link rel="canonical" href="'+url+'">',
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="'+org.name+'">',
      '<meta property="og:title" content="'+escape(record.title)+'">',
      '<meta property="og:description" content="'+escape(record.summary)+'">',
      '<meta property="og:url" content="'+url+'">',
      '<meta property="og:image" content="'+new URL(image,url).href+'">',
      '<meta name="twitter:card" content="summary_large_image">'
    ];
    if(record.path==='index.html')tags.push('<script type="application/ld+json">'+JSON.stringify(org)+'</script>');
    await writeFile(htmlFile,page.replace('</head>',tags.join('\n')+'\n</head>'));
    if(!page.includes('content="noindex'))urls.push(url);
  }
  // Keep the release out of search until the public indexing decision is made.
  const sitemap=urls.length?'Sitemap: '+origin+'/sitemap.xml\n':'';
  await writeFile(new URL('robots.txt',output),'User-agent: *\nAllow: /\n'+sitemap);
  if(urls.length)await writeFile(new URL('sitemap.xml',output),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>');
}
