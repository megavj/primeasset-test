/* 보험노트 10 · 크리스마스 */
(() => {
  'use strict';
  const CONFIG={"pc":{"w":2172,"h":724,"ink":[77,113,975,335],"underline":[583,328,961,335],"letters":[[78,116,158,189],[161,113,235,197],[244,114,323,197],[347,114,418,197],[427,115,506,197],[509,114,592,197],[592,120,669,188],[675,170,694,201],[80,229,158,312],[157,229,231,311],[237,229,308,312],[335,229,403,312],[412,229,483,312],[488,230,563,312],[581,229,654,312],[657,229,729,312],[733,229,809,311],[814,231,878,312],[887,231,960,312],[958,291,974,308]],"book":[1435,267,1887,683],"stamp":[1586,354,1773,446],"spine":[1565,269,1869,282,1881,296,1886,336,1793,648,1772,670,1731,682,1452,646,1435,625,1440,600,1558,284],"pen":[531,464,883,618],"tip":[533,616,862,484],"globe":[1035,140,430,469],"candle":[1944,82,171,315],"bell":[1708,25,149,220],"assets":{"desk":"desk-pc.avif","detail":"detail-pc.webp","masks":"masks-pc.webp"},"masks":{"distant":[0,0,428,357,1,1],"socket":[433,0,430,409,0,0],"windows0":[0,414,108,73,54,252],"windows1":[113,414,68,43,293,190],"windows2":[186,414,50,59,305,274],"book":[241,414,452,416,0,0],"candle":[698,414,98,222,37,60],"holder":[0,835,171,65,0,250],"ink":[0,905,898,222,0,0],"stand":[0,1132,149,220,0,0],"pen":[154,1132,350,154,1,0],"stamp":[509,1132,177,92,0,0]},"detail":{"sphere":[0,0,430,424,0,0],"base":[0,429,308,86,61,383],"bell":[313,429,76,89,12,22],"clapper":[394,429,21,19,40,103],"knot":[0,523,51,33,25,29]}},"mobile":{"w":1122,"h":1402,"ink":[64,52,801,454],"underline":[65,445,598,453],"letters":[[66,57,165,145],[170,52,261,155],[268,54,363,155],[388,54,475,156],[483,56,577,156],[581,54,679,156],[679,63,770,144],[776,122,800,161],[70,187,166,289],[165,187,257,288],[265,188,353,289],[387,188,471,289],[484,188,572,289],[578,189,672,288],[66,320,164,425],[168,321,266,426],[273,319,375,425],[380,321,466,426],[480,321,577,426],[577,399,600,422]],"book":[65,839,651,1367],"stamp":[259,946,503,1069],"spine":[274,839,628,858,646,879,648,925,540,1318,498,1360,455,1367,83,1318,64,1296,71,1260,228,853],"pen":[744,987,1015,1201],"tip":[745,1199,1001,1003],"globe":[615,343,458,499],"candle":[77,529,150,276],"bell":[312,505,185,273],"assets":{"desk":"desk-mobile.avif","detail":"detail-mobile.webp","masks":"masks-mobile.webp"},"masks":{"book":[0,0,586,528,0,0],"distant":[0,533,456,380,1,1],"socket":[0,918,458,435,0,0],"windows0":[463,918,115,77,57,269],"windows1":[583,918,73,45,312,203],"windows2":[661,918,53,63,325,292],"ink":[0,1358,737,402,0,0],"candle":[0,1765,86,195,33,53],"holder":[91,1765,150,57,0,219],"stand":[246,1765,185,273,0,0],"pen":[436,1765,270,214,1,0],"stamp":[0,2043,244,123,0,0]},"detail":{"sphere":[0,0,458,451,0,0],"base":[0,456,327,91,66,408],"bell":[332,456,93,109,16,28],"clapper":[430,456,25,23,50,128],"knot":[0,570,63,39,31,37]}}};
// All coordinates stay in the source artwork, even on a high density display.
function createScene(canvas, cfg, assets, m) {
  const {w,h,letters,book,ink,stamp}=cfg;
  const {min,max,abs,sin,cos,exp,sqrt,PI,hypot,floor}=Math, tau=2*PI;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const period=(n,d)=>n-d*floor(n/d);
  const amp=m?1.28:1, duration=m?1.34:1;
  const g=canvas.getContext('2d',{alpha:false});
  function surface(width,height) {
    const c=document.createElement('canvas');
    c.width=Math.ceil(width);c.height=Math.ceil(height);
    const p=c.getContext('2d');
    if(!p)throw Error('Canvas unavailable');
    return p;
  }
  function random(seed) {
    return ()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  }
  function ramp(grad,stops){
    for(const [p,c] of stops)grad.addColorStop(p,c);
    return grad;
  }
  function glow(stops,side=64) {
    const p=surface(side,side),r=side*.5;
    p.fillStyle=ramp(p.createRadialGradient(r,r,0,r,r,r),stops);
    p.fillRect(0,0,side,side);
    return p.canvas;
  }
  function spot(p,im,x,y,rx,ry,opacity) {
    if(opacity<=.002)return;
    p.globalAlpha=min(1,opacity);
    p.drawImage(im,x-rx,y-ry,rx*2,ry*2);
    p.globalAlpha=1;
  }
  const warm=glow([[0,'#fff7ca'],[.18,'#ffe5aaca'],[.52,'#ffbe5b51'],[1,'#ffac3100']],224);
  const gold=glow([[0,'#fffdef'],[.16,'#fffbd9e8'],[.47,'#ffbb4096'],[1,'#ffae3000']]);
  const shade=glow([[0,'#4b3244d0'],[.58,'#40263857'],[1,'#4a334000']],132);
  const frost=glow([[0,'#f0f8ff'],[.44,'#f4faff92'],[1,'#fcfcff00']]);
  function plate(p,key,dx=0,dy=0,mode='source-over') {
    const atlas=cfg.masks[key]?'masks':'detail';
    const [u,v,a,b,x,y]=cfg[atlas][key];
    if(mode!=='source-over')p.globalCompositeOperation=mode;
    p.drawImage(assets[atlas],u,v,a,b,x+dx,y+dy,a,b);
    if(mode!=='source-over')p.globalCompositeOperation='source-over';
  }
  const cut=(p,key,x=0,y=0)=>plate(p,key,x,y,'destination-in');
  const omit=(p,key,x=0,y=0)=>plate(p,key,x,y,'destination-out');
  const clear=p=>p.clearRect(0,0,w,h);
  const [X,Y,D,H]=cfg.globe, R=D*.5, gx=X+R, gy=Y+R, scale=D/1112;
  const [cx,cy,cw,ch]=cfg.candle, wx=cx+cw*.512,wy=cy+cw*.411;
  const [bx,by,bw,bh]=cfg.bell, pinX=209*bw/621,pinY=111*bh/916;
  let taps=[],trail=[],low=false;
  function latest(t,key) {
    for(let j=taps.length-1;j>=0;j--)if(taps[j].key===key)return t-taps[j].t;
    return 100;
  }
  function envelope(age,life,rise=.095){
    return ease(age/rise)*ease((1-age/life)*1.21);
  }
  // Several impulses can act on the same pendulum. Bound their sum without
  // resetting the swing when a second touch arrives.
  function forces(t) {
    let tilt=0, bell=0, drag=0, burst=0, current=0, cross=0,lift=0,wind=0;
    for(const p of taps) {
      const dt=t-p.t;
      if(dt<0)continue;
      const u=dt/duration;
      if(p.key==='bell') {
        bell+=sin(dt*7.33)*exp(-u*1.22);
        drag+=sin(dt*10.6-.79)*ease(dt/.1)*exp(-u*1.59);
      }
      const age=dt-p.delay;
      if(age<0)continue;
      const force=p.key==='globe'?1:p.key==='wall'?.35:p.key==='candle'?.2:.1;
      const impulse=p.dir*force;
      tilt+=impulse*sin(age*8.17)*exp(-age*1.85/duration);
      current+=impulse*(1-exp(-age*2.37))*ease((5.7-age/duration)/3.5);
      burst+=force*envelope(age,4.6*duration,.31);
      wind+=p.dir*(p.key==='candle'?1.4:force*.44)*sin(age*6.4)*exp(-age*1.77/duration);
    }
    for(const p of trail){
      const dt=t-p.t, val=exp(-dt*3.3)*p.intensity;
      const close=.24+.76*ease(1-hypot(p.x-gx,p.y-gy)/(D*1.9));
      cross+=val*p.vx*close;lift+=val*p.vy*close;
      wind+=val*(p.vx+.25*p.vy)*.39;
      bell+=val*p.vx*.096;
    }
    const sx=Math.tanh(cross*.56),sy=Math.tanh(lift*.56);
    return {tilt:(m?.131:.103)*Math.tanh(tilt*1.53+sx*.58),burst:Math.tanh(burst*1.6),
      spin:Math.tanh(current)*3.4+sx*.65, sy,sx,wind:Math.tanh(wind),
      swing:(m?.61:.51)*Math.tanh(bell*1.68),drag:.94*Math.tanh(drag*2.5)};
  }
  function candleState(t,f) {
    const dt=latest(t,'candle'), flash=envelope(dt,2.12*duration,.21);
    const pulse=.46*sin(5.44*t+.5)+.23*sin(11.9*t-1.2)+.16*sin(19.6*t+1)+.15*cos(3.11*t);
    const lean=.089*sin(7.13*t-1.47)+.091*sin(3.51*t-.4)+.049*cos(12.3*t)+.53*f.wind*amp;
    const length=min(m?.778:.796,.419+.099*pulse+.037*sin(3.18*t+1.26)+flash*(.17+.081*cos(10.14*dt))*amp)*cw;
    return {flash,pulse,lean,length,heat:clamp(.49+.44*pulse+.8*flash)};
  }

  // The sky has an occlusion mask made from the miniature silhouettes.
  // Front flakes use the same projection with a separate falloff at the snow bank.
  const bowl=g,depth=surface(D*.72,H*.72),lights=[];
  depth.scale(depth.canvas.width/D,depth.canvas.height/H);
  // The refracted rim and the wood socket are fixed. Seat the diorama
  // on an inner rotating disk whose colour tapers into the glass.
  const interior=surface(D,D);
  plate(interior,'sphere');
  interior.globalCompositeOperation='destination-in';
  interior.fillStyle=ramp(interior.createRadialGradient(R,R,0,R,R,R),
    [[0,'#fff'],[.89,'#fff'],[.926,'#ffffff00'],[1,'#ffffff00']]);
  interior.fillRect(0,0,D,D);
  // Keep the reflected pane of glass still over the revolving snowy scene.
  interior.globalCompositeOperation='destination-out';
  interior.fillStyle=ramp(interior.createRadialGradient(.19*D,.186*D,.205*D,.19*D,.186*D,.29*D),
      [[0,'#fff'],[1,'#ffffff00']]);
  interior.fillRect(0,0,D,D);
  const outer=surface(D,H);
  plate(outer,'sphere');cut(outer,'socket');
  for(let i=0;i<3;i++){
    const n='windows'+i,[,,width,height,x,y]=cfg.masks[n],l=surface(width,height);
    plate(l,n,-x,-y);
    l.globalCompositeOperation='source-in';
    l.fillStyle='#ffffd6';l.fillRect(0,0,D,H);
    lights.push([l.canvas,x,y]);
  }
  const bulbs=[[599,266],[621,258],[674,290],[640,349],[541,392],[671,485],[699,503],
    [608,567],[596,591],[688,727],[596,741],[573,465],[672,649],[554,689]];
  const houses=[[[382,693,46],[337,818,70],[232,811,22],[466,807,24]],
    [[884,519,35],[839,597,36],[914,593,41],[996,589,22]],
    [[916,737,40],[875,847,49],[962,845,44]]];
  function village(t,f) {
    const dt=latest(t,'globe');
    for(let j=0;j<houses.length;j++){
      const peak=envelope(dt-j*.156,2.27*duration,.16);
      const flicker=.27+.16*sin(t*(3.24+j*.69)+j*1.85)+.07*sin(7.13*t+4.6*j);
      const a=clamp(flicker+.8*peak);
      for(const [x,y,r] of houses[j]){
        const size=r*scale*(1.35+.77*peak);
        spot(bowl,gold,(x-64)*scale,(y-10)*scale,size,size*.93,.63*a);
      }
      bowl.globalAlpha=a*.95;
      bowl.drawImage(...lights[j]);bowl.globalAlpha=1;
    }
    for(let j=0;j<bulbs.length;j++){
      const [x,y]=bulbs[j],p=ease(.46+.44*sin(t*(1.91+j*.036)+j*7.4)+.21*sin(t*3.6+j));
      const a=clamp(p*p+.36*f.burst),r=(3.2+9.4*a)*scale*amp;
      spot(bowl,gold,(x-64)*scale,(y-10)*scale,r*1.35,r*1.35,a*.87);
    }
  }
  function smoke(t,f){
    for(let i=0;i<(low?13:24);i++){
      const u=period(t*.45+i/(low?13:24),1),v=t-u*1.42;
      const x=201+u*(44+28*sin(v*2.19)+21*sin(5.3*v)+58*f.sx);
      const y=511-197*u, r=(9+42*u)*scale;
      spot(depth,frost,x*scale,y*scale,r,r*1.74,.137*ease(u*13)*ease((1-u)*1.18));
    }
  }
  const crystals=[
    glow([[0,'#ffffff'],[.35,'#f5faffee'],[.72,'#dfebf771'],[1,'#dae9fe00']],24),
    glow([[0,'#fff'],[.5,'#ffffff'],[.69,'#f4fcfff2'],[.86,'#e3f0ff89'],[1,'#ffffff00']],24),
    glow([[0,'#fff'],[.37,'#fffffcfc'],[.63,'#f4fcffce'],[1,'#fbfcff00']],28)];
  const rand=random(92143);
  function makeSnow(n,level){
    return Array.from({length:n},(_,i)=>{
      const near=level===1||level===2&&i%3===0;
      return {a:rand()*tau,b:rand()*tau,cycle:rand(),radius:sqrt(rand())*.96,
        rate:(near?.142:.103)+rand()*(near?.15:.121),drift:.72+rand()*.69,
        width:(near?1.9:1.25)+rand()**1.76*(near?3.77:2.5),shape:.75+.6*rand(),bright:.63+.37*rand(),
        gather:level===2||i%6===1,front:near,soft:!near||i%5===0};
    });
  }
  const field=[makeSnow(151,0),makeSnow(159,1),makeSnow(338,2)];
  function snow(t,f,layer){
    const particles=field[layer], extra=layer===2;
    if(extra&&f.burst<.004)return;
    const count=Math.ceil(particles.length*(low?.58:f.dense?.75:1));
    const waves=[];
    if(extra){
      for(let j=taps.length-1;j>=0&&waves.length<3;j--){
        if(taps[j].key!=='globe')continue;
        const age=(t-taps[j].t)/duration;
        if(age>4.7)break;
        if(!waves.length||age-waves[waves.length-1]>.17)waves.push(age);
      }
      if(!waves.length)return;
    }
    for(let i=0;i<count;i++){
      const q=particles[i];
      let phase=period(q.cycle+t*q.rate,1);
      let alpha=ease(phase*9)*ease((1-phase)*9);
      let z=-.95+1.78*phase;
      let theta=q.a+t*q.drift*(q.front?.84:.62)+.32*sin(t*1.57+q.b)+f.spin*(.5+q.radius);
      let orbit=q.radius;
      if(extra){
        const age=waves[i%3]??waves[0];
        // A column of settled flakes rises from the foot and unfurls, with
        // wide variations in ascent, release height and settling time.
        const u=age-.21*q.cycle;
        if(u<0)continue;
        const rise=1-exp(-max(0,u)*(3.1+q.radius*3.4));
        const drop=clamp((u-.54)/(2.1+1.9*q.cycle));
        z=.742-rise*(.48+1.16*q.radius)*(1-drop);
        theta+=rise*2.23+u*(1.2+q.cycle);
        orbit=(.3+.62*abs(sin(q.b)))*(.36+.64*rise);
        alpha=f.burst*ease(u*8.3)*ease((1-drop)*3.1);
      }else if(q.gather){
        const turn=phase*tau;
        z=.79*cos(turn)-.029;
        orbit=.84+.1*sin(q.b+t*.74);
        theta+=.85*sin(turn);
        alpha=.76+.19*sin(t+q.b);
      }
      z+=.054*sin(theta*2.1+q.b)+.028*cos(t*2.26+q.a)+.15*f.sy;
      if(abs(z)>.95)continue;
      let u=orbit*sin(theta)+.061*sin(2.92*t+q.b)+.17*f.sx;
      u=max(-.976,min(.976,u))*sqrt(max(0,1-z*z));
      const rho=u*u+z*z;
      // Radial contraction and edge attenuation model the thick crystal rim.
      const proj=.994-.051*rho*rho;
      const x=R+u*R*proj,y=R+z*R*proj;
      const focus=.5+.5*cos(theta);
      const size=q.width*(.89+.29*focus)*(m?1.25:1.08)*(1+.16*f.burst);
      let factor=(layer===0?.68:1)*alpha*q.bright*(1-.72*ease((rho-.69)/.29));
      if(layer){
        const x0=x/scale,y0=y/scale;
        factor*=ease((963-y0)/84);
        if(y0>802&&abs(x0-631)<46)factor*=.48;
        if(x0<379&&y0<439)factor*=.42+.58*ease((x0+y0*.62-324)/80);
      }
      if(factor<.02)continue;
      const shape=q.shape+.13*sin(q.a+3.06*t);
      spot(layer?bowl:depth,crystals[q.soft?0:focus>.72?2:1],x,y,size*shape*(1-.26*u*u),size*(1-.2*z*z),factor);
    }
  }
  function globe(t,f,light){
    const rock=f.tilt, shift=rock*D*.061;
    g.save();g.translate(X+shift,Y+abs(shift)*.52);
    g.drawImage(outer.canvas,0,0);
    bowl.save();
    if(abs(rock)>.0001){
      bowl.translate(R,R);bowl.rotate(rock);bowl.translate(-R,-R);
      bowl.drawImage(interior.canvas,0,0);
    }
    village(t,f);
    clear(depth);smoke(t,f);snow(t,f,0);cut(depth,'distant');
    bowl.drawImage(depth.canvas,0,0,D,H);
    snow(t,f,1);snow(t,f,2);
    bowl.restore();
    const glimmer=.14+.45*light.heat+.19*f.burst;
    // The room's reflected highlight stays on the outer glass as the model rocks.
    const side=m?-1:1;
    bowl.save();bowl.beginPath();bowl.arc(R,R,.98*R,0,tau);bowl.clip();
    bowl.save();bowl.translate(R+side*(R*.854+2.5*light.lean),R*.56);bowl.rotate(-side*.49);
    spot(bowl,warm,0,0,26,78,glimmer*.68);
    spot(bowl,gold,0,0,5.7,28+light.pulse*6,glimmer);
    bowl.restore();
    spot(bowl,frost,.213*D,.198*D,62,53,.07+.38*f.burst);
    bowl.restore();
    g.restore();
    plate(g,'base',X,Y);
  }
  function streak(p,mid,y,wide,height,a,cool=false) {
    const hue=cool?'#e4efff':'#ffe399';
    p.fillStyle=ramp(p.createLinearGradient(mid-wide,y+height*.5-wide*.29,mid+wide,y+height*.5+wide*.29),[
      [0,hue+'00'],[.25,hue+'27'],[.438,hue+'88'],[.505,'#fffef5f6'],
      [.588,hue+'94'],[.74,hue+'36'],[1,hue+'00']]);
    p.globalAlpha=clamp(a);p.fillRect(mid-wide-height*.35,y,wide*2+height*.7,height);p.globalAlpha=1;
  }
  // A joint at the small metal loop, with a second, delayed joint for the clapper.
  const brass=surface(bw,bh),standLight=surface(bw,bh);
  function bell(t,f,light){
    const dt=latest(t,'bell'), impact=envelope(dt,1.56*duration);
    const angle=.039*sin(2.57*t+1.2)+.018*sin(3.86*t-.6)+(f.swing<0?.47*f.swing:f.swing);
    const tip=.17*sin(2.57*t-.14)+f.drag;
    const reflect=light.heat;
    clear(brass);plate(brass,'bell');
    brass.globalCompositeOperation='source-atop';
    brass.globalAlpha=.15*reflect+.18*impact;brass.fillStyle='#ffb13c';brass.fillRect(0,0,bw,bh);
    brass.globalAlpha=1;
    streak(brass,pinX+bw*(sin(t*2.57+.6)*.097+angle*.29+.079),0,bw*.135,bh*.5,
        .23+.34*reflect+.48*impact);
    brass.globalCompositeOperation='source-over';
    brass.save();brass.beginPath();brass.rect(0,437/916*bh,bw,bh);brass.clip();
    brass.translate(pinX,432*bh/916);brass.rotate(tip);brass.translate(-pinX,-432*bh/916);
    plate(brass,'clapper');brass.restore();
    plate(brass,'knot');
    g.save();
    g.translate(bx+pinX,by+pinY);g.rotate(angle);
    g.drawImage(brass.canvas,-pinX,-pinY);
    g.restore();
    if(impact>.003||light.flash>.004){
      clear(standLight);
      streak(standLight,bw*(.92-.78*ease(dt/.92)),0,bw*.33,bh,impact*.63);
      spot(standLight,warm,bw*.68,bh*.45,bw,bh,.28*light.flash);
      cut(standLight,'stand');g.drawImage(standLight.canvas,bx,by);
    }
  }
  const roomLight=surface(Math.ceil(cw*3.8),Math.ceil(cw*3.55));
  const ox=Math.round(wx-roomLight.canvas.width*.5),oy=Math.round(wy-cw*1.16);
  // Cache the two broad pools of candlelight. The source intensity,
  // slant on the brass and narrow shadow move with the flame.
  function makeLight(p,desk){
    const x=wx-ox, y=wy-oy;
    if(desk)spot(p,warm,x+cw*.19,cy+ch-oy+8,cw*1.48,cw*.43,.86);
    else{
      spot(p,warm,x,y-.2*cw,cw*1.84,cw*1.56,.51);
      spot(p,warm,x,y-.2*cw,cw*.82,cw*.91,.87);
    }
    for(const n of ['ink','book','stand','holder','candle']){
      const [a,b]=cfg[n==='stand'?'bell':n==='holder'?'candle':n];omit(p,n,a-ox,b-oy);
    }
    return p.canvas;
  }
  const wallPool=makeLight(roomLight,false);
  const floorPool=makeLight(surface(roomLight.canvas.width,roomLight.canvas.height),true);
  const waxFalloff=surface(cw,ch);
  spot(waxFalloff,gold,cw*.49,cw*.46,cw*.61,cw*.8,.98);
  cut(waxFalloff,'candle');
  const brightWax=surface(cw,ch);
  spot(brightWax,warm,cw*.48,cw*.72,cw*.38,cw*1.17,.45);
  cut(brightWax,'candle');
  const brassRim=surface(cw,cw*.46);
  const rimY=ch-brassRim.canvas.height;
  function illuminate(l){
    const swing=l.lean*cw;
    g.globalAlpha=clamp(.104+l.heat*.36+l.flash*.53);
    g.drawImage(wallPool,ox,oy);
    g.globalAlpha=clamp(.27*l.heat+.4*l.flash);
    g.drawImage(floorPool,ox,oy);
    g.globalAlpha=1;
    // Keep the moving cast on the desk beneath the holder.
    const shadowX=wx-cw*.32-swing*.37;
    const reach=m?cw*.77:min(cw*.77,shadowX-book[2]-1);
    spot(g,shade,shadowX,cy+ch+cw*.034,reach,cw*.14,.06+l.heat*.048+l.flash*.225);
    g.globalAlpha=clamp(.36*l.heat+.61*l.flash);
    g.drawImage(waxFalloff.canvas,cx,cy);
    if(l.flash>.001){
      g.globalAlpha=l.flash;g.drawImage(brightWax.canvas,cx,cy);
    }
    g.globalAlpha=1;
    clear(brassRim);
    streak(brassRim,cw*(.38+l.lean*.61+l.pulse*.11),0,cw*.29,cw*.46,.27+l.heat*.35+l.flash*.45);
    cut(brassRim,'holder',0,-rimY);g.drawImage(brassRim.canvas,cx,cy+rimY);
  }
  function flame(t,l) {
    const a=l.length,b=cw*(.081+.012*l.pulse+.029*l.flash),lean=l.lean*a;
    g.save();
    g.translate(wx,wy);
    spot(g,gold,lean*.27,-a*.42,b*3.4,a*.92,.52+.26*l.heat);
    function tongue(height,r,slant,fill,offset=0) {
      const q=slant, r1=r*(1+.093*sin(17*t)),dy=offset,tip=dy-height;
      g.beginPath();g.moveTo(0,dy);
      g.bezierCurveTo(-r1*.93,dy-.016*height,-r*1.07,dy-.28*height,-r*.66+q*.23,dy-.53*height);
      g.bezierCurveTo(-r*.48+q*.54,dy-.74*height,q-r*.25,tip+.077*height,q,tip);
      g.bezierCurveTo(q+r*.24,tip+.09*height,q*.58+r*.66,dy-.64*height,q*.29+r*.83,dy-.45*height);
      g.bezierCurveTo(r*1.39,dy-.19*height,r*.73,dy,0,dy);
      g.fillStyle=fill;g.fill();
    }
    tongue(a,b,lean,ramp(g.createLinearGradient(0,0,0,-a),[
      [0,'#335b99a9'],[.06,'#649ad8db'],[.134,'#bfccf7ce'],[.23,'#ffd751fa'],
      [.45,'#fffbc5'],[.67,'#fffac4'],[.87,'#ffcb52'],[1,'#ed86218a']]));
    tongue(.81*a,b*.76,lean*.89,ramp(g.createLinearGradient(0,-a*.09,0,-a*.9),[
      [0,'#fffbd429'],[.18,'#ffffed'],[.74,'#fff'],[1,'#fff7aab3']]),-a*.096);
    // Short, dark carbon core. Its base coincides with the photographic wick.
    g.beginPath();g.moveTo(-cw*.015,cw*.046);
    g.quadraticCurveTo(-cw*.012,-cw*.07,cw*.031,-cw*.038);
    g.lineCap='round';g.lineWidth=cw*.019;g.strokeStyle='#43221a';g.stroke();
    spot(g,gold,cw*.028,-cw*.044,cw*.026,cw*.022,.82);
    g.restore();
  }

  // Only original coverage pixels are coloured. Leather and foil have distinct masks.
  const glints=['ink','pen','book','stamp'].map(key=>{
    const [x,y,r,b]=cfg[key],width=r-x,height=b-y;
    // The broad sheen uses fewer samples. The leather beneath remains full resolution.
    const step=key==='book'?2:1,p=surface(width/step,height/step);
    if(step>1)p.scale(1/step,1/step);
    return {key,x,y,r,b,width,height,p,step};
  });
  const powder=surface(254,266);
  function snowDust(t) {
    const done=new Set();
    for(let j=taps.length-1;j>=0&&done.size<4;j--) {
      const p=taps[j];
      if(p.key!=='letter')continue;
      const u=(t-p.t)/duration;
      if(u<0||u>1.18)continue;
      if(done.has(p.index))continue;
      done.add(p.index);
      clear(powder);
      const [x,y,r,b]=letters[p.index];
      const x0=x-72,y0=y-89;
      const pick=random(9231+p.index*917);
      for(let i=0;i<11;i++){
        const drift=pick(),speed=pick(),near=i%3===0;
        const v=clamp((u-i*.012)/(.88+.29*drift));
        const dx=x+(r-x)*drift+(i%2?1:-1)*(12+15*speed)*amp*(1-exp(-6.7*v))+8*sin(v*5+speed*3);
        const dy=(near?b-4:y+6)-(near?7:26+42*speed)*4*v*(1-v)+v*v*(near?47:74);
        const size=amp*(2.3+5.2*pick()**1.7);
        const a=ease(v*9)*ease((1-v)*2);
        spot(powder,shade,dx-x0+1,dy-y0+3,size*2.1,size*1.9,a*.13);
        spot(powder,crystals[2],dx-x0,dy-y0,size*1.25,size*1.3,a);
      }
      omit(powder,'ink',ink[0]-x0,ink[1]-y0);
      g.drawImage(powder.canvas,x0,y0);
    }
  }
  const letterTile=surface(120,120);
  function letterLight(hits,t,life){
    const done=new Set();
    for(let j=hits.length-1;j>=0;j--){
      const tap=hits[j];
      if(done.has(tap.index))continue;
      done.add(tap.index);
      const age=t-tap.t,u=age/life,a=envelope(age,life,.081);
      const [x,y,r,b]=letters[tap.index],gold=tap.index>=14;
      const p=letterTile;
      clear(p);
      p.fillStyle=gold?(m?'#513009':'#63400d'):(m?'#a14c12':'#8c4517');
      p.globalAlpha=a;p.fillRect(0,0,r-x,b-y);
      streak(p,(r-x)*(u*1.83+.086),0,max(13,(r-x)*.33),b-y,a*.44);
      cut(p,'ink',ink[0]-x,ink[1]-y);
      g.drawImage(p.canvas,0,0,r-x,b-y,x,y,r-x,b-y);
    }
  }
  function glint(t){
    for(const [i,item] of glints.entries()){
      const {key,x,y,width:W,height:B,p}=item;
      const phase=i===2?2:period(t-[.58,2.43,0,4.17][i],[8.4,7.2,1,8.97][i])/[1.82,1.41,1,1.66][i];
      const life=(i===0?1.43:1.34)*duration;
      const hits=taps.filter(q=>q.key===(i===0?'letter':i===1?'pen':'book')&&t-q.t<life);
      if(phase>1&&!hits.length)continue;
      if(i===0&&hits.length){letterLight(hits,t,life);continue;}
      clear(p);
      if(phase<=1&&!hits.length) {
        const l=i===0?letters[14][0]-x:0,top=i===0?letters[14][1]-y-5:0;
        p.save();p.beginPath();p.rect(l,top,W-l,B-top);p.clip();
        streak(p,l+(W-l)*(1.57*phase-.28),top,(W-l)*.264,B-top,
          (i===0?.44:.68)*ease(phase*6)*ease((1-phase)*6));
        p.restore();
      }
      if(hits.length){
          const tap=hits[hits.length-1],age=t-tap.t,u=age/life,a=envelope(age,life,.081);
          const dir=tap.x<x+W*.5?1:-1;
          const mid=tap.x-x+.29*(tap.y-y-B*.5),start=mid-dir*min(189,W*.41);
          const pos=i===3?W*(1.58*u-.23):age<.28?start+(mid-start)*age/.28:
            mid+(W*(dir>0?1.28:-.28)-mid)*ease((age-.28)/(life-.28)*1.22);
          if(i===1){
            p.fillStyle='#704e0b';p.globalAlpha=(m?.48:.41)*a;p.fillRect(0,0,W,B);
            streak(p,pos,0,W*(m?.188:.15),B,a*.82);
          } else if(i===2){
            p.fillStyle='#0c2138';p.globalAlpha=a*(m?.26:.15);p.fillRect(0,0,W,B);
            streak(p,pos,0,105*amp,B,a*(m?.36:.34),true);
            omit(p,'stamp',stamp[0]-x,stamp[1]-y);
          } else streak(p,pos,0,46*amp,B,.69*a);
      }
      p.globalAlpha=1;
      cut(p,key);g.drawImage(p.canvas,x,y,p.canvas.width*item.step,p.canvas.height*item.step);
    }
    snowDust(t);
  }
  function segment(x,y,x1,y1,x2,y2) {
    const u=x2-x1,v=y2-y1,l=clamp(((x-x1)*u+(y-y1)*v)/(u*u+v*v));
    return hypot(x-x1-l*u,y-y1-l*v);
  }
  function inside(x,y,polygon) {
    let yes=false;
    for (let i=0,j=polygon.length-2;i<polygon.length;j=i,i+=2) {
      const a=polygon[i],b=polygon[i+1],c=polygon[j],d=polygon[j+1];
      if ((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) yes=!yes;
    }
    return yes;
  }


  // Prepaint the shaded and sunlit sides together. The ends taper to zero.
    const breeze=(()=>{
      const g=surface(320,112);
      const shade=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#8f7a5a00'],[.32,'#8f7a5a4a'],[.57,'#8c765468'],[1,'#9a866600']]);
      const lit=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#fffdf400'],[.33,'#fffdf4df'],[.57,'#ffffff'],[1,'#fffdf400']]);
      for(const [l,y,len,bend,size,a] of [[58,30,150,-17,4,.3],[0,53,320,-38,11,.62],[150,88,138,-13,4,.26]]){
        for(const [dy,k,opacity] of [[8,2.6,.1],[6,1.5,.17],[0,1.7,.3],[0,.9,.8]]){
          const z=y+dy,w=size*k;
          g.globalAlpha=a*opacity;g.fillStyle=dy?shade:lit;
          g.beginPath();g.moveTo(l,z);
          g.bezierCurveTo(l+.35*len,z+bend-w,l+.65*len,z-bend-w,l+len,z);
          g.bezierCurveTo(l+.65*len,z-bend+w,l+.35*len,z+bend+w,l,z);g.fill();
        }
      }
      return g.canvas;
    })();
    function gust(g,x,y,angle,len,height,strength){
      if(strength<.01)return;
      g.save();g.translate(x,y);g.rotate(angle);
      spot(g,breeze,0,0,len*.5,height*.5,strength);g.restore();
    }
  // Keep the broad wind texture small. One mask protects all fixed objects.
  const air=surface(w/2,h/2),protection=surface(w/2,h/2);
  protection.scale(.5,.5);
  for(const n of ['ink','book','pen','stand','holder','candle']){
    const [x,y]=cfg[n==='holder'?'candle':n==='stand'?'bell':n];
    plate(protection,n,x,y);
  }
  air.scale(.5,.5);
  function breezeInput(t) {
    let show=false,left=w,right=0,top=h,bottom=0;
    function wind(p,x,y,angle,len,height,strength){
      if(strength<.01)return;
      const rx=(abs(cos(angle))*len+abs(sin(angle))*height)*.5+4;
      const ry=(abs(sin(angle))*len+abs(cos(angle))*height)*.5+4;
      left=min(left,x-rx);top=min(top,y-ry);right=max(right,x+rx);bottom=max(bottom,y+ry);
      gust(p,x,y,angle,len,height,strength);
    }
    for(const p of taps.slice(-7)){
      const u=(t-p.t)/(1.27*duration);
      if(p.key!=='wall'||u<0||u>=1)continue;
      if(!show){air.clearRect(0,0,w,h);show=true;}
      const a=ease(u*16)*ease((1-u)*1.51);
      const len=(155+187*ease(u*1.48))*amp,H=(71+65*ease(u*1.97))*amp;
      const y=min(h-H*.47,max(H*.47,p.y-8*sin(u*PI)));
      const x=min(w-len*.49,max(len*.49,p.x+p.dir*39*u));
      wind(air,x,y,-.061*p.dir,len,H,a);
      const j=ease((t-p.t)/(p.delay+.39)),v=sin(j*PI);
      wind(air,p.x+(gx-p.x)*j,p.y+(gy-p.y)*j-31*v,Math.atan2(gy-p.y,gx-p.x),
           216*amp,67*amp,v*a*.74);
    }
    for(let j=trail.length-1;j>=max(0,trail.length-3);j--){
      const p=trail[j],u=t-p.t;
      if(u<0||u>.55||p.intensity<.08)continue;
      if(!show){air.clearRect(0,0,w,h);show=true;}
      const z=u*218*p.intensity;
      wind(air,p.x+p.vx*z,p.y+p.vy*z,Math.atan2(p.vy,p.vx),87+145*p.intensity,40+38*p.intensity,
        ease(1-u/.55)*p.intensity*.6/(trail.length-j));
    }
    if(!show||right<=left||bottom<=top)return;
    const x=floor(max(0,left)/2),y=floor(max(0,top)/2);
    const width=Math.ceil(min(w,right)/2)-x,height=Math.ceil(min(h,bottom)/2)-y;
    air.globalCompositeOperation='destination-out';
    air.drawImage(protection.canvas,x,y,width,height,x*2,y*2,width*2,height*2);
    air.globalCompositeOperation='source-over';
    g.drawImage(air.canvas,x,y,width,height,x*2,y*2,width*2,height*2);
  }
  function locate(x,y){
    let index=-1,distance=Infinity;
    for(let i=0;i<letters.length;i++){
      const [l,u,r,v]=letters[i],dx=max(0,l-x,x-r),dy=max(0,u-y,y-v);
      if(dx<(m?22:14)&&dy<(i>=14?34:m?18:12)&&dx*dx+dy*dy<distance){
        index=i;distance=dx*dx+dy*dy;
      }
    }
    if(index>=0)return {key:'letter',index};
    if(inside(x,y,cfg.spine))return {key:'book'};
    if(segment(x,y,...cfg.tip)<(m?49:34))return {key:'pen'};
    if(hypot(x-gx,y-gy)<R+15*amp||abs(x-gx)<.4*D&&y>Y+.81*D&&y<Y+H+13*amp)return {key:'globe'};
    const margin=m?22:14;
    if(x>bx-margin&&x<bx+bw+margin&&y>by-margin&&y<by+bh+margin)return {key:'bell'};
    if(x>cx-margin&&x<cx+cw+margin&&y>cy-margin*1.55&&y<cy+ch+margin)return {key:'candle'};
    return {key:'wall'};
  }
  function tap(u,v,t){
    const x=u*w,y=v*h,hit=locate(x,y);
    const delay=hit.key==='wall'?min(.45,.09+hypot(gx-x,gy-y)/2750):0;
    taps.push({...hit,x,y,t,delay,dir:x<=gx?1:-1});
    if(taps.length>24)taps.shift();
    return hit.key;
  }
  function move(u,v,vx,vy,t){
    const speed=hypot(vx*w,vy*h);
    if(speed<9)return;
    const last=trail[trail.length-1];
    if(last&&t-last.t<.022)trail.pop();
    trail.push({x:u*w,y:v*h,vx:vx*w/speed,vy:vy*h/speed,intensity:clamp(speed/(m?820:1580)),t});
    if(trail.length>9)trail.shift();
  }
  function draw(t) {
    taps=taps.filter(p=>t-p.t<8.1);trail=trail.filter(p=>t-p.t<1.23);
    const f=forces(t),light=candleState(t,f);
    // Under repeated taps, thin only the snow simulation, keeping all objects sharp.
    f.dense=taps.length>=5&&t-taps[taps.length-5].t<.85;
    g.drawImage(assets.desk,0,0);
    illuminate(light);
    breezeInput(t);
    globe(t,f,light);
    bell(t,f,light);
    flame(t,light);
    glint(t);
  }
  return {draw,tap,move,locate,reset(){taps=[];trail=[];},quality(flag){low=flag;}};
}

  // The responsive picture stays in place while this layer loads or is unavailable.
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.getElementById('bhnw') || !document.currentScript ||
      !window.IntersectionObserver || !window.matchMedia) return;
  const base = new URL('.', document.currentScript.src);
  const phone = matchMedia('(max-width:767px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.createElement('div');
  const stage = document.createElement('div');
  const branch = document.createElement('button');
  const control = document.createElement('button');
  hero.id = 'bhnw';
  stage.className = 'bhnw-stage';
  stage.setAttribute('aria-hidden', 'true');
  branch.type = control.type = 'button';
  branch.className = 'bhnw-branch';
  branch.setAttribute('aria-label', '스노볼 흔들기');
  control.className = 'bhnw-control';
  hero.append(stage, branch, control);
  section.appendChild(hero);

  let art, variant, ticket = 0, t = 0, paused = false, visible = false;
  let frame = 0, last, due, low = false, elapsed = 0, cost = 0, samples = 0, spare = 0;
  let down, previous;
  function cancel() { down = previous = null; }
  function sync() {
    const ready = !!art && !reduced.matches;
    hero.classList.toggle('ready', ready);
    hero.classList.toggle('running', ready && !paused);
    branch.disabled = !ready || paused;
    control.disabled = !ready;
    control.setAttribute('data-paused', String(paused));
    control.setAttribute('aria-label', paused ? '움직임 재생' : '움직임 멈춤');
    if (ready && !paused && visible && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      last = undefined;
      elapsed = samples = cost = spare = 0;
      cancel();
    }
  }
  function fallback() {
    art = null;
    sync();
    stage.replaceChildren();
  }
  function animate(ms) {
    if (last === undefined || ms >= due - 1) {
      const dt = last === undefined ? 0 : Math.max(0, ms - last);
      if (!dt || ms - due > 17) due = ms;
      due += 1000 / 60;
      last = ms;
      t += Math.min(dt, 80) / 1000;
      const began = performance.now();
      try {
        art.draw(t);
        cost += Math.min(35, performance.now() - began);
        elapsed += dt;
        samples++;
        if (elapsed >= 1000) {
          const fps = 1000 * samples / elapsed, mean = cost / samples;
          // Keep the native resolution. Only thin the simulation on slow devices.
          spare = fps > 52 && mean < 2.7 ? spare + 1 : 0;
          if (!low && (mean > 4 || fps < 42)) art.quality(low = true);
          else if (low && spare >= 4) art.quality(low = false);
          elapsed = samples = cost = 0;
        }
      } catch { fallback(); return; }
    }
    frame = requestAnimationFrame(animate);
  }
  async function prepare() {
    const id = ++ticket, small = phone.matches;
    const cfg = CONFIG[small ? 'mobile' : 'pc'];
    fallback();
    if (reduced.matches) return;
    try {
      const images = {};
      await Promise.all(Object.keys(cfg.assets).map(async key => {
        const img = new Image();
        img.src = new URL(cfg.assets[key], base).href;
        await img.decode();
        images[key] = img;
      }));
      if (id !== ticket || reduced.matches) return;
      const canvas = document.createElement('canvas');
      canvas.width = cfg.w;
      canvas.height = cfg.h;
      const next = createScene(canvas, cfg, images, small);
      low = false;
      next.quality(low);
      next.draw(t);
      canvas.addEventListener('contextlost', () => {
        if (id === ticket) fallback();
      });
      stage.replaceChildren(canvas);
      variant = cfg;
      art = next;
      sync();
    } catch {
      if (id === ticket) fallback();
    }
  }

  control.addEventListener('click', () => { paused = !paused; sync(); });
  function active(e) {
    return art && !paused && !reduced.matches && e.target !== control;
  }
  branch.addEventListener('click', e => {
    if (!active(e) || e.detail !== 0) return;
    const [x, y, w, h] = variant.globe;
    art.tap((x + .5 * w) / variant.w, (y + .44 * h) / variant.h, t);
  });
  function point(e) {
    const b = hero.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)),
      y: Math.max(0, Math.min(1, (e.clientY - b.top) / b.height)),
      cx: e.clientX, cy: e.clientY, ms: e.timeStamp, id: e.pointerId
    };
  }
  function near(p) { return Math.hypot(p.cx - down.cx, p.cy - down.cy) <= 9; }
  function brush(p) {
    const q = previous;
    previous = p;
    if (!q || p.id !== q.id || (p.x === q.x && p.y === q.y)) return;
    const dt = Math.max(8, Math.min(150, p.ms - q.ms)) / 1000;
    const speed = d => Math.max(-6, Math.min(6, d / dt));
    art.move(p.x, p.y, speed(p.x - q.x), speed(p.y - q.y), t);
  }
  // Touch scrolling and pinch zoom remain native. A cancelled touch never taps.
  hero.addEventListener('pointerdown', e => {
    cancel();
    if (!active(e) || !e.isPrimary || e.button !== 0) return;
    down = previous = point(e);
  }, {passive: true});
  hero.addEventListener('pointermove', e => {
    if (!active(e) || !e.isPrimary || (!down && e.pointerType === 'touch')) return;
    const p = point(e);
    if (down && !down.swipe) {
      if (near(p)) return;
      down.swipe = true;
    }
    brush(p);
  }, {passive: true});
  hero.addEventListener('pointerup', e => {
    if (active(e) && down && down.id === e.pointerId) {
      const p = point(e);
      if (!down.swipe && near(p)) art.tap(p.x, p.y, t);
      else brush(p);
    }
    cancel();
  }, {passive: true});
  hero.addEventListener('pointercancel', cancel);
  hero.addEventListener('pointerleave', cancel);

  window.__layers = {
    seek(seconds) {
      if (!Number.isFinite(seconds) || seconds < 0 || seconds > Number.MAX_SAFE_INTEGER)
        throw RangeError('Invalid time');
      paused = true;
      t = seconds;
      sync();
      if (!art) return;
      art.reset();
      low = false;
      art.quality(low);
      art.draw(t);
    },
    tap(x, y) {
      if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1 || y < 0 || y > 1)
        throw RangeError('Expected fractions from 0 to 1');
      if (!art) return null;
      const hit = art.tap(x, y, t);
      if (paused) { t += .28; art.draw(t); }
      return hit;
    }
  };
  new IntersectionObserver(entries => {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  }).observe(hero);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', prepare);
  phone.addEventListener('change', prepare);
  prepare();

})();
