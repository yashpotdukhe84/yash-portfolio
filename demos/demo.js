(function(){
'use strict';
const inventory=[
 {id:1,name:'Vintage Roadster',category:'Classic cars',stock:12},{id:2,name:'Touring Motorcycle',category:'Motorcycles',stock:8},
 {id:3,name:'Model Aircraft',category:'Planes',stock:16},{id:4,name:'Cargo Train',category:'Trains',stock:5},
 {id:5,name:'Classic Coupe',category:'Classic cars',stock:20},{id:6,name:'Sport Motorcycle',category:'Motorcycles',stock:6}
];
const catalog=[
 {id:1,name:'Wireless headphones',category:'Electronics',price:1899,icon:'◉'},{id:2,name:'Desk organizer',category:'Office',price:499,icon:'▤'},
 {id:3,name:'Travel backpack',category:'Travel',price:1499,icon:'◈'},{id:4,name:'Desk lamp',category:'Home',price:899,icon:'✦'},
 {id:5,name:'Portable speaker',category:'Electronics',price:1199,icon:'▰'},{id:6,name:'Notebook set',category:'Office',price:299,icon:'▧'}
];
function searchItems(items,query='',category='all'){const q=String(query).trim().toLowerCase();return items.filter(item=>(category==='all'||item.category===category)&&item.name.toLowerCase().includes(q));}
function expenseTotal(items,category='all'){return items.filter(item=>category==='all'||item.category===category).reduce((sum,item)=>sum+Math.round((Number(item.amount)||0)*100),0)/100;}
function cartTotal(cart,items=catalog){return Object.entries(cart).reduce((sum,[id,n])=>sum+(items.find(p=>p.id===Number(id))?.price||0)*Math.max(0,Number(n)||0),0);}
function formatPrice(value){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(value);}
if(typeof module!=='undefined'&&module.exports)module.exports={inventory,catalog,searchItems,cartTotal,expenseTotal};
if(typeof document==='undefined')return;
try{const theme=localStorage.getItem('portfolio-theme');if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme;}catch{}
const root=document.getElementById('demo-app'), title=document.getElementById('demo-title'), intro=document.getElementById('demo-intro');
const project=new URLSearchParams(location.search).get('project')||'classic';
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;};
const button=(label,handler,cls='demo-mini-button')=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',handler);return b;};
const field=(type,label,placeholder='')=>{const input=el('input',undefined,'demo-field');input.type=type;input.setAttribute('aria-label',label);input.placeholder=placeholder;return input;};
const select=(label,options)=>{const node=el('select',undefined,'demo-field');node.setAttribute('aria-label',label);for(const v of options){const o=el('option',v==='all'?'All categories':v);o.value=v;node.append(o);}return node;};
const setInfo=(name,description)=>{title.textContent=name;document.title=name+' | Interactive portfolio preview';intro.textContent=description;document.querySelectorAll('.demo-nav a').forEach(a=>{if(a.getAttribute('href')==='?project='+project)a.setAttribute('aria-current','page');});};
function classic(){
 setInfo('Classic Business Models','Explore the product management workflow with sample records. Search, filter, add, edit, and page through the temporary inventory.');
 const rows=inventory.map(p=>({...p})), categories=[...new Set(rows.map(p=>p.category))];let page=0,editing=null,nextId=7;
 const toolbar=el('div',undefined,'demo-toolbar'), heading=el('h2','Product catalog'), search=field('search','Search products','Search products'), filter=select('Filter category',['all',...categories]);
 toolbar.append(heading,search,filter); root.append(toolbar);
 const form=el('form',undefined,'demo-form'), name=field('text','Product name','Product name'), category=select('Product category',categories), stock=field('number','Stock quantity','Stock quantity'), add=el('button','Add product','button primary');name.required=true;name.maxLength=70;stock.required=true;stock.min='0';stock.max='9999';stock.step='1';add.type='submit';
 for(const [label,input] of [['Product name',name],['Category',category],['Stock',stock]]){const l=el('label',label);l.append(input);form.append(l);}form.append(add);const cancel=button('Cancel edit',()=>{editing=null;form.reset();add.textContent='Add product';cancel.hidden=true;});cancel.hidden=true;form.append(cancel);root.append(form);
 const status=el('p','','status-text');status.setAttribute('role','status');root.append(status);
 const wrap=el('div',undefined,'demo-table-wrap'),table=el('table',undefined,'demo-table'),thead=el('thead'),tr=el('tr');['ID','Product','Category','Stock','Action'].forEach(label=>tr.append(el('th',label)));thead.append(tr);const tbody=el('tbody');table.append(thead,tbody);wrap.append(table);root.append(wrap);
 const footer=el('div',undefined,'demo-footer'), count=el('span',''),prev=button('Previous',()=>{page--;render();}),next=button('Next',()=>{page++;render();});footer.append(count,prev,next);root.append(footer);
 function render(){const filtered=searchItems(rows,search.value,filter.value);const pageSize=4;const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize));page=Math.min(Math.max(page,0),totalPages-1);tbody.replaceChildren();for(const item of filtered.slice(page*pageSize,(page+1)*pageSize)){const r=el('tr');[item.id,item.name,item.category,item.stock].forEach(v=>r.append(el('td',v)));const action=el('td');action.append(button('Edit',()=>{editing=item.id;name.value=item.name;category.value=item.category;stock.value=item.stock;add.textContent='Save changes';cancel.hidden=false;name.focus();}));r.append(action);tbody.append(r);}if(!filtered.length){const row=el('tr'),cell=el('td','No matching products.');cell.colSpan=5;row.append(cell);tbody.append(row);} count.textContent=filtered.length+' products · Page '+(page+1)+' of '+totalPages;prev.disabled=page===0;next.disabled=page>=totalPages-1;}
 form.addEventListener('submit',e=>{e.preventDefault();const value=name.value.trim();if(!value)return;const qty=Number(stock.value);if(!Number.isInteger(qty)||qty<0||qty>9999)return;if(editing!==null){const item=rows.find(p=>p.id===editing);Object.assign(item,{name:value,category:category.value,stock:qty});status.textContent='Sample product updated.';}else{rows.unshift({id:nextId++,name:value,category:category.value,stock:qty});status.textContent='Sample product added.';}editing=null;form.reset();add.textContent='Add product';cancel.hidden=true;search.value='';filter.value='all';page=0;render();});
 search.addEventListener('input',()=>{page=0;render();});filter.addEventListener('change',()=>{page=0;render();});render();
}
function pocket(){
 setInfo('Pocket','Try a standalone sample expense ledger: add, filter, and remove illustrative entries, explore category totals, and reset the preview. No account or real financial data is used.');
 const seed=[{id:1,name:'Sample groceries',category:'Food',amount:850},{id:2,name:'Sample transit',category:'Travel',amount:250},{id:3,name:'Sample stationery',category:'Study',amount:400},{id:4,name:'Sample utility',category:'Other',amount:500}];
 const categories=['Food','Travel','Study','Other'];let entries=seed.map(e=>({...e})),next=5;
 const toolbar=el('div',undefined,'demo-toolbar'), filter=select('Filter expense category',['all',...categories]);toolbar.append(el('h2','Sample expense ledger'),filter,button('Reset sample data',()=>{entries=seed.map(e=>({...e}));next=5;filter.value='all';form.reset();status.textContent='Preview reset.';render();}));root.append(toolbar);
 const summary=el('div',undefined,'pocket-summary');const overall=el('strong',''),visible=el('strong',''),count=el('strong','');
 for(const [label,value] of [['Sample total',overall],['Filtered total',visible],['Sample entries',count]]){const item=el('div',undefined,'pocket-summary-item');item.append(el('span',label),value);summary.append(item);} root.append(summary);
 const form=el('form',undefined,'demo-form'),name=field('text','Expense description','Sample expense'),category=select('Expense category',categories),amount=field('number','Amount in rupees','Sample amount');name.required=true;name.maxLength=70;amount.required=true;amount.min='0.01';amount.max='999999';amount.step='.01';const add=el('button','Add sample expense','button primary');add.type='submit';
 for(const [label,input] of [['Description',name],['Category',category],['Amount (₹)',amount]]){const l=el('label',label);l.append(input);form.append(l);}form.append(add);root.append(form);
 const status=el('p','','status-text');status.setAttribute('role','status');root.append(status);
 const wrap=el('div',undefined,'demo-table-wrap'),table=el('table',undefined,'demo-table'),head=el('thead'),r=el('tr');['Description','Category','Amount','Action'].forEach(label=>r.append(el('th',label)));head.append(r);const body=el('tbody');table.append(head,body);wrap.append(table);root.append(wrap);
 const footer=el('div',undefined,'demo-footer'),note=el('span','Sample data only; changes disappear when you leave the page.'),link=el('a','Original Pocket app ↗','text-link');link.href='https://pocket-yash-expenses.onrender.com/';link.target='_blank';link.rel='noopener noreferrer';footer.append(note,link);root.append(footer);
 const fmt=number=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(number);
 function render(){const filtered=entries.filter(item=>filter.value==='all'||item.category===filter.value);overall.textContent=fmt(expenseTotal(entries));visible.textContent=fmt(expenseTotal(entries,filter.value));count.textContent=String(entries.length);body.replaceChildren();for(const item of filtered){const row=el('tr');[item.name,item.category,fmt(item.amount)].forEach(value=>row.append(el('td',value)));const action=el('td');action.append(button('Remove sample',()=>{entries=entries.filter(e=>e.id!==item.id);status.textContent='Sample entry removed.';render();}));row.append(action);body.append(row);}if(!filtered.length){const row=el('tr'),cell=el('td','No sample expenses in this category.');cell.colSpan=4;row.append(cell);body.append(row);}}
 form.addEventListener('submit',event=>{event.preventDefault();const label=name.value.trim(),value=Number(amount.value);if(!label||!Number.isFinite(value)||value<=0||value>999999)return;entries.unshift({id:next++,name:label,category:category.value,amount:value});filter.value='all';form.reset();status.textContent='Sample expense added.';render();});filter.addEventListener('change',render);render();
}
function safevoice(){
 setInfo('SAFEVOICE','Explore a simulated mobile safety interface. This preview uses synthetic signals only; it does not monitor audio, location, contacts, or send alerts.');
 const shell=el('div',undefined,'safe-shell'), main=el('section',undefined,'safe-console'), activity=el('section',undefined,'safe-console'), state=el('p','Status: Simulation idle'), wave=el('div',undefined,'safe-wave'), log=el('ul',undefined,'event-log');state.setAttribute('role','status');wave.setAttribute('aria-hidden','true');for(let i=0;i<13;i++)wave.append(el('i'));main.append(el('h2','Signal simulator'),el('p','No device permissions are requested. All events are fictional.'),wave,state);
 const actions=el('div',undefined,'safe-actions');let step=0;
 const note=text=>{log.prepend(el('li',text));while(log.children.length>6)log.lastElementChild.remove();};
 const review=button('Mark reviewed',()=>{state.textContent='Status: Sample event reviewed';wave.classList.remove('active');review.disabled=true;note('Sample event marked as reviewed. No notification sent.');});review.disabled=true;
 actions.append(button('Run sample signal',()=>{step++;wave.classList.add('active');state.textContent='Status: Sample signal '+step+' ready for review';review.disabled=false;note('Synthetic sample '+step+' created.');},'button primary'),review,button('Reset',()=>{step=0;wave.classList.remove('active');state.textContent='Status: Simulation idle';log.replaceChildren();review.disabled=true;note('Simulation reset.');}));
 main.append(actions);activity.append(el('h2','Session activity'),el('p','Temporary events from this browser simulation.'),log);note('Preview ready.');shell.append(main,activity);root.append(shell);
}
function neuromart(){
 setInfo('NeuroMart','Try the sample storefront: search the catalog, filter products, and add items to a temporary cart. No checkout, payment, or order is available.');
 const toolbar=el('div',undefined,'demo-toolbar'),search=field('search','Search catalog','Search catalog'),filter=select('Filter product category',['all',...new Set(catalog.map(p=>p.category))]);toolbar.append(el('h2','Sample storefront'),search,filter);root.append(toolbar);
 const layout=el('div',undefined,'store-layout'),productGrid=el('div',undefined,'demo-products'),cartPanel=el('section',undefined,'cart-panel'),cartList=el('div'),total=el('p','','cart-total'),status=el('p','Cart is empty.');status.setAttribute('role','status'); const cart={};cartPanel.append(el('h2','Preview cart'),cartList,total,status);layout.append(productGrid,cartPanel);root.append(layout);
 function renderCart(){cartList.replaceChildren();for(const id of Object.keys(cart)){const p=catalog.find(item=>item.id===Number(id)),row=el('div',undefined,'cart-line'),actions=el('div',undefined,'cart-actions');if(!p)continue;row.append(el('span',p.name));actions.append(button('−',()=>{if(--cart[id]<=0)delete cart[id];renderCart();}),el('span',cart[id]),button('+',()=>{cart[id]=Math.min(99,cart[id]+1);renderCart();}));row.append(actions);cartList.append(row);}total.textContent='Sample total: '+formatPrice(cartTotal(cart));status.textContent=Object.keys(cart).length?'Preview only — no payment or ordering.':'Cart is empty.';}
 function renderProducts(){productGrid.replaceChildren();const products=searchItems(catalog,search.value,filter.value);for(const p of products){const card=el('article',undefined,'demo-item'),symbol=el('div',p.icon,'demo-product-icon');symbol.setAttribute('aria-hidden','true');card.append(symbol,el('h3',p.name),el('p',p.category),el('strong',formatPrice(p.price)),el('br'),button('Add to preview cart',()=>{cart[p.id]=Math.min(99,(cart[p.id]||0)+1);renderCart();}));productGrid.append(card);}if(!products.length)productGrid.append(el('p','No matching sample products.','demo-note'));}
 search.addEventListener('input',renderProducts);filter.addEventListener('change',renderProducts);renderProducts();renderCart();
}
if(project==='classic')classic();else if(project==='pocket')pocket();else if(project==='safevoice')safevoice();else if(project==='neuromart')neuromart();else{setInfo('Demo not found','Choose one of the project previews above.');root.append(el('p','No preview matches this URL.','demo-note'));}
})();
