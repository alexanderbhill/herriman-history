/* Splash: an illustrated Herriman that changes with the year.
   Counts and dates come from the same sources listed on sources.html; the drawing itself is an illustration, not a survey. */
(function(){
  var cv=document.getElementById('scene'); if(!cv) return;
  var cx=cv.getContext('2d'), W,H,D, hor;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STOPS=[
    {y:1845,l:'Before',c:'Snowmelt runs down from the Oquirrhs. Ute families camp and hunt along the water.',p:'No town yet'},
    {y:1851,l:'1851',c:'A farmer unhappy with his water finds a clear stream. Three cabins go up.',p:'3 cabins'},
    {y:1855,l:'1855',c:'A mud wall rises around the settlement. Two locust trees mark the gate.',p:'71 people by 1853'},
    {y:1858,l:'1858',c:'An army is marching on Utah. Everybody leaves.',p:'Empty'},
    {y:1879,l:'1879',c:'They came back, laid out streets, and built a church out of rock.',p:'About 150 people in 1870'},
    {y:1902,l:'1902',c:'Mine tunnels have cut into the mountain, and the springs are failing.',p:'Water in court'},
    {y:1925,l:'1925',c:'Sheep country. A new chapel, a store, one long road to town.',p:'345 in the ward, 1930'},
    {y:1953,l:'1953',c:'Elevation 4,931. Unincorporated.',p:'Still a farm town'},
    {y:1990,l:'1990',c:'The rest of the valley is getting closer.',p:'885 people'},
    {y:2000,l:'2000',c:'Neighbors have gone door to door and made it a town.',p:'1,523 people'},
    {y:2010,l:'2010',c:'Ten years later. In September, fire comes over the ridge.',p:'21,785 people'},
    {y:2026,l:'Today',c:'Look for the two trees.',p:'More than 63,000 people'}
  ];
  var N=STOPS.length-1;
  function yearAt(t){var f=t*N,i=Math.min(N-1,Math.floor(f));return STOPS[i].y+(STOPS[i+1].y-STOPS[i].y)*(f-i);}
  function cl(v){return v<0?0:v>1?1:v;}
  function ss(a,b,v){v=cl((v-a)/(b-a));return v*v*(3-2*v);}
  function win(a,b,c,d,v){return ss(a,b,v)*(1-ss(c,d,v));}
  function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
  function rgb(c,a){return 'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a==null?1:a)+')';}
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  /* palette by year: sky top, sky low, ridge, hill, ground far, ground near */
  var PAL=[
    [1845,[40,72,112],[244,196,166],[86,98,128],[112,122,104],[150,150,104],[104,116,70]],
    [1858,[74,132,184],[226,226,210],[96,116,146],[124,136,104],[168,164,108],[116,126,72]],
    [1902,[86,150,204],[224,232,226],[104,126,156],[142,146,108],[186,174,112],[132,134,76]],
    [1953,[92,150,200],[240,226,194],[108,124,154],[150,146,110],[176,170,106],[118,130,72]],
    [2000,[78,120,172],[250,206,150],[104,108,142],[142,130,104],[162,154,104],[104,120,72]],
    [2010,[56,50,84],[238,128,74],[72,62,88],[92,76,76],[116,106,86],[74,82,62]],
    [2017,[34,48,92],[238,158,118],[64,66,102],[74,78,84],[90,96,82],[56,70,58]],
    [2026,[14,24,52],[122,98,130],[40,46,78],[40,50,64],[48,60,62],[28,42,44]]
  ];
  function pal(y){for(var i=0;i<PAL.length-1;i++)if(y<=PAL[i+1][0]){var t=cl((y-PAL[i][0])/(PAL[i+1][0]-PAL[i][0]));return [1,2,3,4,5,6].map(function(k){return mix(PAL[i][k],PAL[i+1][k],t);});}return PAL[PAL.length-1].slice(1);}
  /* fixed geometry */
  var ridge=[[0,.30],[.05,.36],[.1,.33],[.15,.46],[.2,.56],[.245,.5],[.29,.62],[.335,.8],[.37,.7],[.42,.82],[.465,.66],[.51,.72],[.55,.56],[.6,.44],[.645,.55],[.69,.68],[.735,.6],[.78,.74],[.825,.6],[.88,.5],[.93,.56],[1,.38]];
  var hill=[[0,.3],[.08,.42],[.17,.32],[.27,.45],[.36,.26],[.45,.2],[.51,.09],[.56,.2],[.65,.34],[.75,.24],[.84,.42],[.93,.36],[1,.46]];
  var stars=[],houses=[],trees=[],sheep=[],fields=[],tufts=[];
  for(var i=0;i<150;i++)stars.push([rnd(),rnd()*.8,rnd()*1.3+.3,rnd()*6]);
  for(i=0;i<1500;i++){var z=Math.pow(rnd(),1.25)*.8,x=rnd()*2.5-1.25;
    /* neighborhoods follow loose streets */
    z=Math.round(z*24)/24+rnd()*.012; x=Math.round(x*34)/34+rnd()*.012;
    if(Math.abs(x-creekX(z))<.05)continue;
    if((Math.abs(x+.33)<.19&&z>.36&&z<.66)||(Math.abs(x+.58)<.17&&z>.33&&z<.44)||(Math.abs(x-.5)<.16&&z>.27&&z<.36))continue;
    houses.push({x:x,z:z,r:rnd(),k:rnd(),o:rnd()*.72+Math.abs(x)*.2+(1-z)*.05});}
  var mo=0;houses.forEach(function(h){mo=Math.max(mo,h.o);});houses.forEach(function(h){h.o/=mo;});
  houses.sort(function(a,b){return a.z-b.z;});
  for(i=0;i<46;i++)trees.push([rnd()*2.4-1.2,rnd()*.55,rnd(),1860+rnd()*80]);
  trees.sort(function(a,b){return a[1]-b[1];});
  for(i=0;i<34;i++)sheep.push([.12+rnd()*.7,.42+rnd()*.42,rnd()*9]);
  for(i=0;i<16;i++)fields.push([rnd()*2.2-1.1,rnd()*.5+.03,rnd()*.34+.14,rnd()*.1+.04,rnd(),1853+rnd()*60]);
  for(i=0;i<420;i++){z=Math.pow(rnd(),1.3);x=rnd()*2.6-1.3;if(Math.abs(x-creekX(z))>.06)tufts.push([x,z,rnd()]);}
  function creekX(z){return .02+Math.sin(z*5.2+.4)*.13+z*.34;}
  /* ground (x,z) to screen */
  function pt(x,z){var p=Math.pow(z,1.55)*.94+.0;var s=.1+p*.95;return [W*.5+x*W*(.56+p*.42)*Math.max(1,1),hor+(H-hor)*p,s*U];}
  var U=1;
  function size(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0);hor=H*(W<700?.5:.49);U=Math.max(.62,Math.min(1.35,W/1250));}
  function poly(pts,base,h,col){cx.beginPath();cx.moveTo(0,H);pts.forEach(function(p){cx.lineTo(p[0]*W,base-p[1]*h);});cx.lineTo(W,H);cx.closePath();cx.fillStyle=col;cx.fill();}
  function house(x,y,s,wall,roof,lit,dbl){var w=s*(dbl?1.5:1.15),h=s*.62;cx.fillStyle=wall;cx.fillRect(x-w/2,y-h,w,h);cx.fillStyle=roof;cx.beginPath();cx.moveTo(x-w*.6,y-h);cx.lineTo(x-w*.12,y-h*1.95);cx.lineTo(x+w*.6,y-h);cx.fill();
    if(lit>0&&s>3){cx.fillStyle='rgba(255,214,130,'+lit+')';var q=s*.17;cx.fillRect(x-w*.28,y-h*.68,q,q*1.1);cx.fillRect(x+w*.12,y-h*.68,q,q*1.1);}}
  function tree(x,y,h,col,trunk,bare){cx.fillStyle=trunk;cx.beginPath();cx.moveTo(x-h*.05,y);cx.lineTo(x-h*.028,y-h*.6);cx.lineTo(x+h*.028,y-h*.6);cx.lineTo(x+h*.05,y);cx.fill();
    cx.fillStyle=col;[[0,-.74,.23],[-.17,-.62,.17],[.17,-.64,.17],[-.08,-.88,.15],[.1,-.86,.15],[0,-.56,.17]].forEach(function(b){cx.beginPath();cx.arc(x+b[0]*h,y+b[1]*h,b[2]*h,0,7);cx.fill();});}
  function cabin(x,z,a,smoke,T){if(a<=0)return;var p=pt(x,z),s=p[2]*54;cx.globalAlpha=a;cx.fillStyle='#6d5038';cx.fillRect(p[0]-s*.62,p[1]-s*.55,s*1.24,s*.55);cx.strokeStyle='rgba(40,26,16,.5)';cx.lineWidth=Math.max(.6,s*.035);for(var k=1;k<4;k++){cx.beginPath();cx.moveTo(p[0]-s*.62,p[1]-s*.14*k);cx.lineTo(p[0]+s*.62,p[1]-s*.14*k);cx.stroke();}
    cx.fillStyle='#4a3626';cx.beginPath();cx.moveTo(p[0]-s*.75,p[1]-s*.52);cx.lineTo(p[0]-s*.1,p[1]-s*1.02);cx.lineTo(p[0]+s*.75,p[1]-s*.52);cx.fill();cx.fillStyle='#22170f';cx.fillRect(p[0]-s*.12,p[1]-s*.36,s*.22,s*.36);
    if(smoke>0)puff(p[0]+s*.35,p[1]-s*.95,s,smoke,T);cx.globalAlpha=1;}
  function puff(x,y,s,a,T){for(var k=0;k<7;k++){var q=((T*.12+k/7)%1);cx.fillStyle='rgba(240,240,240,'+(.3*a*(1-q))+')';cx.beginPath();cx.arc(x+Math.sin(q*4+T*.4)*s*.18+q*s*.55,y-q*s*2.4,s*(.07+q*.2),0,7);cx.fill();}}
  function wagon(x,y,s,T){cx.save();cx.translate(x,y);cx.scale(s,s);cx.fillStyle='#f6f3ea';cx.beginPath();cx.moveTo(-15,-9);cx.quadraticCurveTo(-21,-22,-13,-26);cx.quadraticCurveTo(0,-30,13,-26);cx.quadraticCurveTo(21,-22,15,-9);cx.fill();cx.strokeStyle='rgba(90,90,90,.5)';cx.lineWidth=.8;[-7,0,7].forEach(function(q){cx.beginPath();cx.moveTo(q,-27);cx.lineTo(q*.9,-9);cx.stroke();});cx.fillStyle='#4b3a2a';cx.fillRect(-15,-10,30,5);cx.strokeStyle='#3a2b1e';cx.lineWidth=1.6;[-10,10].forEach(function(q){cx.beginPath();cx.arc(q,-3,5,0,7);cx.stroke();for(var k=0;k<4;k++){var an=T*1.4+k*.785;cx.beginPath();cx.moveTo(q+Math.cos(an)*5,-3+Math.sin(an)*5);cx.lineTo(q-Math.cos(an)*5,-3-Math.sin(an)*5);cx.lineWidth=.8;cx.stroke();}});
    cx.fillStyle='#5a4030';[24,35].forEach(function(q){cx.fillRect(q,-13,9,6);cx.fillRect(q+7,-16,4,4);cx.fillRect(q+1,-7,1.4,8);cx.fillRect(q+7,-7,1.4,8);});cx.restore();}
  function fireN(y){return win(2006,2010,2010.4,2013,y);}
  function draw(y,T){
    var P=pal(y),night=ss(2013,2026,y),pre=1-ss(1845,1852,y);
    var g=cx.createLinearGradient(0,0,0,hor);g.addColorStop(0,rgb(P[0]));g.addColorStop(1,rgb(P[1]));cx.fillStyle=g;cx.fillRect(0,0,W,H);
    var st=Math.max(night,pre*.35);if(st>0)stars.forEach(function(s){cx.fillStyle='rgba(255,255,255,'+st*(.45+.4*Math.sin(T*1.3+s[3]))+')';cx.fillRect(s[0]*W,s[1]*hor*.8,s[2],s[2]);});
    /* sun travels across the years */
    var sp=cl((y-1851)/(2013-1851));if(y>1846&&y<2016){var sx=W*(1.02-sp*.72),sy=hor*(.62-Math.sin(sp*3.0)*.44);var sg=cx.createRadialGradient(sx,sy,0,sx,sy,W*.2);sg.addColorStop(0,'rgba(255,244,214,.85)');sg.addColorStop(.1,'rgba(255,240,200,.32)');sg.addColorStop(1,'rgba(255,240,200,0)');cx.fillStyle=sg;cx.fillRect(0,0,W,hor);}
    var rh=H*(W<700?.2:.27);
    poly(ridge,hor+4,rh,rgb(P[2]));
    /* light and shadow on each peak, with snow along the top */
    for(var k=1;k<ridge.length-1;k++){var A=ridge[k-1],B=ridge[k],C=ridge[k+1];if(B[1]<=A[1]||B[1]<=C[1])continue;
      var bx=B[0]*W,by=hor+4-B[1]*rh,lx=A[0]*W,ly=hor+4-A[1]*rh,qx=C[0]*W,qy=hor+4-C[1]*rh,mx=bx+(qx-bx)*.12;
      cx.fillStyle='rgba(10,18,40,'+(.2+night*.1)+')';cx.beginPath();cx.moveTo(bx,by);cx.lineTo(qx,qy);cx.lineTo(qx+W*.012,hor+4);cx.lineTo(mx+W*.012,hor+4);cx.lineTo(mx-W*.004,by+(hor-by)*.55);cx.lineTo(mx+W*.006,by+(hor-by)*.28);cx.fill();
      function L(x0,y0,x1,y1,t){return [x0+(x1-x0)*t,y0+(y1-y0)*t];}
      var s1=L(bx,by,lx,ly,.62),s2=L(bx,by,qx,qy,.62),dp=(hor-by)*.2,sn=.72-night*.5-fireN(y)*.35;
      cx.fillStyle='rgba(255,255,255,'+sn+')';cx.beginPath();cx.moveTo(bx,by);cx.lineTo(s1[0],s1[1]);cx.lineTo(L(bx,by,lx,ly,.42)[0],L(bx,by,lx,ly,.42)[1]+dp*.42);cx.lineTo(L(bx,by,lx,ly,.3)[0],L(bx,by,lx,ly,.3)[1]+dp*.28);cx.lineTo(L(bx,by,lx,ly,.14)[0],by+dp*1.15);cx.lineTo(mx,by+dp*.6);cx.fill();
      cx.fillStyle='rgba(206,220,240,'+sn*.62+')';cx.beginPath();cx.moveTo(bx,by);cx.lineTo(s2[0],s2[1]);cx.lineTo(L(bx,by,qx,qy,.44)[0],L(bx,by,qx,qy,.44)[1]+dp*.4);cx.lineTo(L(bx,by,qx,qy,.3)[0],L(bx,by,qx,qy,.3)[1]+dp*.26);cx.lineTo(L(bx,by,qx,qy,.2)[0],by+dp*1.05);cx.lineTo(mx,by+dp*.6);cx.fill();}
    /* mine dumps, from the 1890s on */
    var mine=ss(1890,1903,y);if(mine){cx.fillStyle=rgb(mix([206,192,160],P[2],.35+night*.5),mine*.85);[[.405,.44,.05],[.44,.36,.035]].forEach(function(m){var x=m[0]*W,yy=hor-m[1]*rh;cx.beginPath();cx.moveTo(x,yy);cx.lineTo(x+m[2]*W*.7,yy+rh*.24);cx.lineTo(x-m[2]*W*.6,yy+rh*.22);cx.fill();cx.fillStyle='rgba(20,16,14,'+mine*.8+')';cx.fillRect(x-3,yy-5,6,6);cx.fillStyle=rgb(mix([206,192,160],P[2],.35+night*.5),mine*.85);});}
    poly(hill,hor+6,rh*.62,rgb(P[3]));
    /* the 2010 fire */
    var fire=win(2006,2010,2010.4,2013,y);if(fire){for(var i=0;i<70;i++){var fx=.6+i/70*.4,k=0;while(k<hill.length-2&&hill[k+1][0]<fx)k++;var f=(fx-hill[k][0])/(hill[k+1][0]-hill[k][0]),hy=hor+6-(hill[k][1]+(hill[k+1][1]-hill[k][1])*f)*rh*.62;var fl=(Math.sin(T*7+i*1.9)+Math.sin(T*4.3+i*.7)+2)/4;var r=(6+fl*16)*U;var fg=cx.createRadialGradient(fx*W,hy,0,fx*W,hy,r);fg.addColorStop(0,'rgba(255,226,130,'+.9*fire+')');fg.addColorStop(.4,'rgba(255,126,32,'+.5*fire+')');fg.addColorStop(1,'rgba(255,80,20,0)');cx.fillStyle=fg;cx.fillRect(fx*W-r,hy-r,r*2,r*2);}
      for(i=0;i<16;i++){var q=((T*.045+i/16)%1);var X=W*(.68+i%5*.07-q*.2),Y=hor-rh*.35-q*hor*.55,Rr=(50+q*200)*U,G=cx.createRadialGradient(X,Y,0,X,Y,Rr);G.addColorStop(0,'rgba(58,42,48,'+.5*fire*(1-q)+')');G.addColorStop(1,'rgba(58,42,48,0)');cx.fillStyle=G;cx.fillRect(X-Rr,Y-Rr,Rr*2,Rr*2);}}
    /* ground */
    g=cx.createLinearGradient(0,hor,0,H);g.addColorStop(0,rgb(P[4]));g.addColorStop(1,rgb(P[5]));cx.fillStyle=g;cx.fillRect(0,hor,W,H-hor);
    var dark=night*.62;
    fields.forEach(function(f){var a=ss(f[5],f[5]+8,y)*(1-ss(2000,2016,y)*.75);if(a<=0||(y>1857.4&&y<1859))return;var c=[[214,190,104],[126,150,74],[150,120,80],[176,176,96]][f[4]*4|0];c=mix(c,P[5],.25+dark*.9>1?1:.25+dark*.9);var A=pt(f[0],f[1]),B=pt(f[0]+f[2],f[1]),C=pt(f[0]+f[2],f[1]+f[3]),E=pt(f[0],f[1]+f[3]);cx.globalAlpha=a*.8;cx.fillStyle=rgb(c);cx.beginPath();cx.moveTo(A[0],A[1]);cx.lineTo(B[0],B[1]);cx.lineTo(C[0],C[1]);cx.lineTo(E[0],E[1]);cx.fill();cx.strokeStyle='rgba(60,50,20,.16)';cx.lineWidth=1;for(var k=1;k<6;k++){cx.beginPath();cx.moveTo(A[0]+(B[0]-A[0])*k/6,A[1]);cx.lineTo(E[0]+(C[0]-E[0])*k/6,E[1]);cx.stroke();}cx.globalAlpha=1;});
    var brush=1-.75*ss(1990,2015,y);tufts.forEach(function(t){var p=pt(t[0],t[1]),h=p[2]*(5+t[2]*8);cx.fillStyle=rgb(mix(mix([120,132,96],[92,104,68],t[2]),P[5],night*.8),.75*brush);cx.beginPath();cx.ellipse(p[0],p[1]-h*.4,h,h*.55,0,3.14,6.29);cx.fill();});
    /* creek: thinner once the tunnels go in */
    var flow=1-.62*ss(1892,1910,y);cx.beginPath();var L=[],R=[];for(i=0;i<=40;i++){var z=i/40,p=pt(creekX(z),z),w=(1.6+z*z*42)*U*flow;L.push([p[0]-w,p[1]]);R.push([p[0]+w,p[1]]);}cx.moveTo(L[0][0],L[0][1]);L.forEach(function(q){cx.lineTo(q[0],q[1]);});R.reverse().forEach(function(q){cx.lineTo(q[0],q[1]);});cx.closePath();var cg=cx.createLinearGradient(0,hor,0,H);cg.addColorStop(0,rgb(mix([190,222,238],P[1],.25+night*.5)));cg.addColorStop(1,rgb(mix([72,132,176],P[0],.2+night*.5)));cx.fillStyle=cg;cx.fill();
    cx.strokeStyle='rgba(255,255,255,'+(.5-night*.25)+')';cx.lineWidth=1.2;for(i=0;i<26;i++){z=((i/26+T*.02)%1);if(z<.12)continue;p=pt(creekX(z),z);w=(1+z*z*24)*U*flow;var o=Math.sin(i*7.1)*w;cx.beginPath();cx.moveTo(p[0]+o-w*.3,p[1]);cx.lineTo(p[0]+o+w*.3,p[1]);cx.stroke();}
    /* road, poles, cars */
    var road=ss(1859,1870,y);if(road){var rc=mix(mix([176,150,112],[86,88,94],ss(1925,1955,y)),P[5],night*.35),a=pt(-1.3,.3),b=pt(1.3,.3),a2=pt(-1.3,.335),b2=pt(1.3,.335);cx.globalAlpha=road;cx.fillStyle=rgb(rc);cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.lineTo(b2[0],b2[1]);cx.lineTo(a2[0],a2[1]);cx.fill();cx.globalAlpha=1;}
    var pole=win(1912,1920,2004,2014,y);if(pole){cx.strokeStyle='rgba(50,40,34,'+pole+')';for(i=0;i<9;i++){p=pt(-1.1+i*.275,.29);var ph=p[2]*56;cx.lineWidth=1.6;cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(p[0],p[1]-ph);cx.moveTo(p[0]-ph*.12,p[1]-ph*.9);cx.lineTo(p[0]+ph*.12,p[1]-ph*.9);cx.stroke();if(i<8){var n=pt(-1.1+(i+1)*.275,.29);cx.lineWidth=.7;cx.beginPath();cx.moveTo(p[0],p[1]-ph*.9);cx.quadraticCurveTo((p[0]+n[0])/2,p[1]-ph*.72,n[0],n[1]-ph*.9);cx.stroke();}}}
    trees.forEach(function(t){var a=ss(t[3],t[3]+20,y);if(!a)return;var p=pt(t[0],t[1]),h=p[2]*(56+t[2]*46)*a;cx.fillStyle=rgb(mix(mix([74,104,52],[96,118,58],t[2]),P[5],night*.7));cx.beginPath();cx.ellipse(p[0],p[1]-h*.5,h*.17,h*.52,0,0,7);cx.fill();});
    /* today's houses: more of them as the census climbs */
    var pop=y<1862?0:y<1990?.012+.012*ss(1862,1950,y):y<2000?.024+.03*(y-1990)/10:y<2010?.054+.29*(y-2000)/10:y<2020?.344+.52*(y-2010)/10:.864+.136*cl((y-2020)/6);
    var HR=[[120,74,60],[98,102,112],[136,112,88],[84,88,96]],HW=[[222,214,198],[196,190,178],[186,166,144],[206,212,214]];
    function row(z0,z1){houses.forEach(function(h){if(h.z<z0||h.z>=z1||h.o>pop)return;var p=pt(h.x,h.z);if(p[0]<-20||p[0]>W+20)return;var s=p[2]*(33+h.k*13)*ss(0,.012,pop-h.o+.002),i=h.r*4|0;house(p[0],p[1],s,rgb(mix(HW[i],P[5],night*.72)),rgb(mix(HR[i],P[5],night*.55)),night*(h.k>.18?.95:0),h.k>.6);});}
    row(0,.3);
    /* City Hall, 2017 */
    var ch=ss(2014,2017.5,y);if(ch){p=pt(.5,.33);var s=p[2]*96*ch;cx.fillStyle=rgb(mix([154,106,84],P[5],night*.45));cx.fillRect(p[0]-s*1.5,p[1]-s*.8,s*3,s*.8);cx.fillRect(p[0]-s*.4,p[1]-s*1.15,s*.8,s*1.15);cx.fillStyle=rgb(mix([84,80,84],P[5],night*.4));cx.beginPath();cx.moveTo(p[0]-s*.5,p[1]-s*1.12);cx.lineTo(p[0],p[1]-s*1.45);cx.lineTo(p[0]+s*.5,p[1]-s*1.12);cx.fill();cx.fillRect(p[0]-s*1.56,p[1]-s*.88,s*3.12,s*.12);cx.fillStyle='rgba(255,220,140,'+(.25+night*.7)+')';for(i=-6;i<=6;i++)for(var j=0;j<2;j++)cx.fillRect(p[0]+i*s*.22-s*.05,p[1]-s*(.62-j*.32),s*.1,s*.18);}
    /* church: rock 1879, brick chapel 1925 */
    var rk=win(1872,1879,1921,1925,y);p=pt(-.62,.4);s=p[2]*92;if(rk){cx.globalAlpha=rk;cx.fillStyle='#a79a84';cx.fillRect(p[0]-s*.55,p[1]-s*.72*rk,s*1.1,s*.72*rk);cx.fillStyle='#5b4a3c';cx.beginPath();cx.moveTo(p[0]-s*.66,p[1]-s*.7*rk);cx.lineTo(p[0],p[1]-s*1.22*rk);cx.lineTo(p[0]+s*.66,p[1]-s*.7*rk);cx.fill();cx.fillStyle='#2e251e';[-.32,0,.32].forEach(function(q){cx.fillRect(p[0]+q*s-s*.07,p[1]-s*.48,s*.14,q?s*.3:s*.48);});cx.globalAlpha=1;}
    var bk=ss(1922,1926,y);if(bk){var wall=rgb(mix([142,82,64],P[5],night*.45));cx.globalAlpha=bk;cx.fillStyle=wall;cx.fillRect(p[0]-s*.55,p[1]-s*.66,s*1.1,s*.66);cx.fillRect(p[0]+s*.5,p[1]-s*.5,s*.8,s*.5);cx.fillStyle=rgb(mix([70,66,68],P[5],night*.4));cx.beginPath();cx.moveTo(p[0]-s*.66,p[1]-s*.64);cx.lineTo(p[0],p[1]-s*1.1);cx.lineTo(p[0]+s*.66,p[1]-s*.64);cx.fill();cx.fillRect(p[0]+s*.5,p[1]-s*.6,s*.86,s*.12);cx.fillStyle=rgb(mix([240,238,232],P[5],night*.35));cx.fillRect(p[0]-s*.11,p[1]-s*1.4,s*.22,s*.42);cx.beginPath();cx.moveTo(p[0]-s*.14,p[1]-s*1.4);cx.lineTo(p[0],p[1]-s*1.95);cx.lineTo(p[0]+s*.14,p[1]-s*1.4);cx.fill();cx.fillStyle=night>.2?'rgba(255,220,140,.9)':'#e9e3d2';cx.fillRect(p[0]-s*.1,p[1]-s*.4,s*.2,s*.4);cx.globalAlpha=1;}
    row(.3,.44);
    /* the Merc */
    var mc=win(1912,1922,2004,2012,y);if(mc){p=pt(.36,.42);s=p[2]*62;cx.globalAlpha=mc;cx.fillStyle='#d8d4c6';cx.fillRect(p[0]-s,p[1]-s*.7,s*2,s*.7);cx.fillRect(p[0]-s*.5,p[1]-s*1.15,s,s*.5);cx.fillStyle='#5d5a58';cx.fillRect(p[0]-s*1.05,p[1]-s*.78,s*2.1,s*.1);cx.fillStyle='#3f4a50';cx.fillRect(p[0]-s*.7,p[1]-s*.5,s*.5,s*.28);cx.fillRect(p[0]+s*.1,p[1]-s*.5,s*.26,s*.5);cx.fillStyle='#a8322a';cx.fillRect(p[0]+s*1.3,p[1]-s*.5,s*.18,s*.5);cx.globalAlpha=1;}
    /* fort and cabins */
    var fort=win(1853.6,1855,1862,1884,y),gone=win(1857.2,1858,1858.6,1861,y),lived=win(1849.5,1851,1861,1880,y);
    var FX=-.33;function Q(x,z){return pt(FX+x,z);}
    if(fort){var fh=44;cx.globalAlpha=fort;var a=Q(-.17,.44),b=Q(.17,.44),c=Q(.2,.62),d=Q(-.2,.62);cx.fillStyle='rgba(120,100,72,.45)';cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.lineTo(c[0],c[1]);cx.lineTo(d[0],d[1]);cx.fill();
      function wallq(u,v,k,col){var hu=u[2]*fh*k,hv=v[2]*fh*k;cx.fillStyle=col;cx.beginPath();cx.moveTo(u[0],u[1]);cx.lineTo(u[0],u[1]-hu);cx.lineTo(v[0],v[1]-hv);cx.lineTo(v[0],v[1]);cx.fill();}
      wallq(a,b,1,'#9a8462');wallq(a,d,1,'#87714f');wallq(b,c,.42,'#a88f68');}
    cx.globalAlpha=1;
    cabin(-.44,.47,lived,1-gone,T);cabin(-.33,.465,lived,1-gone,T);cabin(-.22,.47,lived,1-gone,T);
    var more=win(1852,1853.4,1861,1880,y);[[-.43,.53],[-.235,.53],[-.4,.5],[-.27,.5]].forEach(function(c){cabin(c[0],c[1],more,(1-gone)*.6,T+c[0]*9);});
    if(fort){cx.globalAlpha=fort;var g1=Q(-.045,.62),g2=Q(.045,.62);wallq(d,g1,1,'#b39b72');wallq(g2,c,1,'#b39b72');cx.globalAlpha=1;}
    /* the two locusts */
    var gr=y<1855?0:.12+.88*ss(1855,1905,y);if(gr>0){[-.06,.06].forEach(function(q,k){var p=Q(q,.635),h=p[2]*(k?205:216)*gr;if(night>.25){var lg=cx.createRadialGradient(p[0],p[1]-h*.6,0,p[0],p[1]-h*.6,h*.9);lg.addColorStop(0,'rgba(255,214,130,'+.3*night+')');lg.addColorStop(1,'rgba(255,214,130,0)');cx.fillStyle=lg;cx.fillRect(p[0]-h,p[1]-h*1.6,h*2,h*1.8);}tree(p[0],p[1],h,rgb(mix([92,136,58],[118,150,86],night*.5)),rgb(mix([66,50,38],[90,76,64],night)));});}
    row(.44,.9);
    /* sheep */
    var sh=win(1866,1885,1970,1992,y);if(sh){sheep.forEach(function(q,i){if(i/34>sh)return;var p=pt(q[0]+Math.sin(T*.12+q[2])*.025,q[1]),s=p[2]*12.5;cx.fillStyle='#f3efe4';cx.beginPath();cx.ellipse(p[0],p[1]-s*.8,s,s*.62,0,0,7);cx.fill();cx.fillStyle='#3b332c';cx.beginPath();cx.arc(p[0]+(i%2?1:-1)*s*1.05,p[1]-s*.95,s*.32,0,7);cx.fill();cx.fillRect(p[0]-s*.5,p[1]-s*.35,s*.14,s*.4);cx.fillRect(p[0]+s*.4,p[1]-s*.35,s*.14,s*.4);});}
    /* arrivals in 1851-53, departure in 1858 */
    function train(v0,v1,x0,x1,n){if(y<v0||y>v1)return;var f=(y-v0)/(v1-v0);for(var k=0;k<n;k++){var x=x0+(x1-x0)*f+k*(x1>x0?-.22:.22),p=pt(x,.7);cx.save();cx.translate(p[0],p[1]);if(x1<x0)cx.scale(-1,1);wagon(0,0,p[2]*2.3,T*(1+k*.1));cx.restore();}}
    train(1846.5,1851,1.3,-.1,2);train(1851.6,1854.6,1.5,-.6,4);train(1856.4,1859.4,-.2,2.1,5);
    var cam=win(1838,1840,1849,1851,y);if(cam){[[-.62,.36],[-.52,.33]].forEach(function(q,i){var p=pt(q[0],q[1]);puff(p[0],p[1],p[2]*74,cam,T+i*3);cx.fillStyle='rgba(255,160,70,'+cam*.8+')';cx.beginPath();cx.arc(p[0],p[1],2.4*U,0,7);cx.fill();});}
  }
  /* controls */
  var r=document.getElementById('yr'),big=document.getElementById('yrBig'),cap=document.getElementById('yrCap'),pop=document.getElementById('yrPop'),ticks=document.getElementById('ticks'),play=document.getElementById('playBtn');
  STOPS.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.textContent=s.l;b.style.left=(i/N*100)+'%';b.addEventListener('click',function(){auto=false;target=i/N;setPlay();});ticks.appendChild(b);});
  var t=0,target=null,auto=!reduce,last=0,shown=-1,vis=true,hold=0,dirty=true;
  if(reduce)t=1;
  function setPlay(){play.textContent=auto?'Pause':(t>=.999?'Watch again':'Play');}
  function ui(){var i=Math.round(t*N),y=yearAt(t);big.textContent=t<.035?'Before 1851':t>.985?'Today':Math.round(y);r.value=Math.round(t*1000);r.setAttribute('aria-valuetext',big.textContent+'. '+STOPS[i].c);r.style.setProperty('--v',t*100+'%');
    if(i!==shown){shown=i;cap.textContent=STOPS[i].c;pop.textContent=STOPS[i].p;Array.prototype.forEach.call(ticks.children,function(b,k){b.classList.toggle('on',k===i);});}}
  r.addEventListener('input',function(){auto=false;target=null;t=r.value/1000;dirty=true;ui();setPlay();});
  play.addEventListener('click',function(){if(auto){auto=false;}else{if(t>=.999)t=0;target=null;auto=true;}setPlay();});
  addEventListener('resize',function(){size();dirty=true;});
  new IntersectionObserver(function(e){vis=e[0].isIntersecting;}).observe(cv);
  function frame(ms){var dt=Math.min(.05,(ms-last)/1000);last=ms;if(vis){
      if(auto){/* linger at each stop so the caption can be read */var f=t*N,near=Math.abs(f-Math.round(f));var sp=near<.05?.16:.62;t=Math.min(1,t+dt*sp/N);if(t>=1)auto=false;setPlay();dirty=true;}
      else if(target!=null){t+=(target-t)*Math.min(1,dt*4.5);if(Math.abs(target-t)<.0006){t=target;target=null;}setPlay();dirty=true;}
      if(dirty||!reduce){draw(yearAt(t),reduce?1:ms/1000);if(dirty)ui();dirty=false;}}
    requestAnimationFrame(frame);}
  size();ui();setPlay();requestAnimationFrame(frame);
  window.__scene={set:function(v){auto=false;target=null;t=v;dirty=true;ui();setPlay();}};
})();
