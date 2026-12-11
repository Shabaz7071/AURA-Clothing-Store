
// Particles + cinematic parallax camera
const c=document.getElementById('fx'),x=c.getContext('2d'),hero=document.getElementById('hero')||document.documentElement;
let W,H,dpr=Math.min(devicePixelRatio||1,2);
function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
size();addEventListener('resize',size);
const P=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random()*.9+.1,vx:(Math.random()-.5)*.25,vy:-Math.random()*.3-.05,p:Math.random()*6}));
let mx=0,my=0,tx=0,ty=0;
addEventListener('pointermove',e=>{tx=e.clientX/W-.5;ty=e.clientY/H-.5});
function loop(t){
  const s=t/1000;
  const ax=tx||Math.sin(s*.25)*.5, ay=ty||Math.cos(s*.2)*.3; // auto camera drift when idle
  mx+=(ax-mx)*.04;my+=(ay-my)*.04;
  hero.style.setProperty('--px',mx.toFixed(3));hero.style.setProperty('--py',my.toFixed(3));
  x.clearRect(0,0,W,H);
  for(const q of P){
    q.x+=q.vx+mx*q.z*.6;q.y+=q.vy;
    if(q.y<-10||q.x<-10||q.x>W+10){q.x=Math.random()*W;q.y=H+10}
    const a=(.25+.35*Math.sin(s*1.2+q.p))*q.z, r=q.z*2.2;
    const g=x.createRadialGradient(q.x,q.y,0,q.x,q.y,r*5);
    g.addColorStop(0,`rgba(184,122,100,${(a*.55).toFixed(3)})`);g.addColorStop(1,'rgba(184,122,100,0)');
    x.fillStyle=g;x.beginPath();x.arc(q.x,q.y,r*5,0,7);x.fill();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
