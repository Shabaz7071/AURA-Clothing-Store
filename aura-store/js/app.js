(()=>{
const CF=window.CFG,PG=document.body.dataset.page;
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const mem={},st={get(k){try{return localStorage.getItem(k)}catch(e){return mem[k]??null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}},del(k){try{localStorage.removeItem(k)}catch(e){delete mem[k]}}};
const J=(k,d)=>{try{return JSON.parse(st.get(k))||d}catch(e){return d}};
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>'$'+Number(n).toLocaleString(undefined,{maximumFractionDigits:2});
const UN=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;
const DEF=[
 {id:'1',name:'Structured Turtleneck',tag:'Heavy Knit',price:280,image:UN('1729946369564-b7bad491cc3b'),type:'turtleneck',gender:'unisex',fit:'regular',styles:['minimalist','tailored'],color:'monochrome',sizes:['XS','S','M','L','XL'],occasions:['everyday','work'],active:true},
 {id:'2',name:'Essential Profile Cut',tag:'Tailored Atelier',price:340,image:UN('1621343342490-b0ab42b7fcdb'),type:'jacket',gender:'unisex',fit:'slim',styles:['tailored','minimalist'],color:'monochrome',sizes:['XS','S','M','L','XL'],occasions:['everyday','work','night'],active:true},
 {id:'3',name:'Oversized Hoodie',tag:'Urban Silhouette',price:210,image:UN('1622131527801-78b144aa7f2c'),type:'hoodie',gender:'unisex',fit:'oversized',styles:['streetwear','casual','edgy'],color:'monochrome',sizes:['XS','S','M','L','XL','XXL'],occasions:['everyday','night','travel'],active:true},
 {id:'4',name:'Tailored Wool Trousers',tag:'Atelier Bottoms',price:240,image:UN('1621062089461-01f1eaebb66c'),type:'trousers',gender:'men',fit:'slim',styles:['tailored','minimalist'],color:'neutrals',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night'],active:true},
 {id:'5',name:'Boxy Heavyweight Tee',tag:'Everyday Essential',price:95,image:UN('1622519407650-3df9883f76a5'),type:'tshirt',gender:'unisex',fit:'relaxed',styles:['casual','streetwear'],color:'neutrals',sizes:['XS','S','M','L','XL','XXL'],occasions:['everyday','night','travel'],active:true},
 {id:'6',name:'Oxford Linen Shirt',tag:'Summer Edit',price:165,image:UN('1603252109612-24fa03d145c8'),type:'shirt',gender:'men',fit:'regular',styles:['tailored','casual'],color:'earth',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','travel'],active:true},
 {id:'7',name:'Wool Overcoat',tag:'Outerwear',price:520,image:UN('1617127365659-c47fa864d8bc'),type:'jacket',gender:'men',fit:'regular',styles:['tailored','minimalist'],color:'neutrals',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night'],active:true},
 {id:'8',name:'Merino Roll-Neck',tag:'Fine Knit',price:260,image:'',type:'turtleneck',gender:'unisex',fit:'slim',styles:['minimalist','tailored'],color:'neutrals',sizes:['XS','S','M','L','XL'],occasions:['everyday','work'],active:true},
 {id:'9',name:'Ribbed Mock Neck',tag:'Everyday Knit',price:190,image:'',type:'turtleneck',gender:'men',fit:'regular',styles:['casual','minimalist'],color:'earth',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','travel'],active:true},
 {id:'10',name:'Chunky Cable Turtleneck',tag:'Winter Edit',price:320,image:'',type:'turtleneck',gender:'unisex',fit:'relaxed',styles:['casual','streetwear'],color:'neutrals',sizes:['XS','S','M','L','XL','XXL'],occasions:['everyday','work','night','travel'],active:true},
 {id:'11',name:'Cashmere Blend Turtleneck',tag:'Luxe Knit',price:420,image:'',type:'turtleneck',gender:'women',fit:'slim',styles:['tailored','minimalist'],color:'neutrals',sizes:['XS','S','M','L'],occasions:['everyday','work'],active:true},
 {id:'12',name:'Heavyweight Zip Hoodie',tag:'Urban Layer',price:230,image:'',type:'hoodie',gender:'men',fit:'regular',styles:['streetwear','athleisure'],color:'monochrome',sizes:['S','M','L','XL','XXL'],occasions:['everyday','night','travel'],active:true},
 {id:'13',name:'Cropped Fleece Hoodie',tag:'Studio Fleece',price:175,image:'',type:'hoodie',gender:'women',fit:'relaxed',styles:['casual','streetwear'],color:'neutrals',sizes:['XS','S','M','L'],occasions:['everyday','night','travel'],active:true},
 {id:'14',name:'Washed Pullover Hoodie',tag:'Garment Dyed',price:200,image:'',type:'hoodie',gender:'unisex',fit:'oversized',styles:['streetwear','edgy'],color:'earth',sizes:['XS','S','M','L','XL','XXL'],occasions:['everyday','night','travel'],active:true},
 {id:'15',name:'Technical Hoodie',tag:'Performance',price:260,image:'',type:'hoodie',gender:'men',fit:'regular',styles:['athleisure','minimalist'],color:'monochrome',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','travel'],active:true},
 {id:'16',name:'Tie-Dye Statement Tee',tag:'Limited Drop',price:120,image:UN('1780565596762-99736018c40d'),type:'tshirt',gender:'unisex',fit:'relaxed',styles:['streetwear','edgy'],color:'bold',sizes:['XS','S','M','L','XL','XXL'],occasions:['everyday','night','travel'],active:true},
 {id:'17',name:'Essential Crew Tee',tag:'Basics',price:70,image:'',type:'tshirt',gender:'unisex',fit:'regular',styles:['minimalist','casual'],color:'monochrome',sizes:['XS','S','M','L','XL'],occasions:['everyday','work','travel'],active:true},
 {id:'18',name:'Pocket Linen Tee',tag:'Summer Edit',price:90,image:'',type:'tshirt',gender:'men',fit:'regular',styles:['casual'],color:'earth',sizes:['S','M','L','XL','XXL'],occasions:['everyday','travel'],active:true},
 {id:'19',name:'Ribbed Slim Tee',tag:'Basics',price:65,image:'',type:'tshirt',gender:'women',fit:'slim',styles:['minimalist'],color:'neutrals',sizes:['XS','S','M','L'],occasions:['everyday','work','travel'],active:true},
 {id:'20',name:'Classic White Poplin Shirt',tag:'Atelier Shirting',price:150,image:UN('1507680434567-5739c80be1ac'),type:'shirt',gender:'unisex',fit:'regular',styles:['tailored','minimalist'],color:'monochrome',sizes:['XS','S','M','L','XL'],occasions:['everyday','work'],active:true},
 {id:'21',name:'Relaxed Camp Collar Shirt',tag:'Resort',price:140,image:'',type:'shirt',gender:'men',fit:'relaxed',styles:['casual','streetwear'],color:'earth',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night','travel'],active:true},
 {id:'22',name:'Flannel Work Shirt',tag:'Heritage',price:160,image:'',type:'shirt',gender:'men',fit:'regular',styles:['casual'],color:'earth',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','travel'],active:true},
 {id:'23',name:'Silk Blend Evening Shirt',tag:'After Dark',price:280,image:'',type:'shirt',gender:'women',fit:'slim',styles:['tailored','edgy'],color:'monochrome',sizes:['XS','S','M','L'],occasions:['everyday','work','night'],active:true},
 {id:'24',name:'Suede Trucker Jacket',tag:'Heritage Leather',price:380,image:UN('1776843370483-4f793bc14739'),type:'jacket',gender:'men',fit:'regular',styles:['casual','edgy'],color:'earth',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night','travel'],active:true},
 {id:'25',name:'Tan Field Jacket',tag:'Utility',price:310,image:UN('1617114919297-3c8ddb01f599'),type:'jacket',gender:'men',fit:'regular',styles:['casual','streetwear'],color:'earth',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night','travel'],active:true},
 {id:'26',name:'Leather Biker Jacket',tag:'Night Rider',price:540,image:UN('1614252368727-99517bc90d7b'),type:'jacket',gender:'men',fit:'slim',styles:['edgy','streetwear'],color:'monochrome',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night'],active:true},
 {id:'27',name:'Black Dress Trousers',tag:'Atelier Bottoms',price:220,image:UN('1617113930975-f9c7243ae527'),type:'trousers',gender:'men',fit:'slim',styles:['tailored','minimalist'],color:'monochrome',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night'],active:true},
 {id:'28',name:'Pleated Suspender Trousers',tag:'Heritage Tailoring',price:210,image:UN('1618001789159-ffffe6f96ef2'),type:'trousers',gender:'men',fit:'relaxed',styles:['tailored','casual'],color:'monochrome',sizes:['S','M','L','XL','XXL'],occasions:['everyday','work','night','travel'],active:true},
 {id:'29',name:'Two-Piece Suit Trousers',tag:'Suiting',price:260,image:UN('1618886614638-80e3c103d31a'),type:'trousers',gender:'men',fit:'regular',styles:['tailored'],color:'monochrome',sizes:['S','M','L','XL','XXL'],occasions:['work','night'],active:true},
 {id:'30',name:'Wide-Leg Wool Trousers',tag:'Studio Bottoms',price:245,image:'',type:'trousers',gender:'women',fit:'relaxed',styles:['minimalist','tailored'],color:'neutrals',sizes:['XS','S','M','L'],occasions:['everyday','work','night'],active:true}
];
const cleanSess=r=>r&&typeof r==='object'&&typeof r.e==='string'&&r.e&&typeof r.t==='string'&&r.t?{e:r.e,n:String(r.n||r.name||r.e.split('@')[0]),t:r.t,s:r.s||'',admin:r.admin===true,style:r.style&&typeof r.style==='object'?r.style:null,address:r.address&&typeof r.address==='object'?r.address:null,wish:Array.isArray(r.wish)?r.wish.map(String):[]}:null;
const cleanCart=r=>{const c={};if(r&&typeof r==='object'&&!Array.isArray(r))Object.entries(r).forEach(([k,v])=>{const q=parseInt(v,10);if(q>0&&q<100)c[k]=q});return c};
const cleanCat=r=>Array.isArray(r)&&r.length&&r.every(p=>p&&typeof p==='object'&&p.id!=null&&p.name&&Number.isFinite(Number(p.price)))?r.map(p=>({...p,price:Number(p.price),styles:Array.isArray(p.styles)?p.styles:[],sizes:Array.isArray(p.sizes)?p.sizes:[],occasions:Array.isArray(p.occasions)?p.occasions:[]})):DEF;
let sess=cleanSess(J('aura_sess',null)),cart=cleanCart(J('aura_cart',{})),orders=[],cat=cleanCat(J('aura_catalog',DEF));
if(!sess)st.del('aura_sess');
const prod=id=>cat.find(p=>String(p.id)===String(id));
const live=()=>cat.filter(p=>p.active!==false&&p.active!=='false');
const keyOf=(id,size)=>size?id+':'+size:String(id),splitK=k=>{const i=String(k).indexOf(':');return i<0?[String(k),'']:[String(k).slice(0,i),String(k).slice(i+1)]},prodK=k=>prod(splitK(k)[0]); // bag keys are "id" or "id:size"
const count=()=>Object.entries(cart).reduce((a,[k,q])=>a+(prodK(k)?q:0),0);
const total=()=>Object.entries(cart).reduce((a,[k,q])=>a+(prodK(k)?prodK(k).price*q:0),0);
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const hpw=(em,p)=>sha(em+':'+p); // the raw password never leaves the browser
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)};

// ===== API (Google Apps Script) =====
async function api(a,d){try{const r=await fetch(CF.API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:a,...d})});return await r.json()}
 catch(e){return{ok:false,err:'Could not reach the server. Open the site from a web server or hosting, not directly as a file.'}}}
const cred=()=>({email:sess&&sess.e,token:sess&&sess.t});
const saveLocal=()=>{st.set('aura_cart',JSON.stringify(cart));st.set('aura_sess',JSON.stringify(sess))};
// The bag is saved to the account in the background. 'dirty' marks changes the server has not received yet, so an older server copy can never overwrite them.
let cartDirty=st.get('aura_cart_dirty')==='1',syT;
const sync=()=>{if(!sess)return;clearTimeout(syT);syT=setTimeout(async()=>{const r=await api('saveCart',{...cred(),cart});if(r.ok){cartDirty=false;st.del('aura_cart_dirty')}},600)};
const saveCart=()=>{st.set('aura_cart',JSON.stringify(cart));cartDirty=true;st.set('aura_cart_dirty','1');sync();nav()};
addEventListener('pagehide',()=>{if(cartDirty&&sess)try{navigator.sendBeacon(CF.API,new Blob([JSON.stringify({action:'saveCart',...cred(),cart})],{type:'text/plain;charset=UTF-8'}))}catch(e){}});
const clear=()=>{sess=null;orders=[];cart={};cartDirty=false;st.del('aura_cart_dirty');st.del('aura_sess');st.set('aura_cart','{}')};
function setSess(r,merge){sess={e:r.email,n:r.name,t:r.token||(sess&&sess.t),s:r.created,admin:!!r.admin,style:r.style||null,address:('address' in r)?r.address:((sess&&sess.address)||null),wish:Array.isArray(r.wishlist)?r.wishlist.map(String):((sess&&sess.wish)||[])};orders=r.orders||[];
 const srv=r.cart&&Object.keys(r.cart).length?cleanCart(r.cart):{};
 if(merge){const m={...srv};Object.entries(cart).forEach(([k,q])=>{m[k]=Math.min(99,Math.max(m[k]||0,q))});cart=m;if(Object.keys(cart).length){cartDirty=true;st.set('aura_cart_dirty','1');sync()}}   // signing in: keep the saved bag AND what you added as a guest
 else if(cartDirty&&Object.keys(cart).length)sync();                                                                                              // unsaved local changes win
 else if(Object.keys(srv).length)cart=srv;else if(Object.keys(cart).length)sync();
 st.set('aura_cart',JSON.stringify(cart));saveLocal()}
async function loadMe(){if(!sess)return;const r=await api('me',cred());
 if(r.ok)setSess(r);else if(r.err==='auth'){clear();toast('Your session expired. Please sign in again.')}}
async function loadCat(){const r=await api('products');if(r.ok&&Array.isArray(r.products)&&r.products.length){cat=cleanCat(r.products);st.set('aura_catalog',JSON.stringify(cat))}}

// ===== Layout: nav, footer, cursor =====
const ICONS={instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',x:'<path d="M4 4l16 16M20 4L4 20"/>',youtube:'<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><path d="M9.75 15.02l5.75-3.27-5.75-3.27z"/>',linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',telegram:'<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>'};
function nav(){const a=sess,ad=a&&a.admin;$('#nav').innerHTML=`<nav><a class="logo mag" href="index.html" style="color:inherit;text-decoration:none">AURA</a>
<ul><li><a href="index.html" class="${PG==='home'?'act':''}">Home</a></li><li><a href="products.html" class="${PG==='products'?'act':''}">Shop</a></li><li><a href="profile.html" class="${PG==='profile'?'act':''}">Profile</a></li></ul>
<div class="nr">${ad?`<a class="pill mag ${PG==='admin'?'act':''}" href="admin.html">Admin</a>`:''}<a class="pill mag ${PG==='wishlist'?'act':''}" href="wishlist.html">Saved · <b>${(a&&a.wish||[]).length}</b></a><a class="pill mag ${PG==='cart'?'act':''}" href="cart.html">Bag · <b>${count()}</b></a><a class="pill mag ${PG==='login'||PG==='signup'?'act':''}" href="${a?'profile.html':'login.html'}">${a?esc(String(a.n||a.e).split(' ')[0]):'Login'}</a></div></nav>`}
function foot(){const S=CF.SOCIAL||{};$('#foot').innerHTML=`<footer class="foot"><div class="wrap"><div class="fg">
<div><span style="font:700 32px var(--serif);letter-spacing:.22em">AURA</span><p>Monochrome Elegance — architectural silhouettes and heavyweight textiles for premium luxury streetwear.</p></div>
<div><h4>Shop</h4><a href="products.html">All products</a><a href="cart.html">Bag</a><a href="wishlist.html">Wishlist</a></div>
<div><h4>Account</h4><a href="login.html">Login</a><a href="signup.html">Sign up</a><a href="profile.html">Profile</a></div>
<div><h4>Follow us</h4><div class="soc">${Object.keys(ICONS).map(k=>S[k]?`<a class="mag" href="${esc(S[k])}" target="_blank" rel="noopener noreferrer" aria-label="${k}" title="${k}"><svg viewBox="0 0 24 24">${ICONS[k]}</svg></a>`:'').join('')}</div></div>
</div><div class="fb"><span>© 2026 AURA</span><span>Monochrome Elegance</span></div><p class="cr-ph">Model photography via <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a>: Gabriel Dizzi, Rodrigo Sümmer, Nicola D’Anna, Khalid Boutchich, behrouz sasani, Nimble Made, Mohamad Khosravi, Long Chung, Maksym Tymchyk, Anton K Wibowo and Hunters Race.</p></div></footer>`}
document.body.insertAdjacentHTML('beforeend','<div id="bar"></div><div id="aura"></div><div class="cd"></div><div class="cr"></div><div id="toast"></div>');

// ===== Smooth scroll, cursor, magnetic, tilt, reveal =====
let cur=scrollY,tgt=scrollY;const smooth=matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
const max=()=>document.documentElement.scrollHeight-innerHeight;
if(smooth){addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();tgt=Math.max(0,Math.min(max(),tgt+e.deltaY))},{passive:false});
addEventListener('scroll',()=>{if(Math.abs(scrollY-cur)>3){cur=tgt=scrollY}})}
const sc=id=>{const e=document.getElementById(id);if(!e)return;const y=Math.max(0,Math.min(max(),e.getBoundingClientRect().top+scrollY-90));if(smooth)tgt=y;else scrollTo({top:y,behavior:'smooth'})};
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 if(a.dataset.scroll&&PG==='home'){e.preventDefault();sc(a.dataset.scroll);return}
 const h=a.getAttribute('href');if(!h||a.target==='_blank'||e.metaKey||e.ctrlKey||/^(https?:|mailto:|#)/.test(h))return;
 e.preventDefault();document.body.classList.add('out');setTimeout(()=>{location.href=h},260)});
addEventListener('pageshow',()=>document.body.classList.remove('out'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,ax=mx,ay=my;const cd=$('.cd'),cr=$('.cr'),au=$('#aura');
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;cd.style.transform=`translate(${mx}px,${my}px)`});
document.addEventListener('pointerover',e=>{if(!e.target.closest)return;const t=e.target.closest('[data-cur]'),h=e.target.closest('a,button,input,label');
 cr.classList.toggle('t',!!t&&!h);cr.classList.toggle('h',!!h);cr.textContent=t&&!h?t.dataset.cur:''});
document.addEventListener('pointermove',e=>{if(!e.target.closest)return;
 const m=e.target.closest('.mag');$$('.mag').forEach(x=>{if(x!==m)x.style.transform=''});
 if(m){const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`}
 const c=e.target.closest('.card');$$('.card').forEach(x=>{if(x!==c){x.style.setProperty('--rx','0deg');x.style.setProperty('--ry','0deg')}});
 if(c){const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
  c.style.setProperty('--ry',((px-.5)*14).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-py)*10).toFixed(2)+'deg');c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%')}});
(function loop(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;ax+=(mx-ax)*.06;ay+=(my-ay)*.06;
 cr.style.transform=`translate(${rx}px,${ry}px)`;au.style.transform=`translate(${ax}px,${ay}px)`;
 if(smooth){cur+=(tgt-cur)*.085;if(Math.abs(tgt-cur)<.3)cur=tgt;scrollTo(0,cur)}
 $('#bar').style.transform=`scaleX(${max()>0?scrollY/max():0})`;requestAnimationFrame(loop)})();

// ===== Cart actions (all pages) =====
function addToCart(id,size,qty){const p=prod(id),k=keyOf(id,size);cart[k]=Math.min(99,(cart[k]||0)+(qty||1));saveCart();toast((p?p.name:'Item')+(size?' ('+size+')':'')+' added to your bag')}
async function toggleWish(id){
 if(!sess){toast('Please sign in to save items');setTimeout(()=>location.href='login.html',900);return}
 const r=await api('wishToggle',{...cred(),productId:id});if(!r.ok){toast(r.err||'The wishlist could not be updated.');return}
 sess.wish=(r.wishlist||[]).map(String);saveLocal();nav();
 $$('[data-w="'+id+'"]').forEach(b=>{b.classList.toggle('on',r.added);b.setAttribute('aria-pressed',String(r.added))});
 toast(r.added?'Saved to your wishlist':'Removed from your wishlist');if(window.AURA&&window.AURA.onWish)window.AURA.onWish(id,r.added)}
document.addEventListener('click',e=>{const c=e.target.closest('.card[data-id]');if(!c||e.target.closest('button,a,input'))return;location.href='product.html?id='+encodeURIComponent(c.dataset.id)});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.copy){copyTxt(b.dataset.copy)}
 else if(b.dataset.utrgo){const id=b.dataset.utrgo,inp=document.querySelector('[data-utrin="'+id+'"]');sendRef(id,inp?inp.value:'',{}).then(r=>{if(r){toast('Reference saved. Thank you!');drawProfile()}else toast('Please check the transaction ID.')})}
 else if(b.dataset.w){toggleWish(b.dataset.w)}
 else if(b.dataset.pay){payNow(b.dataset.pay,b)}
 else if(b.classList.contains('add')){const id=b.dataset.id,p=prod(id);if(p&&p.sizes&&p.sizes.length){location.href='product.html?id='+encodeURIComponent(id);return}addToCart(id,'',1)}
 else if(b.dataset.d){const k=b.dataset.k,p=prod(k);if(+b.dataset.d>0&&cart[k]>=99)return;cart[k]+=+b.dataset.d;if(cart[k]<1)delete cart[k];saveCart();drawCart()}
 else if(b.dataset.r){delete cart[b.dataset.r];saveCart();drawCart()}
 else if(b.id==='sc'){clearStyle()}
 else if(b.id==='addr-rm'){removeAddress()}
 else if(b.id==='co'){if(!sess){toast('Please sign in to check out');setTimeout(()=>location.href='login.html?next=checkout.html',900)}else location.href='checkout.html'}});

// ===== Page: checkout =====
const CK=[['name','Full name'],['phone','Phone number'],['line','Street address'],['city','City'],['state','State'],['postal','Postal code'],['country','Country']];
let ckDirty=false,ckDone=null,ckCoupon=null,payCfg=null,ckPayErr='';
function cartLines(){return Object.entries(cart).map(([k,q])=>{const [id,size]=splitK(k),p=prod(id);return p?{k,id,size,q,p}:null}).filter(Boolean)}
function fixCart(){let ch=false;Object.keys(cart).forEach(k=>{if(!prodK(k)){delete cart[k];ch=true}});return ch}
function checkShip(s){const d=s.phone.replace(/\D/g,'');
 if(s.name.length<2)return['Enter the recipient name.','name'];
 if(d.length<7||d.length>15||!/^[0-9+()\-\s]+$/.test(s.phone))return['Enter a valid phone number.','phone'];
 if(s.line.length<5)return['Enter the full street address.','line'];
 if(s.city.length<2)return['Enter the city.','city'];
 if(s.state.length<2)return['Enter the state.','state'];
 if(!/^[A-Za-z0-9\- ]{3,10}$/.test(s.postal))return['Enter a valid postal code.','postal'];
 if(s.country.length<2)return['Enter the country.','country'];return null}
function fillCheckout(){if(ckDirty||!$('#ck-form'))return;const a=(sess&&sess.address)||{};
 const v={name:a.name||(sess?sess.n:''),phone:a.phone||'',line:a.line||'',city:a.city||'',state:a.state||'',postal:a.postal||'',country:a.country||''};
 CK.forEach(([k])=>{$('#ck-'+k).value=v[k]});$('#ck-email').value=sess?sess.e:'';
 $('#ck-pref').textContent=(sess&&sess.address)?'We filled in the address from your last order. You can change anything below.':'We will remember this address for your next order.'}
function drawSummary(){const el=$('#ck-sum');if(!el)return;
 const rows=cartLines().map(l=>`<div class="sl"><span>${l.q} × ${esc(l.p.name)}${l.size?' ('+esc(l.size)+')':''}</span><span>${money(l.p.price*l.q)}</span></div>`).join('');
 const sub=total(),dc=ckCoupon?ckCoupon.discount:0;
 el.innerHTML=`<h3 class="ck-h">Order summary</h3>${rows}<div style="margin-top:14px"><span>Subtotal</span><span>${money(sub)}</span></div>${dc?`<div class="disc"><span>Coupon ${esc(ckCoupon.code)}</span><span>− ${money(dc)}</span></div>`:''}<div><span>Shipping</span><span>Free</span></div><div class="t"><span>Total</span><span>${money(sub-dc)}</span></div><a class="alt" href="cart.html" style="display:block">Edit bag</a>`}
function drawPayOptions(){const el=$('#ck-payment');if(!el)return;const on=payCfg&&payCfg.online,upi=payCfg&&payCfg.upi;
 el.innerHTML=`<label class="radio"><input type="radio" name="pay" value="cod" checked><span>Pay on delivery</span></label>`+(on?`<label class="radio"><input type="radio" name="pay" value="online"><span>Pay online now <small>card, UPI or net banking (test mode)</small></span></label>`:'')+(upi?`<label class="radio"><input type="radio" name="pay" value="upi"><span>Pay by UPI <small>pay to ${esc(upi.id)}, then enter the transaction ID</small></span></label>`:'')}
async function applyCoupon(){const code=$('#ck-coupon').value.trim(),m=$('#ck-cpmsg');
 if(!code){ckCoupon=null;m.textContent='';drawSummary();return}
 const r=await api('checkCoupon',{...cred(),code,cart});
 if(r.ok){ckCoupon={code:r.code,discount:r.discount};m.className='ck-cpmsg good';m.textContent=r.code+' applied: '+r.label+'.'}else{ckCoupon=null;m.className='ck-cpmsg bad';m.textContent=r.err||'This coupon could not be applied.'}
 drawSummary()}
function drawCheckout(){const el=$('#ck');if(!el)return;
 if(ckDone){showDone();return}
 if(fixCart())saveCart();
 if(!count()){el.innerHTML='<div class="empty">Your bag is empty.<br><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="products.html">Continue shopping</a></div>';el.dataset.ready='';return}
 if(!el.dataset.ready){el.dataset.ready='1';
  el.innerHTML=`<div class="ck-grid"><form id="ck-form" class="ck-form" novalidate><h3 class="ck-h">Delivery details</h3><p class="ck-note" id="ck-pref"></p>
  <div class="ck-row2"><label>Full name<input id="ck-name" autocomplete="name"></label><label>Phone number<input id="ck-phone" type="tel" autocomplete="tel"></label></div>
  <label>Email<input id="ck-email" type="email" readonly></label><label>Street address<input id="ck-line" autocomplete="street-address"></label>
  <div class="ck-row3"><label>City<input id="ck-city" autocomplete="address-level2"></label><label>State<input id="ck-state" autocomplete="address-level1"></label><label>Postal code<input id="ck-postal" autocomplete="postal-code"></label></div>
  <label>Country<input id="ck-country" autocomplete="country-name"></label>
  <label class="chk"><input type="checkbox" id="ck-save" checked>Save this address for my next order</label>
  <h3 class="ck-h" style="margin-top:22px">Coupon</h3><div class="ck-cp"><input id="ck-coupon" placeholder="Enter a coupon code" autocomplete="off" aria-label="Coupon code"><button type="button" class="pill" id="ck-apply">Apply</button></div><p class="ck-cpmsg" id="ck-cpmsg"></p>
  <h3 class="ck-h" style="margin-top:14px">Payment</h3><div id="ck-payment" class="ck-pays"></div>
  <div class="err" id="ck-err"></div><button class="btn" id="ck-go" type="submit">Place order</button></form><aside class="sum" id="ck-sum"></aside></div>`;
  $('#ck-form').addEventListener('input',e=>{if(e.target.id!=='ck-coupon')ckDirty=true;e.target.classList.remove('bad')});$('#ck-form').onsubmit=submitCheckout;
  $('#ck-apply').onclick=applyCoupon;$('#ck-coupon').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();applyCoupon()}};
  if(payCfg)drawPayOptions();else{drawPayOptions();api('paymentConfig').then(r=>{payCfg=r.ok?r:{online:false};drawPayOptions()})}}
 fillCheckout();drawSummary()}
async function ensurePay(){if(!payCfg){const r=await api('paymentConfig');payCfg=r.ok?r:{online:false,upi:null}}return payCfg}
function upiBox(o){const p=o.payment||{},cfg=payCfg&&payCfg.upi;if(!cfg)return '';
 const link='upi://pay?pa='+encodeURIComponent(cfg.id)+'&pn='+encodeURIComponent(cfg.name)+'&am='+encodeURIComponent(Number(o.total).toFixed(2))+'&cu=INR&tn='+encodeURIComponent(o.id);
 return `<div class="upi-box"><b>Pay ${money(o.total)} by UPI</b><p>UPI ID: <code>${esc(cfg.id)}</code> <button type="button" class="pill" data-copy="${esc(cfg.id)}">Copy</button></p><a class="btn mag" style="display:inline-block;width:auto;padding:13px 28px" href="${esc(link)}">Open my UPI app</a><p class="ck-note">On a phone this opens your UPI app with the amount filled in. If asked for a note, write ${esc(o.id)}. After paying, enter the transaction ID below.</p>${p.status==='verifying'?`<p class="paynote good">Reference ${esc(p.ref)} received. We will confirm your payment soon.</p>`:''}<div class="ck-cp"><input id="utr" placeholder="Transaction ID from your UPI app" maxlength="24" aria-label="UPI transaction ID" value="${esc(p.ref||'')}"><button type="button" class="pill" id="utr-go">${p.status==='verifying'?'Update':'Submit'}</button></div><p class="ck-cpmsg" id="utr-msg"></p></div>`}
async function sendRef(orderId,ref,msg){const r=await api('submitPaymentRef',{...cred(),orderId,ref});
 if(r.ok){const o=orders.find(x=>x.id===orderId);if(o)o.payment=r.payment;if(ckDone&&ckDone.id===orderId)ckDone.payment=r.payment;return r}
 msg.className='ck-cpmsg bad';msg.textContent=r.err||'The reference could not be saved.';return null}
const copyTxt=t=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Copied'),()=>toast('Copy it by hand: '+t))};
async function loadRzp(){if(window.Razorpay)return true;return new Promise(res=>{const sc_=document.createElement('script');sc_.src='https://checkout.razorpay.com/v1/checkout.js';sc_.onload=()=>res(true);sc_.onerror=()=>res(false);document.head.appendChild(sc_)})}
async function payOrder(order){ // opens the Razorpay window; the server verifies the result before an order counts as paid
 const cp=await api('createPayment',{...cred(),orderId:order.id});if(!cp.ok)return{ok:false,err:cp.err};
 if(!await loadRzp())return{ok:false,err:'The payment window could not be loaded. Check your connection and try again.'};
 return new Promise(res=>{const rz=new window.Razorpay({key:cp.keyId,amount:cp.amount,currency:cp.currency,order_id:cp.rzpOrderId,name:'AURA',description:'Order '+order.id,prefill:{name:cp.name,email:cp.email},theme:{color:'#382E28'},
  handler:async r=>{const v=await api('verifyPayment',{...cred(),orderId:order.id,paymentId:r.razorpay_payment_id,signature:r.razorpay_signature});res(v.ok?{ok:true,payment:v.payment}:{ok:false,err:v.err})},
  modal:{ondismiss:()=>res({ok:false,err:'The payment was not completed.'})}});rz.open()})}
async function payNow(id,btn){const o=orders.find(x=>x.id===id);if(!o)return;btn.disabled=true;const r=await payOrder(o);btn.disabled=false;
 if(r.ok){o.payment=r.payment;toast('Payment received. Thank you!');drawProfile()}else toast(r.err||'The payment was not completed.')}
async function submitCheckout(e){e.preventDefault();const er=$('#ck-err'),btn=$('#ck-go');er.textContent='';$$('#ck-form input').forEach(i=>i.classList.remove('bad'));
 const sh={};CK.forEach(([k])=>sh[k]=$('#ck-'+k).value.trim());
 const bad=checkShip(sh);if(bad){er.textContent=bad[0];const f=$('#ck-'+bad[1]);f.classList.add('bad');f.focus();return}
 if(fixCart()){saveCart();drawSummary();er.textContent='Some items are no longer available and were removed from your bag. Please review your order.';return}
 const id='AURA-'+Date.now().toString(36).toUpperCase(),pay=($('input[name=pay]:checked')||{}).value||'cod';btn.disabled=true;btn.textContent='Placing order…';
 const o=await api('order',{...cred(),orderId:id,cart,shipping:sh,saveAddress:$('#ck-save').checked,coupon:ckCoupon?ckCoupon.code:'',payment:pay});
 btn.disabled=false;btn.textContent='Place order';
 if(!o.ok){er.textContent=o.err||'The order could not be placed. Please try again.';
  if(o.field){const f=$('#ck-'+(o.field==='coupon'?'coupon':o.field));if(f){f.classList.add('bad');f.focus()}if(o.field==='coupon'){ckCoupon=null;drawSummary()}}return}
 const lines=o.order.items.map(i=>`${i.q} x ${i.n}${i.size?' ('+i.size+')':''} - ${money(i.p*i.q)}`);
 orders.unshift(o.order);cart={};cartDirty=false;st.del('aura_cart_dirty');st.set('aura_cart','{}');if(o.address){sess.address=o.address;saveLocal()}ckDone=o.order;ckCoupon=null;nav();showDone();
 fetch(CF.W3F_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:CF.W3F_KEY,subject:`New order ${id} - AURA`,from_name:'AURA Store',name:sess.n,email:sess.e,replyto:sess.e,
  message:`New order ${id}\nDate: ${new Date().toLocaleString()}\n\nCustomer: ${sh.name} (${sess.e})\nPhone: ${sh.phone}\nDeliver to: ${sh.line}, ${sh.city}, ${sh.state} ${sh.postal}, ${sh.country}\n\nItems:\n${lines.join('\n')}\n\n${o.order.discount?'Coupon '+o.order.coupon+': -'+money(o.order.discount)+'\n':''}Total: ${money(o.order.total)}\nPayment: ${o.order.payment.method==='online'?'online':o.order.payment.method==='upi'?'UPI (reference to follow)':'pay on delivery'}\nStatus: Pending`})}).catch(()=>{});
 if(pay==='online'){const r=await payOrder(o.order);if(r.ok){ckDone.payment=r.payment;orders[0].payment=r.payment;ckPayErr=''}else ckPayErr=r.err||'';showDone()}}
function showDone(){const el=$('#ck'),o=ckDone;if(!el||!o)return;const a=o.shipping,p=o.payment||{},online=p.method==='online',paid=p.status==='paid';
 el.innerHTML=`<div class="ck-done"><span class="tag">Thank you</span><h2 style="margin-top:18px">Order placed</h2><p class="sub">Order <b>${esc(o.id)}</b> is waiting for review. We will email you at ${esc(sess.e)} when its status changes.</p>
 ${p.method==='upi'?(paid?'<p class="paynote good">Payment confirmed. Thank you!</p>':upiBox(o)):''}
 ${online?(paid?'<p class="paynote good">Payment received online. Thank you!</p>':`<p class="paynote bad">${esc(ckPayErr||'Your payment is still pending.')} <button type="button" class="pill" id="pay-again">Pay now</button></p>`):p.method==='upi'?'':'<p class="paynote">You chose to pay on delivery.</p>'}
 <div class="ck-grid" style="margin-top:28px"><div class="sum"><h3 class="ck-h">Items</h3>${o.items.map(i=>`<div class="sl"><span>${i.q} × ${esc(i.n)}${i.size?' ('+esc(i.size)+')':''}</span><span>${money(i.p*i.q)}</span></div>`).join('')}${o.discount?`<div class="disc"><span>Coupon ${esc(o.coupon)}</span><span>− ${money(o.discount)}</span></div>`:''}<div class="t"><span>Total</span><span>${money(o.total)}</span></div></div>
 <div class="sum"><h3 class="ck-h">Delivering to</h3><p style="line-height:1.9"><b>${esc(a.name)}</b><br>${esc(a.line)}<br>${esc(a.city)}, ${esc(a.state)} ${esc(a.postal)}<br>${esc(a.country)}<br>${esc(a.phone)}</p></div></div>
 <div class="cta"><a class="mag" href="products.html">Continue shopping</a><a class="mag" href="invoice.html?order=${encodeURIComponent(o.id)}">View invoice</a><a class="mag" href="profile.html">My orders</a></div></div>`;
 const ug=$('#utr-go');if(ug)ug.onclick=async()=>{const m=$('#utr-msg');m.className='ck-cpmsg';m.textContent='';const r=await sendRef(o.id,$('#utr').value,m);if(r){toast('Reference saved. Thank you!');showDone()}};
 const pa=$('#pay-again');if(pa)pa.onclick=async()=>{pa.disabled=true;const r=await payOrder(o);if(r.ok){ckDone.payment=r.payment;ckPayErr=''}else ckPayErr=r.err||'';showDone()}}
async function removeAddress(){const r=await api('saveAddress',{...cred(),clear:true});if(r.ok){sess.address=null;saveLocal();drawAddress();toast('Your saved address was removed.')}else toast(r.err||'The address could not be removed.')}
function drawAddress(){const el=$('#p-addr');if(!el)return;const a=sess&&sess.address;
 el.innerHTML='<label>Saved delivery address</label>'+(a?`<div class="ln"><div class="m"><b>${esc(a.name)}</b><small>${esc(a.line)}, ${esc(a.city)}, ${esc(a.state)} ${esc(a.postal)}, ${esc(a.country)}<br>${esc(a.phone)}</small></div><div class="acts" style="margin:0"><a class="pill mag" href="checkout.html">Use at checkout</a><button class="pill" id="addr-rm">Remove</button></div></div>`:'<div class="empty">No saved address yet. It is saved when you place an order.</div>')}
const badge=s=>`<span class="bd ${esc(s||'Pending')}">${esc(s||'Pending')}</span>`;
const itemsTxt=o=>o.items.map(i=>esc(i.q+'× '+i.n+(i.size?' ('+i.size+')':''))).join(', ');

// ===== Page: home =====
const LABEL={turtleneck:'Turtlenecks',hoodie:'Hoodies',tshirt:'T-Shirts',jacket:'Jackets',shirt:'Shirts',trousers:'Trousers'};
const kind=p=>p.type&&LABEL[p.type]?p.type:/turtle/i.test(p.name)?'turtleneck':/hood/i.test(p.name)?'hoodie':/jacket|blazer|coat|tailor/i.test(p.name)?'jacket':/shirt/i.test(p.name)&&!/t-?shirt/i.test(p.name)?'shirt':/trouser|pant|jean|jogger/i.test(p.name)?'trousers':'tshirt';
// ---------- product artwork (shown when a product has no photo yet) ----------
const mix=(h,t,to)=>{const n=parseInt(h.slice(1),16),m=parseInt(to.slice(1),16);const f=s=>Math.round(((n>>s)&255)*(1-t)+((m>>s)&255)*t);return '#'+[16,8,0].map(s=>f(s).toString(16).padStart(2,'0')).join('')};
const SWATCH=['#382E28','#B87A64','#7D8B77','#6B5A4E','#9C6B58','#4A3F37','#8A9A86'],artCache={};
window.AURA_ART=function(type,id){
 const key=type+'|'+id;if(artCache[key])return artCache[key];
 const n=parseInt(id,10)||0,c=SWATCH[n%SWATCH.length],lt=mix(c,.24,'#ffffff'),dk=mix(c,.3,'#000000'),dd=mix(c,.5,'#000000'),cream='#F5F1EB';
 const st=`fill="none" stroke="${dd}" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"`;
 const ol=`stroke="${dd}" stroke-opacity=".55" stroke-width="1.5" stroke-linejoin="round"`;
 const G={
 tshirt:`<path d="M96 50L126 40Q150 62 174 40L204 50L250 84L228 118L205 104L205 234Q150 244 95 234L95 104L72 118L50 84Z" fill="url(#f)" ${ol}/>
  <path d="M120 126Q130 176 118 226M182 130Q174 180 186 228" fill="none" stroke="${dd}" stroke-opacity=".1" stroke-width="10" stroke-linecap="round"/>
  <path d="M126 40Q150 70 174 40" fill="none" stroke="${dk}" stroke-width="7" stroke-linecap="round"/>
  <path d="M95 104L72 118M205 104L228 118M95 234Q150 244 205 234" ${st}/>`,
 hoodie:`<path d="M104 78Q96 22 150 20Q204 22 196 78Q150 102 104 78Z" fill="${dk}" ${ol}/>
  <path d="M100 76Q150 98 200 76L248 98L266 222L240 228L224 138L218 240Q150 250 82 240L76 138L60 228L34 222L52 98Z" fill="url(#f)" ${ol}/>
  <ellipse cx="150" cy="68" rx="32" ry="24" fill="${dd}"/><path d="M120 76Q150 100 180 76" fill="none" stroke="${lt}" stroke-opacity=".55" stroke-width="3"/>
  <path d="M138 94L135 140M162 94L165 140" stroke="${cream}" stroke-width="3" stroke-linecap="round"/><circle cx="135" cy="142" r="3" fill="${cream}"/><circle cx="165" cy="142" r="3" fill="${cream}"/>
  <path d="M104 176L196 176L214 226L86 226Z" fill="${dk}" fill-opacity=".22"/><path d="M104 176L196 176L214 226L86 226ZM104 176L92 218M196 176L208 218" ${st}/>
  <rect x="80" y="232" width="140" height="15" rx="4" fill="${dk}"/><path d="M34 222L60 228L58 242L30 235ZM266 222L240 228L242 242L270 235Z" fill="${dk}"/>`,
 turtleneck:`<path d="M122 54L84 74L52 100L38 220L62 226L84 128L88 238Q150 248 212 238L216 128L238 226L262 220L248 100L216 74L178 54Z" fill="url(#f)" ${ol}/>
  <path d="M122 54L84 74L52 100L38 220L62 226L84 128L88 238Q150 248 212 238L216 128L238 226L262 220L248 100L216 74L178 54Z" fill="url(#k)"/>
  <path d="M120 30Q150 20 180 30L184 66Q150 80 116 66Z" fill="${lt}" ${ol}/><path d="M124 38L122 70M136 34L135 74M150 32L150 76M164 34L165 74M176 38L178 70" stroke="${dk}" stroke-opacity=".5" stroke-width="1.6"/>
  <rect x="86" y="230" width="128" height="15" rx="4" fill="${dk}"/><path d="M38 220L62 226L60 241L34 234ZM262 220L238 226L240 241L266 234Z" fill="${dk}"/>`,
 shirt:`<path d="M110 48L150 72L190 48L230 70L256 104L244 218L220 214L216 240Q150 250 84 240L80 214L56 218L44 104L70 70Z" fill="url(#f)" ${ol}/>
  <rect x="142" y="74" width="16" height="168" fill="${lt}" fill-opacity=".5"/><path d="M142 74V242M158 74V242" ${st}/>
  ${[106,136,166,196,224].map(y=>`<circle cx="150" cy="${y}" r="3.2" fill="${cream}" stroke="${dd}" stroke-opacity=".5"/>`).join('')}
  <path d="M108 44L150 78L128 102L96 68Z" fill="${lt}" ${ol}/><path d="M192 44L150 78L172 102L204 68Z" fill="${lt}" ${ol}/>
  <rect x="178" y="122" width="34" height="36" rx="2" fill="none" stroke="${dd}" stroke-opacity=".5" stroke-width="1.5"/><path d="M178 122H212V134L195 142L178 134Z" fill="${dk}" fill-opacity=".3"/>
  <path d="M54 206L82 204L80 217L56 221ZM246 206L218 204L220 217L244 221Z" fill="${dk}"/>`,
 jacket:`<path d="M98 50L150 80L202 50L242 76L264 114L250 232L224 228L216 256L150 262L84 256L76 228L50 232L36 114L58 76Z" fill="url(#f)" ${ol}/>
  <path d="M122 48L150 172L178 48L150 80Z" fill="${cream}"/>
  <path d="M98 50L122 48L150 172L126 158L110 122L88 98Z" fill="${dk}" ${ol}/><path d="M202 50L178 48L150 172L174 158L190 122L212 98Z" fill="${dk}" ${ol}/>
  <circle cx="150" cy="188" r="3.4" fill="${dd}"/><circle cx="150" cy="216" r="3.4" fill="${dd}"/>
  <path d="M150 172V262M58 76L76 228M242 76L224 228M82 216L120 214M180 214L218 216M184 128L206 126" ${st}/>`,
 trousers:`<path d="M100 42L200 42L214 250L166 256L152 118L148 118L134 256L86 250Z" fill="url(#f)" ${ol}/>
  <rect x="100" y="42" width="100" height="14" fill="${dk}" ${ol}/>${[112,134,166,188].map(x=>`<rect x="${x}" y="40" width="5" height="18" rx="1.5" fill="${dk}"/>`).join('')}
  <circle cx="150" cy="49" r="3" fill="${cream}"/><path d="M150 56V120M150 58Q166 66 166 94M104 60Q112 92 130 102M196 60Q188 92 170 102M120 126L112 246M180 126L188 246M88 248L134 254M166 254L212 248" ${st}/>`};
 const warm=n%2===0;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 440"><defs>
 <radialGradient id="b" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="#F5F1EB"/><stop offset="1" stop-color="#E3D5CA"/></radialGradient>
 <linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${dk}"/></linearGradient>
 <pattern id="k" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M3 0V6" stroke="#000" stroke-opacity=".09" stroke-width="2"/></pattern>
 <filter id="bl"><feGaussianBlur stdDeviation="5"/></filter></defs>
 <rect width="300" height="440" fill="url(#b)"/><circle cx="150" cy="140" r="122" fill="${warm?'#A3AC9E':'#B87A64'}" fill-opacity="${warm?.24:.16}"/>
 <g transform="translate(9 6) scale(.94)"><ellipse cx="150" cy="268" rx="92" ry="9" fill="#382E28" fill-opacity=".2" filter="url(#bl)"/>${G[type]||G.tshirt}</g></svg>`;
 return artCache[key]='data:image/svg+xml;base64,'+btoa(svg);
};
// Model photos from Unsplash (free to use). A photo uploaded in Admin > Products always wins; the artwork is the fallback if a link fails.
const PHOTOS={'1':UN('1729946369564-b7bad491cc3b'),'2':UN('1621343342490-b0ab42b7fcdb'),'3':UN('1622131527801-78b144aa7f2c'),'4':UN('1621062089461-01f1eaebb66c'),'5':UN('1622519407650-3df9883f76a5'),'6':UN('1603252109612-24fa03d145c8'),'7':UN('1617127365659-c47fa864d8bc')};
const imgFor=p=>p.image||PHOTOS[p.id]||''; // '' = no photo yet
const srcFor=p=>imgFor(p)||AURA_ART(kind(p),p.id); // products without a photo show their own artwork
window.AURA_IMG=srcFor;
const stars=r=>{const n=Math.round(r||0);return '★★★★★'.slice(0,n)+'☆☆☆☆☆'.slice(0,5-n)};
const heart=p=>{const on=!!(sess&&(sess.wish||[]).includes(String(p.id)));return `<button type="button" class="wish ${on?'on':''}" data-w="${esc(p.id)}" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${on}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.8-4.7-9.6-9.6C1.3 7.800 3.200 5 6.200 5c2 0 3.300 1.100 3.800 2.100C10.500 6.100 11.800 5 13.800 5c3 0 4.900 2.800 3.800 5.900-1.800 4.900-9.600 9.600-9.600 9.600z"/></svg></button>`};
const cardHTML=(p,rec)=>`<div class="card" data-cur="View" data-id="${esc(p.id)}"><div class="in">${rec&&rec.pct?`<span class="mt">${rec.pct}% match</span>`:''}${heart(p)}<div class="spot"></div><div class="model"><img src="${esc(encodeURI(srcFor(p)))}"${imgFor(p)?'':' class="art"'} alt="${esc(p.name)}" data-k="${kind(p)}" data-i="${esc(p.id)}" loading="${PG==='home'?'eager':'lazy'}" onerror="if(this.dataset.f){this.parentNode.classList.add('ph');this.remove();return}this.dataset.f=1;this.classList.add('art');this.src=AURA_ART(this.dataset.k,this.dataset.i)"></div><div class="info"><small>${esc(p.tag)}</small><b>${esc(p.name)}</b>${p.ratingCount?`<span class="rt">${stars(p.rating)} <em>${p.rating} (${p.ratingCount})</em></span>`:''}${rec&&rec.why.length?`<em class="why">${esc(rec.why.join(' · '))}</em>`:''}<i>${money(p.price)}</i><br><button class="add mag" data-id="${esc(p.id)}">${p.sizes&&p.sizes.length?'Choose size':'Add to bag'}</button></div></div></div>`;
const hasStyle=()=>!!(sess&&window.STYLE&&STYLE.has(sess.style));
const recMap=()=>{const m={};if(hasStyle())STYLE.rank(live(),sess.style,kind).forEach(r=>m[r.p.id]=r);return m};
function drawFor(g,n){if(!g)return;
 if(!hasStyle()){g.innerHTML='<div class="empty" style="grid-column:1/-1">Answer a few style questions and we will suggest pieces for you.<br><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="style.html">Take the style quiz</a></div>';return}
 const R=STYLE.rank(live(),sess.style,kind).slice(0,n);
 g.innerHTML=R.length?R.map(r=>cardHTML(r.p,r)).join(''):'<div class="empty" style="grid-column:1/-1">No matching products yet. New pieces are added regularly.</div>'}
function drawForYou(){const el=$('#foryou');if(!el)return;const on=hasStyle();el.style.display=on?'':'none';if(!on)return;
 $('#fy-sub').textContent=STYLE.summary(sess.style).slice(0,3).map(x=>x[1]).join(' · ');drawFor($('#fy-grid'),3)}
function setStyle(st){sess.style=st;saveLocal();paint()}
async function clearStyle(){if(!confirm('Delete your style profile? Your answers will be removed from your account.'))return;
 const r=await api('saveStyle',{...cred(),clear:true});if(r.ok){setStyle(null);toast('Your style data was deleted.')}else toast(r.err||'Your style data could not be deleted.')}
const featured=L=>{const by={};L.forEach(p=>{const k=kind(p);(by[k]=by[k]||[]).push(p)});const out=[];for(let i=0;i<2;i++)Object.keys(by).forEach(k=>{if(by[k][i])out.push(by[k][i])});return out}; // two products from every category
function drawHome(){if(PG!=='home')return;const g=$('#grid');if(!g)return;const L=featured(live());
 const rm=recMap();g.innerHTML=L.map(p=>cardHTML(p,rm[p.id])).join('');drawForYou();initCarousel()}
// Manual slider: Previous / Next buttons, swipe or trackpad, and the arrow keys
function initCarousel(){
 const car=$('#car');if(!car)return;const tr=$('#grid'),pv=$('.prev',car),nx=$('.next',car),ct=$('.car-count',car);
 const cards=()=>$$('.card',tr),gap=()=>parseFloat(getComputedStyle(tr).columnGap)||20;
 const step=()=>{const c=cards()[0];return c?c.offsetWidth+gap():300};
 const vis=()=>Math.max(1,Math.floor((tr.clientWidth+gap())/step()));
 const update=()=>{const n=cards().length,s=step(),first=Math.min(n,Math.round(tr.scrollLeft/s)+1),last=Math.min(n,first+vis()-1);
  pv.disabled=tr.scrollLeft<=2;nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-2;
  ct.textContent=n?(first===last?first:first+' \u2013 '+last)+' of '+n:'';car.classList.toggle('single',n<=vis())};
 const go=d=>tr.scrollBy({left:d*step()*vis(),behavior:'smooth'});
 if(!car.dataset.bound){car.dataset.bound='1';
  pv.onclick=()=>go(-1);nx.onclick=()=>go(1);
  tr.addEventListener('scroll',()=>requestAnimationFrame(update),{passive:true});
  tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
  addEventListener('resize',update)}
 update()}
// ===== Shop page: advanced filters (type, price range, size, colour, occasion) =====
const ALLSZ=['XS','S','M','L','XL','XXL'];
const OCC_L={everyday:'Everyday',work:'Work',night:'Evenings out',travel:'Travel'};
const COL_L={monochrome:'Black & white',neutrals:'Neutrals',earth:'Earth tones',bold:'Bold colours'};
const COL_SW={monochrome:'linear-gradient(135deg,#382E28 50%,#fff 50%)',neutrals:'#E3D5CA',earth:'#B87A64',bold:'#A63D40'};
const OCC_BY_TYPE={turtleneck:['work','everyday','night'],jacket:['work','night'],shirt:['work','everyday'],hoodie:['everyday','travel'],tshirt:['everyday','travel'],trousers:['work','everyday','night']};
const occOf=p=>(p.occasions&&p.occasions.length)?p.occasions:(OCC_BY_TYPE[kind(p)]||[]);
const sizesOf=p=>(p.sizes&&p.sizes.length)?p.sizes:ALLSZ; // a product with no sizes listed matches every size
const PRICE_Q=[['Under $100',0,100],['$100 – $250',100,250],['$250 – $400',250,400],['$400 and above',400,'']];
const F={g:'all',types:[],sizes:[],colors:[],occ:[],min:'',max:'',q:'',s:'featured'};
const flip=(a,v)=>{const i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)};
function pass(p,skip){
 if(skip!=='g'&&F.g!=='all'&&p.gender&&p.gender!=='unisex'&&p.gender!==F.g)return false;
 if(skip!=='types'&&F.types.length&&!F.types.includes(kind(p)))return false;
 if(skip!=='sizes'&&F.sizes.length&&!F.sizes.some(s=>sizesOf(p).includes(s)))return false;
 if(skip!=='colors'&&F.colors.length&&!F.colors.includes(p.color||''))return false;
 if(skip!=='occ'&&F.occ.length&&!F.occ.some(o=>occOf(p).includes(o)))return false;
 if(F.min!==''&&p.price<Number(F.min))return false;
 if(F.max!==''&&p.price>Number(F.max))return false;
 if(F.q&&!(p.name+' '+p.tag).toLowerCase().includes(F.q))return false;
 return true}
const countFor=(facet,val)=>live().filter(p=>pass(p,facet)).filter(p=>facet==='types'?kind(p)===val:facet==='sizes'?sizesOf(p).includes(val):facet==='colors'?(p.color||'')===val:occOf(p).includes(val)).length;
const fchip=(facet,val,label,on,extra='')=>{const n=countFor(facet,val);return `<button type="button" class="fchip ${on?'on':''}" data-f="${facet}" data-v="${val}" ${n===0&&!on?'disabled':''}>${extra}${label}<em>${n}</em></button>`};
function drawFilters(){const el=$('#filters');if(!el)return;const L=live(),pr=L.map(p=>p.price),lo=pr.length?Math.min(...pr):0,hi=pr.length?Math.max(...pr):0;
 if(!el.dataset.ready){el.dataset.ready='1'; // the frame (and the price boxes) is built once, so typing is never interrupted
  el.innerHTML=`<div class="fhead"><b>Filters</b><button type="button" class="fclear" data-clear="1">Clear all</button></div>
  <div class="fg2"><h4>Gender</h4><div class="fchips" id="fg-g"></div></div>
  <div class="fg2"><h4>Type</h4><div class="fchips" id="fg-types"></div></div>
  <div class="fg2"><h4>Price range</h4><div class="fprice"><label>Min ($)<input id="pmin" type="number" min="0" inputmode="numeric"></label><label>Max ($)<input id="pmax" type="number" min="0" inputmode="numeric"></label></div><div class="fchips" id="fg-price" style="margin-top:10px"></div></div>
  <div class="fg2"><h4>Size</h4><div class="fchips" id="fg-sizes"></div></div>
  <div class="fg2"><h4>Colour</h4><div class="fchips" id="fg-colors"></div></div>
  <div class="fg2"><h4>Occasion</h4><div class="fchips" id="fg-occ"></div></div>`}
 const types=Object.keys(LABEL).filter(t=>L.some(p=>kind(p)===t)),cols=Object.keys(COL_L).filter(c=>L.some(p=>p.color===c));
 $('#fg-g').innerHTML=[['all','Everyone'],['men','Men'],['women','Women']].map(([v,l])=>`<button type="button" class="fchip ${F.g===v?'on':''}" data-f="g" data-v="${v}">${l}</button>`).join('');
 $('#fg-types').innerHTML=types.map(t=>fchip('types',t,LABEL[t],F.types.includes(t))).join('');
 $('#fg-price').innerHTML=PRICE_Q.map(([l,a,b])=>`<button type="button" class="fchip ${String(F.min)===String(a)&&String(F.max)===String(b)?'on':''}" data-pr="${a}-${b}">${l}</button>`).join('');
 $('#fg-sizes').innerHTML=ALLSZ.map(s=>fchip('sizes',s,s,F.sizes.includes(s))).join('');
 $('#fg-colors').innerHTML=cols.map(c=>fchip('colors',c,COL_L[c],F.colors.includes(c),`<i class="sw" style="background:${COL_SW[c]}"></i>`)).join('');
 $('#fg-occ').innerHTML=Object.keys(OCC_L).map(o=>fchip('occ',o,OCC_L[o],F.occ.includes(o))).join('');
 const pm=$('#pmin'),px=$('#pmax');pm.placeholder=lo;px.placeholder=hi;
 if(document.activeElement!==pm)pm.value=F.min;if(document.activeElement!==px)px.value=F.max}
function drawActive(){const el=$('#active');if(!el)return;const a=[];
 if(F.g!=='all')a.push(['g','',F.g==='men'?'Men':'Women']);
 F.types.forEach(v=>a.push(['types',v,LABEL[v]]));F.sizes.forEach(v=>a.push(['sizes',v,'Size '+v]));F.colors.forEach(v=>a.push(['colors',v,COL_L[v]]));F.occ.forEach(v=>a.push(['occ',v,OCC_L[v]]));
 if(F.min!==''||F.max!=='')a.push(['price','',(F.min!==''?'$'+F.min:'$0')+' – '+(F.max!==''?'$'+F.max:'any price')]);
 if(F.q)a.push(['q','','“'+F.q+'”']);
 el.innerHTML=a.length?a.map(([f,v,l])=>`<button type="button" class="fchip on" data-rm="${f}" data-v="${esc(v)}">${esc(l)} ×</button>`).join('')+'<button type="button" class="fclear" data-clear="1">Clear all</button>':''}
function drawGrid(){const g=$('#grid');if(!g)return;let L=live().filter(p=>pass(p));
 if(F.s==='low')L=[...L].sort((a,b)=>a.price-b.price);else if(F.s==='high')L=[...L].sort((a,b)=>b.price-a.price);else if(F.s==='name')L=[...L].sort((a,b)=>a.name.localeCompare(b.name));
 $('#count').textContent=L.length+(L.length===1?' product':' products');
 g.className='row all';g.innerHTML=L.length?L.map(p=>cardHTML(p)).join(''):'<div class="empty" style="grid-column:1/-1">No products match these filters.<br><br><button type="button" class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" data-clear="1">Clear all filters</button></div>';drawActive()}
function drawProducts(){if(PG!=='products')return;drawFilters();drawGrid()}
function bindShop(){if(PG!=='products')return;
 const gp=new URLSearchParams(location.search).get('gender')||(sess&&sess.style&&sess.style.gender)||'';
 F.g=gp==='male'||gp==='men'?'men':gp==='female'||gp==='women'?'women':'all';
 const clear=()=>{Object.assign(F,{g:'all',types:[],sizes:[],colors:[],occ:[],min:'',max:'',q:''});$('#q').value='';drawProducts()};
 const click=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.clear){clear();return}
  if(b.dataset.pr){const [a,z]=b.dataset.pr.split('-');F.min=a;F.max=z;drawProducts();return}
  if(b.dataset.rm){const f=b.dataset.rm,v=b.dataset.v;if(f==='g')F.g='all';else if(f==='price'){F.min='';F.max=''}else if(f==='q'){F.q='';$('#q').value=''}else flip(F[f],v);drawProducts();return}
  if(b.dataset.f){const f=b.dataset.f,v=b.dataset.v;if(f==='g')F.g=v;else flip(F[f],v);drawProducts()}};
 $('#filters').onclick=click;$('#active').onclick=click;$('#grid').onclick=e=>{if(e.target.closest('[data-clear]'))clear()};
 const price=()=>{F.min=$('#pmin').value;F.max=$('#pmax').value;drawGrid()};
 $('#filters').oninput=e=>{if(e.target.id==='pmin'||e.target.id==='pmax')price()};
 $('#filters').onchange=e=>{if(e.target.id==='pmin'||e.target.id==='pmax'){price();drawFilters()}};
 $('#q').oninput=e=>{F.q=e.target.value.trim().toLowerCase();drawGrid()};
 $('#sort').onchange=e=>{F.s=e.target.value;drawGrid()};
 const tg=$('#ftog');if(tg)tg.onclick=()=>$('#filters').classList.toggle('open');
 const op=$('#sort option[value=foryou]');if(op)op.remove()}
// ===== Page: cart =====
function drawCart(){const box=$('#cart-box');if(!box)return;
 if(fixCart()){saveCart();toast('Some items are no longer available and were removed from your bag.')}
 if(!count()){box.innerHTML='<div class="empty">Your bag is empty.<br><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="products.html">Continue shopping</a></div>';return}
 box.innerHTML='<div>'+cartLines().map(l=>`<div class="ln"><div class="th" style="background:url(&quot;${esc(encodeURI(srcFor(l.p)))}&quot;) center/cover no-repeat,radial-gradient(ellipse at 50% 20%,#F5F1EB,#E3D5CA)"></div><div class="m"><b>${esc(l.p.name)}</b><small>${esc(l.p.tag)}${l.size?' · Size '+esc(l.size):''}</small><div class="q"><button data-d="-1" data-k="${esc(l.k)}">−</button><span>${l.q}</span><button data-d="1" data-k="${esc(l.k)}">+</button></div></div><div style="text-align:right"><b>${money(l.p.price*l.q)}</b><br><button class="rm" data-r="${esc(l.k)}">Remove</button></div></div>`).join('')+`</div><div class="sum"><div><span>Subtotal</span><span>${money(total())}</span></div><div><span>Shipping</span><span>Free</span></div><div class="t"><span>Total</span><span>${money(total())}</span></div><p class="cpnote">Have a coupon? You can enter it at checkout.</p><button class="btn" id="co">Checkout</button></div>`}
// ===== Page: profile =====
const STEPS=['Pending','Accepted','Shipped','Delivered'];
function timeline(o){const h=o.history||[],at=x=>{const e=h.filter(y=>y.status===x).pop();return e?new Date(e.at).toLocaleDateString():''};
 if(o.status==='Rejected')return `<div class="tl"><span class="st done">Placed<small>${at('Pending')}</small></span><span class="st bad">Rejected<small>${at('Rejected')}</small></span></div>`;
 const idx=STEPS.indexOf(o.status);return '<div class="tl">'+STEPS.map((x,i)=>`<span class="st ${i<=idx?'done':''}">${x}<small>${i<=idx?at(x):''}</small></span>`).join('')+'</div>'}
function orderCard(o){const p=o.payment||{},pay=p.method==='online'?(p.status==='paid'?'Paid online':'Awaiting online payment'):p.method==='upi'?(p.status==='paid'?'Paid by UPI':p.status==='verifying'?'UPI payment awaiting confirmation':'UPI payment pending'):(p.status==='paid'?'Paid':'Pay on delivery');
 return `<div class="oc2"><div class="oh"><div><b class="oid">${esc(o.id)}</b>${badge(o.status)}<small>${esc(new Date(o.date).toLocaleString())}</small></div><div class="op"><b>${money(o.total)}</b><small>${esc(pay)}</small></div></div>${timeline(o)}<div class="oi">${itemsTxt(o)}</div>${o.tracking?`<div class="oi"><b>Tracking number:</b> ${esc(o.tracking)}</div>`:''}${o.discount?`<div class="oi">Coupon ${esc(o.coupon)}: − ${money(o.discount)}</div>`:''}${o.shipping?`<div class="oi">Ship to ${esc(o.shipping.name)}, ${esc(o.shipping.city)}</div>`:''}<div class="acts" style="justify-content:flex-start;margin-top:12px"><a class="pill mag" href="invoice.html?order=${encodeURIComponent(o.id)}">Invoice</a>${p.method==='online'&&p.status!=='paid'?`<button class="pill" data-pay="${esc(o.id)}">Pay now</button>`:''}</div>${p.method==='upi'&&p.status!=='paid'?`<div class="utr"><p class="oi">${payCfg&&payCfg.upi?'Pay '+money(o.total)+' to <b>'+esc(payCfg.upi.id)+'</b>, then enter the transaction ID:':'Enter the transaction ID of your UPI payment:'}${p.status==='verifying'?' (reference '+esc(p.ref)+' received, awaiting confirmation)':''}</p><div class="ck-cp"><input data-utrin="${esc(o.id)}" placeholder="UPI transaction ID" maxlength="24" value="${esc(p.ref||'')}"><button class="pill" data-utrgo="${esc(o.id)}">${p.status==='verifying'?'Update reference':'Submit reference'}</button></div></div>`:''}</div>`}
function drawProfile(){if(!payCfg)ensurePay().then(()=>{if(PG==='profile')drawProfile()});if(!$('#p-n'))return;const u=sess;
 $('#p-n').textContent=u.n;const rl=$('#p-role');if(rl)rl.textContent=u.admin?'Administrator':'Member';$('#p-e').textContent=u.e;$('#p-i').textContent=u.n.trim()[0].toUpperCase();$('#p-in').value=u.n;
 $('#p-b').textContent=count();$('#p-v').textContent=money(total());$('#p-s').textContent=new Date(u.s).toLocaleDateString(undefined,{month:'short',year:'numeric'});
 $('#p-orders').innerHTML='<label>Order history</label>'+(orders.length?orders.map(orderCard).join(''):'<div class="empty">You have no orders yet.</div>');drawStyleBox();drawAddress()}
function drawStyleBox(){const el=$('#p-foryou');if(!el)return;
 if(!hasStyle()){el.innerHTML='<label>Your style profile</label><div class="empty">Tell us your style and we will suggest pieces for you.<br><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="style.html">Take the style quiz</a></div>';return}
 el.innerHTML='<label>Your style profile</label><div class="sumrow" style="justify-content:flex-start">'+STYLE.summary(sess.style).map(([k,v])=>`<span class="chp"><b>${esc(k)}:</b> ${esc(v)}</span>`).join('')+'</div><label>Picked for you</label><div class="row all" id="p-picks" style="margin-top:6px"></div><div class="acts" style="justify-content:flex-start;margin-top:18px"><a class="pill mag" href="style.html">Edit style profile</a><button class="pill" id="sc">Delete style data</button></div>';
 drawFor($('#p-picks'),3)}

// ===== Auth forms =====
const nextPage=()=>{const n=new URLSearchParams(location.search).get('next');return /^[a-z-]+\.html$/.test(n||'')?n:'profile.html'};
const busy=(f,on)=>{$('button[type=submit]',f).disabled=on};
// ----- Sign in / sign up with Google (Google Identity Services) -----
function loadGsi(){return new Promise(res=>{if(window.google&&google.accounts&&google.accounts.id)return res(true);const s_=document.createElement('script');s_.src='https://accounts.google.com/gsi/client';s_.async=true;s_.onload=()=>res(true);s_.onerror=()=>res(false);document.head.appendChild(s_);setTimeout(()=>res(false),8000)})}
async function onGoogle(resp){const er=$('#g-err');er.className='err';er.textContent='Signing you in with Google…';
 const r=await api('googleLogin',{credential:resp&&resp.credential});
 if(!r.ok){er.textContent=r.err||'Google sign-in failed. Please try again.';return}
 er.textContent='';setSess(r,true);toast((r.created?'Welcome, ':'Welcome back, ')+r.name.split(' ')[0]);
 setTimeout(()=>location.href=r.created?'style.html':nextPage(),700)}
async function googleSetup(){const sec=$('#g-sec');if(!sec)return;
 const isFile=location.protocol==='file:',local=isFile||/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname),note=$('#g-err'),box=$('#g-btn');
 const cfg=await api('authConfig'),id=cfg&&cfg.ok?cfg.googleClientId:'';
 if(!id){if(local){sec.style.display='';note.className='gnote';note.textContent='Developer note: Google sign-in is not set up yet. Put your Google Client ID in GOOGLE_CLIENT_ID in Code.gs and deploy a new version. Visitors will not see this section until then.'}return}
 sec.style.display='';
 if(isFile){note.className='gnote';note.textContent='Google sign-in does not work when this page is opened as a file. Open the site from http://localhost or from your hosted address.';return}
 if(!await loadGsi()||!window.google){note.className='gnote';note.textContent='Google sign-in could not be loaded. Check your internet connection and reload the page.';return}
 google.accounts.id.initialize({client_id:id,callback:onGoogle,ux_mode:'popup',auto_select:false,cancel_on_tap_outside:true});
 google.accounts.id.renderButton(box,{theme:'outline',size:'large',shape:'pill',text:PG==='signup'?'signup_with':'signin_with',logo_alignment:'left',width:Math.min(340,Math.max(220,(sec.clientWidth||320)-4))})}
function bindAuth(){
 const fs=$('#f-sign'),fl=$('#f-login');
 if(fs)fs.onsubmit=async e=>{e.preventDefault();const n=$('#s-n').value.trim(),em=$('#s-em').value.trim().toLowerCase(),pw=$('#s-pw').value,er=$('#s-err');
  if(n.length<2)return er.textContent='Enter your full name.';if(!/^\S+@\S+\.\S+$/.test(em))return er.textContent='Enter a valid email address.';
  if(pw.length<6)return er.textContent='Password must be at least 6 characters.';if(pw!==$('#s-pw2').value)return er.textContent='Passwords do not match.';
  busy(fs,1);er.textContent='Creating your account…';const r=await api('signup',{name:n,email:em,pw:await hpw(em,pw)});busy(fs,0);
  if(!r.ok)return er.textContent=r.err||'Something went wrong. Please try again.';
  setSess(r,true);toast('Welcome, '+r.name.split(' ')[0]);setTimeout(()=>location.href=r.admin?'admin.html':'style.html',700)};
 if(fl)fl.onsubmit=async e=>{e.preventDefault();const em=$('#l-em').value.trim().toLowerCase(),er=$('#l-err');
  if(!em||!$('#l-pw').value)return er.textContent='Enter your email and password.';
  busy(fl,1);er.textContent='Signing you in…';const r=await api('login',{email:em,pw:await hpw(em,$('#l-pw').value)});busy(fl,0);
  if(!r.ok)return er.textContent=r.err||'Something went wrong. Please try again.';
  setSess(r,true);toast('Welcome back, '+r.name.split(' ')[0]);setTimeout(()=>location.href=r.admin?'admin.html':nextPage(),700)};
 googleSetup().catch(e=>console.error('AURA:',e));
 if($('#p-save')){$('#p-save').onclick=async()=>{const n=$('#p-in').value.trim();if(n.length<2)return $('#p-err').textContent='Name is too short.';
  const r=await api('updateName',{...cred(),name:n});if(!r.ok)return $('#p-err').textContent=r.err||'Could not save your changes.';
  $('#p-err').textContent='';sess.n=n;saveLocal();nav();drawProfile();toast('Profile updated')};
  $('#p-out').onclick=()=>{api('logout',cred());clear();toast('Signed out');setTimeout(()=>location.href='index.html',500)}}}

window.AURA={prod,live,kind,cardHTML,srcFor,imgFor,sizesOf,occOf,keyOf,splitK,addToCart,saveCart,hpw,stars,heart,payOrder,toggleWish,LABEL,COL_L,OCC_L,ALLSZ,api,cred,esc,money,toast,badge,itemsTxt,clear,setStyle,drawFor,sess:()=>sess};

// ===== Scroll-to-top button (all pages) =====
function setupToTop(){if($('#totop'))return;
 const b=document.createElement('button');b.id='totop';b.type='button';b.tabIndex=-1;b.setAttribute('aria-label','Scroll to top');b.setAttribute('aria-hidden','true');b.setAttribute('data-cur','Top');
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.500 11.500 12 5l6.500 6.500"/></svg>';document.body.appendChild(b);
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let on=false;
 const upd=()=>{const s=scrollY>Math.min(400,innerHeight*.6);if(s===on)return;on=s;b.classList.toggle('show',s);b.tabIndex=s?0:-1;b.setAttribute('aria-hidden',String(!s))};
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
 b.onclick=()=>{if(smooth)tgt=0;else scrollTo({top:0,behavior:reduce?'auto':'smooth'})}} // the site's own smooth scroll when it is active, the browser's otherwise

// ===== Show / hide password (every password field, including ones added later) =====
const EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.600 5.700A10.800 10.800 0 0 1 12 5.500C18.400 5.500 22 12 22 12a17.600 17.600 0 0 1-3.200 4.100M6.600 6.800A17.700 17.700 0 0 0 2 12s3.600 6.500 10 6.500c1.600 0 3-.4 4.300-.9M9.900 9.900a3 3 0 0 0 4.200 4.200"/></svg>';
function enhancePasswords(root){$$('input[type=password]',root||document).forEach(inp=>{if(inp.dataset.pw)return;inp.dataset.pw='1';
 const wrap=document.createElement('span');wrap.className='pw-wrap';inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(inp);
 const lab=inp.closest('label');if(lab&&!inp.hasAttribute('aria-label')){const t=[...lab.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').trim();if(t)inp.setAttribute('aria-label',t)} // keeps the field's name clean for screen readers
 const b=document.createElement('button');b.type='button';b.className='pw-eye';b.setAttribute('aria-label','Show password');b.setAttribute('aria-pressed','false');b.innerHTML=EYE;wrap.appendChild(b);
 const set=show=>{inp.type=show?'text':'password';b.setAttribute('aria-pressed',String(show));b.setAttribute('aria-label',show?'Hide password':'Show password');b.innerHTML=show?EYE_OFF:EYE};
 b.addEventListener('mousedown',e=>e.preventDefault());                               // the cursor stays in the field
 b.onclick=()=>{const a=inp.selectionStart,z=inp.selectionEnd;set(inp.type==='password');inp.focus();try{inp.setSelectionRange(a,z)}catch(e){}};
 if(inp.form)inp.form.addEventListener('submit',()=>set(false))})}                      // never left visible after submitting
function watchPasswords(){enhancePasswords();
 new MutationObserver(ms=>{if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1&&(n.matches('input[type=password]')||n.querySelector('input[type=password]')))))enhancePasswords()}).observe(document.body,{childList:true,subtree:true});
 addEventListener('pagehide',()=>$$('input[data-pw]').forEach(i=>{if(i.type==='text')i.type='password'}))}

// ===== Boot =====
const safe=f=>{try{f()}catch(e){console.error('AURA:',e)}};
function paint(){safe(nav);safe(drawHome);safe(drawProducts);safe(drawCart);safe(drawCheckout);safe(()=>{if(sess)drawProfile()})}
safe(nav);safe(foot);safe(bindAuth);safe(bindShop);safe(watchPasswords);safe(setupToTop);
if((PG==='login'||PG==='signup')&&sess){location.replace(PG==='login'?nextPage():'profile.html')}
else if(PG==='checkout'&&!sess){location.replace('login.html?next=checkout.html')}
else if((PG==='profile'||PG==='style')&&!sess){location.replace('login.html')}
else{paint();if(PG==='style')safe(()=>STYLE.mountQuiz(window.AURA));if(PG==='admin'){if(window.AURA_ADMIN)safe(AURA_ADMIN);else{const g=$('#admin-gate');if(g)g.innerHTML='<b>The admin script (js/admin.js) could not be loaded.</b><br>Check that the file exists in the js folder.'}}
 window.AURA.ready=Promise.all([loadCat(),loadMe()]).then(()=>{
  if((PG==='profile'||PG==='style')&&!sess){location.replace('login.html');return}
  if(PG==='checkout'&&!sess){location.replace('login.html?next=checkout.html');return}
  paint();if(PG==='home'&&location.hash==='#feat')setTimeout(()=>sc('feat'),200)});
 if(PG==='home'&&location.hash==='#feat')setTimeout(()=>sc('feat'),300);
 window.AURA.ready.then(()=>{if(window.AURA_EXTRA&&['product','wishlist','forgot','invoice'].includes(PG))try{AURA_EXTRA(PG)}catch(e){console.error('AURA:',e)}})}
setTimeout(()=>$$('.rv').forEach(e=>io.observe(e)),50);
})();