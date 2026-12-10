(()=>{const C=VERB_CONFIG,$=s=>document.querySelector(s),e=t=>String(t??'').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let tok=null;try{tok=sessionStorage.getItem('vt')}catch(_){}
const hd=(x={})=>({apikey:C.key,Authorization:'Bearer '+(tok||C.key),...x});
const F={profile:[['name','Name'],['title','Title'],['bio','Biography','area'],['email','Email'],['whatsapp','WhatsApp number (with country code)'],['linkedin','LinkedIn URL'],['facebook','Facebook URL'],['photo','Profile image','img'],['hero','Hero image','img'],['cv','CV (PDF)','img']],
settings:[['seoTitle','SEO title'],['seoDesc','SEO description','area'],['stack','Tools (comma separated)','list'],['available','Show "Available" badge','bool'],['showTestimonials','Show testimonials section','bool']],
services:[['t','Title'],['d','Description','area'],['on','Active','bool']],
projects:[['title','Title'],['category','Category'],['status','Status','sel'],['short','Short description','area'],['problem','Problem','area'],['solution','Solution','area'],['features','Key features (comma separated)','list'],['tech','Technologies (comma separated)','list'],['cover','Cover image','img'],['live','Live URL'],['featured','Featured','bool']],
testimonials:[['name','Name'],['role','Role / company'],['text','Testimonial (genuine only)','area']]};
const OBJ=['profile','settings'],ST=['Draft','Planned','In progress','Completed'];let S={},D={},tab='profile';
const say=m=>$('#msg').textContent=m;
async function load(){const d=VERB_DEFAULTS;D={services:d.services.map(s=>({...s,on:true})),projects:d.projects,settings:{stack:d.stack,available:true,showTestimonials:false},profile:{},testimonials:[]};
 let r;try{r=await fetch(C.url+'/rest/v1/site_content?select=key,value',{headers:hd()})}catch(_){$('#lmsg').textContent='Cannot reach Supabase. Check js/config.js URL.';return}if(r.status===401){out();return}
 S={...D};(await r.json()).forEach(x=>S[x.key]=x.value);$('#login').hidden=true;$('#app').hidden=false;
 $('#tabs').innerHTML=[...Object.keys(F),'inquiries'].map(k=>`<button data-t="${k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('');show('profile')}
function field(k,l,t,v,i){const a=`data-i="${i}" data-k="${k}"`;
 if(t==='area')return`<label>${l}<textarea ${a}>${e(v)}</textarea></label>`;
 if(t==='bool')return`<label><span><input type="checkbox" ${a} ${v!==false&&v?'checked':''}> ${l}</span></label>`;
 if(t==='sel')return`<label>${l}<select ${a}>${ST.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select></label>`;
 if(t==='img')return`<label>${l}${v?(/\.pdf/i.test(v)?`<a href="${e(v)}" target="_blank">current file</a>`:`<img class="thumb" src="${e(v)}" alt="">`):''}<input type="file" ${a} data-up="1"><input type="text" ${a} value="${e(v)}" placeholder="or paste a URL"></label>`;
 return`<label>${l}<input type="text" ${a} value="${e(Array.isArray(v)?v.join(', '):v)}"></label>`}
function item(sec,o,i,list){return`<div class="it">${F[sec].map(([k,l,t])=>field(k,l,t,o[k],i)).join('')}${list?`<div class="bar"><button class="btn ghost" data-a="up" data-i="${i}">↑</button><button class="btn ghost" data-a="dn" data-i="${i}">↓</button><button class="btn ghost" data-a="del" data-i="${i}">Delete</button></div>`:''}</div>`}
async function show(t){tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));say('');const v=$('#view');
 if(t==='inquiries'){const r=await(await fetch(C.url+'/rest/v1/inquiries?select=*&order=created_at.desc',{headers:hd()})).json();
  v.innerHTML=r.length?r.map(q=>`<div class="it"><b>${e(q.name)}</b> · <a href="mailto:${e(q.email)}">${e(q.email)}</a><span class="muted">${new Date(q.created_at).toLocaleString()} · ${e(q.type)} · ${e(q.budget)}</span><p>${e(q.message)}</p></div>`).join(''):'<p class="muted">No inquiries yet.</p>';return}
 const list=!OBJ.includes(t);v.innerHTML=(list?S[t].map((o,i)=>item(t,o,i,1)).join('')+`<div class="bar"><button class="btn ghost" data-a="add">+ Add</button>`:`<div>${item(t,S[t]||{},0,0)}<div class="bar">`)+`<button class="btn" data-a="save">Save changes</button></div>${list?'':'</div>'}`}
async function put(k){const r=await fetch(C.url+'/rest/v1/site_content',{method:'POST',headers:hd({'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify({key:k,value:S[k]})});say(r.ok?'Saved. Changes are live.':'Save failed ('+r.status+'). Check you are signed in as the admin.')}
function set(el){const i=+el.dataset.i,k=el.dataset.k,f=F[tab].find(x=>x[0]===k),t=f[2];let v=el.type==='checkbox'?el.checked:el.value;if(t==='list')v=v.split(',').map(s=>s.trim()).filter(Boolean);
 const o=OBJ.includes(tab)?(S[tab]=S[tab]||{}):S[tab][i];o[k]=v;if(tab==='projects')o.id=(o.title||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
document.addEventListener('change',async ev=>{const el=ev.target;if(!el.dataset.k)return;
 if(el.dataset.up&&el.files[0]){const f=el.files[0],n=Date.now()+'-'+f.name.replace(/[^\w.]+/g,'_');say('Uploading…');
  const r=await fetch(C.url+'/storage/v1/object/media/'+n,{method:'POST',headers:hd({'Content-Type':f.type,'x-upsert':'true'}),body:f});
  if(!r.ok){say('Upload failed ('+r.status+')');return}
  const u=C.url+'/storage/v1/object/public/media/'+n,t=el.parentNode.querySelector('input[type=text]');t.value=u;set(t);say('Uploaded. Press Save changes.');return}
 set(el)});
document.addEventListener('click',async ev=>{const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.t)return show(b.dataset.t);const a=b.dataset.a,i=+b.dataset.i,L=S[tab];
 if(a==='add'){L.push(tab==='services'?{t:'',d:'',on:true}:tab==='projects'?{id:'',title:'',category:'',status:'Draft',short:'',problem:'',solution:'',features:[],tech:[],cover:'',live:'',featured:false}:{name:'',role:'',text:''});show(tab)}
 if(a==='del'&&confirm('Delete this item?')){L.splice(i,1);show(tab)}
 if(a==='up'&&i>0){[L[i-1],L[i]]=[L[i],L[i-1]];show(tab)}if(a==='dn'&&i<L.length-1){[L[i+1],L[i]]=[L[i],L[i+1]];show(tab)}
 if(a==='save')put(tab)});
$('#login').onsubmit=async ev=>{ev.preventDefault();const lm=$('#lmsg');if(C.url.includes('YOUR')||C.key.includes('YOUR')){lm.textContent='Admin is not connected yet. Put your Supabase URL and anon key in js/config.js first.';return}let r;try{r=await fetch(C.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:C.key,'Content-Type':'application/json'},body:JSON.stringify({email:$('#em').value,password:$('#pw').value})})}catch(_){lm.textContent='Cannot reach Supabase. Check the URL in js/config.js and your internet.';return}
 const j=await r.json().catch(()=>({}));if(!r.ok){const m=(j.error_description||j.msg||j.message||'').toLowerCase();lm.textContent=m.includes('not confirmed')?'Email not confirmed. In Supabase > Authentication > Users, confirm this user.':m.includes('api key')||r.status===401?'Invalid anon key. Check js/config.js.':m.includes('invalid login')?'Wrong email or password.':'Login failed: '+(j.error_description||j.msg||j.message||r.status);return}tok=j.access_token;try{sessionStorage.setItem('vt',tok)}catch(_){}load()};
function out(){tok=null;try{sessionStorage.removeItem('vt')}catch(_){}location.reload()}$('#out').onclick=out;
if(tok)load()})();
