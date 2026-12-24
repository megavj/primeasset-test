(()=>{
'use strict';
const mq=matchMedia('(prefers-reduced-motion: reduce)');
const seen=new WeakSet();
function mount(img){
 if(seen.has(img))return;seen.add(img);
 let timer,raf,ani,canvas,visible=false;
 const stop=()=>{clearTimeout(timer);cancelAnimationFrame(raf);ani?.cancel();canvas?.remove()};
 function play(){
  stop(); if(!visible||mq.matches||document.hidden||!img.isConnected)return;
  const {width:w,height:h}=img.getBoundingClientRect();if(!w||!h)return;
  const c=canvas=document.createElement('canvas'),d=Math.min(3,devicePixelRatio||1);
  c.width=Math.ceil(w*2.6*d);c.height=Math.ceil(h*2.6*d);c.setAttribute('aria-hidden','true');c.className='premium-gold-spray';
  c.style.cssText=`position:fixed;pointer-events:none;z-index:2147483000;left:0;top:0;width:${w*2.6}px;height:${h*2.6}px`;
  const ctx=c.getContext('2d');if(!ctx)return;
  document.body.append(c);ctx.translate(c.width/2,c.height/2);ctx.scale(d,d);
  ani=img.animate({transform:["perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.001%) rotateY(-0.013deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.029%) rotateY(-0.309deg) scaleX(1) scale(0.9994)", "perspective(125px) translateY(0.113%) rotateY(-1.222deg) scaleX(1) scale(0.9975)", "perspective(125px) translateY(0.260%) rotateY(-2.849deg) scaleX(1) scale(0.9942)", "perspective(125px) translateY(0.460%) rotateY(-5.098deg) scaleX(1) scale(0.9898)", "perspective(125px) translateY(0.696%) rotateY(-7.757deg) scaleX(1) scale(0.9845)", "perspective(125px) translateY(0.943%) rotateY(-10.540deg) scaleX(1) scale(0.9790)", "perspective(125px) translateY(1.179%) rotateY(-13.125deg) scaleX(1) scale(0.9738)", "perspective(125px) translateY(1.381%) rotateY(-15.184deg) scaleX(1) scale(0.9693)", "perspective(125px) translateY(1.531%) rotateY(-16.408deg) scaleX(1) scale(0.9660)", "perspective(125px) translateY(1.616%) rotateY(-16.520deg) scaleX(1) scale(0.9641)", "perspective(125px) translateY(1.626%) rotateY(-15.290deg) scaleX(1) scale(0.9639)", "perspective(125px) translateY(1.558%) rotateY(-12.537deg) scaleX(1) scale(0.9654)", "perspective(125px) translateY(1.411%) rotateY(-8.135deg) scaleX(1) scale(0.9686)", "perspective(125px) translateY(1.191%) rotateY(-2.014deg) scaleX(1) scale(0.9735)", "perspective(125px) translateY(0.905%) rotateY(5.843deg) scaleX(1) scale(0.9799)", "perspective(125px) translateY(0.563%) rotateY(15.406deg) scaleX(1) scale(0.9875)", "perspective(125px) translateY(0.179%) rotateY(26.597deg) scaleX(1) scale(0.9960)", "perspective(125px) translateY(-0.236%) rotateY(39.304deg) scaleX(1) scale(1.0052)", "perspective(125px) translateY(-0.667%) rotateY(53.379deg) scaleX(1) scale(1.0148)", "perspective(125px) translateY(-1.101%) rotateY(68.649deg) scaleX(1) scale(1.0245)", "perspective(125px) translateY(-1.524%) rotateY(84.922deg) scaleX(1) scale(1.0339)", "perspective(125px) translateY(-1.925%) rotateY(101.994deg) scaleX(-1) scale(1.0428)", "perspective(125px) translateY(-2.293%) rotateY(119.651deg) scaleX(-1) scale(1.0510)", "perspective(125px) translateY(-2.620%) rotateY(137.680deg) scaleX(-1) scale(1.0582)", "perspective(125px) translateY(-2.899%) rotateY(155.872deg) scaleX(-1) scale(1.0644)", "perspective(125px) translateY(-3.124%) rotateY(174.022deg) scaleX(-1) scale(1.0694)", "perspective(125px) translateY(-3.293%) rotateY(191.940deg) scaleX(-1) scale(1.0732)", "perspective(125px) translateY(-3.405%) rotateY(209.450deg) scaleX(-1) scale(1.0757)", "perspective(125px) translateY(-3.460%) rotateY(226.393deg) scaleX(-1) scale(1.0769)", "perspective(125px) translateY(-3.459%) rotateY(242.628deg) scaleX(-1) scale(1.0769)", "perspective(125px) translateY(-3.407%) rotateY(258.035deg) scaleX(-1) scale(1.0757)", "perspective(125px) translateY(-3.308%) rotateY(272.517deg) scaleX(1) scale(1.0735)", "perspective(125px) translateY(-3.168%) rotateY(285.995deg) scaleX(1) scale(1.0704)", "perspective(125px) translateY(-2.992%) rotateY(298.413deg) scaleX(1) scale(1.0665)", "perspective(125px) translateY(-2.787%) rotateY(309.735deg) scaleX(1) scale(1.0619)", "perspective(125px) translateY(-2.560%) rotateY(319.944deg) scaleX(1) scale(1.0569)", "perspective(125px) translateY(-2.317%) rotateY(329.043deg) scaleX(1) scale(1.0515)", "perspective(125px) translateY(-2.066%) rotateY(337.048deg) scaleX(1) scale(1.0459)", "perspective(125px) translateY(-1.812%) rotateY(343.993deg) scaleX(1) scale(1.0403)", "perspective(125px) translateY(-1.561%) rotateY(349.922deg) scaleX(1) scale(1.0347)", "perspective(125px) translateY(-1.318%) rotateY(354.893deg) scaleX(1) scale(1.0293)", "perspective(125px) translateY(-1.088%) rotateY(358.970deg) scaleX(1) scale(1.0242)", "perspective(125px) translateY(-0.873%) rotateY(362.225deg) scaleX(1) scale(1.0194)", "perspective(125px) translateY(-0.677%) rotateY(364.736deg) scaleX(1) scale(1.0150)", "perspective(125px) translateY(-0.502%) rotateY(366.582deg) scaleX(1) scale(1.0111)", "perspective(125px) translateY(-0.348%) rotateY(367.844deg) scaleX(1) scale(1.0077)", "perspective(125px) translateY(-0.217%) rotateY(368.604deg) scaleX(1) scale(1.0048)", "perspective(125px) translateY(-0.108%) rotateY(368.939deg) scaleX(1) scale(1.0024)", "perspective(125px) translateY(-0.020%) rotateY(368.926deg) scaleX(1) scale(1.0004)", "perspective(125px) translateY(0.048%) rotateY(368.635deg) scaleX(1) scale(0.9989)", "perspective(125px) translateY(0.097%) rotateY(368.133deg) scaleX(1) scale(0.9978)", "perspective(125px) translateY(0.131%) rotateY(367.480deg) scaleX(1) scale(0.9971)", "perspective(125px) translateY(0.150%) rotateY(366.728deg) scaleX(1) scale(0.9967)", "perspective(125px) translateY(0.158%) rotateY(365.924deg) scaleX(1) scale(0.9965)", "perspective(125px) translateY(0.156%) rotateY(365.108deg) scaleX(1) scale(0.9965)", "perspective(125px) translateY(0.147%) rotateY(364.310deg) scaleX(1) scale(0.9967)", "perspective(125px) translateY(0.133%) rotateY(363.558deg) scaleX(1) scale(0.9970)", "perspective(125px) translateY(0.116%) rotateY(362.868deg) scaleX(1) scale(0.9974)", "perspective(125px) translateY(0.098%) rotateY(362.254deg) scaleX(1) scale(0.9978)", "perspective(125px) translateY(0.079%) rotateY(361.723deg) scaleX(1) scale(0.9982)", "perspective(125px) translateY(0.062%) rotateY(361.276deg) scaleX(1) scale(0.9986)", "perspective(125px) translateY(0.047%) rotateY(360.912deg) scaleX(1) scale(0.9990)", "perspective(125px) translateY(0.033%) rotateY(360.626deg) scaleX(1) scale(0.9993)", "perspective(125px) translateY(0.023%) rotateY(360.408deg) scaleX(1) scale(0.9995)", "perspective(125px) translateY(0.014%) rotateY(360.251deg) scaleX(1) scale(0.9997)", "perspective(125px) translateY(0.009%) rotateY(360.144deg) scaleX(1) scale(0.9998)", "perspective(125px) translateY(0.005%) rotateY(360.074deg) scaleX(1) scale(0.9999)", "perspective(125px) translateY(0.002%) rotateY(360.034deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.001%) rotateY(360.013deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(360.004deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(360.001deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(360.000deg) scaleX(1) scale(1.0000)", "perspective(125px) translateY(0.000%) rotateY(0.000deg) scaleX(1) scale(1.0000)"]},{duration:2700});
  const start=performance.now();
  function tick(now){
   const t=(now-start)/1000;
   if(!img.isConnected||t>3.65){stop();if(img.isConnected)timer=setTimeout(play,location.pathname.startsWith('/members/')?14350:6350);return}
   const r=img.getBoundingClientRect();c.style.transform=`translate3d(${r.left+r.width/2-w*1.3}px,${r.top+r.height/2-h*1.3}px,0)`;
   ctx.clearRect(-2*w,-2*h,4*w,4*h);if(t>=1)drawGold(ctx,t,w,h);
   raf=requestAnimationFrame(tick);
  }raf=requestAnimationFrame(tick);
 }
 const obs=new IntersectionObserver(([e])=>{visible=e.isIntersecting;play()});obs.observe(img);
 document.addEventListener('visibilitychange',play);mq.addEventListener('change',play);
}
function run(){if(!window.IntersectionObserver||!Element.prototype.animate)return;
 document.querySelectorAll('img[src$="/logo.svg"][width="30"],img.g-mark--shield').forEach(mount)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',run,{once:true});

function drawGold(ctx, t, width, height) { // caller clears the canvas each frame
  const bursts = [[1, 90, 1.2, 315, 100], [1.45, 120, 1.3, 225, 100], [1.95, 240, 1.55, 270, 360]];
  const golds = ['#ffe79a', '#ffd04a', '#eeb02b', '#c98a16'];
  const k = height / 256;
  const density = Math.min(1, Math.max(0.2, k));
  const size = Math.max(1, Math.sqrt(height / 33));
  const hash = n => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };
  const star = (x, y, r, alpha, color) => {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.fill();
  };
  ctx.save();
  bursts.forEach(([birth, count, life, angle, spread], b) => {
    const u = (t - birth) / life;
    if (u <= 0 || u >= 1) return;
    const ease = 1 - (1 - u) ** 2;
    const fade = Math.min(1, u * 10) * (1 - u) ** 0.8;
    for (let i = 0, n = Math.round(count * density); i < n; i++) {
      const s = b * 5000 + i * 7 + 1;
      const a = (angle + ((i * 0.618034) % 1 - 0.5) * spread) * Math.PI / 180;
      const d = (96 + (76 + 101 * hash(s)) * ease) * k;
      const tw = 0.5 + 0.5 * Math.sin(t * (12 + 10 * hash(s + 1)) + 6.2832 * hash(s + 2));
      const r = size * (1.2 + 2 * hash(s + 3) ** 2) * (0.6 + 0.4 * tw) * (1 - 0.35 * u);
      const x = Math.cos(a) * d, y = Math.sin(a) * d;
      star(x, y, r, fade * (0.35 + 0.65 * tw), golds[(hash(s + 4) * 4) | 0]);
      star(x, y, r * 0.5, fade * tw ** 4, '#fffdf0');
    }
  });
  ctx.restore();
}
})();
