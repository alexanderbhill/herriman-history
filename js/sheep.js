/* Bring in the Sheep. You're the dog. */
(function(){
  var cv=document.getElementById('scv'),cx=cv.getContext('2d'),msg=document.getElementById('smsg'),btn=document.getElementById('sgo'),W,H,D,K;
  var B={g:'#e3effa',g2:'#cfe3f6',mid:'#8fbbe2',near:'#5f97cc',ln:'#1d62a8',dk:'#123f70'},calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LV=[[8,60,0,'Eight sheep and an open gate. Get behind them, and they’ll move away from you.'],[12,70,0,'Twelve this time. The creek is cold, and they’d rather use the bridge.'],[16,85,1,'Sixteen sheep, and a coyote. It runs from the dog.']];
  var lv=0,st='wait',dog,sh,coy,t,T=0,last=0,keys={},aim=null;
  /* the field is always 1000 by 560 */
  var PEN={x:840,y:190,w:130,h:180},GATE=[232,328],CR=[470,520],BR=[230,330];
  function r(a,b){return a+Math.random()*(b-a);}
  function start(){var L=LV[lv];dog={x:120,y:480,vx:0,vy:0};sh=[];for(var i=0;i<L[0];i++)sh.push({x:r(150,410),y:r(90,440),vx:0,vy:0,a:r(0,6),in:0});coy=L[2]?{x:80,y:60}:null;t=L[1];st='play';aim=null;btn.hidden=true;msg.textContent=L[3];cv.focus({preventScroll:true});cv.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});}
  function creek(){return lv>0;}
  function wallHit(o,px,py,rad){/* pen rails and creek */
    var x0=PEN.x,x1=PEN.x+PEN.w,y0=PEN.y,y1=PEN.y+PEN.h;
    function cross(a,b,w){return (a-w)*(b-w)<=0;}
    if(cross(px,o.x,x0)&&o.y>y0&&o.y<y1&&!(o.y>GATE[0]&&o.y<GATE[1]))o.x=px<x0?x0-2:x0+2;if(cross(px,o.x,x1)&&o.y>y0&&o.y<y1)o.x=px<x1?x1-2:x1+2;
    if(o.x>x0&&o.x<x1){if(cross(py,o.y,y0))o.y=py<y0?y0-2:y0+2;if(cross(py,o.y,y1))o.y=py<y1?y1-2:y1+2;}
    if(creek()&&rad){var on=o.y>BR[0]&&o.y<BR[1];if(!on){if(px<=CR[0]&&o.x>CR[0])o.x=CR[0]-1;if(px>=CR[1]&&o.x<CR[1])o.x=CR[1]+1;}if(o.x>CR[0]&&o.x<CR[1]){o.y=Math.max(BR[0]+6,Math.min(BR[1]-6,o.y));}}
    o.x=Math.max(16,Math.min(984,o.x));o.y=Math.max(30,Math.min(544,o.y));}
  function step(dt){t-=dt;var dx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),dy=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);if(!dx&&!dy&&aim){dx=aim[0]-dog.x;dy=aim[1]-dog.y;if(Math.hypot(dx,dy)<8)dx=dy=0;}var l=Math.hypot(dx,dy)||1,v=(dx||dy)?285:0;dog.vx+=(dx/l*v-dog.vx)*Math.min(1,dt*9);dog.vy+=(dy/l*v-dog.vy)*Math.min(1,dt*9);var px=dog.x,py=dog.y;dog.x+=dog.vx*dt;dog.y+=dog.vy*dt;wallHit(dog,px,py,0);
    if(coy){var n=null,b=1e9;sh.forEach(function(s){if(!s.in){var d=Math.hypot(s.x-coy.x,s.y-coy.y);if(d<b){b=d;n=s;}}});var e=Math.hypot(coy.x-dog.x,coy.y-dog.y),cxv=0,cyv=0;if(e<170){cxv=(coy.x-dog.x)/e*230;cyv=(coy.y-dog.y)/e*230;}else if(n&&b>40){cxv=(n.x-coy.x)/b*78;cyv=(n.y-coy.y)/b*78;}coy.f=cxv<0?-1:1;coy.x=Math.max(16,Math.min(780,coy.x+cxv*dt));coy.y=Math.max(30,Math.min(544,coy.y+cyv*dt));}
    var home=0;sh.forEach(function(s){var ax=0,ay=0,mx=0,my=0,c=0;s.in=s.x>PEN.x+1&&s.x<PEN.x+PEN.w&&s.y>PEN.y&&s.y<PEN.y+PEN.h;if(s.in)home++;
      sh.forEach(function(o){if(o===s||o.in!==s.in)return;var X=s.x-o.x,Y=s.y-o.y,d=Math.hypot(X,Y)||1;if(d<27){ax+=X/d*(27-d)*9;ay+=Y/d*(27-d)*9;}if(d<150){mx+=o.x;my+=o.y;c++;}});
      function scare(o,R,F){var X=s.x-o.x,Y=s.y-o.y,d=Math.hypot(X,Y)||1;if(d<R){var f=(1-d/R)*F;ax+=X/d*f;ay+=Y/d*f;return 1;}return 0;}
      var sc=s.in?0:scare(dog,150,620);if(coy&&!s.in)sc+=scare(coy,110,460);if(c&&!s.in){var g=sc?1.5:.28;ax+=(mx/c-s.x)*g;ay+=(my/c-s.y)*g;}
      if(!sc){s.a+=(Math.random()-.5)*dt*4;ax+=Math.cos(s.a)*12;ay+=Math.sin(s.a)*12;}
      if(!s.in&&sc&&s.x>690&&s.x<PEN.x&&s.y>130&&s.y<430){ay+=((GATE[0]+GATE[1])/2-s.y)*2.2;}
      if(creek()&&sc&&s.x>330&&s.x<CR[0]+4&&s.y>130&&s.y<430){ay+=((BR[0]+BR[1])/2-s.y)*2;}if(creek()&&s.x>CR[0]-2&&s.x<CR[1]+2)ax+=70;
      /* nobody likes a corner */
      if(!s.in){if(s.x<70)ax+=(70-s.x)*4;if(s.y<80)ay+=(80-s.y)*4;if(s.y>500)ay-=(s.y-500)*4;if(s.x>PEN.x-60&&s.x<=PEN.x&&(s.y<GATE[0]+8||s.y>GATE[1]-8))ax-=(s.x-PEN.x+60)*3;if(s.x>PEN.x-6&&(s.y<PEN.y||s.y>PEN.y+PEN.h||s.x>=PEN.x+PEN.w)){ax-=220;ay+=s.y<280?-60:60;}}
      if(s.in){ax+=(PEN.x+72-s.x)*1.4;ay+=(PEN.y+90-s.y)*.5;}
      s.vx+=(ax-s.vx)*Math.min(1,dt*5);s.vy+=(ay-s.vy)*Math.min(1,dt*5);var m=Math.hypot(s.vx,s.vy),mm=s.in?26:150;if(m>mm){s.vx*=mm/m;s.vy*=mm/m;}var px=s.x,py=s.y;s.x+=s.vx*dt;s.y+=s.vy*dt;wallHit(s,px,py,1);if(s.in&&s.x<PEN.x+14)s.x=PEN.x+14;});
    if(home===sh.length){st='won';lv++;if(lv>=LV.length){msg.textContent='Every last one is in. Supper’s ready, and you’re a good dog.';btn.textContent='Play again';lv=0;}else{msg.textContent='All '+sh.length+' are in, with '+Math.ceil(t)+' seconds of daylight left.';btn.textContent='Next flock';}btn.hidden=false;btn.focus({preventScroll:true});}
    else if(t<=0){st='lost';msg.textContent='It’s dark, and '+(sh.length-home===1?'one sheep is':(sh.length-home)+' sheep are')+' still out there.';btn.textContent='Try again';btn.hidden=false;btn.focus({preventScroll:true});}}
  /* on a small screen, draw the animals bigger */
  function big(o,f){var z=K<.62?1.55:1;cx.save();cx.translate(o.x,o.y);cx.scale(z,z);cx.translate(-o.x,-o.y);f();cx.restore();}
  function sheep(s){var f=s.vx<0?-1:1,m=Math.hypot(s.vx,s.vy),b=Math.sin(T*14+s.a)*Math.min(1.6,m*.03);cx.fillStyle='rgba(18,63,112,.15)';cx.beginPath();cx.ellipse(s.x,s.y+10,15,4,0,0,7);cx.fill();cx.fillStyle=B.dk;[-7,-3,4,8].forEach(function(q,i){cx.fillRect(s.x+q,s.y+3,2.4,8+(i%2?b:-b));});cx.fillStyle='#fff';cx.strokeStyle=B.near;cx.lineWidth=1.4;cx.beginPath();for(var i=0;i<9;i++){var a=i/9*6.283;cx.moveTo(s.x+Math.cos(a)*9+6,s.y-2+Math.sin(a)*5);cx.arc(s.x+Math.cos(a)*9,s.y-2+Math.sin(a)*5,6,0,7);}cx.stroke();cx.fill();cx.fillStyle=B.dk;cx.beginPath();cx.ellipse(s.x+f*15,s.y-4+b*.4,5.6,4.2,f*.5,0,7);cx.fill();cx.beginPath();cx.ellipse(s.x+f*11,s.y-8,3.2,1.6,-f*.6,0,7);cx.fill();}
  function beast(d,c,c2,f){var m=Math.hypot(d.vx||60,d.vy||0),a=m>20?Math.sin(T*18)*6:0;cx.strokeStyle=c;cx.lineWidth=3.4;cx.lineCap='round';[[-9,a],[-6,-a],[8,-a],[11,a]].forEach(function(q){cx.beginPath();cx.moveTo(d.x+q[0]*f,d.y);cx.lineTo(d.x+q[0]*f+q[1]*.8,d.y+11);cx.stroke();});cx.lineWidth=4;cx.beginPath();cx.moveTo(d.x-12*f,d.y-3);cx.quadraticCurveTo(d.x-22*f,d.y-6,d.x-24*f,d.y-14);cx.stroke();cx.fillStyle=c;cx.beginPath();cx.ellipse(d.x,d.y-1,14,6.4,0,0,7);cx.fill();cx.beginPath();cx.ellipse(d.x+15*f,d.y-8,6.5,5,0,0,7);cx.fill();cx.beginPath();cx.ellipse(d.x+21*f,d.y-6.5,4.4,2.4,0,0,7);cx.fill();cx.beginPath();cx.moveTo(d.x+11*f,d.y-11);cx.lineTo(d.x+12*f,d.y-19);cx.lineTo(d.x+17*f,d.y-12);cx.fill();if(c2){cx.fillStyle=c2;cx.beginPath();cx.ellipse(d.x+7*f,d.y+1,5,4.6,0,0,7);cx.fill();cx.fillRect(d.x+14*f-1,d.y-12,2.4,7);}}
  function draw(){cx.setTransform(D*K,0,0,D*K,0,0);var q=st==='play'?1-t/LV[lv][1]:0;cx.fillStyle=B.g;cx.fillRect(0,0,1000,560);for(var i=0;i<90;i++){var x=(i*137.5)%1000,y=(i*89.3)%560;cx.strokeStyle=B.mid;cx.lineWidth=1.3;cx.beginPath();[-3,0,3].forEach(function(e){cx.moveTo(x,y);cx.lineTo(x+e,y-7);});cx.stroke();}
    if(creek()){cx.fillStyle=B.near;cx.beginPath();cx.moveTo(CR[0],0);for(y=0;y<=560;y+=20)cx.lineTo(CR[0]+4+Math.sin(y*.03)*5,y);cx.lineTo(CR[1],560);for(y=560;y>=0;y-=20)cx.lineTo(CR[1]-4+Math.sin(y*.03)*5,y);cx.fill();cx.fillStyle='rgba(255,255,255,.7)';for(i=0;i<16;i++)cx.fillRect(CR[0]+10+(i*17)%30,((i*61+T*40)%560),3,14);cx.fillStyle='#fff';cx.strokeStyle=B.dk;cx.lineWidth=2;cx.fillRect(CR[0]-12,BR[0],CR[1]-CR[0]+24,BR[1]-BR[0]);cx.strokeRect(CR[0]-12,BR[0],CR[1]-CR[0]+24,BR[1]-BR[0]);cx.strokeStyle=B.mid;for(x=CR[0]-4;x<CR[1]+12;x+=9){cx.beginPath();cx.moveTo(x,BR[0]+2);cx.lineTo(x,BR[1]-2);cx.stroke();}}
    cx.fillStyle=B.g2;cx.fillRect(PEN.x,PEN.y,PEN.w,PEN.h);
    var L=[].concat(sh||[]).map(function(s){return [s.y,function(){big(s,function(){sheep(s);});}];});if(dog)L.push([dog.y,function(){big(dog,function(){beast(dog,B.ln,'#fff',dog.vx<-4?-1:dog.vx>4?1:(dog.f||1));if(Math.abs(dog.vx)>4)dog.f=dog.vx<0?-1:1;});}]);if(coy)L.push([coy.y,function(){big(coy,function(){beast(coy,B.mid,null,coy.f||1);});}]);L.sort(function(a,b){return a[0]-b[0];}).forEach(function(a){a[1]();});
    function rail(x1,y1,x2,y2){cx.strokeStyle=B.dk;cx.lineWidth=3;[0,9].forEach(function(o){cx.beginPath();cx.moveTo(x1,y1-o-4);cx.lineTo(x2,y2-o-4);cx.stroke();});var n=Math.max(1,Math.round(Math.hypot(x2-x1,y2-y1)/32));cx.lineWidth=5;for(var i=0;i<=n;i++){var X=x1+(x2-x1)*i/n,Y=y1+(y2-y1)*i/n;cx.beginPath();cx.moveTo(X,Y+3);cx.lineTo(X,Y-18);cx.stroke();}}
    var a=PEN.x,b=PEN.x+PEN.w,c=PEN.y,d=PEN.y+PEN.h;rail(a,c,b,c);rail(b,c,b,d);rail(a,d,b,d);rail(a,c,a,GATE[0]);rail(a,GATE[1],a,d);
    cx.fillStyle='rgba(18,63,112,'+Math.max(0,q-.35)*.75+')';cx.fillRect(0,0,1000,560);
    if(st==='play'){var h=sh.filter(function(s){return s.in;}).length;cx.save();if(K<.62)cx.scale(2,2);cx.fillStyle='#fff';cx.fillRect(12,12,182,34);cx.fillStyle=B.dk;cx.font='700 17px "Public Sans",Arial';cx.textBaseline='middle';cx.fillText(h+' of '+sh.length+' in',24,30);cx.fillText(Math.ceil(t)+' s',146,30);cx.restore();}}
  function size(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=W*.56;cv.style.height=H+'px';K=W/1000;cv.width=W*D;cv.height=H*D;}
  function pos(e){var q=cv.getBoundingClientRect();aim=[(e.clientX-q.left)/K,(e.clientY-q.top)/K];}
  cv.addEventListener('pointerdown',function(e){pos(e);cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.buttons)pos(e);});cv.addEventListener('touchmove',function(e){if(st==='play')e.preventDefault();},{passive:false});
  addEventListener('keydown',function(e){if(st==='play'&&/^Arrow/.test(e.key)){keys[e.key]=1;aim=null;e.preventDefault();}});addEventListener('keyup',function(e){delete keys[e.key];});addEventListener('resize',size);btn.onclick=start;
  function loop(ms){var dt=Math.min(.034,(ms-last)/1000);last=ms;T+=dt;if(st==='play'&&!document.hidden)step(dt);draw();requestAnimationFrame(loop);}
  dog={x:300,y:380,vx:0,vy:0,f:1};sh=[[420,300],[470,330],[440,360],[500,290],[520,345],[560,310]].map(function(p,i){return {x:p[0],y:p[1],vx:1,vy:0,a:i};});coy=null;size();requestAnimationFrame(loop);
  window.__sheep={get s(){return {sh:sh,dog:dog,t:t,st:st};},aim:function(x,y){aim=[x,y];},lv:function(n){lv=n;start();}};
})();
