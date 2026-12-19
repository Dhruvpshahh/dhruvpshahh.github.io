(() => {
  const pond = document.querySelector('.pond');
  const canvas = pond.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tau = Math.PI * 2;
  let seed = 351;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function layer(width, height) {
    const sheet = document.createElement('canvas');
    sheet.width = width * 2;
    sheet.height = height * 2;
    const brush = sheet.getContext('2d');
    brush.scale(2, 2);
    return brush;
  }
  function oval(c, x, y, a, b, color, angle = 0) {
    c.beginPath(); c.ellipse(x, y, a, b, angle, 0, tau); c.fillStyle = color; c.fill();
  }
  function line(c, shape, color, width = 1) {
    c.strokeStyle = color; c.lineWidth = width; c.stroke(new Path2D(shape));
  }
  function paint(c, shape, color) {
    c.fillStyle = color; c.fill(new Path2D(shape));
  }
  function texture(c, amount) {
    const pixels = c.getImageData(0, 0, c.canvas.width, c.canvas.height);
    for (let i = 0; i < pixels.data.length; i += 4) {
      if (!pixels.data[i+3]) continue;
      const grain = (random() - .5) * amount;
      for (let channel = 0; channel < 3; channel++) pixels.data[i+channel] += grain;
    }
    c.putImageData(pixels, 0, 0);
  }
  function fish(dark) {
    const c = layer(310, 156);
    c.translate(15, 78);
    c.lineCap = 'round';
    const ink = dark ? '#183a47' : '#e24318';
    const rust = dark ? '#385663' : '#f87324';
    const pearl = '#fff9eb';
    for (const side of [-1, 1]) {
      c.save(); c.scale(1, side);
      for (const [x, y, scale] of [[52,24,1],[135,14,.54]]) {
        c.save(); c.translate(x, y); c.scale(scale, scale);
        const fin = 'M-10 -4 Q-3 4 10 26 C17 38 38 42 48 39 Q58 37 46 25 C38 16 23 1 14 -8Z';
        paint(c, fin, dark ? '#5f8182ad' : '#f6be87bd');
        c.clip(new Path2D(fin));
        for (let ray=0; ray<17; ray++) {
          line(c,`M0 0 Q${10+ray*1.5} ${22-ray} ${15+ray*3.4} ${47-ray*.9}`,ray%2 ? '#fff6d8bf' : ink+'59', .5+random());
        }
        paint(c,'M-9 0 Q3 7 13 23L11 13 26 22 21 14 38 25 20 3Z',ink+'ab');
        c.restore();
      }
      c.save();c.translate(190,0);
      const tail='M-16 -6 C15 -5 18 12 42 21 C65 30 85 22 100 34 C83 8 53 5 32 0 Q20 -3 8 -8Z';
      paint(c,tail,dark ? '#455f6ae8' : '#f59a5dda');
      c.clip(new Path2D(tail));
      for(let ray=0;ray<20;ray++) {
        line(c,`M-5 0 C${25+ray} ${ray*1.6} 72 ${ray*1.3-4} 106 ${33+ray*.4}`,ray%3 ? ink+'95':'#fffee7ce',.6+random());
      }
      c.restore();
      line(c,'M8 7 Q-8 15 -9 26',ink,.9);
      line(c,'M7 10 Q-1 18 1 22',ink,.7);
      c.restore();
    }
    const body='M0 0 C0 -17 23 -32 57 -33 C120 -35 153 -10 199 -7 Q211 0 199 7 C151 12 120 33 57 33 C23 32 0 17 0 0';
    const gradient=c.createLinearGradient(0,-34,0,34);
    gradient.addColorStop(0,'#adc1bb');gradient.addColorStop(.24,'#f8f0d8');gradient.addColorStop(.58,pearl);gradient.addColorStop(1,'#b0bcb4');
    paint(c,body,gradient); c.save(); c.clip(new Path2D(body));
    function blot(cx,cy,rx,ry,color) {
      c.beginPath();
      for (let i=0;i<55;i++) {
        const angle=i*tau/55;
        const r=1+random()*.18+Math.sin(angle*4+cx)*.13+Math.cos(angle*7+cy)*.08;
        c.lineTo(cx+rx*Math.cos(angle)*r,cy+ry*Math.sin(angle)*r);
      }
      c.closePath();c.fillStyle=color;c.fill();
    }
    if (dark) {
      blot(24,-9,22,24,'#ed5921');blot(48,20,24,23,ink);blot(66,-18,19,26,rust);
      blot(98,-3,28,36,ink);blot(119,20,18,17,rust);blot(145,-11,22,14,'#ed5921');blot(170,6,21,22,ink);
      blot(70,5,11,9,'#ed5921');blot(42,-23,10,9,ink);blot(97,-9,13,22,'#112f3b');
    } else {
      blot(17,0,21,22,ink);blot(32,11,16,14,rust);blot(58,-19,21,21,ink);
      blot(91,10,24,26,'#f85c18');blot(83,26,15,14,'#e74010');blot(133,-9,19,17,ink);
      blot(158,12,12,7,rust);blot(185,-6,19,13,'#eb571e');blot(105,-24,8,8,'#ed4416');
      blot(22,-10,14,13,'#ff7221');blot(45,-17,9,7,'#f77528');
    }
    for(let spot=0;spot<70;spot++) {
      const x=20+random()*162, y=random()*58-29;
      if(Math.abs(y)>8)oval(c,x,y,.45+random()*2,.6+random()*2,random()>.55?ink+'ab':'#fff9ed9c');
    }
    for (let row=-5;row<=5;row++) {
      for (let col=0;col<19;col++) {
        const x=50+col*7+(row%2)*3.5, y=row*5.4;
        line(c,`M${x} ${y-4}q7 4 0 8`,random()>.5?'#fffde949':'#7837172b',.75);
      }
    }
    const sheen=c.createLinearGradient(0,-32,0,33);
    sheen.addColorStop(0,'#071d3347');sheen.addColorStop(.32,'#fff9df1f');sheen.addColorStop(.5,'#fffcdf24');sheen.addColorStop(.84,'#29140003');sheen.addColorStop(1,'#091f2e48');
    paint(c,body,sheen);
    paint(c,'M59 0Q87 -12 113 -5L143 -2Q88 6 59 0','#fff6d680');
    line(c,'M59 0Q111 -2 169 0','#fff5deaa',1.5);
    line(c,'M38 -23 Q52 -5 40 23','#aa542337');
    c.restore();
    for(const side of [-1,1]) {
      oval(c,21,side*23.5,4.8,3.3,'#f8dcaf',side*.46);
      oval(c,21,side*24,3.6,2.8,'#102830',side*.46);
      oval(c,20,side*24-.7,1,1,'white');
    }
    texture(c,34);
    return c.canvas;
  }
  const koi=[fish(false),fish(true)];
  const water=layer(600,490);
  function ripples(c,x,y,r,color) {
    for(let j=0;j<6;j++) {
      const a=random()*tau;
      c.beginPath();c.ellipse(x,y,r+j*6,r*.84+j*5,-.4,a,a+random()*3+1.5);
      c.strokeStyle=color;c.lineWidth=.7+random()*.8;c.stroke();
    }
  }
  function leaf(x,y,size,angle,shade) {
    const c=water;
    c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size*.89);
    const pad='M0 0L40 -6C41 -33 15 -41 -1 -38C-26 -41 -46 -19 -39 6C-39 25 -13 41 9 36Q35 36 40 9Z';
    paint(c,pad,shade);c.clip(new Path2D(pad));
    for(let j=0;j<18;j++) {
      c.rotate(tau/18);line(c,`M0 0Q${10+random()*20} ${random()*8-4} 39 0`,'#f4f4cd77',.7);
      paint(c,'M0 0L42 -5 42 4Z',j%3?'#d2d78312':'#122e3020');
    }
    oval(c,0,0,2,2,'#dbda99');c.restore();
  }
  for(const [x,y,r] of [[303,231,170],[312,228,192],[186,283,46],[433,179,37],[485,95,32],[118,370,21],[84,192,9],[505,316,12]])ripples(water,x,y,r,'#61999e68');
  for(let i=0;i<115;i++) {
    const a=random()*tau,r=98+random()*166;
    const x=300+Math.cos(a)*r,y=232+Math.sin(a)*r*.8;
    if(i%6===0){water.beginPath();water.arc(x,y,1+random()*3.5,0,tau);water.strokeStyle='#6e9ca69c';water.lineWidth=1;water.stroke()}
    else {const dot=.5+random()*1.6;oval(water,x,y,dot,dot, i%5?'#56888668':'#e57942ac')}
  }
  leaf(466,79,.89,2.3,'#739e83');leaf(513,112,.51,1.1,'#92ad7e');leaf(502,55,.32,3.3,'#a1b67d');
  leaf(125,361,.7,-.5,'#7aa18c');leaf(85,339,.4,2.2,'#aec08b');leaf(101,392,.34,.6,'#87a880');
  for(let i=0;i<13;i++) {
    const a=i*2.4, r=i<7?13:7;
    oval(water,483+Math.cos(a)*r,107+Math.sin(a)*r, r,5,i<7?'#eda195':'#ffdfc8',a);
  }
  oval(water,483,107,5,5,'#f9a733');texture(water,36);
  const petals=[[134,106],[147,98],[270,421],[494,272],[513,266],[75,234],[370,35],[401,368],[155,405],[333,349],[245,149]];
  const lake=document.querySelector('#lake');
  const expand=document.querySelector('#expand-pond');
  const swirls=[];
  let width=600,height=490,phase=0,last=0,frame,visible=false,feeds=0;
  let target,drag,fishState=[],moved=false;
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  function orbit(i,t) {
    const a=2.65+i*Math.PI-t*(i?.29:.33);
    return {x:width*(.5+.366*Math.cos(a)),y:height*(.49+.35*Math.sin(a*1.12+i*.26))};
  }
  function reset() {
    target=drag=null;
    swirls.length=0;
    fishState=koi.map((_,i)=>{
      const size=(i?.65:.74)*(lake.open?.87:1);
      const head=orbit(i,phase);
      const joints=[head];
      for(let j=1;j<=96;j++){
        const prev=joints[j-1],p=orbit(i,phase-j*.055);
        const a=Math.atan2(p.y-prev.y,p.x-prev.x);
        joints.push({x:prev.x+3*size*Math.cos(a),y:prev.y+3*size*Math.sin(a)});
      }
      return {joints,size,angle:Math.atan2(head.y-joints[1].y,head.x-joints[1].x)};
    });
  }
  // Steer the head, then follow its trail with fixed-length spine segments.
  function swim({joints,size,angle},i,dt) {
    const head=joints[0],goal=target||orbit(i,phase+1);
    const dx=clamp(goal.x+(target?(i?35:-35):0),44,width-44)-head.x;
    const dy=clamp(goal.y,44,height-44)-head.y;
    const turn=Math.atan2(dy,dx)-angle;
    const distance=Math.hypot(dx,dy);
    angle+=clamp(Math.atan2(Math.sin(turn),Math.cos(turn)),-3*dt,3*dt);
    fishState[i].angle=angle;
    const step=dt*Math.min(distance*2,target?Math.max(width,height)*.62:Math.max(width,height)*.28);
    head.x=clamp(head.x+Math.cos(angle)*step,32,width-32);
    head.y=clamp(head.y+Math.sin(angle)*step,32,height-32);
    let heading=angle+Math.PI;
    for(let j=1;j<joints.length;j++){
      const prev=joints[j-1],p=joints[j];
      const diff=Math.atan2(p.y-prev.y,p.x-prev.x)-heading;
      heading+=clamp(Math.atan2(Math.sin(diff),Math.cos(diff)),-.049,.049);
      p.x=prev.x+3*size*Math.cos(heading);p.y=prev.y+3*size*Math.sin(heading);
    }
    const spine=joints.map((p,j)=>{
      const wave=16*size*(j/96)**2*Math.sin(phase*4-j*.066+i);
      const prev=joints[j-1]||p;
      const a=Math.atan2(p.y-prev.y,p.x-prev.x);
      return [p.x-wave*Math.sin(a),p.y+wave*Math.cos(a)];
    });
    for(let j=95;j>=0;j--){
      const [x,y]=spine[j],[nx,ny]=spine[j+1];
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(ny-y,nx-x));
      const d=j*3;
      ctx.drawImage(koi[i],j?2*(15+d):0,0,j?7:37,312,j?0:-15*size,-78*size,
        Math.hypot(nx-x,ny-y)+.8+(j?0:15*size),156*size);
      ctx.restore();
    }
  }
  function draw(dt=0) {
    ctx.clearRect(0,0,width,height);
    // Rotate the artwork for portrait screens, keeping lilies and ripples round.
    ctx.save();
    ctx.translate(width/2,height/2);
    if(height>width)ctx.rotate(Math.PI/2);
    const scale=Math.min(Math.max(width,height)/600,Math.min(width,height)/490);
    ctx.scale(scale,scale);
    ctx.drawImage(water.canvas,-300,-245,600,490);
    ctx.restore();
    petals.forEach(([x,y],i)=>{
      const a=phase*.4+i*53;
      oval(ctx,x*width/600+5*Math.sin(a),y*height/490+5*Math.cos(a),i%2?6:4,2.3,i%3?'#ee9573':'#f3bc94',a);
    });
    fishState.forEach((f,i)=>swim(f,i,dt));
    for(const s of swirls){
      ctx.globalAlpha=Math.max(0,1-s.age/1.7);
      for(const r of [8,20]) {ctx.beginPath();ctx.arc(s.x,s.y,r+s.age*37,0,tau);ctx.strokeStyle='#599795';ctx.stroke()}
      if(s.food)for(let k=0;k<6;k++)oval(ctx,s.x+Math.sin(k*5)*14,s.y+Math.cos(k*8)*12,2.8,2.8,'#cf6428');
      ctx.globalAlpha=1;
    }
  }
  function tick(now) {
    if(now-last>32) {
      const dt=Math.min((now-last)/1000,.07);last=now;phase+=dt;
      if(target&&now>target.until&&!drag)target=null;
      for(const s of swirls)s.age+=dt;
      while(swirls[0]?.age>1.7)swirls.shift();
      draw(dt);
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if(!visible || document.hidden)return;
    draw();if(!reduced.matches)frame=requestAnimationFrame(tick);
  }
  function resize(){
    if(!canvas.clientWidth||!canvas.clientHeight)return;
    const density=Math.min(devicePixelRatio,2);
    const scale=Math.min(canvas.clientWidth,canvas.clientHeight)/(lake.open?560:490);
    width=canvas.clientWidth/scale;height=canvas.clientHeight/scale;
    canvas.width=canvas.clientWidth*density;canvas.height=canvas.clientHeight*density;
    ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    reset();sync();
  }
  new ResizeObserver(resize).observe(pond);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(pond);
  reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  expand.onclick=()=>{lake.append(pond);lake.showModal();resize()};
  document.querySelector('#exit-pond').onclick=()=>lake.close();
  lake.onclose=()=>{expand.before(pond);resize();expand.focus({preventScroll:true})};
  window.addEventListener('hashchange',()=>lake.close());
  function point(event) {
    const rect=canvas.getBoundingClientRect();
    return {x:(event.clientX-rect.x)/rect.width*width,y:(event.clientY-rect.y)/rect.height*height};
  }
  function guide(pos,food=false){
    if(reduced.matches)return;
    const now=performance.now();
    target={...pos,until:now+(food?3000:1500)};
    if(food||!swirls.length||swirls.at(-1).age>.22)swirls.push({...pos,food,age:0});
    if(swirls.length>8)swirls.shift();
  }
  pond.addEventListener('pointerdown',e=>{
    if(!e.isPrimary)return;
    moved=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    pond.setPointerCapture(e.pointerId);guide(point(e));
  });
  pond.addEventListener('pointermove',e=>{
    if(!e.isPrimary||(!drag&&e.pointerType!=='mouse'))return;
    if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7)moved=true;
    guide(point(e));
  });
  pond.addEventListener('lostpointercapture',()=>{drag=null});
  pond.addEventListener('click',e=>{
    if(e.detail&&moved)return;
    guide(e.detail?point(e):{x:width/2,y:height/2},true);
    feeds++;
    pond.querySelector('.hint span').textContent=['feed the fish!','yum, thanks!','one more?'][feeds%3];
    if(feeds%3===0)window.showFact();
  });
})();
