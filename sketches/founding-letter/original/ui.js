const tiers=[{"slug": "pixel", "name": "Pixel", "monthly": 25, "digital": true, "list": "<li class=\"unique\">Monthly day pass (stackable for up to 3 days)</li><li class=\"gold\">Early access to all events</li><li class=\"gold\">Member-only events and workshops</li><li class=\"gold\">Member group chat</li>"}, {"slug": "sparkmaker", "name": "Spark", "monthly": 100, "list": "<li class=\"unique\">Two coworking days each week</li><li class=\"unique\">50% off paid events</li><li class=\"gold\">Early access to all events</li><li class=\"gold\">Member-only events and workshops</li><li class=\"gold\">Member group chat</li><li class=\"gold\">Guest privileges</li>"}, {"slug": "torchbearer", "name": "Torch", "monthly": 250, "list": "<li class=\"unique\">24/7 access</li><li class=\"unique\">50% off paid events</li><li class=\"gold\">Early access to all events</li><li class=\"gold\">Member-only events and workshops</li><li class=\"gold\">Member group chat</li><li class=\"gold\">Guest privileges</li>"}, {"slug": "flamekeeper", "name": "Fire", "monthly": 400, "list": "<li class=\"unique\">24/7 access</li><li class=\"unique\">Free access to all events</li><li class=\"unique\">Mail handling</li><li class=\"gold\">Early access to all events</li><li class=\"gold\">Member-only events and workshops</li><li class=\"gold\">Member group chat</li><li class=\"gold\">Guest privileges</li>"}];
const $=s=>document.querySelector(s), money=n=>'$'+n.toLocaleString('en-US'), modal=$('dialog');
let t=tiers[2], m=1;
const months=n=>n+(n===1?' month':' months'), price=n=>t.monthly*({1:1,6:.8,12:.7}[n]);
function show(html){$('#content').innerHTML=html;modal.showModal()}
function render(){
 $('#tier').textContent=t.name;$('#perks').innerHTML=t.list;
 $('#terms').innerHTML=[1,6,12].map(n=>`<label><input type=radio name=term value=${n} ${m===n?'checked':''}><span><b>${months(n)}</b><br>${money(price(n))}/mo</span><span><b>${money(price(n)*n)}</b><br><em>${n===1?'Standard':n===6?'20% off':'30% off'}</em></span></label>`).join('');
 update();
}
function update(){
 const sum=price(m)*m, save=t.monthly*m-sum;
 $('#total').textContent=money(sum);
 $('#timing').innerHTML=(save?`<em>You save ${money(save)}.</em> `:'')+($('body').classList.contains('v5')?`<p><b>Today</b> ${money(sum)} deposit</p><p><b>Opening day</b> $0 · Membership activates</p><p><b>${months(m)} later</b> ${money(t.monthly)}/mo unless canceled</p>`:`Your deposit covers the first ${m===1?'month':months(m)}. You pay nothing at activation. Monthly billing starts ${months(m)} after activation at ${money(t.monthly)}/month unless you cancel.`);
}
$('#terms').onchange=e=>{m=Number(e.target.value);update()};
$('#close').onclick=()=>modal.close();
$('#change').onclick=()=>{show('<h2>Choose your tier</h2>'+tiers.map((v,i)=>`<button class=pick data-i=${i}>${v.name} · ${money(v.monthly)}/mo ${v===t?'✓':''}</button>`).join(''));document.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{t=tiers[b.dataset.i];render();modal.close()})};

$('#email').onclick=()=>{show(`<img src=/sketches/founding-letter/logo.webp width=108 alt="Freedom Lab NYC"><h2>Your application is approved</h2><p>Hello Alex,</p><p>We’d love to welcome you to Freedom Lab NYC as a founding member. Your ${t.name} membership is ready to claim.</p><p>Choose how many months to reserve. Your membership starts when we open, and your deposit is fully refundable until activation.</p><button class=primary id=claim>Claim membership →</button><small>Email preview · Not sent</small>`);$('#claim').onclick=()=>{modal.close();scrollTo(0,0)}};
render();
window.restoreChoice=(slug,term)=>{t=tiers.find(item=>item.slug===slug);m=term;render()};
window.choice=()=>[t.slug,m];
