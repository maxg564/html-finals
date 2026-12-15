'use strict';
const $ = id => document.getElementById(id);
const storageKey = 'bmis235-tire-estimates-v1';
let history = [], demo = false;
try { const saved = JSON.parse(localStorage.getItem(storageKey) || '[]'); if(Array.isArray(saved)) history = saved; } catch(e) { /* Storage may be unavailable. */ }
const money = (n,c) => new Intl.NumberFormat(c==='IDR'?'id-ID':'en-US',{style:'currency',currency:c,maximumFractionDigits:2,minimumFractionDigits:0}).format(n);
const round = n => Math.round((n+Number.EPSILON)*100)/100;
const numeric = el => Math.max(0, Number(el.value)||0);
const amountIds=['labor-cost','labor-price','overhead','other-price'];
function makeRow(item={name:'',qty:1,cost:0,price:0}) {
  const tr=document.createElement('tr');
  for(const [key,label,type] of [['name','Item description','text'],['qty','Quantity','number'],['cost','Unit cost','number'],['price','Unit selling price','number']]) {
    const td=document.createElement('td'), input=document.createElement('input');
    input.type=type;input.dataset.key=key;input.setAttribute('aria-label',label);input.value=item[key];
    if(type==='number'){input.min=key==='qty'?'1':'0';input.max=key==='qty'?'100000':'100000000000';input.step=key==='qty'?'1':'0.01';input.required=true;}else{input.placeholder='e.g. Tire';input.maxLength=100;}
    td.append(input);tr.append(td);
  }
  const td=document.createElement('td'), remove=document.createElement('button');remove.type='button';remove.className='remove';remove.textContent='×';remove.setAttribute('aria-label','Remove item');remove.addEventListener('click',()=>{tr.remove();update();});td.append(remove);tr.append(td);$('items').append(tr);update();
}
function collect(){
  const items=Array.from($('items').rows).map(row=>{let i={};row.querySelectorAll('input').forEach(el=>i[el.dataset.key]=el.type==='number'?numeric(el):el.value.trim());return i;});
  let cost=0,revenue=0;for(const item of items){cost+=item.qty*item.cost;revenue+=item.qty*item.price;}
  cost=round(cost+numeric($('labor-cost'))+numeric($('overhead')));revenue=round(revenue+numeric($('labor-price'))+numeric($('other-price')));
  const profit=round(revenue-cost);return {job:$('job').value.trim(),currency:$('currency').value,demo,items,cost,revenue,profit,margin:revenue>0?profit/revenue*100:null};
}
function update(){
  const data=collect(),valid=$('quote-form').checkValidity();
  for(const key of ['revenue','cost','profit']) $(key).textContent=valid?money(data[key],data.currency):'—';
  $('margin').textContent=valid&&data.margin!==null?data.margin.toFixed(1)+'%':'—';
  $('profit-box').classList.toggle('loss',data.profit<0);
  const costShare=valid&&data.revenue>0?Math.min(100,data.cost/data.revenue*100):0;
  $('cost-bar').style.width=costShare+'%';$('profit-bar').style.width=(valid&&data.revenue>0?100-costShare:0)+'%';
  $('advice').textContent=!valid?'Check the quantities and amounts.':data.profit<0?'Warning: this quote does not cover the job costs.':data.revenue===0?'Enter a customer price to calculate margin.':data.profit===0?'This job breaks even.':'This quote is above the estimated job cost.';
  $('save').disabled=!valid||(!data.revenue&&!data.cost);
}
function newJob(example=false){demo=example;$('items').replaceChildren();$('job').value=example?'DEMO-001':'';$('currency').value='IDR';amountIds.forEach(id=>$(id).value=0);if(example){makeRow({name:'Replacement tire',qty:2,cost:650000,price:850000});makeRow({name:'Valve',qty:2,cost:15000,price:30000});$('labor-cost').value=80000;$('labor-price').value=150000;$('overhead').value=40000;}else makeRow();update();$('status').textContent=example?'Demo loaded. These figures are fictional.':'';}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(history));return true;}catch(e){return false;}}
function render(){const body=$('history');body.replaceChildren();$('export').disabled=history.length===0;if(!history.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=7;td.textContent='No estimates saved yet.';tr.append(td);body.append(tr);return;}history.forEach((row,index)=>{const tr=document.createElement('tr');for(const v of [row.job,row.demo?'Demo':'Estimate',money(row.revenue,row.currency),money(row.cost,row.currency),money(row.profit,row.currency),row.margin===null?'—':row.margin.toFixed(1)+'%']){const td=document.createElement('td');td.textContent=v;tr.append(td);}const td=document.createElement('td'),button=document.createElement('button');button.type='button';button.className='secondary';button.textContent='Delete';button.addEventListener('click',()=>{history.splice(index,1);const ok=persist();render();$('status').textContent=ok?'Estimate deleted.':'Deleted for this session only.';});td.append(button);tr.append(td);body.append(tr);});}
$('quote-form').addEventListener('input',update);$('quote-form').addEventListener('change',update);$('add').addEventListener('click',()=>makeRow());$('sample').addEventListener('click',()=>newJob(true));$('reset').addEventListener('click',()=>newJob());
$('quote-form').addEventListener('submit',e=>{e.preventDefault();if(!$('quote-form').reportValidity())return;const row=collect();if(!row.revenue&&!row.cost)return;row.job=row.job||'Job '+new Date().toLocaleString();row.saved=new Date().toISOString();history.unshift(row);const ok=persist();render();$('status').textContent=ok?'Estimate saved in this browser.':'Saved for this session only; browser storage is unavailable.';});
$('export').addEventListener('click',()=>{if(!history.length)return;const csvText=v=>{let s=String(v??'');if(typeof v==='string'&&/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};const rows=[['Job','Type','Currency','Quote','Cost','Profit','Margin (%)','Saved at'],...history.map(r=>[r.job,r.demo?'Demo':'Estimate',r.currency,r.revenue,r.cost,r.profit,r.margin===null?'':r.margin.toFixed(2),r.saved])];const url=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(csvText).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='tire-service-estimates.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
newJob();render();
