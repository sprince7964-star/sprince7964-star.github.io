(()=>{
const el=id=>document.getElementById(id);
function next(){let h=load('workdeskInvoices'),max=0;for(let x of h){let m=/^INV-(\d+)$/.exec(x.number||'');if(m)max=Math.max(max,+m[1])}return 'INV-'+String(max+1).padStart(3,'0')}
window.newInvoice=()=>{editing=null;last='';el('num').value=next();el('buyer').value='';el('bg').value='';el('bs').value='';el('ba').value='';el('status').value='Unpaid';el('date').value=new Date().toLocaleDateString('en-CA');el('items').replaceChildren();add();el('paper').textContent='Fill details and generate invoice.';};
let editing=null;
function snapshot(){return {num:el('num').value,date:el('date').value,buyer:el('buyer').value,bg:el('bg').value,bs:el('bs').value,ba:el('ba').value,supply:el('supply').value,rows:[...el('items').rows].map(r=>[...r.querySelectorAll('input')].map(i=>i.value))}}
const originalSave=window.save;
window.save=()=>{let h=load('workdeskInvoices'),s=snapshot();if(editing!==null&&s.num!==editing&&h.some(x=>x.number===s.num)){alert('Duplicate bill number — unique number chunein');return}if(editing!==null&&s.num!==editing){if(!confirm('Invoice number change karna hai?'))return;let i=h.findIndex(x=>x.number===editing);if(i>=0){h[i].number=s.num;put('workdeskInvoices',h)}}originalSave();h=load('workdeskInvoices');let i=h.findIndex(x=>x.number===s.num);if(i>=0&&h[i].html===last){h[i].form=s;put('workdeskInvoices',h);editing=s.num;el('num').value=next();} };
window.editBill=n=>{let x=load('workdeskInvoices').find(x=>x.number===n);if(!x?.form){alert('Is purane bill ka form data nahi hai. Bill open/print kar sakte hain; editable data naya save hone par milega.');return}if(!confirm('Current unsaved form replace hoga. Continue?'))return;let s=x.form;for(let k of ['num','date','buyer','bg','bs','ba','supply'])el(k).value=s[k]||'';el('items').replaceChildren();for(let row of s.rows){add();[...el('items').lastElementChild.querySelectorAll('input')].forEach((i,j)=>i.value=row[j]??'')}el('status').value=x.status;editing=n;last='';el('paper').textContent='Edit karke invoice dobara generate karein.';el('seller').scrollIntoView({behavior:'smooth'});};
const oldList=window.historyList;
window.historyList=()=>{oldList();decorate()};
function decorate(){for(let b of el('history').querySelectorAll('button')){if(b.dataset.upgrade)continue;let card=b.parentElement,number=card.firstChild.textContent.split(' | ')[0];let edit=document.createElement('button');edit.textContent='Edit old bill';edit.dataset.upgrade='1';edit.onclick=()=>editBill(number);card.append(edit);}}
new MutationObserver(()=>decorate()).observe(el('history'),{childList:true});decorate();
window.report=()=>{let from=el('reportFrom').value,to=el('reportTo').value,h=load('workdeskInvoices').filter(x=>(!from||x.date>=from)&&(!to||x.date<=to));let paid=h.filter(x=>x.status==='Paid').reduce((a,x)=>a+Number(x.total||0),0),unpaid=h.filter(x=>x.status!=='Paid').reduce((a,x)=>a+Number(x.total||0),0);el('reportOut').textContent=`Bills: ${h.length} | Paid: ${money(paid)} | Unpaid: ${money(unpaid)} | Total: ${money(paid+unpaid)}`;};
window.language=()=>{let hi=el('lang').value==='hi';for(let x of document.querySelectorAll('[data-hi]'))x.textContent=hi?x.dataset.hi:x.dataset.en;};
window.theme=()=>document.body.classList.toggle('dark');
newInvoice();
})();
