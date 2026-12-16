(async()=>{
  const form=document.querySelector('.discovery form');
  const {q,type}=form.elements;
  const status=document.querySelector('.discovery [role=status]');
  const results=document.querySelector('#matches');
  const params=new URLSearchParams(location.search);
  let records;
  try{
    const res=await fetch('./search-index.json');
    records=await res.json();
  }catch{
    status.textContent='Search is unavailable. Reload the page to try again.';
    return;
  }
  for(const label of new Set(records.map(item=>item.type)))type.add(new Option(label,label));
  q.value=(params.get('q')||'').slice(0,100);
  type.value=params.get('type')||'';
  function render(){
    const terms=q.value.toLowerCase().trim().split(/\s+/);
    const filtered=records.filter(r=>(!type.value||r.type===type.value)&&terms.every(term=>(r.title+' '+r.body).toLowerCase().includes(term)));
    const score=r=>terms.filter(t=>r.title.toLowerCase().includes(t)).length;
    filtered.sort((a,b)=>score(b)-score(a));
    results.replaceChildren();
    for(const r of filtered){
      const item=document.createElement('article');
      const a=document.createElement('a');
      const p=document.createElement('p');
      a.href=r.path;
      a.textContent=r.title;
      const section=document.createElement('span');
      section.className='edition-label';
      section.textContent=r.type;
      p.textContent=r.summary;
      item.append(section,a,p);
      results.append(item);
    }
    status.textContent=filtered.length?filtered.length+(filtered.length===1?' result':' results'):'No matches. Try fewer words or clear the filters.';
  }
  form.oninput=render;
  form.onsubmit=e=>{e.preventDefault();render()};
  form.onreset=()=>{history.replaceState(null,'',location.pathname);requestAnimationFrame(render)};
  render();
})();
