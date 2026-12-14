const versions=['Original · Reign','Original forest','Graphite','Midnight blue','Steel','Deep teal'];
const tabs=[...document.querySelectorAll('[data-version]')];
let v=0, originalY=0, colorsY=0;
const frame=$('iframe');
function arrows(e){if(e.target.matches('input,select,textarea')||frame.contentDocument.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();setView(v+(e.key==='ArrowRight'?1:-1))}}
frame.onload=()=>{if(v===1)frame.contentWindow.restoreChoice(...window.choice());frame.contentDocument.addEventListener('keydown',arrows)};
frame.src='/sketches/founding-letter/original/'+location.hash;

const why=$('.why'),when=$('.when');const opening='We’ll email you the opening date.',reserve='Your deposit reserves your spot',refund='is fully refundable until we activate your membership.';
function setView(n){
 const anchor=['section','#terms','#timing'].map(q=>$(q)).reverse().find(e=>e.getBoundingClientRect().top<innerHeight*.5);const top=anchor?.getBoundingClientRect().top;
 const old=v;v=(n+versions.length-1)%versions.length+1;
 if(old===1 && v!==1 && frame.contentWindow.choice){originalY=frame.contentWindow.scrollY;window.restoreChoice(...frame.contentWindow.choice())}
 if(old>1 && v===1)colorsY=document.body.scrollTop;
 document.body.dataset.style=v-1;frame.hidden=v!==1;
 if(v===1 && frame.contentWindow.restoreChoice){frame.contentWindow.restoreChoice(...window.choice());frame.contentWindow.scrollTo(0,originalY)}
 if(old===1 && v>1)document.body.scrollTop=colorsY;
 tabs.forEach((el,i)=>{el.setAttribute('aria-pressed',v===i+1);el.title=versions[i]});$('output').textContent=versions[v-1];
 when.innerHTML=`${opening}<br>${reserve} and ${refund}`;
 const url=new URL(location.href);url.searchParams.set('v',v);history.replaceState(null,'',url);
 if(anchor && old>1 && v>1)document.body.scrollBy(0,anchor.getBoundingClientRect().top-top);
}
tabs.forEach((el,i)=>el.onclick=()=>setView(i+1));$('#prev').onclick=()=>setView(v-1);$('#forward').onclick=()=>setView(v+1);
document.addEventListener('keydown',e=>{if(e.target.isContentEditable||!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.matches('input,textarea,select')||document.querySelector('dialog[open]')||$('#picker').shadowRoot.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return;e.preventDefault();setView(v+(e.key==='ArrowRight'?1:-1))});setView(Number(new URLSearchParams(location.search).get('v')?.match(/^[1-6]$/)?.[0]||2));
new ResizeObserver(()=>$('.art').style.setProperty('--doc',$('main').offsetHeight+'px')).observe($('main'));$('#claim')?.addEventListener('click',()=>document.body.scrollTop=0);
const params=new URLSearchParams(location.search);const logos={top:['Torch top','/sketches/founding-letter/top.webp'],full:['Full logo','/sketches/founding-letter/signature.webp'],torch:['Torch only','/sketches/founding-letter/nofinger.webp']};
let mark=Object.hasOwn(logos,params.get('logo'))?params.get('logo'):'top';
const nextMark=()=>({top:'full',full:'torch',torch:'top'})[mark];
function applyScene(scene){
 document.body.dataset.scene=scene;document.body.classList.toggle('full',mark==='full');
 $('.flame').src=logos[mark][1];$('#brand').textContent=logos[mark][0];
 $('#brand').setAttribute('aria-label',logos[mark][0]+' · Switch to '+logos[nextMark()][0]);
 document.querySelectorAll('[data-scene]:is(button)').forEach(b=>b.setAttribute('aria-pressed',b.dataset.scene===scene));
 const loc=new URL(location.href);loc.searchParams.set('scene',scene);loc.searchParams.set('logo',mark);history.replaceState(null,'',loc);
}
$('#brand').onclick=()=>{mark=nextMark();applyScene(document.body.dataset.scene)};document.querySelectorAll('button[data-scene]').forEach(b=>b.onclick=()=>applyScene(b.dataset.scene));applyScene(['1','2','3'].includes(params.get('scene'))?params.get('scene'):'2');
