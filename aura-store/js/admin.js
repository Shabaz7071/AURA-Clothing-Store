// Admin panel: sales dashboard (charts), order management, product CRUD.
window.AURA_ADMIN=async()=>{
const NEED='2026-12-03-upi'; // must match VERSION in Code.gs
const A=window.AURA,{api,cred,esc,money,toast,badge,itemsTxt}=A;
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const msg=$('#ad-msg'),D=$('#ad-dash'),OB=$('#ad-orders'),PB=$('#ad-products'),COU=$('#ad-coupons'),CUS=$('#ad-customers'),RVW=$('#ad-reviews'),gate=$('#admin-gate');
const TYPES=[['turtleneck','Turtleneck'],['hoodie','Hoodie'],['tshirt','T-Shirt'],['jacket','Jacket'],['shirt','Shirt'],['trousers','Trousers']];
const csvCell=v=>{let t=String(v==null?'':v);if(/^[=+\-@\t\r]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'}; // a leading = + - @ is neutralised so a spreadsheet never runs it as a formula
const download=(name,rows)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
const showGate=h=>{gate.style.display='';gate.innerHTML=h};
const retry='<br><br><button class="btn" style="width:auto;display:inline-block;padding:14px 28px" onclick="location.reload()">Try again</button>';
const toLogin=()=>{A.clear();location.replace('login.html?next=admin.html')};
async function outdated(){let v=null;try{const j=await (await fetch(window.CFG.API)).json();v=j&&j.version?j.version:'no version (an older Code.gs)'}catch(e){}
 return '<b>Your Google backend is not running the latest Code.gs.</b><br>'+(v?'Version Google is serving: <code>'+esc(v)+'</code> &middot; needed: <code>'+NEED+'</code>':'The backend link in <code>js/config.js</code> did not answer with JSON. Open it in your browser: it must show <code>{"ok":true,...}</code> and "Who has access" must be <b>Anyone</b>.')+
 '<br><br><div style="text-align:left;max-width:560px;margin:0 auto;line-height:1.9"><b>Why this happens:</b> running a function (such as <code>addSampleProducts</code>) in the Apps Script editor uses the code in the editor. The website uses the <i>published web app</i>, which only changes when you publish a new version.<ol style="margin:10px 0 0 18px"><li>Apps Script &rarr; <b>Deploy &rarr; Manage deployments</b></li><li>Click the <b>pencil</b> on your Web app</li><li><b>Version: New version</b> &rarr; <b>Deploy</b></li><li>The Web app URL must be the one in <code>js/config.js</code></li></ol></div><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="'+esc(window.CFG.API)+'" target="_blank" rel="noopener">Open my backend link</a>'+retry}
try{
// 1. Nothing is shown until Google confirms this is an administrator with a valid session. Saved browser data is never trusted.
if(!A.sess()){location.replace('login.html?next=admin.html');return}
showGate('<div class="nodata">Checking your access…</div>');
const ping=await api('adminPing',cred());
if(!ping.ok){
 if(ping.err==='auth'){toLogin();return}
 if(ping.err==='forbidden'){showGate('<b>You are signed in as a member, not an administrator.</b><br>Sign out, then sign in with an account from the Admins sheet.<br><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="profile.html">Go to profile</a>');return}
 if(/unknown action/i.test(ping.err||'')){showGate(await outdated());return}
 showGate(esc(ping.err||'The admin panel could not check your access.')+retry);return}
msg.innerHTML='<span class="who">Signed in as '+esc(ping.email)+' · Administrator</span>';
// 2. Load the data. A failure here is shown inside the tabs; it never stops the tabs from working.
const [r,pr]=await Promise.all([api('adminOrders',cred()),api('adminProducts',cred())]);
let loadErr=null;if(!r.ok||!pr.ok){const bad=!r.ok?r:pr;if(bad.err==='auth'){toLogin();return}loadErr=bad.err||'The data could not be loaded.'}
const errBox=()=>'<div class="empty">'+esc(loadErr)+retry+'</div>';
let all=loadErr?[]:r.orders,flt='All',plist=loadErr?[]:pr.products,q='';
const go=t=>$(`[data-tab="${t}"]`).click();
const counts=()=>({total:plist.length,active:plist.filter(p=>p.active).length});
const reloadP=async()=>{const x=await api('adminProducts',cred());if(x.ok)plist=x.products};
const reloadAll=async()=>{const [x,y]=await Promise.all([api('adminOrders',cred()),api('adminProducts',cred())]);if(!x.ok||!y.ok){toast(x.err||y.err||'The data could not be refreshed.');return false}all=x.orders;plist=y.products;dash();drawO();return true};

// ---------- Dashboard ----------
let range='30';
const RANGES=[['7','7 days'],['30','30 days'],['90','90 days'],['365','12 months']];
const valid=o=>o.status!=='Rejected';
const nice=v=>{const p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;return(f<=1?1:f<=2?2:f<=5?5:10)*p};
const SC={Pending:'#B87A64',Accepted:'#A3AC9E',Shipped:'#D4B5A3',Delivered:'#382E28',Rejected:'#9C3F36'};
function buckets(){const now=new Date(),b=[];
 if(range==='365'){for(let i=11;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth()-i,1);b.push({k:d.getFullYear()+'-'+d.getMonth(),lab:d.toLocaleDateString(undefined,{month:'short'}),tip:d.toLocaleDateString(undefined,{month:'long',year:'numeric'}),v:0,start:d})}}
 else{for(let i=+range-1;i>=0;i--){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);b.push({k:d.toDateString(),lab:d.toLocaleDateString(undefined,{day:'numeric',month:'short'}),tip:d.toLocaleDateString(),v:0,start:d})}}
 return b}
const keyOf=d=>range==='365'?d.getFullYear()+'-'+d.getMonth():d.toDateString();
function lineChart(bk){
 const W=640,H=250,L=52,B=30,T=14,R=14,mx=nice(Math.max(1,...bk.map(d=>d.v))),N=bk.length,step=Math.ceil(N/8);
 const x=i=>L+(W-L-R)*i/(N-1),y=v=>T+(H-T-B)*(1-v/mx);
 const path=bk.map((d,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(d.v).toFixed(1)).join(' ');
 let g='';for(let k=0;k<=4;k++){const v=mx*k/4;g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(56,46,40,.1)"/><text x="${L-8}" y="${y(v)+3}" text-anchor="end">${money(Math.round(v))}</text>`}
 const lab=bk.map((d,i)=>(N-1-i)%step===0?`<text x="${x(i)}" y="${H-8}" text-anchor="middle">${d.lab}</text>`:'').join('');
 const dots=bk.map((d,i)=>d.v?`<circle cx="${x(i)}" cy="${y(d.v)}" r="3.5" fill="#382E28"><title>${d.tip}: ${money(d.v)}</title></circle>`:'').join('');
 return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B87A64" stop-opacity=".28"/><stop offset="1" stop-color="#B87A64" stop-opacity="0"/></linearGradient></defs>${g}${lab}
 <path d="${path} L${x(N-1)} ${y(0)} L${x(0)} ${y(0)}Z" fill="url(#ar)" class="seg"/><path d="${path}" pathLength="1" class="draw" fill="none" stroke="#382E28" stroke-width="2.2" stroke-linejoin="round"/>${dots}</svg>`}
function barChart(rows){
 const W=640,rh=44,H=rows.length*rh+4,mx=Math.max(1,...rows.map(r=>r[1].rev)),LB=170;
 return `<svg viewBox="0 0 ${W} ${H}">`+rows.map(([n,v],i)=>{const w=Math.max(4,(W-LB-150)*v.rev/mx),yy=i*rh+6;
  return `<text x="0" y="${yy+16}" class="vt">${esc(n.length>24?n.slice(0,23)+'…':n)}</text><rect x="${LB}" y="${yy}" width="${W-LB-150}" height="22" rx="11" fill="rgba(56,46,40,.08)"/>
  <rect class="bar" style="animation-delay:${i*.08}s" x="${LB}" y="${yy}" width="${w}" height="22" rx="11" fill="#382E28" opacity="${Math.max(.35,1-i*.11)}"/><text x="${LB+(W-LB-150)+12}" y="${yy+15}" class="vt">${money(v.rev)} · ${v.u} pcs</text>`}).join('')+'</svg>'}
function donut(sc){
 const C=2*Math.PI*70,tot=Object.values(sc).reduce((a,b)=>a+b,0);let off=0;
 const segs=Object.entries(sc).map(([k,v])=>{const len=C*v/tot,s=`<circle class="seg" cx="100" cy="100" r="70" fill="none" stroke="${SC[k]||'#888'}" stroke-width="22" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}" transform="rotate(-90 100 100)"><title>${k}: ${v}</title></circle>`;off+=len;return s}).join('');
 return `<svg viewBox="0 0 200 200" style="max-width:220px;margin:0 auto"><circle cx="100" cy="100" r="70" fill="none" stroke="rgba(56,46,40,.08)" stroke-width="22"/>${segs}<text x="100" y="104" text-anchor="middle" class="vt" style="font:600 34px var(--serif)">${tot}</text><text x="100" y="124" text-anchor="middle">orders</text></svg>
 <div class="lg">${Object.entries(sc).map(([k,v])=>`<span><i style="background:${SC[k]||'#888'}"></i>${k} (${v})</span>`).join('')}</div>`}
function dash(){
 if(loadErr){D.innerHTML=errBox();return}
 const bk=buckets(),start=bk[0].start;
 const inR=all.filter(o=>{const d=new Date(o.date);return !isNaN(d)&&d>=start}),V=inR.filter(valid);
 const rev=V.reduce((a,o)=>a+o.total,0),units=V.reduce((a,o)=>a+o.items.reduce((x,i)=>x+(Number(i.q)||0),0),0);
 V.forEach(o=>{const x=bk.find(y=>y.k===keyOf(new Date(o.date)));if(x)x.v+=o.total});
 const bp={};V.forEach(o=>o.items.forEach(i=>{const b=bp[i.n]||(bp[i.n]={rev:0,u:0});b.rev+=(Number(i.p)||0)*(Number(i.q)||0);b.u+=Number(i.q)||0}));
 const top=Object.entries(bp).sort((a,b)=>b[1].rev-a[1].rev).slice(0,6);
 const life=all.filter(valid),sales=life.reduce((a,o)=>a+o.total,0),delivered=all.filter(o=>o.status==='Delivered').reduce((a,o)=>a+o.total,0),pend=all.filter(o=>o.status==='Pending').length;
 const sc={};all.forEach(o=>sc[o.status]=(sc[o.status]||0)+1);
 const recent=[...all].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,6),none='<div class="nodata">No sales in this period.</div>';
 D.innerHTML=`<div class="rng"><h3 class="sec">Overview</h3><button class="pill" id="rf">Refresh</button></div>
 <div class="hero-kpi"><small>Total sales</small><b>${money(sales)}</b><span>${life.length} ${life.length===1?'order':'orders'} counted · ${money(delivered)} already delivered · rejected orders are not counted</span></div>
 <div class="kpis"><div class="kpi"><small>Total orders</small><b>${all.length}</b></div><div class="kpi"><small>Pending orders</small><b>${pend}</b></div><div class="kpi"><small>Average order</small><b>${money(life.length?Math.round(sales/life.length):0)}</b></div><div class="kpi"><small>Total products</small><b>${plist.length}</b></div></div>
 <div class="cg2"><div class="cc"><h3>Recent orders</h3>${recent.length?recent.map(o=>`<div class="ro"><div><b>${esc(o.id)}</b>${badge(o.status)}<small>${esc(o.name)} · ${esc(new Date(o.date).toLocaleDateString())}</small></div><b>${money(o.total)}</b></div>`).join('')+'<button class="pill" data-go="orders" style="margin-top:14px">View all orders</button>':'<div class="nodata">No orders yet.</div>'}</div>
 <div class="cc"><h3>Orders by status</h3>${all.length?donut(sc):'<div class="nodata">No orders yet.</div>'}</div></div>
 <div class="rng"><h3 class="sec">Sales trends</h3><div class="chips">${RANGES.map(([k,l])=>`<button class="pill ${k===range?'act':''}" data-range="${k}">${l}</button>`).join('')}</div></div>
 <div class="kpis"><div class="kpi"><small>Revenue in period</small><b>${money(rev)}</b></div><div class="kpi"><small>Orders in period</small><b>${inR.length}</b></div><div class="kpi"><small>Units sold</small><b>${units}</b></div></div>
 <div class="cc"><h3>Revenue over time</h3>${rev>0?lineChart(bk):none}</div>
 <div class="cc" style="margin-top:16px"><h3>Best-selling products (revenue)</h3>${top.length?barChart(top):none}</div>`}
D.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.range){range=b.dataset.range;dash();return}
 if(b.dataset.go){go(b.dataset.go);return}
 if(b.id==='rf'){b.disabled=true;if(await reloadAll())toast('Dashboard refreshed.');else b.disabled=false}};
dash();

// ---------- Orders ----------
const STAT=['Pending','Accepted','Shipped','Delivered','Rejected'];
const addr=x=>x?`<small><b>${esc(x.name)}</b><br>${esc(x.line)}<br>${esc(x.city)}, ${esc(x.state)} ${esc(x.postal)}<br>${esc(x.country)}<br>Phone: ${esc(x.phone)}</small>`:'<small>No delivery details were saved with this order.</small>';
const drawOL=()=>{const L=all.filter(o=>(flt==='All'||o.status===flt)&&(!q||(o.id+' '+o.name+' '+o.email).toLowerCase().includes(q)));
 $('#ocount').textContent='Showing '+L.length+' of '+all.length+(all.length===1?' order':' orders');
 $('#ol').innerHTML=L.length?L.map(o=>{const p=o.payment||{},pay=p.method==='online'?(p.status==='paid'?'Paid online':'Online payment pending'):p.method==='upi'?(p.status==='paid'?'Paid by UPI':p.status==='verifying'?'UPI: check reference '+(p.ref||''):'UPI: waiting for payment'):(p.status==='paid'?'Paid on delivery':'Pay on delivery');
 return `<div class="oc" data-oid="${esc(o.id)}"><div><b class="oid">${esc(o.id)}</b>${badge(o.status)}<small>${esc(o.name)} · ${esc(o.email)}</small><small>${esc(new Date(o.date).toLocaleString())}</small><small>${itemsTxt(o)}</small>${o.discount?`<small>Coupon ${esc(o.coupon)}: − ${money(o.discount)}</small>`:''}<small><span class="bd ${p.status==='paid'?'Accepted':'Pending'}" style="margin-left:0">${esc(pay)}</span></small></div><div><label style="margin:0 0 6px">Deliver to</label>${addr(o.shipping)}</div><div class="oa"><b>${money(o.total)}</b><select class="os" aria-label="Order status">${STAT.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select><input class="trk" placeholder="Tracking number" value="${esc(o.tracking||'')}" maxlength="40" aria-label="Tracking number"><div class="acts"><button class="upd">Update</button><button class="paid">${p.status==='paid'?'Mark unpaid':(p.status==='verifying'?'Confirm payment':'Mark paid')}</button><a class="pill mag" href="invoice.html?order=${encodeURIComponent(o.id)}" target="_blank" rel="noopener">Invoice</a><button class="del">Delete</button></div></div></div>`}).join(''):'<div class="empty">No orders found.</div>'};
const drawO=()=>{if(loadErr){OB.innerHTML=errBox();return}const okc=all.filter(valid);OB.innerHTML=`<div class="kpis"><div class="kpi"><small>Total orders</small><b>${all.length}</b></div><div class="kpi"><small>Pending</small><b>${all.filter(o=>o.status==='Pending').length}</b></div><div class="kpi"><small>Delivered</small><b>${all.filter(o=>o.status==='Delivered').length}</b></div><div class="kpi"><small>Total sales</small><b>${money(okc.reduce((a,o)=>a+o.total,0))}</b></div></div>`+'<div class="tb"><input id="oq" type="search" placeholder="Search by order number, name or email…" value="'+esc(q)+'" aria-label="Search orders"><button class="pill" id="oexp" type="button">Export CSV</button></div><div class="chips">'+['All',...STAT].map(s=>`<button class="pill ${s===flt?'act':''}" data-f="${s}">${s} (${s==='All'?all.length:all.filter(o=>o.status===s).length})</button>`).join('')+'</div><p class="cnt" id="ocount" style="text-align:center;margin:0 0 14px"></p><div id="ol"></div>';drawOL()};
drawO();
OB.oninput=e=>{if(e.target.id==='oq'){q=e.target.value.trim().toLowerCase();drawOL()}};
OB.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='oexp'){download('aura-orders.csv',[['Order','Date','Customer','Email','Status','Items','Subtotal','Discount','Coupon','Total','Payment','Tracking','Phone','Address']].concat(all.map(o=>{const s=o.shipping||{},p=o.payment||{};return [o.id,o.date,o.name,o.email,o.status,o.items.map(i=>i.q+' x '+i.n+(i.size?' ('+i.size+')':'')).join('; '),(o.total+o.discount).toFixed(2),o.discount.toFixed(2),o.coupon,o.total.toFixed(2),(p.method||'cod')+' / '+(p.status||'unpaid')+(p.ref?' / '+p.ref:''),o.tracking,s.phone||'',[s.line,s.city,s.state,s.postal,s.country].filter(Boolean).join(', ')]})));return}
 if(b.dataset.f){flt=b.dataset.f;drawO();return}
 const c=b.closest('.oc');if(!c)return;const id=c.dataset.oid,o=all.find(x=>x.id===id);
 if(b.classList.contains('upd')){const st=$('.os',c).value,trk=$('.trk',c).value.trim();if(st===o.status&&trk===(o.tracking||'')){toast('Nothing to update.');return}b.disabled=true;
  const x=await api('adminStatus',{...cred(),orderId:id,status:st,tracking:trk});b.disabled=false;
  if(x.ok){o.status=st;o.tracking=x.tracking;o.history=x.history;drawO();dash();toast('Order '+id+' updated: '+st+(x.mailed?'. The customer was notified by email.':'.'))}else toast(x.err||'The order could not be updated.')}
 if(b.classList.contains('paid')){const x=await api('adminMarkPaid',{...cred(),orderId:id,paid:(o.payment||{}).status!=='paid'});if(x.ok){o.payment=x.payment;drawO();toast(x.payment.status==='paid'?'Marked as paid.':'Marked as unpaid.')}else toast(x.err||'The payment status could not be changed.')}
 if(b.classList.contains('del')){if(!confirm(`Delete order ${id}? This cannot be undone.`))return;
  const x=await api('adminDeleteOrder',{...cred(),orderId:id});if(x.ok){all=all.filter(y=>y.id!==id);await reloadP();drawO();dash();toast('Order deleted.')}else toast(x.err||'The order could not be deleted.')}};

// ---------- Products (CRUD) ----------
const shrink=f=>new Promise((ok,no)=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const k=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.85))};i.onerror=no;i.src=u});
const bg=u=>`background-image:url(&quot;${esc(encodeURI(u))}&quot;),radial-gradient(ellipse at 50% 20%,#F5F1EB,#E3D5CA)`;
const catName=t=>(TYPES.find(x=>x[0]===t)||['',''])[1]||'—',TAGS=['minimalist','streetwear','tailored','casual','athleisure','edgy'];
let pq='',pcat='all';
const drawPL=()=>{const L=plist.filter(p=>(pcat==='all'||p.type===pcat)&&(!pq||(p.name+' '+p.tag).toLowerCase().includes(pq)));
 $('#pl').innerHTML=L.length?L.map(p=>`<div class="ln pr" data-id="${esc(p.id)}"><div class="th" style="${bg(AURA_IMG(p))}"></div><div class="m"><b>${esc(p.name)}</b><small>${esc(p.tag)} · ${esc(catName(p.type))} · ${esc(p.gender)}</small></div><div class="pm"><b>${money(p.price)}</b><small>${(p.sizes||[]).length?p.sizes.join(' '):'All sizes'}${p.ratingCount?' · ★ '+p.rating+' ('+p.ratingCount+')':''}</small></div><span class="bd ${p.active?'Accepted':'Pending'}">${p.active?'Visible':'Hidden'}</span><div class="acts"><button class="ed">Edit</button><button class="del">Delete</button></div></div>`).join(''):'<div class="empty">No products match your filters.</div>'};
const drawP=()=>{if(loadErr){PB.innerHTML=errBox();return}const pc=counts();
 PB.innerHTML=`<div class="kpis"><div class="kpi"><small>Total products</small><b>${pc.total}</b></div><div class="kpi"><small>Visible in store</small><b>${pc.active}</b></div><div class="kpi"><small>Hidden</small><b>${pc.total-pc.active}</b></div></div>
 <div class="tb"><input id="pq" type="search" placeholder="Search products…" value="${esc(pq)}" aria-label="Search products"><select id="pcat" aria-label="Category"><option value="all">All categories</option>${TYPES.map(([v,l])=>`<option value="${v}" ${v===pcat?'selected':''}>${l}</option>`).join('')}</select><button class="btn" id="np" style="width:auto;padding:14px 26px">+ Add product</button></div><div id="pl"></div>`;drawPL()};
const opt=(list,cur)=>list.map(([v,l])=>`<option value="${v}" ${v===cur?'selected':''}>${l}</option>`).join('');
function openForm(p){
 const isNew=!p;p=p||{name:'',tag:'',type:'tshirt',gender:'unisex',fit:'regular',color:'',styles:[],sizes:['S','M','L','XL'],occasions:['everyday'],price:100,image:'',active:true};
 const m=document.createElement('div');m.className='mod';m.innerHTML=`<div class="mc" role="dialog" aria-modal="true" aria-label="${isNew?'Add product':'Edit product'}"><h3 class="ck-h">${isNew?'Add product':'Edit product'}</h3>
 <div class="pv" style="${isNew?'':bg(AURA_IMG(p))}"></div>
 <div class="ck-row2"><label>Name<input class="f-n" value="${esc(p.name)}"></label><label>Tag line<input class="f-t" value="${esc(p.tag)}"></label></div>
 <label>Description (shown on the product page)<textarea class="f-d" maxlength="400" placeholder="Leave blank to generate one from the details below">${esc(p.description||'')}</textarea></label>
 <div class="ck-row2"><label>Category<select class="f-y">${opt(TYPES,p.type)}</select></label><label>Gender<select class="f-g">${opt([['unisex','Unisex'],['men','Men'],['women','Women']],p.gender)}</select></label></div>
 <div class="ck-row2"><label>Fit<select class="f-ft">${opt([['slim','Slim'],['regular','Regular'],['relaxed','Relaxed'],['oversized','Oversized']],p.fit)}</select></label><label>Colour palette<select class="f-c">${opt([['','Not set'],['monochrome','Black & white'],['neutrals','Neutrals'],['earth','Earth tones'],['bold','Bold colours']],p.color)}</select></label></div>
 <label>Price ($)<input class="f-p" type="number" min="0" step="1" value="${esc(p.price)}"></label>
 <label>Available sizes</label><div class="tg tg3">${['XS','S','M','L','XL','XXL'].map(v=>`<label class="chk"><input class="f-z" type="checkbox" value="${v}" ${(p.sizes||[]).includes(v)?'checked':''}>${v}</label>`).join('')}</div>
 <label>Occasions</label><div class="tg">${[['everyday','Everyday'],['work','Work'],['night','Evenings out'],['travel','Travel']].map(([v,l])=>`<label class="chk"><input class="f-o" type="checkbox" value="${v}" ${(p.occasions||[]).includes(v)?'checked':''}>${l}</label>`).join('')}</div>
 <label>Style tags</label><div class="tg">${TAGS.map(v=>`<label class="chk"><input class="f-s" type="checkbox" value="${v}" ${(p.styles||[]).includes(v)?'checked':''}>${v[0].toUpperCase()+v.slice(1)}</label>`).join('')}</div>
 <label>Image link<input class="f-i" value="${esc(p.image)}" placeholder="https://…"></label><label>Or upload a photo<input class="f-f" type="file" accept="image/jpeg,image/png,image/webp"></label>
 <label class="chk"><input class="f-a" type="checkbox" ${p.active?'checked':''}>Visible in the store</label><div class="err" id="pe"></div>
 <div class="row2"><button class="btn" id="ps">${isNew?'Create product':'Save changes'}</button><button class="btn g" id="pcx">Cancel</button></div></div>`;
 document.body.appendChild(m);let data=null;const close=()=>{m.remove();removeEventListener('keydown',esc_)},esc_=e=>{if(e.key==='Escape')close()};addEventListener('keydown',esc_);
 m.onclick=e=>{if(e.target===m)close()};$('#pcx',m).onclick=close;$('.f-n',m).focus();
 $('.f-f',m).onchange=async e=>{const f=e.target.files[0];if(!f)return;try{data=await shrink(f);$('.pv',m).style.backgroundImage=`url("${data}")`}catch(x){data=null;$('#pe',m).textContent='That image file could not be read.'}};
 $('#ps',m).onclick=async()=>{const er=$('#pe',m),v=k=>$(k,m).value,body={id:isNew?undefined:p.id,description:v('.f-d').trim(),name:v('.f-n').trim(),tag:v('.f-t').trim(),type:v('.f-y'),gender:v('.f-g'),fit:v('.f-ft'),color:v('.f-c'),price:v('.f-p'),sizes:$$('.f-z:checked',m).map(x=>x.value),occasions:$$('.f-o:checked',m).map(x=>x.value),image:v('.f-i').trim(),active:$('.f-a',m).checked,styles:$$('.f-s:checked',m).map(x=>x.value)};
  if(!body.name){er.textContent='Enter a product name.';return}
  if(!(Number(body.price)>=0)||body.price===''){er.textContent='Enter a valid price (0 or more).';return}
  er.textContent='';const bt=$('#ps',m);bt.disabled=true;bt.textContent='Saving…';
  const x=await api('adminSaveProduct',{...cred(),product:body});
  if(!x.ok){er.textContent=x.err||'The product could not be saved.';bt.disabled=false;bt.textContent=isNew?'Create product':'Save changes';return}
  let note='';if(data){const u=await api('adminUpload',{...cred(),id:x.id,data});if(!u.ok)note=' The photo could not be uploaded: '+(u.err||'error')}
  await reloadP();close();drawP();dash();toast((isNew?'Product created.':'Product saved.')+note)}}
PB.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='np'){openForm();return}
 const row=b.closest('.pr');if(!row)return;const p=plist.find(x=>x.id===row.dataset.id);
 if(b.classList.contains('ed'))openForm(p);
 if(b.classList.contains('del')){if(!confirm(`Delete "${p.name}"? This cannot be undone.`))return;const x=await api('adminDeleteProduct',{...cred(),id:p.id});
  if(x.ok){plist=plist.filter(y=>y.id!==p.id);drawP();dash();toast('Product deleted.')}else toast(x.err||'The product could not be deleted.')}};
PB.oninput=e=>{if(e.target.id==='pq'){pq=e.target.value.trim().toLowerCase();drawPL()}};
PB.onchange=e=>{if(e.target.id==='pcat'){pcat=e.target.value;drawPL()}};

// ---------- Coupons ----------
let coupons=[];
const cdesc=c=>c.type==='percent'?c.value+'% off':money(c.value)+' off';
const failBox=t=>'<div class="empty">'+esc(t)+retry+'</div>';
const drawCoupons=()=>{COU.innerHTML=`<div class="kpis"><div class="kpi"><small>Coupons</small><b>${coupons.length}</b></div><div class="kpi"><small>Active</small><b>${coupons.filter(c=>c.active).length}</b></div><div class="kpi"><small>Times used</small><b>${coupons.reduce((a,c)=>a+c.used,0)}</b></div></div><div class="tb"><button class="btn" id="cnew" style="width:auto;padding:14px 26px">+ Add coupon</button></div>`+
 (coupons.length?coupons.map(c=>`<div class="ln cpr" data-code="${esc(c.code)}"><div class="m"><b class="oid">${esc(c.code)}</b><small>${esc(cdesc(c))}${c.minOrder?' · minimum order '+money(c.minOrder):''}${c.validFrom||c.validTo?' · valid '+(c.validFrom||'any time')+' to '+(c.validTo||'no end'):''}</small><small>Used ${c.used}${c.usageLimit!==null?' of '+c.usageLimit:''} times${c.note?' · '+esc(c.note):''}</small></div><span class="bd ${c.active?'Accepted':'Pending'}">${c.active?'Active':'Off'}</span><div class="acts"><button class="ed">Edit</button><button class="del">Delete</button></div></div>`).join(''):'<div class="empty">No coupons yet. Click "Add coupon" to create one.</div>')};
const openCoupons=async()=>{if(loadErr){COU.innerHTML=errBox();return}COU.innerHTML='<div class="nodata">Loading…</div>';const x=await api('adminCoupons',cred());if(x.ok){coupons=x.coupons;drawCoupons()}else COU.innerHTML=failBox(x.err||'The coupons could not be loaded.')};
function couponForm(c){const isNew=!c;c=c||{code:'',type:'percent',value:10,minOrder:0,validFrom:'',validTo:'',usageLimit:null,active:true,note:''};
 const m=document.createElement('div');m.className='mod';m.innerHTML=`<div class="mc" role="dialog" aria-modal="true" aria-label="${isNew?'Add coupon':'Edit coupon'}"><h3 class="ck-h">${isNew?'Add coupon':'Edit coupon'}</h3>
 <div class="ck-row2"><label>Code<input class="c-code" value="${esc(c.code)}" ${isNew?'':'readonly'} placeholder="e.g. SAVE20" maxlength="20"></label><label>Type<select class="c-type">${opt([['percent','Percent off'],['fixed','Fixed amount off']],c.type)}</select></label></div>
 <div class="ck-row2"><label>Value<input class="c-val" type="number" min="1" step="1" value="${esc(c.value)}"></label><label>Minimum order ($)<input class="c-min" type="number" min="0" step="1" value="${esc(c.minOrder)}"></label></div>
 <div class="ck-row2"><label>Valid from<input class="c-from" type="date" value="${esc(c.validFrom)}"></label><label>Valid until<input class="c-to" type="date" value="${esc(c.validTo)}"></label></div>
 <div class="ck-row2"><label>Usage limit (blank = unlimited)<input class="c-lim" type="number" min="1" step="1" value="${c.usageLimit===null?'':esc(c.usageLimit)}"></label><label>Note<input class="c-note" maxlength="120" value="${esc(c.note)}"></label></div>
 <label class="chk"><input class="c-act" type="checkbox" ${c.active?'checked':''}>Active</label><div class="err" id="ce"></div><div class="row2"><button class="btn" id="cs">${isNew?'Create coupon':'Save changes'}</button><button class="btn g" id="cx">Cancel</button></div></div>`;
 document.body.appendChild(m);const close=()=>{m.remove();removeEventListener('keydown',ek)},ek=e=>{if(e.key==='Escape')close()};addEventListener('keydown',ek);m.onclick=e=>{if(e.target===m)close()};$('#cx',m).onclick=close;
 $('#cs',m).onclick=async()=>{const v=k=>$(k,m).value,er=$('#ce',m);
  const body={code:v('.c-code').trim(),type:v('.c-type'),value:v('.c-val'),minOrder:v('.c-min'),validFrom:v('.c-from'),validTo:v('.c-to'),usageLimit:v('.c-lim'),note:v('.c-note').trim(),active:$('.c-act',m).checked};
  if(!body.code){er.textContent='Enter a coupon code.';return}if(!(Number(body.value)>0)){er.textContent='Enter a discount value above 0.';return}
  const bt=$('#cs',m);bt.disabled=true;const x=await api('adminSaveCoupon',{...cred(),coupon:body});bt.disabled=false;
  if(!x.ok){er.textContent=x.err||'The coupon could not be saved.';return}const y=await api('adminCoupons',cred());if(y.ok)coupons=y.coupons;close();drawCoupons();toast(isNew?'Coupon created.':'Coupon saved.')}}
COU.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='cnew'){couponForm();return}
 const row=b.closest('.cpr');if(!row)return;const c=coupons.find(x=>x.code===row.dataset.code);
 if(b.classList.contains('ed'))couponForm(c);
 if(b.classList.contains('del')){if(!confirm(`Delete coupon ${c.code}? Past orders keep their discount.`))return;const x=await api('adminDeleteCoupon',{...cred(),code:c.code});if(x.ok){coupons=coupons.filter(y=>y.code!==c.code);drawCoupons();toast('Coupon deleted.')}else toast(x.err||'The coupon could not be deleted.')}};

// ---------- Customers ----------
let customers=[],cq='';
const drawCL=()=>{const L=customers.filter(c=>!cq||(c.name+' '+c.email).toLowerCase().includes(cq));
 $('#cl').innerHTML=L.length?L.map(c=>`<div class="ln"><div class="m"><b>${esc(c.name)}</b><small>${esc(c.email)} · joined ${esc(new Date(c.joined).toLocaleDateString())}</small></div><div class="pm"><b>${money(c.spent)}</b><small>${c.orders} ${c.orders===1?'order':'orders'}${c.lastOrder?' · last '+esc(new Date(c.lastOrder).toLocaleDateString()):''}</small></div></div>`).join(''):'<div class="empty">No customers found.</div>'};
const drawCustomers=()=>{CUS.innerHTML=`<div class="kpis"><div class="kpi"><small>Customers</small><b>${customers.length}</b></div><div class="kpi"><small>With orders</small><b>${customers.filter(c=>c.orders).length}</b></div><div class="kpi"><small>Spent in total</small><b>${money(customers.reduce((a,c)=>a+c.spent,0))}</b></div></div><div class="tb"><input id="cqi" type="search" placeholder="Search customers…" value="${esc(cq)}" aria-label="Search customers"><button class="pill" id="cexp" type="button">Export CSV</button></div><div id="cl"></div>`;drawCL()};
const openCustomers=async()=>{if(loadErr){CUS.innerHTML=errBox();return}CUS.innerHTML='<div class="nodata">Loading…</div>';const x=await api('adminCustomers',cred());if(x.ok){customers=x.customers;drawCustomers()}else CUS.innerHTML=failBox(x.err||'The customers could not be loaded.')};
CUS.oninput=e=>{if(e.target.id==='cqi'){cq=e.target.value.trim().toLowerCase();drawCL()}};
CUS.onclick=e=>{const b=e.target.closest('button');if(b&&b.id==='cexp')download('aura-customers.csv',[['Name','Email','Joined','Orders','Total spent','Last order']].concat(customers.map(c=>[c.name,c.email,c.joined,c.orders,c.spent.toFixed(2),c.lastOrder])))};

// ---------- Reviews ----------
let reviews=[];
const drawReviews=()=>{RVW.innerHTML=`<div class="kpis"><div class="kpi"><small>Reviews</small><b>${reviews.length}</b></div><div class="kpi"><small>Average rating</small><b>${reviews.length?(reviews.reduce((a,r)=>a+r.rating,0)/reviews.length).toFixed(1):'–'}</b></div></div>`+
 (reviews.length?reviews.map(r=>{const p=plist.find(x=>x.id===r.productId);return `<div class="ln" data-id="${esc(r.id)}"><div class="m"><b>${esc(p?p.name:'Deleted product')}</b><small><span class="rv-st">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span> · ${esc(r.name)} (${esc(r.email)}) · ${esc(new Date(r.date).toLocaleDateString())}</small>${r.comment?`<small style="color:var(--ink);margin-top:6px">${esc(r.comment)}</small>`:''}</div><div class="acts"><button class="del">Delete</button></div></div>`}).join(''):'<div class="empty">No reviews yet.</div>')};
const openReviews=async()=>{if(loadErr){RVW.innerHTML=errBox();return}RVW.innerHTML='<div class="nodata">Loading…</div>';const x=await api('adminReviews',cred());if(x.ok){reviews=x.reviews;drawReviews()}else RVW.innerHTML=failBox(x.err||'The reviews could not be loaded.')};
RVW.onclick=async e=>{const b=e.target.closest('.del');if(!b)return;const row=b.closest('.ln');if(!confirm('Delete this review? This cannot be undone.'))return;const x=await api('adminDeleteReview',{...cred(),id:row.dataset.id});if(x.ok){reviews=reviews.filter(r=>r.id!==row.dataset.id);drawReviews();toast('Review deleted.')}else toast(x.err||'The review could not be deleted.')};

// ---------- Tabs (bound before the panel is revealed, so they always work) ----------
const panes={dash:D,orders:OB,products:PB,coupons:COU,customers:CUS,reviews:RVW};
$$('[data-tab]').forEach(t=>t.onclick=()=>{const k=t.dataset.tab;$$('[data-tab]').forEach(x=>x.classList.toggle('act',x===t));
 Object.entries(panes).forEach(([n,el])=>el.style.display=n===k?'':'none');
 ({dash,orders:drawO,products:drawP,coupons:openCoupons,customers:openCustomers,reviews:openReviews})[k]()});
document.body.classList.add('admin-ok');gate.style.display='none';
}catch(e){console.error(e);showGate('<b>The admin panel could not start.</b><br>'+esc(e&&e.message||String(e))+retry)}
};
