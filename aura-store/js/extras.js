// Product page (sizes, reviews, similar items), wishlist, forgotten password and printable invoice.
window.AURA_EXTRA=function(page){
const A=window.AURA,{api,cred,esc,money,toast,prod,live,kind,cardHTML,srcFor,occOf,LABEL,COL_L,OCC_L,stars,heart}=A;
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const cap=t=>t?t[0].toUpperCase()+t.slice(1):'';
const SING={turtleneck:'turtleneck',hoodie:'hoodie',tshirt:'t-shirt',jacket:'jacket',shirt:'shirt',trousers:'trousers'};
const empty=(msg,link)=>`<div class="empty">${msg}<br><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="${link||'products.html'}">${link?'Go back':'Browse products'}</a></div>`;

function product(){
 const el=$('#pd'),id=new URLSearchParams(location.search).get('id'),p=prod(id);
 if(!p||p.active===false){el.innerHTML=empty('This product could not be found.');return}
 document.title=p.name+' — AURA';
 const sizes=p.sizes&&p.sizes.length?p.sizes:[],occ=occOf(p).map(o=>OCC_L[o]).filter(Boolean);
 const desc=p.description||`A ${p.fit||'regular'} fit ${SING[kind(p)]||'piece'}${p.color?' in '+(COL_L[p.color]||'').toLowerCase():''}, made for ${occ.join(', ').toLowerCase()||'every day'}.`;
 let size='',qty=1;
 el.innerHTML=`<div class="pd-grid"><div class="pd-img"><div class="pd-photo"><img src="${esc(encodeURI(srcFor(p)))}" alt="${esc(p.name)}" onerror="this.onerror=null;this.src=AURA_ART('${kind(p)}','${esc(p.id)}')"></div>${heart(p)}</div>
 <div class="pd-info"><small class="pd-tag">${esc(p.tag)}</small><h2>${esc(p.name)}</h2>
 <a class="pd-rate" href="#reviews">${p.ratingCount?`<span>${stars(p.rating)}</span>${p.rating} · ${p.ratingCount} ${p.ratingCount===1?'review':'reviews'}`:'No reviews yet'}</a>
 <p class="pd-price">${money(p.price)}</p><p class="pd-desc">${esc(desc)}</p>
 <ul class="pd-facts"><li><b>Fit</b>${esc(cap(p.fit))}</li><li><b>Colour</b>${esc(COL_L[p.color]||'—')}</li><li><b>Best for</b>${esc(occ.join(', ')||'—')}</li><li><b>Category</b>${esc((LABEL[kind(p)]||'').replace(/s$/,'')||'—')}</li></ul>
 ${sizes.length?`<div class="pd-sizes"><label>Size</label><div class="fchips" id="szs">${sizes.map(s=>`<button type="button" class="fchip size" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div><p class="err" id="szerr"></p></div>`:''}
 <div class="pd-buy"><div class="qty"><button type="button" id="qm" aria-label="Fewer">−</button><span id="qn">1</span><button type="button" id="qp" aria-label="More">+</button></div><button class="btn mag" id="addbag">Add to bag</button></div>
 <p class="pd-added" id="addok"></p></div></div>
 <section id="reviews" class="pd-sec"><h3 class="sec">Reviews</h3><div id="rv"><div class="nodata">Loading reviews…</div></div></section>
 <section class="pd-sec"><h3 class="sec">You may also like</h3><div class="row all" id="sim"></div></section>`;
 $('#szs')&&($('#szs').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;size=b.dataset.s;$$('#szs .fchip').forEach(x=>x.classList.toggle('on',x===b));$('#szerr').textContent=''});
 $('#qm').onclick=()=>{qty=Math.max(1,qty-1);$('#qn').textContent=qty};$('#qp').onclick=()=>{qty=Math.min(10,qty+1);$('#qn').textContent=qty};
 $('#addbag').onclick=()=>{if(sizes.length&&!size){$('#szerr').textContent='Please choose a size.';$('#szs').scrollIntoView({block:'center',behavior:'smooth'});return}
  A.addToCart(p.id,size,qty);$('#addok').innerHTML=`Added to your bag. <a href="cart.html">View bag</a> · <a href="checkout.html">Checkout</a>`};
 const sc=x=>(kind(x)===kind(p)?3:0)+(x.styles||[]).filter(s=>(p.styles||[]).includes(s)).length*2+(x.color&&x.color===p.color?1:0)+((x.gender===p.gender||x.gender==='unisex'||p.gender==='unisex')?1:0)-Math.abs(x.price-p.price)/1000;
 const sim=live().filter(x=>x.id!==p.id).sort((a,b)=>sc(b)-sc(a)).slice(0,4);
 $('#sim').innerHTML=sim.map(x=>cardHTML(x)).join('');
 loadReviews(p);
}
async function loadReviews(p){
 const box=$('#rv'),r=await api('reviews',{productId:p.id,...cred()});
 if(!r.ok){box.innerHTML='<div class="nodata">Reviews could not be loaded.</div>';return}
 const me=A.sess();let pick=r.mine?r.mine.rating:0;
 const form=r.canReview?`<div class="rv-form"><b>${r.mine?'Update your review':'Write a review'}</b><div class="star-in" id="sin">${[1,2,3,4,5].map(n=>`<button type="button" data-n="${n}" class="${n<=pick?'on':''}" aria-label="${n} star${n>1?'s':''}">★</button>`).join('')}</div><label>Your review (optional)<textarea id="rvt" maxlength="500">${esc(r.mine?r.mine.comment:'')}</textarea></label><div class="err" id="rve"></div><button class="btn mag" id="rvs" style="width:auto;display:inline-block;padding:14px 28px">${r.mine?'Save changes':'Post review'}</button></div>`
  :`<p class="nodata" style="padding:6px 0 18px;text-align:left">${me?'Only customers who bought this product can review it.':'<a href="login.html">Sign in</a> to review products you have bought.'}</p>`;
 box.innerHTML=`<div class="rv-sum"><span class="rv-big">${r.count?r.rating:'–'}</span><div><div class="rv-st">${stars(r.rating)}</div><small>${r.count} ${r.count===1?'review':'reviews'}</small></div></div>${form}`+
  (r.reviews.length?r.reviews.map(v=>`<div class="rv-item"><span class="rv-st">${stars(v.rating)}</span> <b>${esc(v.name)}</b><small>${esc(new Date(v.date).toLocaleDateString())}</small>${v.comment?`<p>${esc(v.comment)}</p>`:''}</div>`).join(''):'<div class="nodata" style="text-align:left">No reviews yet.</div>');
 if(r.canReview){$('#sin').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;pick=+b.dataset.n;$$('#sin button').forEach(x=>x.classList.toggle('on',+x.dataset.n<=pick))};
  $('#rvs').onclick=async()=>{if(!pick){$('#rve').textContent='Choose a rating from 1 to 5 stars.';return}const bt=$('#rvs');bt.disabled=true;
   const x=await api('addReview',{...cred(),productId:p.id,rating:pick,comment:$('#rvt').value});bt.disabled=false;
   if(x.ok){p.rating=x.rating;p.ratingCount=x.count;toast('Thank you! Your review was saved.');loadReviews(p)}else $('#rve').textContent=x.err||'Your review could not be saved.'}}
}

function wishlist(){
 if(!A.sess()){location.replace('login.html?next=wishlist.html');return}
 const el=$('#wl'),draw=()=>{const L=(A.sess().wish||[]).map(prod).filter(p=>p&&p.active!==false);
  el.innerHTML=L.length?`<div class="row all">${L.map(p=>cardHTML(p)).join('')}</div>`:`<div class="empty">Your wishlist is empty.<br>Tap the heart on any product to save it here.<br><br><a class="btn mag" style="display:inline-block;width:auto;padding:14px 28px" href="products.html">Browse products</a></div>`};
 draw();A.onWish=draw;
}

function forgot(){
 const el=$('#fg');let email='';
 const step1=(msg)=>{el.innerHTML=`<div class="panel"><div><form id="f1" novalidate><label>Email<input id="fe" type="email" autocomplete="email" value="${esc(email)}"></label><div class="err" id="fer">${esc(msg||'')}</div><button class="btn" type="submit">Send reset code</button></form><p class="alt"><a href="login.html">Back to sign in</a></p></div></div>`;
  $('#f1').onsubmit=async e=>{e.preventDefault();email=$('#fe').value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(email)){$('#fer').textContent='Enter a valid email address.';return}
   const b=e.target.querySelector('button');b.disabled=true;await api('forgotPassword',{email});step2()}};
 const step2=(msg)=>{el.innerHTML=`<div class="panel"><div><p class="ck-note">If an account exists for <b>${esc(email)}</b>, we have emailed an 8-digit code. It works for 15 minutes.</p><form id="f2" novalidate>
  <label>Reset code<input id="fc" inputmode="numeric" maxlength="8" autocomplete="one-time-code" placeholder="8 digits"></label><label>New password<input id="fp" type="password" autocomplete="new-password"></label><label>Confirm new password<input id="fp2" type="password" autocomplete="new-password"></label>
  <div class="err" id="fer">${esc(msg||'')}</div><button class="btn" type="submit">Set new password</button></form><p class="alt"><a href="#" id="again">Send a new code</a> · <a href="login.html">Back to sign in</a></p></div></div>`;
  $('#again').onclick=async e=>{e.preventDefault();await api('forgotPassword',{email});toast('If the email is registered, a new code was sent.')};
  $('#f2').onsubmit=async e=>{e.preventDefault();const code=$('#fc').value.trim(),pw=$('#fp').value,er=$('#fer');
   if(!/^\d{8}$/.test(code)){er.textContent='Enter the 8-digit code from the email.';return}
   if(pw.length<6){er.textContent='Password must be at least 6 characters.';return}if(pw!==$('#fp2').value){er.textContent='Passwords do not match.';return}
   const b=e.target.querySelector('button');b.disabled=true;er.textContent='Saving…';const r=await api('resetPassword',{email,code,pw:await A.hpw(email,pw)});b.disabled=false;
   if(!r.ok){er.textContent=r.err||'The password could not be changed.';return}
   el.innerHTML=`<div class="panel"><div class="c" style="text-align:center"><h3 class="ck-h">Password changed</h3><p class="alt">You can now sign in with your new password.</p><a class="btn mag" href="login.html" style="margin-top:18px">Go to sign in</a></div></div>`}};
 step1();
}

async function invoice(){
 const el=$('#inv');if(!A.sess()){location.replace('login.html');return}
 const id=new URLSearchParams(location.search).get('order');
 const r=await api('orderInvoice',{...cred(),orderId:id});
 if(!r.ok){el.innerHTML=empty(r.err==='forbidden'?'You do not have access to this invoice.':esc(r.err||'This invoice could not be found.'),'profile.html');return}
 const o=r.order,s=o.shipping||{},p=o.payment||{},pay=p.method==='online'?(p.status==='paid'?'Paid online':'Online payment pending'):p.method==='upi'?(p.status==='paid'?'Paid by UPI':'UPI payment '+(p.status==='verifying'?'awaiting confirmation':'pending'))+(p.ref?' ('+p.ref+')':''):(p.status==='paid'?'Paid (cash on delivery)':'Pay on delivery');
 document.title='Invoice '+o.id+' — AURA';
 el.innerHTML=`<div class="inv-doc"><div class="inv-top"><div><span class="inv-logo">AURA</span><small>Monochrome Elegance</small></div><div class="inv-meta"><b>INVOICE</b><span>${esc(o.id)}</span><span>${esc(new Date(o.date).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'}))}</span></div></div>
 <div class="inv-addr"><div><h4>Billed to</h4><p>${esc(r.customer.name)}<br>${esc(r.customer.email)}</p></div><div><h4>Ship to</h4><p>${s.name?esc(s.name)+'<br>'+esc(s.line)+'<br>'+esc(s.city)+', '+esc(s.state)+' '+esc(s.postal)+'<br>'+esc(s.country)+'<br>'+esc(s.phone):'—'}</p></div><div><h4>Payment</h4><p>${esc(pay)}<br>Status: ${esc(o.status)}${o.tracking?'<br>Tracking: '+esc(o.tracking):''}</p></div></div>
 <table class="inv-t"><thead><tr><th>Item</th><th>Size</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>${o.items.map(i=>`<tr><td>${esc(i.n)}</td><td>${esc(i.size||'—')}</td><td>${i.q}</td><td>${money(i.p)}</td><td>${money(i.p*i.q)}</td></tr>`).join('')}</tbody></table>
 <div class="inv-sum"><div><span>Subtotal</span><span>${money(o.subtotal)}</span></div>${o.discount?`<div><span>Coupon ${esc(o.coupon)}</span><span>− ${money(o.discount)}</span></div>`:''}<div><span>Shipping</span><span>Free</span></div><div class="inv-total"><span>Total</span><span>${money(o.total)}</span></div></div>
 <p class="inv-foot">Thank you for shopping with AURA.</p></div><div class="no-print c" style="margin-top:22px;text-align:center"><button class="btn mag" id="pr" style="width:auto;display:inline-block;padding:15px 34px">Print or save as PDF</button> <a class="btn g mag" style="width:auto;display:inline-block;padding:15px 34px" href="profile.html">Back to my orders</a></div>`;
 $('#pr').onclick=()=>window.print();
}
({product,wishlist,forgot,invoice})[page]();
};
