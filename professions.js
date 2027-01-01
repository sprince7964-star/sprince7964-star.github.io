(()=>{
// Profession: [naam, kaam ka label, quick items]
const P={
general:['Dukaan / General','Order',['Product','Service charge','Delivery charge']],
kirana:['Kirana Store','Order',['Atta','Rice','Sugar','Edible oil','Home delivery']],
medical:['Medical Store','Order',['Medicine','Surgical item','Health product']],
tailor:['Tailor / Boutique','Silai order',['Shirt stitching','Pant stitching','Blouse stitching','Alteration']],
mobile:['Mobile Repair','Repair job',['Screen replacement','Battery replacement','Charging port repair','Software service']],
electrician:['Electrician / Plumber','Site visit',['Visit charge','Labour','Fitting','Material']],
salon:['Salon / Beauty Parlour','Appointment',['Haircut','Shave','Facial','Bridal package']],
tutor:['Tuition / Coaching','Student fee',['Monthly fee','Admission fee','Study material']],
food:['Restaurant / Tiffin','Order',['Veg thali','Monthly tiffin','Snacks','Catering']],
photo:['Photographer / Studio','Booking',['Wedding shoot','Passport photos','Album','Video editing']],
garage:['Garage / Auto Service','Vehicle job',['General service','Oil change','Spare part','Labour']],
builder:['Contractor / Interior','Project',['Labour','Cement / material','Painting work','Design fee']],
freelancer:['Freelancer / Web Designer','Project',['Website design','Logo design','Monthly maintenance']]
};
const root=document.createElement('section');root.className='noPrint';
root.innerHTML=`<h2>Aapka Kaam / Profession</h2>
<label>Profession chunein<select id="pfSel">${Object.entries(P).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label>
<p>Quick items (bill mein jodne ke liye dabayein, phir rate aur GST bharein):</p><div id="pfItems"></div>
<h3 id="pfTitle"></h3><div class="grid"><input id="jbName" placeholder="Customer / student name"><input id="jbPhone" type="tel" placeholder="Mobile (10 digit)"><input id="jbWork" placeholder="Kaam ki detail"><input id="jbAmt" type="number" min="0" placeholder="Baaki amount ₹"><label>Delivery / due date<input id="jbDate" type="date"></label></div>
<button id="jbAdd">Add</button><p id="jbCount"></p><div id="jbList"></div>`;
document.querySelector('main').prepend(root);
const sel=$('pfSel');sel.value=P[localStorage.getItem('wdProfession')]?localStorage.getItem('wdProfession'):'general';
function quick(name){let tr=[...$('items').rows].find(r=>!r.querySelector('input').value);if(!tr){add();tr=$('items').lastElementChild}let i=tr.querySelectorAll('input');i[0].value=name;i[3].value=0;i[5].value=0;i[3].focus();i[3].scrollIntoView({block:'center'})}
function chips(){let v=P[sel.value];$('pfItems').replaceChildren(...v[2].map(n=>{let b=document.createElement('button');b.textContent='+ '+n;b.onclick=()=>quick(n);return b}));$('pfTitle').textContent=v[1]+' tracker'}
function jobs(){let j=load('wdJobs');return Array.isArray(j)?j:[]}
function store(j){localStorage.setItem('wdJobs',JSON.stringify(j));show()}
function show(){let today=new Date().toLocaleDateString('en-CA'),j=jobs(),open=j.filter(x=>!x.done);
$('jbCount').textContent=`Pending: ${open.length} | Aaj ya late: ${open.filter(x=>x.date&&x.date<=today).length} | Baaki: ${money(open.reduce((a,x)=>a+x.amt,0))}`;
$('jbList').replaceChildren(...j.map((x,i)=>{let d=document.createElement('p'),t=document.createElement('span');t.textContent=`${x.done?'✅':x.date&&x.date<=today?'⏰':'🕒'} ${x.name} — ${x.work} | ${money(x.amt)} | ${x.date||'No date'} `;d.append(t);
const btn=(label,fn)=>{let b=document.createElement('button');b.textContent=label;b.onclick=fn;d.append(b)};
if(x.phone)btn('WhatsApp reminder',()=>{let shop=$('seller').value||'Hamari shop';let msg=`Namaste ${x.name}, ${shop} se reminder: ${x.work}.`+(x.amt?` Baaki amount ${money(x.amt)}.`:'')+(x.date?` Date: ${x.date}.`:'')+' Dhanyavaad!';window.open('https://wa.me/91'+x.phone+'?text='+encodeURIComponent(msg),'_blank','noopener')});
btn(x.done?'Reopen':'Done',()=>{let a=jobs();a[i].done=!a[i].done;store(a)});
btn('Delete',()=>{if(confirm('Delete karein?')){let a=jobs();a.splice(i,1);store(a)}});return d}))}
sel.onchange=()=>{localStorage.setItem('wdProfession',sel.value);chips()};
$('jbAdd').onclick=()=>{let name=$('jbName').value.trim(),work=$('jbWork').value.trim(),phone=$('jbPhone').value.replace(/\D/g,''),amt=Number($('jbAmt').value);if(phone.length===12&&phone.startsWith('91'))phone=phone.slice(2);if(!name||!work||amt<0||(phone&&phone.length!==10)){alert('Name, kaam aur sahi mobile/amount bharein');return}store([...jobs(),{name,work,phone,amt,date:$('jbDate').value,done:false}]);for(let id of ['jbName','jbPhone','jbWork','jbAmt','jbDate'])$(id).value=''};
window.addEventListener('wd-restored',show);
chips();show();
})();
