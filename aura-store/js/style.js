// Style questionnaire (asked after sign-up) and the recommendation engine.
window.STYLE=(()=>{
const QUIZ=[
 {k:'gender',q:'Who are you shopping for?',t:'single',o:[['male','Men'],['female','Women'],['nonbinary','Non-binary'],['na','Prefer not to say']]},
 {k:'body_type',q:'How would you describe your build?',sub:'This only helps us suggest fits. Nothing is hidden from you.',t:'single',o:[['lean','Lean'],['athletic','Athletic'],['regular','Average'],['broad','Broad'],['curvy','Curvy'],['plus','Plus size'],['na','Prefer not to say']]},
 {k:'size',q:'What size do you usually wear?',t:'single',o:[['XS','XS'],['S','S'],['M','M'],['L','L'],['XL','XL'],['XXL','XXL']]},
 {k:'fit',q:'How do you like clothes to fit?',t:'single',o:[['slim','Slim'],['regular','Regular'],['relaxed','Relaxed'],['oversized','Oversized']]},
 {k:'styles',q:'Which styles speak to you?',sub:'Pick all that apply.',t:'multi',o:[['minimalist','Minimalist'],['streetwear','Streetwear'],['tailored','Tailored'],['casual','Casual'],['athleisure','Athleisure'],['edgy','Dark & edgy']]},
 {k:'colors',q:'Which colour palette do you prefer?',sub:'Pick all that apply.',t:'multi',o:[['monochrome','Black & white'],['neutrals','Neutrals'],['earth','Earth tones'],['bold','Bold colours']]},
 {k:'occasions',q:'What do you shop for most?',sub:'Pick all that apply.',t:'multi',o:[['everyday','Everyday'],['work','Work'],['night','Evenings out'],['travel','Travel']]},
 {k:'budget',q:'What is your usual budget per piece?',t:'single',o:[['u150','Under $150'],['150-300','$150 to $300'],['300+','$300 and above'],['any','No limit']]}
];
const LAB={};QUIZ.forEach(q=>{LAB[q.k]={};q.o.forEach(([v,l])=>LAB[q.k][v]=l)});
const TITLE={gender:'Shopping for',body_type:'Build',size:'Size',fit:'Fit',styles:'Styles',colors:'Palette',occasions:'Occasions',budget:'Budget'};
const FIT_BY_BODY={lean:['regular','oversized','relaxed'],athletic:['slim','regular'],regular:['slim','regular','relaxed','oversized'],broad:['regular','relaxed'],curvy:['regular','relaxed','slim'],plus:['relaxed','regular']};
const OCC={turtleneck:['work','everyday','night'],jacket:['work','night'],shirt:['work','everyday'],hoodie:['everyday','travel'],tshirt:['everyday','travel'],trousers:['work','everyday','night']};
const arr=v=>Array.isArray(v)?v:[];
const has=()=>false; // recommendations are off: the questionnaire only asks for gender
const names=(k,vs)=>arr(vs).map(v=>LAB[k][v]||v);
function summary(s){if(!s)return[];const out=[];
 Object.keys(TITLE).forEach(k=>{const v=s[k];if(Array.isArray(v)){if(v.length)out.push([TITLE[k],names(k,v).join(', ')])}else if(v&&v!=='na')out.push([TITLE[k],LAB[k][v]||v])});return out}
// Score one product for one style profile. Returns null when the product is for a different gender.
function score(p,s,kind){
 let sc=0,max=0;const why=[];
 if(s.gender==='male'||s.gender==='female'){max+=1;const want=s.gender==='male'?'men':'women';
  if(p.gender&&p.gender!=='unisex'&&p.gender!==want)return null;sc+=1}
 const ps=arr(p.styles),want=arr(s.styles),ov=want.filter(x=>ps.includes(x));
 max+=3*want.length;if(ov.length){sc+=3*ov.length;why.push('Matches your '+names('styles',ov).join(' & ').toLowerCase()+' style')}
 if(s.fit){max+=3;if(p.fit===s.fit){sc+=3;why.push(LAB.fit[p.fit]+' fit, as you like it')}}
 const bf=FIT_BY_BODY[s.body_type];
 if(bf){max+=1.5;if(bf.includes(p.fit)){sc+=1.5;if(p.fit!==s.fit)why.push('A '+p.fit+' fit works well for your build')}}
 if(arr(s.colors).length){max+=2;if(arr(s.colors).includes(p.color)){sc+=2;why.push('In your '+LAB.colors[p.color].toLowerCase()+' palette')}}
 const oc=arr(s.occasions);
 if(oc.length){max+=2;const o=(OCC[kind(p)]||[]).filter(x=>oc.includes(x));if(o.length){sc+=Math.min(2,o.length);why.push('Great for '+names('occasions',o).join(' & ').toLowerCase())}}
 if(s.budget&&s.budget!=='any'){max+=2;const pr=p.price,inb=s.budget==='u150'?pr<=150:s.budget==='150-300'?pr>=150&&pr<=300:pr>=300;
  if(inb){sc+=2;why.push('Within your budget')}else sc-=1}
 return{p,sc,why:why.slice(0,2),pct:max?Math.max(20,Math.min(99,Math.round(100*Math.max(0,sc)/max))):0};
}
function rank(list,s,kind){if(!has(s))return[];
 return list.map(p=>score(p,s,kind)).filter(Boolean).sort((a,b)=>b.sc-a.sc||a.p.price-b.p.price)}

// ----- questionnaire UI (gender only) -----
function mountQuiz(A){
 const root=document.getElementById('quiz'),q=QUIZ[0];
 root.innerHTML=`<div class="panel" style="max-width:640px"><div><h2 class="qq">${q.q}</h2>
  <div class="opts">${q.o.map(([v,l])=>`<button type="button" class="opt" data-v="${v}">${l}</button>`).join('')}</div>
  <p class="alt"><a href="products.html">Skip and browse everything</a></p></div></div>`;
 root.onclick=async e=>{
  const b=e.target.closest('.opt');if(!b||root.dataset.busy)return;root.dataset.busy='1';
  root.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b));
  const v=b.dataset.v,r=await A.api('saveStyle',{...A.cred(),style:{gender:v}});
  if(r.ok)A.setStyle(r.style);
  location.href='products.html?gender='+encodeURIComponent(v);
 };
}
return{QUIZ,has,rank,summary,mountQuiz};
})();
