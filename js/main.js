(function(){
const $=s=>document.querySelector(s),esc=t=>String(t||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#year').textContent=new Date().getFullYear();
// theme
const root=document.documentElement;
try{const t=localStorage.getItem('verb-theme');if(t)root.dataset.theme=t}catch(e){}
$('#theme').onclick=()=>{const n=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('verb-theme',n)}catch(e){}};
// mobile menu
const burger=$('#burger'),menu=$('#menu');
burger.onclick=()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
menu.addEventListener('click',e=>{if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}});
// active nav on scroll
const links=[...menu.querySelectorAll('a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
links.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));s&&io.observe(s)});
// data
const form=$('#inq');form.onsubmit=async ev=>{ev.preventDefault();const C=window.VERB_CONFIG,m=$('#inqmsg'),b=Object.fromEntries(new FormData(form));
  if(C.url.includes('YOUR')){m.textContent='Contact is not connected yet. Add your Supabase details in js/config.js.';return}
  m.textContent='Sending…';try{const r=await fetch(C.url+'/rest/v1/inquiries',{method:'POST',headers:{apikey:C.key,Authorization:'Bearer '+C.key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(b)});
  if(!r.ok)throw 0;form.reset();m.textContent='Thank you. Your message was sent.'}catch(_){m.textContent='Could not send. Please email me directly.'}};
function site(d){const p=d.profile||{},s=d.settings||{};
  if(s.seoTitle)document.title=s.seoTitle;if(s.seoDesc)document.querySelector('meta[name=description]').content=s.seoDesc;
  if(p.hero)$('.hero-art img').src=p.hero;if(p.photo){const i=$('.portrait img');i.src=p.photo;i.parentNode.classList.remove('empty')}
  if(p.bio)$('.intro p').textContent=p.bio;if(s.available===false)$('.avail').hidden=true;
  const T=d.testimonials||[];if(s.showTestimonials&&T.length){$('#testimonials').hidden=false;$('#tgrid').innerHTML=T.map(t=>`<blockquote class="card"><p>${esc(t.text)}</p><h3>${esc(t.name)}</h3><span class="muted small">${esc(t.role)}</span></blockquote>`).join('')}
  const L=[];if(p.email)L.push(['mailto:'+p.email,'Email']);if(p.whatsapp)L.push(['https://wa.me/'+p.whatsapp.replace(/\D/g,''),'WhatsApp']);if(p.linkedin)L.push([p.linkedin,'LinkedIn']);if(p.facebook)L.push([p.facebook,'Facebook']);if(p.cv)L.push([p.cv,'Download CV']);
  $('#social').innerHTML=L.map(x=>`<a href="${esc(x[0])}" target="_blank" rel="noopener">${x[1]}</a>`).join(' &nbsp; ')}
getData().then(init).catch(()=>{$('#projects').innerHTML='<p class="muted">Projects could not load. Run the site with a local server (see README) or deploy to Vercel.</p>'});
function init(d){
  site(d);d.services=d.services.filter(s=>s.on!==false);if(d.settings&&d.settings.stack&&d.settings.stack.length)d.stack=d.settings.stack;
  $('#serviceGrid').innerHTML=d.services.map((s,i)=>`<article class="card"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></article>`).join('');
  const P=d.projects,cats=['All',...new Set(P.map(p=>p.category))];let cat='All',tool=null;
  const fl=$('#filters');
  fl.innerHTML=cats.map(c=>`<button aria-pressed="${c==='All'}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
  function draw(){
    const list=P.filter(p=>cat==='All'||p.category===cat);
    $('#projects').innerHTML=list.length?list.map(p=>`<button class="card proj${tool&&!p.tech.includes(tool)?' dim':''}" data-id="${esc(p.id)}"><div class="cover">${p.cover?`<img src="${esc(p.cover)}" alt="${esc(p.title)} cover" loading="lazy">`:esc(p.title.charAt(0))}</div><div class="in"><span class="badge">${esc(p.status)}</span><div class="tag">${esc(p.category)}</div><h3>${esc(p.title)}</h3><p>${esc(p.short)}</p></div></button>`).join(''):'<p class="muted">No projects in this category yet.</p>';
  }
  $('#projects').onclick=e=>{const c=e.target.closest('.proj');if(!c)return;const p=P.find(x=>x.id===c.dataset.id);
    const sec=(h,t)=>t?`<h4>${h}</h4><p>${esc(t)}</p>`:'';
    $('#mBody').innerHTML=`<p class="tag">${esc(p.category)} · ${esc(p.status)}</p><h3 id="mTitle">${esc(p.title)}</h3><p>${esc(p.short)}</p>${sec('The challenge',p.problem)}${sec('The solution',p.solution)}${p.features.length?'<h4>Key features</h4><ul>'+p.features.map(f=>`<li>${esc(f)}</li>`).join('')+'</ul>':''}${p.tech.length?'<h4>Technologies</h4><p>'+p.tech.map(esc).join(', ')+'</p>':''}${p.live?`<p><a class="btn sm" href="${esc(p.live)}" target="_blank" rel="noopener">Visit live project</a></p>`:''}`;
    $('#modal').showModal()};
  $('#mClose').onclick=()=>$('#modal').close();
  $('#modal').addEventListener('click',e=>{if(e.target.id==='modal')e.target.close()});
  // skills map
  const sc=$('#chips');
  sc.innerHTML=d.stack.map(s=>`<button aria-pressed="false" data-t="${esc(s)}">${esc(s)}</button>`).join('');
  sc.onclick=e=>{const b=e.target.closest('button');if(!b)return;const same=tool===b.dataset.t;tool=same?null:b.dataset.t;
    sc.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',!same&&x===b));
    const used=tool?P.filter(p=>p.tech.includes(tool)):[];
    $('#skillout').textContent=!tool?'Select a tool above.':used.length?`${tool} is used in: ${used.map(p=>p.title).join(', ')}.`:`${tool}: no project lists this yet.`;
    draw()};
  draw();
}
})();
