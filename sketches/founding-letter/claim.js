(()=>{
 const get=s=>document.querySelector(s), params=new URLSearchParams(location.search), edit=params.has('edit');
 const tier=()=>window.choice()[0], current=()=>tiers.find(i=>i.slug===tier());
 const [slug,term]=[params.get('tier'),Number(params.get('term'))];
 if( tiers.some(i=>i.slug===slug)&&[1,6,12].includes(term))window.restoreChoice(slug,term);
 const title=get('h1'), intro=title.nextElementSibling, story=get('#story');
 const initial=get('#name').textContent.trim().split(' ')[0];title.textContent=`You’re approved, ${initial}.`;
 if(get('#edit')){
 get('#edit').onclick=()=>{const url=new URL(location.href);const choice=get('iframe').hidden?window.choice():get('iframe').contentWindow.choice();if(url.searchParams.get('v')==='1')url.searchParams.set('v','2');url.searchParams.set('edit','1');url.searchParams.set('tier',choice[0]);url.searchParams.set('term',choice[1]);window.open(url,'_blank','noopener')};
 get('#brand').title='Switch torch';get('#edit').title='Edit invitation';
 }
 if(edit){
  get('#edit').hidden=true;get('#note').hidden=true;get('.why').hidden=true;
  story.insertAdjacentHTML('afterend','<p id="community"></p><p id="welcome"></p><div class="draft"><button id="save">Save</button><button id="export">Export text</button><span id="saved" role="status"></span></div>');
  const items=[title,story,get('#community'),get('#welcome')];
  const key=i=>'founding-letter-v1:'+i+ (i===1?':'+tier():'');
  function load(){
   intro.textContent=`Your founding ${current().name} dues are ${money(current().monthly)} per month. Your member number is 001.`;
   const defaults=['You’ve been approved!',story.textContent,'Freedom Lab NYC brings together people working on Bitcoin, privacy and open-source software. We’re building a space in Manhattan to work alongside each other, host workshops and meet other members.', 'We look forward to welcoming you as a founding member. Your deposit reserves your spot and covers your first month when we open.'];
   items.forEach((el,i)=>{el.contentEditable='plaintext-only';if(i)el.classList.add('prose');el.textContent=localStorage.getItem(key(i))??defaults[i];el.oninput=()=>{localStorage.setItem(key(i),el.innerText);get('#saved').textContent=' Saved locally'}});
  }
  load();new MutationObserver(load).observe(get('#tier'),{childList:true});
  get('#save').onclick=()=>items.forEach(el=>el.oninput());get('#export').onclick=()=>{const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([[title,intro,...items.slice(1)].map(x=>x.innerText).join('\n\n')],{type:'text/plain'}));link.download='invitation-'+tier()+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)};
 }
 const btn=get('#next'), agree=get('#agree'),notice=get('#notice');let busy=false;
 function sync(reset){if(reset)agree.checked=false;const live=window.choice()[1]===1;get('.auth').hidden=!live;btn.disabled=busy||!live||!agree.checked;btn.textContent=live?'Continue to payment →':'Preview only';notice.textContent=live?'Live Stripe checkout · Sample member number':'Card checkout is available for one month only.'}
 new MutationObserver(()=>sync(true)).observe(get('#total'),{childList:true});agree.onchange=()=>sync(false);window.addEventListener('pageshow',()=>{busy=false;sync(true)});sync(true);
 btn.onclick=async()=>{
  if(busy||!agree.checked||window.choice()[1]!==1)return;
  const selected=tier();busy=true;sync(false);notice.textContent='Opening Stripe…';const main=get('main');main.inert=true;
  try{
   if(membershipConfig.prices[selected]!==current().monthly)throw Error();
   const slot='membership-deposit-attempt:'+selected,id=sessionStorage.getItem(slot)||crypto.randomUUID();sessionStorage.setItem(slot,id);
   const r=await fetch('https://api.freedomlab.nyc/api/membership/deposit/checkout',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':id},body:JSON.stringify({tier:selected,consent:true})});
   if(!r.ok)throw Error();const u=new URL((await r.json()).url);if(u.origin!=='https://checkout.stripe.com'||u.username||u.password||tier()!==selected||window.choice()[1]!==1||!agree.checked)throw Error();location.assign(u.href);
  }catch{busy=false;sync(true);notice.textContent='Could not open Stripe. Please try again.'}finally{main.inert=false}
 };
})();