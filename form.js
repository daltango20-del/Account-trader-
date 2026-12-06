const requestedService=new URLSearchParams(window.location.search).get('service');
if(requestedService){const serviceSelect=document.querySelector('#service');if(serviceSelect&&[...serviceSelect.options].some(option=>option.value===requestedService||option.textContent===requestedService)){serviceSelect.value=requestedService;}}
setupLocations(document.querySelector('#listing')).catch(console.error);const sell=document.querySelector('#sell'),trade=document.querySelector('#trade'),salePrice=document.querySelector('#salePrice'),asking=document.querySelector('#asking');sell.addEventListener('change',()=>{salePrice.hidden=!sell.checked;asking.required=sell.checked});
const form = document.querySelector('#listing');
form.addEventListener('submit', async e => {
 e.preventDefault();
 if (!sell.checked && !trade.checked) { alert('Select Sell, Trade, or both.'); return; }
 const v = id => document.querySelector('#'+id).value.trim();
 if (/\d/.test(v('street'))) { alert('Enter a street name without a house number.'); return; }
 const out = document.querySelector('#result');
 const button = form.querySelector('button[type=submit]');
 const rate = document.querySelector('input[name=rate]:checked').value;
 const payload = {business_name:'TEST — Account Trader', towns_served:v('town'), services_offered:v('service'), listing_type:sell.checked && trade.checked ? 'Sell / Trade' : sell.checked ? 'Sell' : 'Trade', description:[ 'TEST ONLY', 'Street: '+v('street'), 'Account type: '+v('type'), 'Accounts: '+v('count'), sell.checked ? 'Asking price: $'+v('asking') : '', 'Customer pricing: '+rate, v('customerPay') ? 'Customer payment: $'+v('customerPay') : '', 'Details: '+v('details') ].filter(Boolean).join('\n'), status:'pending'};
 const token=window.turnstile?.getResponse(); if(!token){alert('Please complete the security verification.');return;}
 button.disabled=true; out.hidden=false; out.textContent='Submitting test listing…';
 try {
 const response=await fetch('https://vugqjoebqvnoqwrdhhnp.supabase.co/functions/v1/submit-listing', {method:'POST',headers:{apikey:'sb_publishable__3GV7qgvnHrSRQhWQnDbeg_Sxc8GECb','Content-Type':'application/json'},body:JSON.stringify({source:'contractor',email:v('privateEmail'),listing:payload,token})});
 const result=await response.json(); if(!response.ok || !result.success) throw new Error(result.error || 'Submission failed');
 out.textContent='Test listing saved successfully as pending. It is not published.';
 } catch(error) {out.textContent='Submission failed: '+error.message;}
 finally {window.turnstile?.reset();button.disabled=false;out.scrollIntoView({behavior:'smooth'});}
});
