window.setupLocations = async function(root, browse=false) {
 const state=root.querySelector('#state'), town=root.querySelector('#town'), search=root.querySelector('#townSearch'), msg=root.querySelector('#locationStatus');
 const button=root.querySelector('button[type=submit]');
 if(button) button.disabled=true;
 state.disabled=town.disabled=true;
 const states={CT:'Connecticut',ME:'Maine',MA:'Massachusetts',NH:'New Hampshire',RI:'Rhode Island',VT:'Vermont'};
 let rows=[];
 try {
 for(let offset=0;;offset+=500){
 const url=new URL('https://vugqjoebqvnoqwrdhhnp.supabase.co/rest/v1/locations');
 url.search=new URLSearchParams({select:'id,state_code,town_name,latitude,longitude',order:'id.asc',limit:'500',offset:String(offset)});
 const res=await fetch(url,{headers:{apikey:'sb_publishable__3GV7qgvnHrSRQhWQnDbeg_Sxc8GECb'}});
 if(!res.ok)throw Error('HTTP '+res.status);
 const batch=await res.json(); rows.push(...batch); if(batch.length<500)break;
 }
 if(!rows.length)throw Error('No locations');
 state.replaceChildren(new Option(browse?'All states':'Select state',''),...Object.entries(states).map(([k,v])=>new Option(v,k)));
 state.value=browse?'':'CT';
 function refresh(){const old=town.value; const q=search.value.toLowerCase(); const options=rows.filter(r=>r.state_code===state.value).map(r=>({label:r.state_code==='CT'&&r.town_name==='Plymouth'?'Plymouth (Terryville)':r.town_name,value:r.town_name+', '+r.state_code})).filter(r=>r.label.toLowerCase().includes(q)).sort((a,b)=>a.label.localeCompare(b.label)); town.replaceChildren(new Option(browse?'All towns':'Select town',''),...options.map(r=>new Option(r.label,r.value))); if(options.some(r=>r.value===old))town.value=old; town.disabled=!state.value;}
 state.addEventListener('change',()=>{search.value='';refresh();}); search.addEventListener('input',refresh); refresh(); state.disabled=false; if(button)button.disabled=false; msg.textContent='';
 return rows;
 }catch(e){msg.textContent='Unable to load locations. Please refresh and try again.';throw e;}
};
