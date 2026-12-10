window.getData=async()=>{const d=await(await fetch('data/projects.json')).json(),C=window.VERB_CONFIG;
if(C&&!C.url.includes('YOUR')){try{const r=await fetch(C.url+'/rest/v1/site_content?select=key,value',{headers:{apikey:C.key,Authorization:'Bearer '+C.key}});if(r.ok)(await r.json()).forEach(x=>{d[x.key]=x.value})}catch(e){}}return d};
