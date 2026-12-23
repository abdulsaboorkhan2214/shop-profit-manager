{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,(b||1)-1,c||1)};
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const num=v=>{const n=parseFloat(v);return isFinite(n)?n:0};
const okImg=u=>typeof u==='string'&&/^data:image\/(jpeg|png|webp|gif);base64,/.test(u);

/* ---------- words ---------- */
const T={
en:{sell:'Sell',profit:'Profit',products:'Products',cats:'Categories',settings:'Settings',search:'Search…',all:'All',addProduct:'Add product',addCat:'Add category',
 bill:'Bill',clear:'Clear',emptyBill:'Tap a product to sell it',total:'Total',yourProfit:'Your profit',done:'Sale done',customer:'Customer name (if you want)',
 howMany:'How many?',priceEach:'Price of one',retail:'Single',bulk:'Bulk',retailSub:'one by one',bulkSub:'many together',cost:'Cost',lastTime:'Last time',
 addToBill:'Add to bill',updBill:'Change in bill',remove:'Remove',today:'Today',yesterday:'Yesterday',week:'7 days',month:'This month',thisWeek:'This week',lastWeek:'Last week',lastMonth:'Last month',last3m:'Last 3 months',thisYear:'This year',lastYear:'Last year',pickDates:'Pick dates',dFrom:'From',dTo:'To',addSale:'Add sale',newSaleTab:'New sale',addCust:'+ Add customer name',nBills:'Bills',how1:'Tap the item you are selling',how2:'Type the price you sold it for',how3:'Press Done to save the sale',typePrice:'Type price',oneMore:'One more',oneLess:'One less',chooseItem:'Choose an item',salesList:'Sales',nSales:'sales',
 sales:'Sales',costTotal:'Cost',loss:'Loss',bills:'Bills',noBills:'No sales yet',last7:'Last 7 days',topItems:'Best earning items',
 takePhoto:'Tap to add photo',name:'Name',category:'Category',costPrice:'Buying price (what you paid for one)',more:'More (stock, unit, note)',stock:'How many in shop',unit:'Unit (pcs, bottle…)',note:'Note',
 save:'Save',cancel:'Back',del:'Delete',yesDel:'Yes, delete',no:'No',newCat:'New category',editCat:'Edit category',catName:'Category name',newProd:'New product',editProd:'Edit product',seeItems:'See its products',
 print:'Print bill',whatsapp:'Copy for WhatsApp',newSale:'Next sale',saleDone:'Sale saved',shopName:'Shop name',address:'Address',phone:'Phone',currency:'Money sign',language:'Language',
 items:'items',left:'left',walkin:'Customer',thanks:'Thank you',needPrice:'Type the price',needCost:'Type the buying price',needName:'Type the name',needCat:'Choose a category',
 sureProd:'Delete this product?',sureCat:'Delete this category? Its products stay.',sureBill:'Delete this bill? Items go back to stock.',deleted:'Deleted',undo:'Undo',added:'Added',saved:'Saved',
 noProducts:'No products here yet',noCats:'No categories yet',step1:'Make categories',step1s:'For example: Rats, Lizards, Cockroaches',step2:'Add products',step2s:'Photo, name and buying price',step3:'Start selling',step3s:'Tap a product, type the price',start:'Let’s set up your shop',
 sampleNote:'This is sample data for practice.',clearSample:'Remove sample data',loadSample:'Try with sample shop',backup:'Download backup',wipe:'Delete everything',sureWipe:'Delete ALL products, categories and bills?',
 dataCloud:'Saved to your account. Safe on every computer.',starter:'Add common pest control items',starterS:'Adds 9 categories and 27 items. Their buying prices are guesses: change them to your real prices.',dataFile:'Saved on this computer. A backup copy is made automatically every day.',restore:'Restore from backup',openBk:'Open backups folder',sureRestore:'Load this backup? Items in it replace the same items here.',restored:'Backup restored',badFile:'This file is not a backup of this app',dataLocal:'Saved on this computer only.',connecting:'Loading…',onAccount:'Saved',onDevice:'This computer',newCatQ:'New category',
 printNote:'Print saves the bill as a file. Open the file and it prints.',copied:'Copied. Paste it in WhatsApp.',copyFail:'Copy did not work here',notAvail:'Not available here',
 otherLang:'اردو',updReady:'A new version of the app is ready.',updNow:'Update now',profitNote:'Profit = what you sold for − what you paid',billNo:'Bill',paid:'Cash',install:'Install on this computer',sold:'sold',days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']},
ur:{sell:'بیچیں',profit:'منافع',products:'مال',cats:'اقسام',settings:'ترتیبات',search:'تلاش کریں…',all:'سب',addProduct:'نیا مال',addCat:'نئی قسم',
 bill:'بل',clear:'صاف کریں',emptyBill:'بیچنے کے لیے مال پر دبائیں',total:'کل رقم',yourProfit:'آپ کا منافع',done:'فروخت مکمل',customer:'گاہک کا نام (اگر چاہیں)',
 howMany:'کتنے؟',priceEach:'ایک کی قیمت',retail:'پرچون',bulk:'تھوک',retailSub:'ایک ایک کر کے',bulkSub:'زیادہ مقدار میں',cost:'خرید',lastTime:'پچھلی بار',
 addToBill:'بل میں ڈالیں',updBill:'بل میں بدلیں',remove:'ہٹائیں',today:'آج',yesterday:'گزشتہ کل',week:'7 دن',month:'یہ مہینہ',thisWeek:'یہ ہفتہ',lastWeek:'پچھلا ہفتہ',lastMonth:'پچھلا مہینہ',last3m:'پچھلے 3 مہینے',thisYear:'یہ سال',lastYear:'پچھلا سال',pickDates:'تاریخ چنیں',dFrom:'سے',dTo:'تک',addSale:'فروخت شامل کریں',newSaleTab:'نئی فروخت',addCust:'+ گاہک کا نام لکھیں',nBills:'بل',how1:'جو مال بیچ رہے ہیں اس پر دبائیں',how2:'جس قیمت میں بیچا وہ لکھیں',how3:'محفوظ کرنے کے لیے مکمل دبائیں',typePrice:'قیمت لکھیں',oneMore:'ایک اور',oneLess:'ایک کم',chooseItem:'مال چنیں',salesList:'بکری کی فہرست',nSales:'بل',
 sales:'بکری',costTotal:'خرید',loss:'نقصان',bills:'بل',noBills:'ابھی کوئی فروخت نہیں',last7:'پچھلے 7 دن',topItems:'سب سے زیادہ کمائی والا مال',
 takePhoto:'تصویر لگانے کے لیے دبائیں',name:'نام',category:'قسم',costPrice:'خرید کی قیمت (ایک کی)',more:'مزید (اسٹاک، اکائی، نوٹ)',stock:'دکان میں کتنے ہیں',unit:'اکائی (عدد، بوتل…)',note:'نوٹ',
 save:'محفوظ کریں',cancel:'واپس',del:'مٹائیں',yesDel:'ہاں، مٹا دیں',no:'نہیں',newCat:'نئی قسم',editCat:'قسم بدلیں',catName:'قسم کا نام',newProd:'نیا مال',editProd:'مال بدلیں',seeItems:'اس کا مال دیکھیں',
 print:'بل پرنٹ کریں',whatsapp:'واٹس ایپ کے لیے کاپی',newSale:'اگلی فروخت',saleDone:'فروخت محفوظ ہو گئی',shopName:'دکان کا نام',address:'پتہ',phone:'فون',currency:'کرنسی',language:'زبان',
 items:'چیزیں',left:'باقی',walkin:'گاہک',thanks:'شکریہ',needPrice:'قیمت لکھیں',needCost:'خرید کی قیمت لکھیں',needName:'نام لکھیں',needCat:'قسم چنیں',
 sureProd:'کیا یہ مال مٹانا ہے؟',sureCat:'کیا یہ قسم مٹانی ہے؟ اس کا مال رہے گا۔',sureBill:'کیا یہ بل مٹانا ہے؟ مال واپس اسٹاک میں آ جائے گا۔',deleted:'مٹا دیا',undo:'واپس لائیں',added:'شامل ہو گیا',saved:'محفوظ ہو گیا',
 noProducts:'یہاں ابھی کوئی مال نہیں',noCats:'ابھی کوئی قسم نہیں',step1:'اقسام بنائیں',step1s:'مثلاً: چوہے، چھپکلی، لال بیگ',step2:'مال شامل کریں',step2s:'تصویر، نام اور خرید کی قیمت',step3:'بیچنا شروع کریں',step3s:'مال پر دبائیں، قیمت لکھیں',start:'آئیں اپنی دکان تیار کریں',
 sampleNote:'یہ مشق کے لیے نمونہ ڈیٹا ہے۔',clearSample:'نمونہ ڈیٹا ہٹائیں',loadSample:'نمونہ دکان آزمائیں',backup:'بیک اپ ڈاؤن لوڈ کریں',wipe:'سب کچھ مٹائیں',sureWipe:'کیا سارا مال، اقسام اور بل مٹانے ہیں؟',
 dataCloud:'آپ کے اکاؤنٹ میں محفوظ۔ ہر کمپیوٹر پر ملے گا۔',starter:'عام کیڑے مار مال شامل کریں',starterS:'9 اقسام اور 27 چیزیں شامل ہوں گی۔ ان کی خرید کی قیمت اندازہ ہے، اپنی اصل قیمت لکھ دیں۔',dataFile:'اسی کمپیوٹر میں محفوظ۔ ہر روز خود بخود بیک اپ بنتا ہے۔',restore:'بیک اپ سے واپس لائیں',openBk:'بیک اپ فولڈر کھولیں',sureRestore:'کیا یہ بیک اپ لوڈ کرنا ہے؟',restored:'بیک اپ واپس آ گیا',badFile:'یہ اس ایپ کا بیک اپ نہیں',dataLocal:'صرف اس کمپیوٹر پر محفوظ۔',connecting:'لوڈ ہو رہا ہے…',onAccount:'محفوظ',onDevice:'یہ کمپیوٹر',newCatQ:'نئی قسم',
 printNote:'پرنٹ دبانے سے بل فائل میں محفوظ ہو گا۔ فائل کھولیں تو پرنٹ ہو جائے گا۔',copied:'کاپی ہو گیا۔ واٹس ایپ میں پیسٹ کریں۔',copyFail:'کاپی نہیں ہو سکا',notAvail:'یہاں دستیاب نہیں',
 otherLang:'English',updReady:'ایپ کا نیا ورژن تیار ہے۔',updNow:'ابھی اپ ڈیٹ کریں',profitNote:'منافع = بیچنے کی قیمت − خرید کی قیمت',billNo:'بل',paid:'نقد',install:'اس کمپیوٹر پر انسٹال کریں',sold:'بکے',days:['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ']}};
let lang='ur';try{lang=localStorage.getItem('shopmgr.lang')||'ur'}catch{}
const t=k=>T[lang][k]??T.en[k]??k;

const DEF={name:'My Shop',cur:'Rs',low:5,addr:'',phone:''};
const S={products:[],sales:[],cats:[],shop:{...DEF}};
const KINDS=['products','sales','cats'];
const money=n=>{n=Math.round(num(n)*100)/100;return (n<0?'-':'')+(S.shop.cur||'Rs')+' '+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2})};
const M=n=>`<span class="num">${esc(money(n))}</span>`;
const P=id=>S.products.find(p=>p.id===id);
const hue=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))%360;return h};
const ini=s=>String(s||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
/* the picture for a product: its photo, or a drawing for its kind (rat, lizard, insect...) */
const catIcon=s=>{s=String(s||'').toLowerCase();return/rat|mice|mouse|rodent|چوہ/.test(s)?'rat':/lizard|چھپکل/.test(s)?'lizard':/mosquit|\bfl(y|ies)\b|مچھر|مکھی/.test(s)?'fly':/spray|tool|سپرے|اسپرے/.test(s)?'spray':/roach|termite|\bants?\b|bug|کاکروچ|لال بیگ|دیمک|چیونٹ|کھٹمل/.test(s)?'bug':'box'};
const thumb=p=>okImg(p.img)?`<img class="pimg" src="${esc(p.img)}" alt="">`:`<div class="ph" style="--h:${hue(p.cat||p.name)}"><svg aria-hidden="true"><use href="#c-${catIcon(p.cat||p.name)}"/></svg></div>`;
const tracked=p=>p.stock!==null&&p.stock!==undefined&&p.stock!=='';
const billNo=s=>'B-'+String(s.date||'').slice(2).replace(/-/g,'')+'-'+String(s.id).slice(-4).toUpperCase();
const ftime=x=>x?new Date(x).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}):'';
const fdate=s=>{const d=pd(s);return `${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`};

/* ---------- storage ---------- */
let store=null;const ready=new Set();
const LS={get(k){try{return JSON.parse(localStorage.getItem('shopmgr.'+k))}catch{return null}},set(k,v){try{localStorage.setItem('shopmgr.'+k,JSON.stringify(v))}catch{}}};
const upsert=(k,o)=>{const a=S[k],i=a.findIndex(x=>x.id===o.id);i<0?a.push(o):a[i]=o};
function localStore(){KINDS.forEach(k=>S[k]=Array.isArray(LS.get(k))?LS.get(k):[]);S.shop={...DEF,...(LS.get('shop')||{})};
 return{mode:'local',put(k,o){upsert(k,o);LS.set(k,S[k]);return Promise.resolve()},del(k,id){S[k]=S[k].filter(x=>x.id!==id);LS.set(k,S[k]);return Promise.resolve()},shop(o){S.shop=o;LS.set('shop',o);return Promise.resolve()}}}
function fileStore(api,d){KINDS.forEach(k=>S[k]=Array.isArray(d[k])?d[k]:[]);S.shop={...DEF,...(d.shop||{})};
 const tm={},dirty=new Set(),val=k=>k==='shop'?S.shop:S[k];
 const flush=k=>{clearTimeout(tm[k]);dirty.add(k);tm[k]=setTimeout(()=>{dirty.delete(k);api.save(k,val(k)).catch(e=>{console.error(e);toast(lang==='ur'?'محفوظ نہیں ہو سکا!':'Could not save!')})},120)};
 addEventListener('beforeunload',()=>{for(const k of dirty){clearTimeout(tm[k]);api.saveSync(k,val(k))}});
 return{mode:'file',put(k,o){upsert(k,o);flush(k);return Promise.resolve()},del(k,id){S[k]=S[k].filter(x=>x.id!==id);flush(k);return Promise.resolve()},shop(o){S.shop=o;flush('shop');return Promise.resolve()}}}
function cloudStore(db,id){const base='data/users/'+id,col=k=>base+'/lists/'+k,fail=e=>{console.warn(e);toast(lang==='ur'?'محفوظ نہیں ہو سکا۔ انٹرنیٹ چیک کریں۔':'Could not save. Check internet.')};
 KINDS.forEach(k=>db.collection(col(k)).onSnapshot(snap=>{S[k]=snap.docs.map(d=>({...d.data(),id:d.id}));ready.add(k);render()},e=>{console.warn(e);ready.add(k);render()}));
 db.doc(base+'/shop').onSnapshot(s=>{if(s.exists)S.shop={...DEF,...s.data()};ready.add('shop');render()},()=>{ready.add('shop');render()});
 return{mode:'cloud',put(k,o){upsert(k,o);return db.doc(col(k)+'/'+o.id).set(o).catch(fail)},del(k,id){S[k]=S[k].filter(x=>x.id!==id);return db.doc(col(k)+'/'+id).delete().catch(fail)},shop(o){S.shop=o;return db.doc(base+'/shop').set(o).catch(fail)}}}

let cart=[],view='sell',dRange='today',pCat='',sCat='';

/* ---------- toast ---------- */
let tT;function toast(m,undo){const el=$('#toast');$('#toast-m').textContent=m;const u=$('#toast-u');u.hidden=!undo;u.textContent=t('undo');u.onclick=()=>{undo();el.hidden=true};el.hidden=false;clearTimeout(tT);tT=setTimeout(()=>el.hidden=true,undo?7000:3000)}

/* ---------- side panel ---------- */
let pn=null,pnBack=null;
function openPanel(o){pn=o;if(!$('#panel').classList.contains('on'))pnBack=document.activeElement;$('#pn-t').textContent=o.title;$('#pn-b').innerHTML=o.body;$('#pn-f').innerHTML=o.foot||'';$('#pn-b').scrollTop=0;
 const sc=$('#scrim');sc.hidden=false;requestAnimationFrame(()=>{sc.classList.add('on');$('#panel').classList.add('on')});o.init?.();setTimeout(()=>($('#pn-b [autofocus]')||$('#pn-x')).focus(),80)}
function closePanel(){$('#panel').classList.remove('on');$('#scrim').classList.remove('on');setTimeout(()=>{if(!$('#panel').classList.contains('on'))$('#scrim').hidden=true},280);pn=null;pnBack?.focus?.()}
$('#pn-x').onclick=closePanel;$('#scrim').onclick=closePanel;
function confirmIn(msg,yes){const f=$('#pn-f'),old=f.innerHTML;f.innerHTML=`<div class="conf"><p>${esc(msg)}</p><div class="row"><button class="btn bad solid" type="button" id="cf-y">${esc(t('yesDel'))}</button><button class="btn" type="button" id="cf-n">${esc(t('no'))}</button></div></div>`;
 $('#cf-n').onclick=()=>{f.innerHTML=old;pn?.foot2?.()};$('#cf-y').onclick=yes;$('#cf-n').focus()}

/* ---------- categories helpers ---------- */
function cats(){return[...new Set([...S.cats.map(c=>(c.name||'').trim()),...S.products.map(p=>(p.cat||'').trim())].filter(Boolean))].sort((a,b)=>a.localeCompare(b))}
function chips(el,cur,cb){const cs=cats();el.hidden=!cs.length;el.innerHTML=['',...cs].map(c=>`<button type="button" data-c="${esc(c)}" aria-pressed="${c===cur}">${c?`<i style="--h:${hue(c)}"></i>${esc(c)}`:esc(t('all'))}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b)cb(b.dataset.c)}}

/* ---------- SELL ---------- */
function lastPrice(pid,mode){let best=null;for(const s of S.sales)for(const it of s.items||[])if(it.pid===pid&&(it.mode==='bulk'?'bulk':'retail')===mode&&(!best||(s.at||0)>best.at))best={at:s.at||0,price:it.price};return best?best.price:null}
function stepsHTML(){const c=cats().length>0,p=S.products.length>0;
 return`<div class="steps"><h1>${esc(t('start'))}</h1>
 <a class="st${c?' done':''}" href="#categories"><span class="n">${c?'✓':'1'}</span><span><b>${esc(t('step1'))}</b><small>${esc(t('step1s'))}</small></span></a>
 <a class="st${p?' done':''}" href="#products"><span class="n">${p?'✓':'2'}</span><span><b>${esc(t('step2'))}</b><small>${esc(t('step2s'))}</small></span></a>
 <div class="st"><span class="n">3</span><span><b>${esc(t('step3'))}</b><small>${esc(t('step3s'))}</small></span></div>
 <div class="row">${c||p?'':`<button class="btn dark" type="button" data-go="starter">${esc(t('starter'))}</button>`}<button class="btn" type="button" data-go="seed">${esc(t('loadSample'))}</button></div>${c||p?'':`<p class="muted">${esc(t('starterS'))}</p>`}</div>`}
/* ---------- SELL: a till. Products on one side; the bill with its number pad always on the other ---------- */
let sellTab='new',ed=null; /* ed = the bill line being typed into: {i, f:'price'|'qty', fresh} */
const lineQ=l=>num(l.qs),lineP=l=>l.ps===''?null:num(l.ps);
function drawSell(){
 const none=!S.products.length;$('#sellSteps').hidden=!none;$('#sellMain').hidden=none;
 if(none){$('#sellSteps').innerHTML=stepsHTML();$('#mobBill').hidden=true;return}
 const nToday=salesIn(rangeOf('today')).length;$('#st-n').textContent=nToday?String(nToday):'';
 $$('.stabs [data-st]').forEach(b=>b.setAttribute('aria-selected',b.dataset.st===sellTab));
 $('#regNew').hidden=sellTab!=='new';$('#regList').hidden=sellTab!=='list';
 if(sellTab==='list'){drawSaleList();$('#mobBill').hidden=true;return}
 if(sCat&&!cats().includes(sCat))sCat='';chips($('#s-chips'),sCat,c=>{sCat=c;drawSell()});
 const q=$('#s-q').value.trim().toLowerCase(),inBill={};cart.forEach(l=>inBill[l.pid]=(inBill[l.pid]||0)+lineQ(l));
 const ps=S.products.filter(p=>(!sCat||p.cat===sCat)&&(!q||[p.name,p.cat].join(' ').toLowerCase().includes(q))).sort((a,b)=>a.name.localeCompare(b.name));
 $('#s-tiles').innerHTML=ps.length?ps.map(p=>`<button class="tile${p.id in inBill?' on':''}" type="button" data-id="${esc(p.id)}">${thumb(p)}<div class="tb"><b>${esc(p.name)}</b><small>${esc(t('cost'))} ${M(p.cost)}</small>${tracked(p)?`<small class="stk ${num(p.stock)<=num(S.shop.low)?'low':''}"><span class="num">${esc(num(p.stock))}</span> ${esc(t('left'))}</small>`:''}</div>${p.id in inBill?`<span class="inb num">${esc(inBill[p.id])}</span>`:''}</button>`).join(''):`<p class="muted">${esc(t('noProducts'))}</p>`;
 drawBill()}
function drawBill(){
 if(ed&&!cart[ed.i])ed=null;
 const el=$('#lines');
 el.innerHTML=cart.length?cart.map((l,i)=>{const p=P(l.pid)||{name:'?'},pr=lineP(l);return`<div class="ln${ed&&ed.i===i?' on':''}" data-i="${i}" role="button" tabindex="0"><span><b>${esc(p.name)}</b><small><span class="num">${esc(l.qs||'0')} × ${pr===null?'…':esc(money(pr))}</span> · ${esc(t(l.mode==='bulk'?'bulk':'retail'))}</small></span><span class="amt num${pr===null?' miss':''}">${pr===null?esc(t('needPrice')):esc(money(lineQ(l)*pr))}</span><button class="x" type="button" data-rm="${i}" aria-label="${esc(t('remove'))}"><svg width="20" height="20"><use href="#i-x"/></svg></button></div>`}).join('')
  :`<div class="emptybill"><ol class="how">${['how1','how2','how3'].map((k,i)=>`<li><span class="n num">${i+1}</span>${esc(t(k))}</li>`).join('')}</ol></div>`;
 drawEditor();
 $('#billFoot').hidden=!cart.length;$('#clearBill').hidden=!cart.length;
 let r=0,c=0;cart.forEach(l=>{const pr=lineP(l);if(pr!==null){r+=lineQ(l)*pr;c+=lineQ(l)*num(P(l.pid)?.cost)}});
 $('#t-rev').textContent=money(r);const e=$('#t-pf');e.textContent=money(r-c);e.classList.toggle('neg',r-c<0);
 $('#mobBill').hidden=view!=='sell'||sellTab!=='new'||!cart.length||innerWidth>820;$('#mobBillBtn').textContent=`${t('bill')}: ${money(r)} (${cart.length})`;
 el.querySelector('.ln.on')?.scrollIntoView({block:'nearest'})}
function drawEditor(){const box=$('#editor');if(!ed){box.hidden=true;box.innerHTML='';return}box.hidden=false;
 const l=cart[ed.i],p=P(l.pid)||{name:'?',cost:0},lp=lastPrice(l.pid,l.mode),pr=lineP(l);
 box.innerHTML=`<div class="seg2">${['retail','bulk'].map(m=>`<button type="button" data-m="${m}" aria-pressed="${l.mode===m}">${esc(t(m))}</button>`).join('')}</div>
 <div class="edf"><div class="qbox${ed.f==='qty'?' on':''}"><span>${esc(t('howMany'))}</span><div class="qs"><button type="button" data-q="-1" aria-label="${esc(t('oneLess'))}">−</button><button type="button" class="v num" data-f="qty">${esc(l.qs||'0')}</button><button type="button" data-q="1" aria-label="${esc(t('oneMore'))}">+</button></div></div>
 <button type="button" class="pbox${ed.f==='price'?' on':''}" data-f="price"><span>${esc(t('priceEach'))} <small class="num">(${esc(t('cost'))} ${esc(money(p.cost))})</small></span><b class="num${pr===null?' ph0':''}">${pr===null?esc(t('typePrice')):esc(money(l.ps))}</b></button></div>
 ${lp!==null&&num(l.ps)!==lp?`<button class="lastp" type="button" data-lp="${esc(lp)}">${esc(t('lastTime'))} (${esc(t(l.mode==='bulk'?'bulk':'retail'))}): ${esc(money(lp))}</button>`:''}
 <div class="pad">${['1','2','3','4','5','6','7','8','9','.','0','⌫'].map(k=>`<button type="button" data-k="${k}">${k}</button>`).join('')}</div>`}
function addToBill(pid){if(!P(pid))return;sellTab='new';const i=cart.findIndex(l=>l.pid===pid);
 if(i>=0){cart[i].qs=String(lineQ(cart[i])+1);ed={i,f:cart[i].ps===''?'price':'qty',fresh:true}}
 else{cart.push({pid,qs:'1',ps:'',mode:'retail'});ed={i:cart.length-1,f:'price',fresh:true}}
 render();if(innerWidth<=820)setTimeout(()=>$('#editor').scrollIntoView({behavior:'smooth',block:'center'}),60)}
function padKey(k){const l=ed&&cart[ed.i];if(!l)return;const f=ed.f==='qty'?'qs':'ps';let v=ed.fresh?'':String(l[f]);ed.fresh=false;
 if(k==='⌫')v=v.slice(0,-1);else if(k==='.'){if(!v.includes('.'))v=(v||'0')+'.'}else if(v.replace('.','').length<9)v=(v==='0'?'':v)+k;
 l[f]=v;render()}
$('#s-tiles').addEventListener('click',e=>{const b=e.target.closest('.tile');if(b)addToBill(b.dataset.id)});
$('#s-q').addEventListener('input',drawSell);
$('#sellMain').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b){sellTab=b.dataset.st;render();return}const s=e.target.closest('#regList [data-sale]');if(s)openBill(s.dataset.sale)});
$('#billBox').addEventListener('click',e=>{
 const rm=e.target.closest('[data-rm]');if(rm){const i=+rm.dataset.rm,old=cart[i];cart.splice(i,1);if(ed)ed=ed.i===i?null:{...ed,i:ed.i>i?ed.i-1:ed.i};render();toast(t('deleted'),()=>{cart.splice(i,0,old);render()});return}
 const ln=e.target.closest('.ln');if(ln){const i=+ln.dataset.i;ed=ed&&ed.i===i?null:{i,f:cart[i].ps===''?'price':'qty',fresh:true};render();return}
 const l=ed&&cart[ed.i];if(!l)return;
 const m=e.target.closest('[data-m]');if(m){l.mode=m.dataset.m;render();return}
 const q=e.target.closest('[data-q]');if(q){l.qs=String(Math.max(1,lineQ(l)+Number(q.dataset.q)));ed={...ed,f:'qty',fresh:true};render();return}
 const f=e.target.closest('[data-f]');if(f){ed={...ed,f:f.dataset.f,fresh:true};render();return}
 const lp=e.target.closest('[data-lp]');if(lp){l.ps=lp.dataset.lp;ed={...ed,f:'price',fresh:true};render();return}
 const k=e.target.closest('[data-k]');if(k)padKey(k.dataset.k)});
$('#lines').addEventListener('keydown',e=>{const ln=e.target.closest('.ln');if(ln&&e.key==='Enter')ln.click()});
$('#clearBill').onclick=()=>{const old=cart;cart=[];ed=null;render();toast(t('deleted'),()=>{cart=old;render()})};
$('#mobBillBtn').onclick=()=>$('#billBox').scrollIntoView({behavior:'smooth'});
addEventListener('resize',()=>{if(view==='sell')drawBill()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&pn){closePanel();return}
 if(pn||view!=='sell'||sellTab!=='new'||!ed||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,textarea,select'))return;
 if(/^[0-9.]$/.test(e.key)){e.preventDefault();padKey(e.key)}else if(e.key==='Backspace'){e.preventDefault();padKey('⌫')}else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();$('#doneSale').click()}});
$('#doneSale').onclick=()=>{if(!cart.length)return;
 const bad=cart.findIndex(l=>!(lineQ(l)>0)||l.ps===''||!(num(l.ps)>=0));
 if(bad>=0){const l=cart[bad],np=l.ps==='';ed={i:bad,f:np?'price':'qty',fresh:true};render();toast(t(np?'needPrice':'howMany'));return}
 const items=cart.map(l=>{const p=P(l.pid)||{};return{pid:l.pid,name:p.name||'?',cat:p.cat||'',unit:p.unit||'',qty:lineQ(l),price:num(l.ps),cost:num(p.cost),mode:l.mode}});
 const total=items.reduce((a,x)=>a+x.qty*x.price,0),cost=items.reduce((a,x)=>a+x.qty*x.cost,0);
 const sale={id:uid(),at:Date.now(),date:ymd(),cust:$('#s-cust').value.trim(),pay:'Cash',items,total,profit:total-cost};
 store.put('sales',sale);adjustStock(items,-1);cart=[];ed=null;$('#s-cust').value='';$('#custBox').open=false;render();openBill(sale.id,true)};
const dayName=d=>{const t0=ymd(),y=ymd(addD(new Date(),-1));return d===t0?t('today'):d===y?t('yesterday'):`${t('days')[new Date(d+'T00:00').getDay()]} · ${fday(d)}`};
function drawSaleList(){const rg=rangeOf(dRange),list=salesIn(rg);let tot=0,pf=0;list.forEach(s=>{tot+=num(s.total);pf+=num(s.profit)});
 const days={};list.forEach(s=>(days[s.date]=days[s.date]||[]).push(s));
 $('#regList').innerHTML=`${rangeBar()}<div class="kpis"><div class="kpi"><span>${esc(t('nBills'))}</span><b class="num">${esc(list.length)}</b></div><div class="kpi"><span>${esc(t('sales'))}</span><b class="num">${esc(money(tot))}</b></div><div class="kpi main${pf<0?' neg':''}"><span>${esc(t(pf<0?'loss':'profit'))}</span><b class="num">${esc(money(Math.abs(pf)))}</b></div></div>
 ${list.length?Object.entries(days).map(([d,ss])=>{let dt=0,dp=0;ss.forEach(s=>{dt+=num(s.total);dp+=num(s.profit)});return`<section class="day"><div class="dayh"><b>${esc(dayName(d))}</b><span><span class="num">${esc(money(dt))}</span> · <span class="${dp<0?'neg':'p'}">${esc(t(dp<0?'loss':'profit'))} <span class="num">${esc(money(Math.abs(dp)))}</span></span></span></div><div class="blist">${saleRows(ss,false)}</div></section>`}).join(''):`<div class="emptyl"><p class="muted">${esc(t('noBills'))}</p><button class="btn dark" type="button" data-st="new"><svg><use href="#i-cart"/></svg>${esc(t('newSaleTab'))}</button></div>`}`}

function adjustStock(items,sign){const by={};items.forEach(x=>by[x.pid]=(by[x.pid]||0)+x.qty);for(const id in by){const p=P(id);if(p&&tracked(p))store.put('products',{...p,stock:Math.round((num(p.stock)+sign*by[id])*1000)/1000})}}

/* ---------- BILL ---------- */
const bRows=s=>(s.items||[]).map(i=>`<tr><td>${esc(i.name)}</td><td class="n">${esc(i.qty)}</td><td class="n">${esc(money(i.price))}</td><td class="n">${esc(money(i.qty*i.price))}</td></tr>`).join('');
const billHTML=s=>{const sh=S.shop;return`<div class="bill"><div class="bh"><b>${esc(sh.name)}</b>${sh.addr?`<div>${esc(sh.addr)}</div>`:''}${sh.phone?`<div>${esc(sh.phone)}</div>`:''}</div><div class="meta"><span>Bill ${esc(billNo(s))}</span><span>${esc(fdate(s.date))} ${esc(ftime(s.at))}</span><span>${esc(s.cust||'Customer')}</span></div><table><tr><th>Item</th><th class="n">Qty</th><th class="n">Price</th><th class="n">Amount</th></tr>${bRows(s)}</table><div class="bt"><span>Total</span><span>${esc(money(s.total))}</span></div><div class="thx">Thank you · شکریہ</div></div>`};
const billText=s=>{const sh=S.shop,a=[sh.name,sh.addr,sh.phone].filter(Boolean);a.push('','Bill '+billNo(s)+'  '+fdate(s.date),'Customer: '+(s.cust||'-'),'');(s.items||[]).forEach(i=>a.push(`${i.name}\n  ${i.qty} x ${money(i.price)} = ${money(i.qty*i.price)}`));a.push('','TOTAL: '+money(s.total),'','Thank you / شکریہ');return a.join('\n')};
const billFile=s=>`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Bill ${esc(billNo(s))}</title><style>body{font:14px/1.5 Arial,sans-serif;color:#111;margin:0;padding:12px}.w{max-width:300px;margin:auto}h1{font-size:22px;text-align:center;margin:0}.c{text-align:center;color:#444;margin:2px 0}.m{border-top:1px dashed #999;border-bottom:1px dashed #999;padding:6px 0;margin:8px 0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;font-size:12px}table{width:100%;border-collapse:collapse}th,td{padding:3px 2px;text-align:left}th{font-size:12px;border-bottom:1px solid #ccc}.n{text-align:right}.t{display:flex;justify-content:space-between;font-size:20px;font-weight:bold;border-top:1px dashed #999;margin-top:6px;padding-top:6px}</style></head><body><div class="w"><h1>${esc(S.shop.name)}</h1>${S.shop.addr?`<p class="c">${esc(S.shop.addr)}</p>`:''}${S.shop.phone?`<p class="c">${esc(S.shop.phone)}</p>`:''}<div class="m"><span>Bill ${esc(billNo(s))}</span><span>${esc(fdate(s.date))} ${esc(ftime(s.at))}</span><span>${esc(s.cust||'Customer')}</span></div><table><tr><th>Item</th><th class="n">Qty</th><th class="n">Price</th><th class="n">Amount</th></tr>${bRows(s)}</table><div class="t"><span>Total</span><span>${esc(money(s.total))}</span></div><p class="c">Thank you / شکریہ</p></div><script>window.onload=function(){window.print()}<\/script></body></html>`;
async function save(name,data){if(!API){toast(t('notAvail'));return}try{if(await API.saveFile(name,data))toast(t('saved'))}catch(e){console.error(e)}}
function openBill(id,fresh){const s=S.sales.find(x=>x.id===id);if(!s)return;
 openPanel({kind:'bill',title:fresh?t('saleDone'):t('billNo')+' '+billNo(s),
  body:`${billHTML(s)}<div class="okbox"><span>${esc(t('yourProfit'))}</span><b class="num ${s.profit<0?'neg':''}">${esc(money(s.profit))}</b></div>
  <div class="bigacts"><button class="btn dark" type="button" id="b-print"><svg><use href="#i-print"/></svg>${esc(t('print'))}</button><button class="btn" type="button" id="b-copy"><svg><use href="#i-chat"/></svg>${esc(t('whatsapp'))}</button></div>${API?'':`<p class="muted">${esc(t('printNote'))}</p>`}`,
  foot:`${fresh?`<button class="btn go big" type="button" id="b-next"><svg><use href="#i-cart"/></svg>${esc(t('newSale'))}</button>`:''}<div class="row"><button class="btn bad" type="button" id="b-del">${esc(t('del'))}</button><button class="btn" type="button" id="b-close">${esc(t('cancel'))}</button></div>`,
  init(){$('#b-print').onclick=()=>{if(API)API.print(billFile(s));else save(`bill-${billNo(s)}.html`,billFile(s))};$('#b-copy').onclick=async()=>{try{if(API)await API.copy(billText(s));else await navigator.clipboard.writeText(billText(s));toast(t('copied'))}catch{toast(t('copyFail'))}};this.foot2()},
  foot2(){const n=$('#b-next');if(n)n.onclick=()=>{closePanel();sellTab='new';go('sell')};$('#b-close').onclick=closePanel;
   $('#b-del').onclick=()=>confirmIn(t('sureBill'),()=>{store.del('sales',s.id);adjustStock(s.items||[],1);closePanel();render();toast(t('deleted'),()=>{store.put('sales',s);adjustStock(s.items||[],-1);render()})})}})}

/* ---------- PROFIT ---------- */
const RANGES=['today','yday','tw','lw','tm','lm','l3','ty','ly','custom'];
const RLAB={today:'today',yday:'yesterday',tw:'thisWeek',lw:'lastWeek',tm:'month',lm:'lastMonth',l3:'last3m',ty:'thisYear',ly:'lastYear',custom:'pickDates'};
let dFrom='',dTo='';
/* week starts Monday; every range ends today at the latest */
function rangeOf(r){const d=new Date();d.setHours(0,0,0,0);const Y=d.getFullYear(),Mo=d.getMonth(),wk=addD(d,-((d.getDay()+6)%7));
 switch(r){
  case'today':return[ymd(d),ymd(d)];
  case'yday':{const y=addD(d,-1);return[ymd(y),ymd(y)]}
  case'7':return[ymd(addD(d,-6)),ymd(d)];
  case'tw':return[ymd(wk),ymd(d)];
  case'lw':return[ymd(addD(wk,-7)),ymd(addD(wk,-1))];
  case'tm':case'month':return[ymd(new Date(Y,Mo,1)),ymd(d)];
  case'lm':return[ymd(new Date(Y,Mo-1,1)),ymd(new Date(Y,Mo,0))];
  case'l3':{const s=new Date(Y,Mo-3,d.getDate());if(s.getMonth()!==((Mo+9)%12))s.setDate(0);return[ymd(addD(s,1)),ymd(d)]}
  case'ty':return[ymd(new Date(Y,0,1)),ymd(d)];
  case'ly':return[ymd(new Date(Y-1,0,1)),ymd(new Date(Y-1,11,31))];
  case'custom':{let f=dFrom||ymd(d),e=dTo||f;if(e<f)[f,e]=[e,f];return[f,e]}}
 return[ymd(d),ymd(d)]}
const fday=s=>new Date(s+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
function rangeBar(){const[f,e]=rangeOf(dRange);
 return`<div class="rbar"><div class="seg">${RANGES.map(r=>`<button type="button" data-r="${r}" aria-pressed="${dRange===r}">${esc(t(RLAB[r]))}</button>`).join('')}</div>${dRange==='custom'?`<div class="dpick"><label>${esc(t('dFrom'))}<input type="date" data-d="f" value="${esc(f)}" max="${esc(ymd())}"></label><label>${esc(t('dTo'))}<input type="date" data-d="t" value="${esc(e)}" max="${esc(ymd())}"></label></div>`:''}<span class="muted rd num">${esc(f===e?fday(f):fday(f)+' – '+fday(e))}</span></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('.rbar [data-r]');if(!b)return;dRange=b.dataset.r;if(dRange==='custom'&&!dFrom){dFrom=dTo=ymd()}render()});
document.addEventListener('change',e=>{const i=e.target.closest('.rbar input[data-d]');if(!i||!i.value)return;if(i.dataset.d==='f')dFrom=i.value;else dTo=i.value;render()});
const salesIn=rg=>S.sales.filter(s=>inR(s.date,rg)).sort((a,b)=>(b.at||0)-(a.at||0));
function saleRows(list,withDate){return list.length?list.slice(0,200).map(s=>`<button class="bl" type="button" data-sale="${esc(s.id)}"><span><b>${esc(s.cust||t('walkin'))}</b><small><span class="num">${esc((withDate?fday(s.date)+' · ':'')+ftime(s.at))}</span> · ${esc((s.items||[]).map(i=>i.name).join('، '))}</small></span><span class="r"><b>${M(s.total)}</b><span class="pf ${s.profit<0?'neg':''}">${M(s.profit)}</span></span></button>`).join(''):`<p class="muted">${esc(t('noBills'))}</p>`}
function openPicker(){sellTab='new';ed=null;go('sell');setTimeout(()=>$('#s-q')?.focus(),80)}
const inR=(x,[f,to])=>x>=f&&x<=to;
function drawProfit(){
 $('#d-range').innerHTML=rangeBar();
 const rg=rangeOf(dRange);let rev=0,cost=0;const prod={};const list=salesIn(rg);
 list.forEach(s=>(s.items||[]).forEach(i=>{rev+=i.qty*i.price;cost+=i.qty*i.cost;const p=prod[i.pid]||(prod[i.pid]={name:i.name,pf:0,u:0});p.pf+=i.qty*(i.price-i.cost);p.u+=i.qty}));
 const pf=rev-cost;$('#k-rev').textContent=money(rev);$('#k-cost').textContent=money(cost);$('#k-pf').textContent=money(Math.abs(pf));
 $('#k-pfbox').classList.toggle('neg',pf<0);$('#k-pflab').textContent=pf<0?t('loss'):t('profit');
 const today=new Date();today.setHours(0,0,0,0);const days=[];for(let i=6;i>=0;i--){const d=addD(today,-i),k=ymd(d);let v=0;S.sales.forEach(s=>{if(s.date===k)v+=num(s.profit)});days.push({l:i===0?t('today'):t('days')[d.getDay()],v})}
 const mx=Math.max(1,...days.map(d=>Math.abs(d.v)));
 $('#d-days').innerHTML=days.map(d=>`<div class="bar"><div class="t"><span>${esc(d.l)}</span><b>${M(d.v)}</b></div><div class="tr"><div class="fl" style="width:${Math.max(d.v?2:0,Math.abs(d.v)/mx*100)}%;${d.v<0?'background:var(--bad)':''}"></div></div></div>`).join('');
 const top=Object.values(prod).sort((a,b)=>b.pf-a.pf).slice(0,5),tm=Math.max(1,...top.map(x=>Math.abs(x.pf)));
 $('#d-top').innerHTML=top.length?top.map(x=>`<div class="bar"><div class="t"><span>${esc(x.name)} <small class="muted">(<span class="num">${esc(x.u)}</span> ${esc(t('sold'))})</small></span><b>${M(x.pf)}</b></div><div class="tr"><div class="fl" style="width:${Math.max(2,Math.abs(x.pf)/tm*100)}%;background:var(--ink)"></div></div></div>`).join(''):`<p class="muted">${esc(t('noBills'))}</p>`;
 $('#d-bills').innerHTML=saleRows(list,rg[0]!==rg[1])}
$('#d-bills').onclick=e=>{const b=e.target.closest('[data-sale]');if(b)openBill(b.dataset.sale)};

/* ---------- PRODUCTS ---------- */
function drawProducts(){if(pCat&&!cats().includes(pCat))pCat='';chips($('#p-chips'),pCat,c=>{pCat=c;drawProducts()});
 const q=$('#p-q').value.trim().toLowerCase();
 const ps=S.products.filter(p=>(!pCat||p.cat===pCat)&&(!q||[p.name,p.cat,p.desc].join(' ').toLowerCase().includes(q))).sort((a,b)=>a.name.localeCompare(b.name));
 $('#p-tiles').innerHTML=`<button class="tile add" type="button" data-go="addProduct"><svg><use href="#i-plus"/></svg>${esc(t('addProduct'))}</button>`+ps.map(p=>`<button class="tile" type="button" data-id="${esc(p.id)}">${thumb(p)}<div class="tb"><b>${esc(p.name)}</b><small>${esc(t('cost'))} ${M(p.cost)}</small>${tracked(p)?`<small class="${num(p.stock)<=num(S.shop.low)?'low':''}"><span class="num">${esc(num(p.stock))}</span> ${esc(t('left'))}</small>`:`<small>${esc(p.cat||'')}</small>`}</div></button>`).join('')}
$('#p-tiles').addEventListener('click',e=>{const b=e.target.closest('.tile[data-id]');if(b)openProd(b.dataset.id)});
$('#p-q').addEventListener('input',drawProducts);
let draftImg=null,draftCat='';
function catPick(){const cs=cats();if(draftCat&&!cs.includes(draftCat))cs.push(draftCat);$('#catpick').innerHTML=cs.map(c=>`<button type="button" data-c="${esc(c)}" aria-pressed="${c===draftCat}"><i style="--h:${hue(c)}"></i>${esc(c)}</button>`).join('')+`<button type="button" class="new" data-new="1"><svg width="18" height="18"><use href="#i-plus"/></svg>${esc(t('newCatQ'))}</button>`}
function openProd(id,preset,draft){const p=id?P(id):null;draftImg=draft?draft.img:(p?.img||null);draftCat=draft?.cat??p?.cat??(preset||pCat||'');const v=draft?.f||{name:p?.name||'',cost:p?.cost??'',stock:p?.stock??'',unit:p?.unit||'',desc:p?.desc||''};
 openPanel({kind:'prod',id:p?.id||null,title:t(p?'editProd':'newProd'),
  body:`<div class="photo" id="pd-photo" role="button" tabindex="0"><svg><use href="#i-cam"/></svg><span>${esc(t('takePhoto'))}</span></div>
  <label>${esc(t('name'))}<input id="pd-name" autocomplete="off" value="${esc(v.name)}"${p?'':' autofocus'}></label>
  <div style="display:grid;gap:6px"><span style="font-weight:600;font-size:17px">${esc(t('category'))}</span><div class="catpick" id="catpick"></div><div class="row" id="newcat" hidden><input id="pd-newcat" placeholder="${esc(t('catName'))}" autocomplete="off" style="flex:1"><button class="btn dark" type="button" id="pd-addcat">${esc(t('save'))}</button></div></div>
  <label>${esc(t('costPrice'))}<input id="pd-cost" type="number" min="0" step="any" inputmode="decimal" value="${esc(v.cost)}" style="font-size:26px;font-weight:700"></label>
  <details${v.stock!==''&&v.stock!==null||v.unit||v.desc?' open':''}><summary>${esc(t('more'))}</summary><div>
   <div class="f2"><label>${esc(t('stock'))}<input id="pd-stock" type="number" step="any" inputmode="decimal" value="${esc(v.stock??'')}"></label><label>${esc(t('unit'))}<input id="pd-unit" autocomplete="off" value="${esc(v.unit)}"></label></div>
   <label>${esc(t('note'))}<textarea id="pd-desc">${esc(v.desc)}</textarea></label></div></details>`,
  foot:`<button class="btn go big" type="button" id="pd-save"><svg><use href="#i-check"/></svg>${esc(t('save'))}</button><div class="row">${p?`<button class="btn bad" type="button" id="pd-del">${esc(t('del'))}</button>`:'<span></span>'}<button class="btn" type="button" id="pd-back">${esc(t('cancel'))}</button></div>`,
  init(){showImg();catPick();const pick=()=>$('#fileIn').click();$('#pd-photo').onclick=pick;$('#pd-photo').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}};
   $('#catpick').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.new){$('#newcat').hidden=false;$('#pd-newcat').focus();return}draftCat=b.dataset.c;catPick()};
   const addc=()=>{const n=$('#pd-newcat').value.trim();if(!n)return;const ex=cats().find(c=>c.toLowerCase()===n.toLowerCase());if(!ex)store.put('cats',{id:uid(),at:Date.now(),name:n,desc:''});draftCat=ex||n;$('#newcat').hidden=true;$('#pd-newcat').value='';catPick()};
   $('#pd-addcat').onclick=addc;$('#pd-newcat').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addc()}};
   $('#pd-save').onclick=()=>saveProd(p);this.foot2()},
  foot2(){$('#pd-back').onclick=closePanel;const d=$('#pd-del');if(d)d.onclick=()=>confirmIn(t('sureProd'),()=>{store.del('products',p.id);cart=cart.filter(l=>l.pid!==p.id);closePanel();render();toast(t('deleted'),()=>{store.put('products',p);render()})})}})}
function showImg(){const el=$('#pd-photo');if(!el)return;el.classList.toggle('has',okImg(draftImg));el.style.backgroundImage=okImg(draftImg)?`url("${draftImg}")`:''}
function shrink(file){return new Promise((res,rej)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const m=420,s=Math.min(1,m/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*s));c.height=Math.max(1,Math.round(img.naturalHeight*s));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8))};img.onerror=()=>{URL.revokeObjectURL(u);rej()};img.src=u})}
$('#fileIn').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{draftImg=await shrink(f);showImg()}catch{toast('JPG / PNG')}});
function saveProd(old){const name=$('#pd-name').value.trim();if(!name){$('#pd-name').focus();toast(t('needName'));return}
 if($('#pd-cost').value===''){$('#pd-cost').focus();toast(t('needCost'));return}
 const st=$('#pd-stock').value;
 store.put('products',{...(old||{}),id:old?.id||uid(),at:old?.at||Date.now(),name,cat:draftCat,cost:num($('#pd-cost').value),stock:st===''?null:num(st),unit:$('#pd-unit').value.trim(),desc:$('#pd-desc').value.trim(),img:okImg(draftImg)?draftImg:null});
 closePanel();render();toast(old?t('saved'):t('added'))}

/* ---------- CATEGORIES ---------- */
function drawCats(){const cs=cats();
 $('#c-tiles').innerHTML=`<button class="ct add" type="button" data-go="addCat"><svg class="i"><use href="#i-plus"/></svg>${esc(t('addCat'))}</button>`+cs.map(n=>{const k=S.products.filter(p=>p.cat===n).length;return`<button class="ct" type="button" data-cat="${esc(n)}"><span class="ic" style="--h:${hue(n)}">${esc(ini(n))}</span><span><b>${esc(n)}</b><small><span class="num">${k}</span> ${esc(t('items'))}</small></span></button>`}).join('')}
$('#c-tiles').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b)openCat(b.dataset.cat)});
function openCat(name){const rec=name?S.cats.find(c=>c.name===name):null,ps=name?S.products.filter(p=>p.cat===name):[];
 openPanel({kind:'cat',title:t(name?'editCat':'newCat'),
  body:`<label>${esc(t('catName'))}<input id="c-name" autocomplete="off" value="${esc(name||'')}" autofocus></label>
  <label>${esc(t('note'))}<textarea id="c-desc">${esc(rec?.desc||'')}</textarea></label>
  ${name?`<button class="btn" type="button" id="c-see"><svg><use href="#i-box"/></svg>${esc(t('seeItems'))} (<span class="num">${ps.length}</span>)</button><button class="btn" type="button" id="c-addp"><svg><use href="#i-plus"/></svg>${esc(t('addProduct'))}</button>`:''}`,
  foot:`<button class="btn go big" type="button" id="c-save"><svg><use href="#i-check"/></svg>${esc(t('save'))}</button><div class="row">${name?`<button class="btn bad" type="button" id="c-del">${esc(t('del'))}</button>`:'<span></span>'}<button class="btn" type="button" id="c-back">${esc(t('cancel'))}</button></div>`,
  init(){$('#c-save').onclick=()=>saveCat(name,rec);$('#c-name').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();saveCat(name,rec)}};if(name){$('#c-see').onclick=()=>{pCat=name;closePanel();go('products')};$('#c-addp').onclick=()=>openProd(null,name)}this.foot2()},
  foot2(){$('#c-back').onclick=closePanel;const d=$('#c-del');if(d)d.onclick=()=>confirmIn(t('sureCat'),()=>{const recs=S.cats.filter(c=>c.name===name);recs.forEach(c=>store.del('cats',c.id));ps.forEach(p=>store.put('products',{...p,cat:''}));closePanel();render();toast(t('deleted'),()=>{recs.forEach(c=>store.put('cats',c));ps.forEach(p=>store.put('products',{...(P(p.id)||p),cat:name}));render()})})}})}
function saveCat(old,rec){const n=$('#c-name').value.trim(),desc=$('#c-desc').value.trim();if(!n){$('#c-name').focus();toast(t('needName'));return}
 const clash=cats().find(c=>c.toLowerCase()===n.toLowerCase()&&c!==old);if(clash&&!old){toast(clash+' ✓');closePanel();return}
 store.put('cats',{...(rec||{id:uid(),at:Date.now()}),name:n,desc});
 if(old&&n!==old){S.products.filter(p=>p.cat===old).forEach(p=>store.put('products',{...p,cat:n}));if(pCat===old)pCat=n;if(sCat===old)sCat=n}
 closePanel();render();toast(old?t('saved'):t('added'))}

/* ---------- SETTINGS ---------- */
const hasSample=()=>KINDS.some(k=>S[k].some(x=>x.sample));
function openSettings(){const sh=S.shop;
 openPanel({kind:'set',title:t('settings'),
  body:`<div style="display:grid;gap:6px"><span style="font-weight:600">${esc(t('language'))}</span><div class="langs"><button type="button" data-l="ur" lang="ur" aria-pressed="${lang==='ur'}">اردو</button><button type="button" data-l="en" lang="en" aria-pressed="${lang==='en'}">English</button></div></div>
  <label>${esc(t('shopName'))}<input id="sh-name" autocomplete="off" value="${esc(sh.name)}"></label>
  <label>${esc(t('address'))}<input id="sh-addr" autocomplete="off" value="${esc(sh.addr||'')}"></label>
  <div class="f2"><label>${esc(t('phone'))}<input id="sh-phone" autocomplete="off" value="${esc(sh.phone||'')}"></label><label>${esc(t('currency'))}<input id="sh-cur" maxlength="6" autocomplete="off" value="${esc(sh.cur||'Rs')}"></label></div>
  <div class="sect"><p class="muted">${esc(store?.mode==='cloud'?t('dataCloud'):store?.mode==='file'?t('dataFile'):t('dataLocal'))}</p>
   ${API?`<div class="row"><button class="btn" type="button" id="rs">${esc(t('restore'))}</button><button class="btn" type="button" id="obk">${esc(t('openBk'))}</button></div>`:''}
   <div class="row"><button class="btn" type="button" id="bk"><svg><use href="#i-dl"/></svg>${esc(t('backup'))}</button><button class="btn" type="button" id="seedB">${esc(t('loadSample'))}</button>${hasSample()?`<button class="btn" type="button" id="clrS">${esc(t('clearSample'))}</button>`:''}</div>
   <button class="btn bad" type="button" id="wipe" style="justify-self:start">${esc(t('wipe'))}</button></div>`,
  foot:`<button class="btn go big" type="button" id="sh-save"><svg><use href="#i-check"/></svg>${esc(t('save'))}</button>`,
  init(){$$('.langs button').forEach(b=>b.onclick=()=>{setLang(b.dataset.l);openSettings()});
   $('#sh-save').onclick=()=>{store.shop({...S.shop,name:$('#sh-name').value.trim()||'My Shop',addr:$('#sh-addr').value.trim(),phone:$('#sh-phone').value.trim(),cur:$('#sh-cur').value.trim()||'Rs'});closePanel();render();toast(t('saved'))};
   $('#bk').onclick=()=>save(`shop-backup-${ymd()}.json`,JSON.stringify({app:'shop-profit-manager',v:3,shop:S.shop,products:S.products,sales:S.sales,cats:S.cats}));
   $('#seedB').onclick=()=>{closePanel();seed()};const c=$('#clrS');if(c)c.onclick=()=>{closePanel();clearSample()};
   $('#wipe').onclick=()=>confirmIn(t('sureWipe'),async()=>{closePanel();for(const k of KINDS)for(const o of [...S[k]])await store.del(k,o.id);cart=[];render();toast(t('deleted'))});
   const rs=$('#rs');if(rs)rs.onclick=restoreBackup;const ob=$('#obk');if(ob)ob.onclick=()=>API.openBackups()}})}
async function restoreBackup(){const txt=await API.openFile();if(!txt)return;let d;try{d=JSON.parse(txt);if(d.app!=='shop-profit-manager')throw 0}catch{toast(t('badFile'));return}
 confirmIn(t('sureRestore'),async()=>{for(const k of KINDS)for(const o of (Array.isArray(d[k])?d[k]:[]))if(o&&typeof o.id==='string')await store.put(k,o);if(d.shop)store.shop({...DEF,...d.shop});closePanel();render();toast(t('restored'))});
 const y=$('#cf-y');if(y)y.textContent=t('restore')}

/* ---------- sample ---------- */
async function seed(){if(S.products.some(p=>p.sample)){go('sell');return}
 const T2=[['Rat killer cake 100 g','Rats and mice','pack',120],['Rat glue trap','Rats and mice','pcs',85],['Lizard repellent spray','Lizards','bottle',310],['Lizard glue pad','Lizards','pcs',60],['Cockroach gel','Cockroaches','pcs',180],['Cockroach chalk','Cockroaches','pcs',25],['Mosquito coil box','Mosquitoes','box',70],['Termite liquid 1 L','Termites','bottle',950]];
 const now=Date.now(),cs=[...new Set(T2.map(x=>x[1]))].filter(n=>!cats().includes(n)).map((n,i)=>({id:'smp-c'+i,sample:true,at:now+i,name:n,desc:''}));
 const prods=T2.map((x,i)=>({id:'smp-p'+i,sample:true,at:now-i,name:x[0],cat:x[1],unit:x[2],cost:x[3],stock:null,desc:'',img:null}));
 const sales=[];let r=7;const rnd=()=>(r=(r*9301+49297)%233280)/233280,rp=v=>v<50?Math.round(v):Math.round(v/5)*5,d0=new Date();
 for(let d=10;d>=0;d--)for(let k=0;k<3;k++){const p=prods[Math.floor(rnd()*prods.length)],bulk=rnd()<.25,qty=bulk?10+Math.floor(rnd()*10):1+Math.floor(rnd()*3),price=rp(p.cost*(bulk?1.15:1.4));sales.push({id:`smp-s${d}-${k}`,sample:true,at:now-d*864e5+k,date:ymd(addD(d0,-d)),cust:'',pay:'Cash',items:[{pid:p.id,name:p.name,cat:p.cat,unit:p.unit,qty,price,cost:p.cost,mode:bulk?'bulk':'retail'}],total:qty*price,profit:qty*(price-p.cost)})}
 for(const [k,o] of [...cs.map(o=>['cats',o]),...prods.map(o=>['products',o]),...sales.map(o=>['sales',o])])await store.put(k,o);render();go('sell')}
async function starter(){if(S.products.length)return;
 const C={'Rats and mice':'Poison cakes, bait granules, glue boards and traps','Lizards':'Repellent sprays, glue pads and balls','Cockroaches':'Gels, chalk, bait stations and sprays','Mosquitoes':'Coils, liquid refills and sprays','Termites':'Termite control liquids','Ants':'Ant powders, chalk and baits','Bed bugs':'Bed bug sprays and powders','Flies':'Fly baits and glue strips','Sprayers and tools':'Hand and pressure sprayers'};
 const L=[['Rat killer cake 100 g','Rats and mice','pack',120],['Rodent bait granules 500 g','Rats and mice','pack',260],['Rat glue board (large)','Rats and mice','pcs',85],['Rat glue board (small)','Rats and mice','pcs',50],['Snap mouse trap','Rats and mice','pcs',150],['Cage rat trap','Rats and mice','pcs',450],['Lizard repellent spray 250 ml','Lizards','bottle',310],['Lizard glue pad','Lizards','pcs',60],['Lizard repellent balls','Lizards','pack',80],['Cockroach killer gel 20 g','Cockroaches','pcs',180],['Cockroach chalk','Cockroaches','pcs',25],['Cockroach bait station (6 pcs)','Cockroaches','box',220],['Cockroach spray 400 ml','Cockroaches','bottle',380],['Mosquito coil (10 pcs)','Mosquitoes','box',70],['Mosquito liquid refill','Mosquitoes','bottle',150],['Mosquito spray 400 ml','Mosquitoes','bottle',360],['Termite control liquid 1 L','Termites','bottle',950],['Termite control liquid 250 ml','Termites','bottle',300],['Ant killer powder 100 g','Ants','pack',90],['Ant chalk','Ants','pcs',25],['Ant bait gel','Ants','pcs',160],['Bed bug spray 400 ml','Bed bugs','bottle',420],['Bed bug powder 100 g','Bed bugs','pack',150],['Fly bait granules 250 g','Flies','pack',210],['Fly glue strip','Flies','pcs',40],['Hand pump sprayer 1 L','Sprayers and tools','pcs',350],['Pressure sprayer 5 L','Sprayers and tools','pcs',1800]];
 const now=Date.now();Object.entries(C).forEach(([n,d],i)=>{if(!cats().includes(n))store.put('cats',{id:uid(),at:now+i,name:n,desc:d})});
 L.forEach(([n,c,u,cost],i)=>store.put('products',{id:uid(),at:now+100+i,name:n,cat:c,unit:u,cost,stock:null,desc:'',img:null}));render();toast(t('added'))}
async function clearSample(){for(const k of KINDS)for(const o of S[k].filter(x=>x.sample))await store.del(k,o.id);cart=cart.filter(l=>P(l.pid));render()}
$('#clearSampleTop').onclick=clearSample;

/* ---------- language ---------- */
function setLang(l){lang=l;try{localStorage.setItem('shopmgr.lang',l)}catch{}applyLang()}
function applyLang(){const h=document.documentElement;h.lang=lang;h.dir=lang==='ur'?'rtl':'ltr';
 $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$$('[data-tp]').forEach(e=>e.placeholder=t(e.dataset.tp));$('#langBtn').textContent=t('otherLang');$('#langBtn').lang=lang==='ur'?'en':'ur';const l2=$('#langTxt2');if(l2){l2.textContent=t('otherLang');l2.lang=lang==='ur'?'en':'ur'}render()}
$('#langBtn').onclick=()=>setLang(lang==='ur'?'en':'ur');$('#langBtn2').onclick=()=>setLang(lang==='ur'?'en':'ur');

/* ---------- routing ---------- */
const VIEWS=['sell','profit','products','categories'];
function go(v){if(location.hash!=='#'+v)location.hash=v;else route()}
function route(){view=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'sell';VIEWS.forEach(v=>$('#v-'+v).hidden=v!==view);$$('nav a').forEach(a=>a.dataset.v===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));render();scrollTo(0,0)}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;const k=g.dataset.go;if(k==='addProduct')openProd();else if(k==='addSale')openPicker();else if(k==='addCat')openCat();else if(k==='seed')seed();else if(k==='starter')starter();else if(k==='settings')openSettings()});
let rq;function render(){cancelAnimationFrame(rq);rq=requestAnimationFrame(draw)}
function draw(){if(!store)return;const loading=store.mode==='cloud'&&!['products','sales','cats','shop'].every(k=>ready.has(k));
 $('#n-shop').textContent=S.shop.name||'My Shop';$('#sampleBanner').hidden=!hasSample();
 $('#st-dot').className='dot '+(store.mode==='local'?'local':'on');$('#st-txt').textContent=loading?t('connecting'):store.mode==='cloud'?t('onAccount'):t('onDevice');
 if(loading&&!S.products.length&&!S.cats.length)return;
 ({sell:drawSell,profit:drawProfit,products:drawProducts,categories:drawCats})[view]()}

const API=window.shopAPI;
async function start(){applyLang();route();
 if(API){try{store=fileStore(API,await API.load())}catch(e){console.error(e);store=localStore()}}else store=localStore();
 render();
 if(API&&API.onUpdateReady){const show=()=>{$('#updBar').hidden=false};API.onUpdateReady(show);API.updateReady().then(r=>{if(r)show()}).catch(()=>{});
  $('#updNow').onclick=()=>{$('#updNow').disabled=true;API.installUpdate()}}}
start();
}

