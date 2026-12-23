/* Splash: Herriman from above City Hall, looking west to the Oquirrhs.
   The land is a painted rendering of U.S. Geological Survey elevation and aerial photos (images/land-*.webp).
   Streets, creek, and landmarks are placed from real coordinates (js/scene-data.js). Old buildings are drawn larger than life. */
(function(){
  var cv=document.getElementById('scene'),L=window.LAND; if(!cv||!L) return;
  var cx=cv.getContext('2d'),bg=document.createElement('canvas'),bc=bg.getContext('2d'),W,H,D,hor,k,X0;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STOPS=[
    {y:1845,l:'Before',c:'Snowmelt runs down from the Oquirrhs. Ute families camp and hunt along the water.',p:'No town yet'},
    {y:1851,l:'1851',c:'A farmer unhappy with his water finds a clear stream. Three cabins go up.',p:'3 cabins'},
    {y:1855,l:'1855',c:'A mud wall rises around the settlement. Two locust trees mark the gate.',p:'71 people by 1853'},
    {y:1858,l:'1858',c:'An army is marching on Utah. Everybody leaves.',p:'Empty'},
    {y:1879,l:'1879',c:'They came back, laid out streets, and built a church out of rock.',p:'About 150 people in 1870'},
    {y:1902,l:'1902',c:'Mine tunnels have cut into the mountain, and the springs are failing.',p:'Water in court'},
    {y:1925,l:'1925',c:'Sheep country. A new chapel, a store, and one long road to town.',p:'345 in the ward, 1930'},
    {y:1953,l:'1953',c:'Elevation 4,931. Unincorporated.',p:'Still a farm town'},
    {y:1990,l:'1990',c:'The mine has buried the foothills, and the rest of the valley is getting closer.',p:'885 people'},
    {y:2000,l:'2000',c:'Neighbors have gone door to door and made it a town.',p:'1,523 people'},
    {y:2010,l:'2010',c:'Ten years later. In September, fire comes over the ridge.',p:'21,785 people'},
    {y:2026,l:'Today',c:'Look for the two trees.',p:'More than 63,000 people'}
  ];
  var N=STOPS.length-1,A=L.at;
  var CAB=[[1392,376,4.6],[1462,350,4.3],[1470,396,5]];
  /* name tags: place, text, first year, last year, how far above the ground, nudge sideways */
  var TAGS=[
    [[1010,186],'Butterfield Canyon',1840,1853,8],[[2010,80],'Oquirrh Mountains',1840,1853,24],[[1880,520],'Butterfield Creek',1840,1857,34],
    [CAB[1],'First cabins',1850.4,1853.6,48],[A.fort,'Fort Herriman',1854.2,1859.8,74],
    [A.church,'Pioneer Rock Church',1874,1915,52],[A.fort,'Locust trees',1864,1940,100],[[1010,186],'Mine tunnels',1893,1914,8],[A.dansie,'Rock farmhouse',1893,1914,30],
    [A.church,'New chapel',1921,1972,66],[A.merc,'Herriman Merc',1938,1972,40,-46],[A.school,'Elementary school',1938,1968,-34],
    [A.school,'Fire station',1980,1999,34],[A.mine,'Bingham Canyon Mine',1974,2006,22],[A.arena,'Butterfield Park',1999.4,2007,28],[A.center,'First city hall',1998.4,2005,56,40],
    [[330,150],'Camp Williams fire',2008.4,2011.6,34],[A.rec,'Recreation center, 2011',2013,2030,52,96],[A.cityhall,'City Hall, 2017',2018,2030,66],[A.fort,'The two locusts',2021,2030,122],[A.church,'1925 chapel',2018,2030,62]
  ];
  var IM={};['before','mine','town'].forEach(function(n){var i=new Image();i.onload=function(){IM[n]=i;dirty=true;};i.src='/images/land-'+n+'.webp';});
  function yearAt(t){var f=t*N,i=Math.min(N-1,Math.floor(f));return STOPS[i].y+(STOPS[i+1].y-STOPS[i].y)*(f-i);}
  function cl(v){return v<0?0:v>1?1:v;}
  function ss(a,b,v){v=cl((v-a)/(b-a));return v*v*(3-2*v);}
  function win(a,b,c,d,v){return ss(a,b,v)*(1-ss(c,d,v));}
  function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
  function rgb(c,a){return 'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a==null?1:a)+')';}
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  /* light by year: sky top, sky at the ridge, light on the land */
  var PAL=[[1845,[92,132,184],[255,220,182],[250,232,220]],[1855,[96,156,212],[228,236,234],[255,253,246]],[1879,[96,162,220],[228,240,242],[255,255,252]],[1925,[92,150,200],[238,232,210],[255,248,228]],[1990,[92,146,204],[250,226,184],[255,238,212]],[2003,[90,136,192],[252,214,162],[255,230,198]],[2010,[78,66,96],[246,134,72],[222,158,130]],[2014,[78,116,172],[252,210,156],[250,226,200]],[2026,[52,72,128],[255,184,102],[182,164,186]]];
  function pal(y){for(var i=0;i<PAL.length-1;i++)if(y<=PAL[i+1][0]){var t=cl((y-PAL[i][0])/(PAL[i+1][0]-PAL[i][0]));return [1,2,3].map(function(q){return mix(PAL[i][q],PAL[i+1][q],t);});}return PAL[PAL.length-1].slice(1);}
  var clouds=[],stars=[],sheep=[],poplars=[],i;
  for(i=0;i<16;i++)clouds.push([rnd(),.12+rnd()*.72,.1+rnd()*.24,.012+rnd()*.03,rnd()]);
  for(i=0;i<110;i++)stars.push([rnd(),rnd()*.6,rnd()*1.2+.3,rnd()*6]);
  for(i=0;i<70;i++){var f=L.fields[[0,2,4,5,6,7,8,9][i%8]]||L.fields[0],u=rnd(),v=rnd(),a=f[0],b=f[1],c=f[2],d=f[3];sheep.push([(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,(a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v,rnd()*9,rnd()]);}
  L.grid.concat(L.old).forEach(function(p){p.forEach(function(q){if(rnd()<.55&&q[0]>1000&&q[0]<1760)poplars.push([q[0]+(rnd()-.5)*10,q[1]+1,q[2],rnd(),1862+rnd()*70]);});});
  var KEEP=[A.church,A.school,A.center,A.merc,A.cityhall,A.rec,A.fort,A.park,A.dansie];function clear(q){return KEEP.every(function(a){var w=(a[2]>6?100:34)*a[2]/4.4;return Math.abs(q[0]-a[0])>w||q[1]<a[1]-6||q[1]>a[1]+(a[2]>6?46:20);});}
  poplars=poplars.filter(function(q){return clear(q)&&(q[1]<430||q[3]<.35);});
  L.creek.forEach(function(p){p.forEach(function(q){for(var n=0;n<2;n++)if(rnd()<.6)poplars.push([q[0]+(rnd()-.5)*q[2]*7,q[1]+(rnd()-.4)*q[2]*1.2,q[2],rnd()*.5,1700,1]);});});
  function sX(x){return W/2+(x-X0)*k;} function sY(y){return hor+(y-L.hor)*k;}
  function pt(p){return [sX(p[0]),sY(p[1]),(p[2]||4.4)/4.4*k/.6];}  /* scale is about 1 at the fort on a laptop */
  function size(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=bg.width=W*D;cv.height=bg.height=H*D;cx.setTransform(D,0,0,D,0,0);bc.setTransform(D,0,0,D,0,0);
    hor=H*(W<760?.42:.42);k=Math.max(W/1850,(H-hor)/(L.h-L.hor),W<760?.5:.62);var half=W/2/k;X0=W<760?1480:1375;X0=Math.max(half,Math.min(L.w-half,X0));}
  /* ---- pieces ---- */
  function stroke(g,p,w,col){g.strokeStyle=col;for(var i=1;i<p.length;i++){g.lineWidth=Math.max(.5,w*(p[i][2]||4.4)/4.4*k/.641);g.beginPath();g.moveTo(sX(p[i-1][0]),sY(p[i-1][1]));g.lineTo(sX(p[i][0]),sY(p[i][1]));g.stroke();}}
  function poly(g,p,n){g.beginPath();for(var i=0;i<n;i++)g[i?'lineTo':'moveTo'](sX(p[i][0]),sY(p[i][1]));g.closePath();}
  function box(g,x,y,w,h,d,wall,side){g.fillStyle=wall;g.fillRect(x-w/2,y-h,w,h);if(d){g.fillStyle=side;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2+d,y-d*.38);g.lineTo(x+w/2+d,y-h-d*.38);g.lineTo(x+w/2,y-h);g.fill();}}
  function gable(g,x,y,w,h,r,d,roof,dark){/* roof with the ridge running back */g.fillStyle=dark;g.beginPath();g.moveTo(x,y-h-r);g.lineTo(x+d,y-h-r-d*.38);g.lineTo(x+w/2+d+w*.06,y-h-d*.38+1);g.lineTo(x+w/2+w*.06,y-h+1);g.fill();g.fillStyle=roof;g.beginPath();g.moveTo(x-w/2-w*.06,y-h+1);g.lineTo(x,y-h-r);g.lineTo(x+w/2+w*.06,y-h+1);g.fill();}
  function tree(g,x,y,h,col,trunk){g.fillStyle=trunk;g.beginPath();g.moveTo(x-h*.05,y);g.lineTo(x-h*.026,y-h*.6);g.lineTo(x+h*.026,y-h*.6);g.lineTo(x+h*.05,y);g.fill();
    [[0,-.72,.2],[-.17,-.62,.16],[.18,-.63,.16],[-.1,-.86,.14],[.1,-.85,.14],[0,-.54,.15],[-.24,-.75,.11],[.25,-.76,.11],[0,-.96,.09]].forEach(function(b,i){g.fillStyle=i%2?col:rgb(mix(colA(col),[20,40,24],.16));g.beginPath();g.arc(x+b[0]*h,y+b[1]*h,b[2]*h,0,7);g.fill();});
    g.fillStyle='rgba(255,236,170,.16)';[[-.14,-.78,.11],[-.22,-.66,.08],[-.04,-.92,.08]].forEach(function(b){g.beginPath();g.arc(x+b[0]*h,y+b[1]*h,b[2]*h,0,7);g.fill();});}
  function colA(s){return s.match(/\d+/g).map(Number);}
  function cabin(g,x,y,s,a){g.globalAlpha=a;box(g,x,y,s,s*.46,s*.34,'#7a5a3e','#553c28');g.strokeStyle='rgba(40,26,16,.5)';g.lineWidth=Math.max(.5,s*.03);for(var i=1;i<4;i++){g.beginPath();g.moveTo(x-s/2,y-s*.115*i);g.lineTo(x+s/2,y-s*.115*i);g.stroke();}gable(g,x,y,s,s*.46,s*.34,s*.34,'#5d4631','#46331f');g.fillStyle='#1f150d';g.fillRect(x-s*.1,y-s*.32,s*.2,s*.32);g.globalAlpha=1;}
  function puff(x,y,s,a,T){for(var i=0;i<8;i++){var q=((T*.11+i/8)%1);cx.fillStyle='rgba(244,244,244,'+(.34*a*(1-q))+')';cx.beginPath();cx.arc(x+Math.sin(q*4+T*.4)*s*.16+q*s*.7,y-q*s*2.2,s*(.07+q*.22),0,7);cx.fill();}}
  function wagon(x,y,s,T){cx.save();cx.translate(x,y);cx.scale(s,Math.abs(s));cx.fillStyle='rgba(30,30,20,.25)';cx.beginPath();cx.ellipse(8,2,34,4,0,0,7);cx.fill();cx.fillStyle='#f6f3ea';cx.beginPath();cx.moveTo(-15,-9);cx.quadraticCurveTo(-21,-22,-13,-26);cx.quadraticCurveTo(0,-30,13,-26);cx.quadraticCurveTo(21,-22,15,-9);cx.fill();cx.strokeStyle='rgba(90,90,90,.5)';cx.lineWidth=.8;[-7,0,7].forEach(function(q){cx.beginPath();cx.moveTo(q,-27);cx.lineTo(q*.9,-9);cx.stroke();});cx.fillStyle='#4b3a2a';cx.fillRect(-15,-10,30,5);cx.strokeStyle='#3a2b1e';cx.lineWidth=1.6;[-10,10].forEach(function(q){cx.beginPath();cx.arc(q,-3,5,0,7);cx.stroke();for(var i=0;i<4;i++){var an=T*1.4+i*.785;cx.lineWidth=.8;cx.beginPath();cx.moveTo(q+Math.cos(an)*5,-3+Math.sin(an)*5);cx.lineTo(q-Math.cos(an)*5,-3-Math.sin(an)*5);cx.stroke();}});
    cx.fillStyle='#5a4030';[24,35].forEach(function(q){cx.fillRect(q,-13,9,6);cx.fillRect(q+7,-16,4,4);cx.fillRect(q+1,-7,1.4,8);cx.fillRect(q+7,-7,1.4,8);});cx.restore();}
  var ROOF=[[92,82,78],[78,82,92],[104,92,82],[72,72,78],[112,98,88],[86,78,82],[66,70,80],[98,84,74]],WALL=[[226,216,198],[206,204,198],[196,178,156],[222,222,220],[178,150,128],[212,200,182],[190,196,200],[232,226,214]];
  /* ---- everything that only changes with the year ---- */
  function still(y){
    var g=bc,P=pal(y),lit=P[2],night=ss(2014,2026,y),town=ss(1999,2016,y),dn=1-(lit[0]+lit[1]+lit[2])/765;
    function L_(c){return [c[0]*lit[0]/255,c[1]*lit[1]/255,c[2]*lit[2]/255];} function C(c){return rgb(L_(c));}
    g.globalAlpha=1;var s=g.createLinearGradient(0,0,0,hor);s.addColorStop(0,rgb(P[0]));s.addColorStop(.55,rgb(mix(P[0],P[1],.45)));s.addColorStop(1,rgb(P[1]));g.fillStyle=s;g.fillRect(0,0,W,H);
    /* the sun crosses the sky, and sets behind the Oquirrhs */
    var sp=cl((y-1851)/(2026-1851)),sx=W*(.98-sp*.3),sy=hor*(1-Math.sin(.5+sp*2.45)*.78)-hor*.02,sr=W*(.16+.16*night);s=g.createRadialGradient(sx,sy,0,sx,sy,sr);s.addColorStop(0,'rgba(255,246,216,.95)');s.addColorStop(.08,'rgba(255,238,190,.5)');s.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=s;g.fillRect(0,0,W,H);
    clouds.forEach(function(c){var x=((c[0]+y*.0021)%1.3-.15)*W,yy=c[1]*hor,w=c[2]*W,h=c[3]*H,a=(.2+.3*c[4])*(1-win(2006,2010,2010.4,2013,y)*.6),lo=mix([255,255,255],P[1],night*.8+.12);g.save();g.translate(x,yy);g.scale(1,h/w);[[0,1],[-.4,.6],[.45,.55]].forEach(function(o){var r=w*o[1]*.6,q=g.createRadialGradient(o[0]*w*.6,0,0,o[0]*w*.6,0,r);q.addColorStop(0,rgb(lo,a));q.addColorStop(1,rgb(lo,0));g.fillStyle=q;g.fillRect(o[0]*w*.6-r,-r,2*r,2*r);});g.restore();});
    /* land */
    function land(i,a){if(!i||a<=0)return;g.globalAlpha=a;g.drawImage(i,sX(0),sY(0),L.w*k,L.h*k);g.globalAlpha=1;}
    land(IM.before,1);land(IM.mine,.12*ss(1893,1912,y)+.88*ss(1935,1988,y));
    var FC=[[186,172,92],[108,140,74],[146,116,78],[156,160,84]];
    L.fields.forEach(function(f){var q=f[4],a=ss(q[0],q[0]+7,y)*(1-town);if(a<=0)return;if(y>1857.5&&y<1859)a*=.6;g.globalAlpha=a*.8;g.fillStyle=rgb(FC[q[1]]);poly(g,f,4);g.fill();g.save();g.clip();g.strokeStyle='rgba(50,44,16,.2)';g.lineWidth=1;for(var i=1;i<16;i++){var u=i/16;g.beginPath();g.moveTo(sX(f[0][0]+(f[1][0]-f[0][0])*u),sY(f[0][1]+(f[1][1]-f[0][1])*u));g.lineTo(sX(f[3][0]+(f[2][0]-f[3][0])*u),sY(f[3][1]+(f[2][1]-f[3][1])*u));g.stroke();}g.restore();g.globalAlpha=1;});
    var pv=win(1966,1974,2002,2008,y);if(pv){var c=L.pivot[0];g.globalAlpha=pv*.85;g.fillStyle=rgb([92,128,66]);poly(g,c,c.length);g.fill();g.fillStyle=rgb([146,146,82]);g.beginPath();for(var i=0;i<=c.length/2;i++){var q=c[(i+11)%c.length];g[i?'lineTo':'moveTo'](sX(q[0]),sY(q[1]));}g.fill();g.globalAlpha=1;}
    land(IM.town,town);
    if(town>.4){c=L.park[0];g.globalAlpha=ss(2014,2017,y);g.fillStyle=rgb([84,138,58]);poly(g,c,c.length);g.fill();g.strokeStyle='rgba(222,216,204,.9)';g.lineWidth=2.4*k;g.stroke();g.globalAlpha=1;}
    /* old roads, then the creek */
    var tr=ss(1849,1853,y)*.5+.5*ss(1858,1868,y),gr=ss(1858.6,1868,y),pv2=ss(1928,1955,y),rc=mix([168,140,104],[112,112,114],pv2);
    g.lineCap='round';L.old.forEach(function(p){stroke(g,p,(1.5+tr*2.2),rgb(rc,tr*(1-town*.7)));});if(gr)L.grid.forEach(function(p){stroke(g,p,2.6,rgb(rc,gr*(1-town*.7)));});
    var flow=1-.55*ss(1892,1908,y);L.creek.forEach(function(p){stroke(g,p,3.6*flow+1.4,'rgba(58,84,52,.55)');stroke(g,p,2.7*flow,rgb([112,164,190],.95));stroke(g,p,1*flow,rgb([206,232,240],.7));});
    /* light on the land */
    g.save();g.beginPath();g.moveTo(sX(0),H);L.sky.forEach(function(q){g.lineTo(sX(q[0]),sY(q[1]));});g.lineTo(sX(L.w),H);g.closePath();g.clip();g.globalCompositeOperation='multiply';g.fillStyle=rgb(lit);g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
    if(night){s=g.createLinearGradient(0,hor-60*k,0,hor+150*k);s.addColorStop(0,'rgba(255,150,80,0)');s.addColorStop(.35,'rgba(255,160,90,'+.24*night+')');s.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=s;g.fillRect(0,0,W,H);}g.restore();
    /* things that stand up, back to front */
    var it=[],pop=y<1862?0:y<1880?.004*ss(1862,1880,y):y<1950?.004+.004*(y-1880)/70:y<1990?.008+.01*(y-1950)/40:y<2000?.018+.024*(y-1990)/10:y<2010?.042+.303*(y-2000)/10:y<2020?.345+.525*(y-2010)/10:.87+.13*cl((y-2020)/6);
    function add(p,fn){it.push([p[1],fn]);}
    poplars.forEach(function(q){var a=ss(q[4],q[4]+18,y);if(!a||(q[5]&&town>.5&&q[3]>.25))return;add(q,function(){var p=pt(q),h=p[2]*(q[5]?6+q[3]*9:9+q[3]*9)*a;if(p[0]<-20||p[0]>W+20)return;g.fillStyle=C(q[5]?mix([78,108,62],[112,124,74],q[3]*2):mix([72,104,58],[96,118,62],q[3]));g.beginPath();g.ellipse(p[0],p[1]-h*.5,h*(q[5]?.42:.24),h*.55,0,0,7);g.fill();});});
    if(y<1864&&y>1849.5){var ln=win(1849.8,1851,1855.6,1857,y);CAB.forEach(function(p){add(p,function(){var q=pt(p);cabin(g,q[0],q[1],27*q[2],ln);});});}
    var fort=win(1853.6,1855,1862,1882,y);
    if(fort){add([0,A.fort[1]+2],function(){var p=pt(A.fort),u=p[2],x=p[0],yy=p[1],hw=92*u,bw=78*u,d=40*u,h=15*u;g.globalAlpha=fort;g.fillStyle=C([176,152,108]);g.beginPath();g.moveTo(x-bw,yy-d);g.lineTo(x+bw,yy-d);g.lineTo(x+hw,yy);g.lineTo(x-hw,yy);g.fill();
      function wall(x1,y1,h1,x2,y2,h2,c){g.fillStyle=C(c);g.beginPath();g.moveTo(x1,y1);g.lineTo(x1,y1-h1);g.lineTo(x2,y2-h2);g.lineTo(x2,y2);g.fill();}
      wall(x-bw,yy-d,h*.8,x+bw,yy-d,h*.8,[206,180,136]);wall(x-hw,yy,h,x-bw,yy-d,h*.8,[172,146,106]);wall(x+hw,yy,h,x+bw,yy-d,h*.8,[190,164,122]);
      [[-.72,-.78],[-.42,-.84],[-.1,-.86],[.22,-.84],[.54,-.8],[-.76,-.44],[.7,-.46]].forEach(function(q){cabin(g,x+q[0]*bw,yy+q[1]*d+6*u,18*u,fort);});g.globalAlpha=fort;
      /* the near wall never got higher than three feet */
      wall(x-hw,yy,h*.45,x-17*u,yy,h*.45,[226,202,158]);wall(x+17*u,yy,h*.45,x+hw,yy,h*.45,[226,202,158]);g.globalAlpha=1;});}
    var gt=y<1854.6?0:.2+.8*ss(1855,1900,y);if(gt)[-1,1].forEach(function(q){add([0,A.fort[1]+4],function(){var p=pt(A.fort),h=(q<0?74:70)*p[2]*gt*(1+.22*ss(2005,2024,y)),x=p[0]+q*19*p[2],yy=p[1]+3*p[2];if(night){var r=g.createRadialGradient(x,yy-h*.6,0,x,yy-h*.6,h*1.05);r.addColorStop(0,'rgba(255,214,130,'+.45*night+')');r.addColorStop(1,'rgba(255,214,130,0)');g.fillStyle=r;g.fillRect(x-h*1.1,yy-h*1.7,h*2.2,h*2.2);}g.fillStyle='rgba(20,30,16,.28)';g.beginPath();g.ellipse(x+h*.1,yy,h*.32,h*.06,0,0,7);g.fill();tree(g,x,yy,h,rgb(mix(L_([98,142,62]),[126,164,84],night*.75)),rgb(mix(L_([82,64,50]),[96,80,66],night*.6)));});});
    var rk=win(1873,1879,1921,1925,y);if(rk)add(A.church,function(){var p=pt(A.church),u=p[2],w=26*u;g.globalAlpha=rk;box(g,p[0],p[1],w,15*u,16*u,C([176,162,138]),C([140,126,104]));gable(g,p[0],p[1],w,15*u,12*u,16*u,C([112,96,82]),C([88,74,62]));g.fillStyle=C([176,162,138]);g.beginPath();g.moveTo(p[0]-w*.44,p[1]-15*u);g.lineTo(p[0],p[1]-25*u);g.lineTo(p[0]+w*.44,p[1]-15*u);g.fill();g.fillStyle=C([54,42,34]);[-.3,0,.3].forEach(function(q){g.fillRect(p[0]+q*w-2*u,p[1]-(q?12:11)*u,4*u,q?8*u:11*u);});g.globalAlpha=1;});
    var bk=ss(1922,1926,y);if(bk)add(A.church,function(){var p=pt(A.church),u=p[2]*(1-.18*town),w=25*u;g.globalAlpha=bk;box(g,p[0]+w*.9,p[1]-2*u,w*.9,10*u,8*u,C([146,86,66]),C([112,64,50]));g.fillStyle=C([92,84,84]);g.fillRect(p[0]+w*.42,p[1]-14.500*u,w*1.02,3*u);box(g,p[0],p[1],w,14*u,10*u,C([158,94,72]),C([118,68,54]));gable(g,p[0],p[1],w,14*u,10*u,10*u,C([104,96,96]),C([80,72,74]));g.fillStyle=C([158,94,72]);g.beginPath();g.moveTo(p[0]-w*.4,p[1]-14*u);g.lineTo(p[0],p[1]-22*u);g.lineTo(p[0]+w*.4,p[1]-14*u);g.fill();var wh=rgb(mix(L_([246,244,238]),[255,240,214],night*.5));g.fillStyle=wh;g.fillRect(p[0]-2.6*u,p[1]-31*u,5.2*u,9*u);g.beginPath();g.moveTo(p[0]-3.2*u,p[1]-31*u);g.lineTo(p[0],p[1]-45*u);g.lineTo(p[0]+3.2*u,p[1]-31*u);g.fill();g.fillRect(p[0]-2.6*u,p[1]-9*u,5.2*u,9*u);if(night){g.fillStyle='rgba(255,220,140,'+night+')';g.fillRect(p[0]-w*.34,p[1]-10*u,3*u,5*u);g.fillRect(p[0]+w*.22,p[1]-10*u,3*u,5*u);}g.globalAlpha=1;});
    var sc=win(1906,1912,1968,1974,y);if(sc)add(A.school,function(){var p=pt(A.school),u=p[2];g.globalAlpha=sc;box(g,p[0]+4*u,p[1]+8*u,46*u,11*u,8*u,C([188,160,128]),C([146,120,94]));g.fillStyle=C([110,92,80]);g.beginPath();g.moveTo(p[0]-21*u,p[1]-3*u);g.lineTo(p[0]-14*u,p[1]-10*u);g.lineTo(p[0]+29*u,p[1]-10*u);g.lineTo(p[0]+36*u,p[1]-6*u);g.lineTo(p[0]+27.500*u,p[1]-3*u);g.fill();gable(g,p[0]+4*u,p[1]+8*u,14*u,12*u,8*u,0,C([128,106,90]),C([90,76,66]));g.fillStyle=C([60,54,54]);[-16,-9,14,21].forEach(function(q){g.fillRect(p[0]+q*u,p[1]+0*u,4*u,5*u);});g.fillRect(p[0]+1.500*u,p[1]+1*u,5*u,7*u);g.globalAlpha=1;});
    var fs=ss(1975,1978.5,y);if(fs)add(A.school,function(){var p=pt(A.school),u=p[2]*(1-.25*town);g.globalAlpha=fs;box(g,p[0],p[1]+7*u,34*u,11*u,8*u,C([232,228,220]),C([190,186,180]));g.fillStyle=C([186,44,48]);[-13,-3.5,6].forEach(function(q){g.fillRect(p[0]+q*u,p[1]-1.500*u,7.5*u,8.5*u);});g.globalAlpha=1;});
    var cc=ss(1950,1955,y);if(cc)add(A.center,function(){var p=pt(A.center),u=p[2]*(1-.2*town);g.globalAlpha=cc;box(g,p[0]+16*u,p[1]+2*u,30*u,8*u,7*u,C([206,196,176]),C([164,154,136]));gable(g,p[0]+16*u,p[1]+2*u,30*u,8*u,5*u,7*u,C([112,104,98]),C([90,84,80]));g.globalAlpha=1;});
    var mc=win(1912,1920,2004,2012,y);if(mc)add(A.merc,function(){var p=pt(A.merc),u=p[2];g.globalAlpha=mc;box(g,p[0],p[1],27*u,9*u,9*u,C([236,232,222]),C([196,190,178]));g.fillStyle=C([236,232,222]);g.fillRect(p[0]-6*u,p[1]-16*u,13*u,8*u);g.fillStyle=C([96,92,90]);g.fillRect(p[0]-14*u,p[1]-10*u,28*u,1.6*u);g.fillStyle=C([62,80,92]);g.fillRect(p[0]-10*u,p[1]-7*u,7*u,4*u);g.fillRect(p[0]+3*u,p[1]-7*u,4*u,7*u);g.fillStyle=C([188,48,40]);g.fillRect(p[0]+18*u,p[1]-6*u,2.6*u,6*u);g.fillRect(p[0]-1.500*u,p[1]-19*u,3*u,3*u);g.globalAlpha=1;});
    var da=ss(1874,1880,y);if(da)add(A.dansie,function(){var p=pt(A.dansie),u=p[2]*1.5*(1-.3*town);g.globalAlpha=da;box(g,p[0],p[1],20*u,13*u,7*u,C([170,158,140]),C([134,124,108]));gable(g,p[0],p[1],20*u,13*u,6*u,7*u,C([100,92,86]),C([78,72,68]));g.fillStyle=C([56,50,46]);[-7,-2.5,2,6.500].forEach(function(q){g.fillRect(p[0]+q*u-1*u,p[1]-11*u,2*u,3*u);g.fillRect(p[0]+q*u-1*u,p[1]-5*u,2*u,3*u);});g.globalAlpha=1;});
    var ar=ss(1999,2003,y);if(ar)add(A.arena,function(){var p=pt(A.arena),u=p[2];g.globalAlpha=ar;g.fillStyle=C([110,150,84]);g.beginPath();g.ellipse(p[0]+30*u,p[1]+4*u,34*u,8*u,0,0,7);g.fill();g.fillStyle=C([176,134,96]);g.beginPath();g.ellipse(p[0],p[1],22*u,5.500*u,0,0,7);g.fill();g.strokeStyle=C([236,236,230]);g.lineWidth=1.2*u;g.stroke();g.fillStyle=C([86,120,104]);g.fillRect(p[0]-16*u,p[1]-9*u,32*u,2.500*u);g.globalAlpha=1;});
    var cm=ss(1862,1875,y);if(cm)add(A.cem,function(){var p=pt(A.cem),u=p[2];g.globalAlpha=cm;if(y>1975){g.fillStyle=C([92,138,72]);g.globalAlpha=ss(1975,1985,y);g.beginPath();g.ellipse(p[0],p[1],30*u,7*u,0,0,7);g.fill();g.globalAlpha=cm;}g.fillStyle=C([236,234,228]);for(var i=0;i<16;i++)g.fillRect(p[0]+((i*37)%50-25)*u,p[1]+((i*13)%10-6)*u,1.600*u,3*u);g.globalAlpha=1;});
    var re=ss(2008.5,2011.2,y);if(re)add(A.rec,function(){var p=pt(A.rec),u=p[2]/1.97;g.globalAlpha=re;box(g,p[0],p[1],92*u,20*u,26*u,C([176,152,128]),C([134,114,98]));g.fillStyle=C([222,220,214]);g.beginPath();g.moveTo(p[0]-48*u,p[1]-19*u);g.lineTo(p[0]+48*u,p[1]-23*u);g.lineTo(p[0]+74*u,p[1]-33*u);g.lineTo(p[0]-22*u,p[1]-30*u);g.fill();box(g,p[0]-30*u,p[1]+1*u,26*u,29*u,14*u,C([164,120,92]),C([126,90,70]));g.fillStyle=night>.1?'rgba(255,224,150,'+(.4+.6*night)+')':C([128,164,190]);g.fillRect(p[0]-12*u,p[1]-15*u,50*u,9*u);g.fillRect(p[0]-40*u,p[1]-24*u,20*u,12*u);g.globalAlpha=1;});
    var ch=ss(2015,2017.4,y);if(ch)add(A.cityhall,function(){var p=pt(A.cityhall),u=p[2]/2.34*1.12,x=p[0],yy=p[1],br=C([126,84,70]),bs=C([92,62,54]),st=C([214,196,164]),rf=C([76,74,82]),wn=rgb(mix(L_([92,116,140]),[255,222,146],night));g.globalAlpha=ch;box(g,x,yy,108*u,25*u,26*u,br,bs);g.fillStyle=st;g.fillRect(x-54*u,yy-8*u,108*u,8*u);
      /* hipped roofs on each wing, and the stone entry in the middle */
      [[-54,-14],[14,54]].forEach(function(q){g.fillStyle=rf;g.beginPath();g.moveTo(x+(q[0]-2)*u,yy-25*u);g.lineTo(x+(q[0]+10)*u,yy-37*u);g.lineTo(x+(q[1]-6)*u,yy-37*u);g.lineTo(x+(q[1]+3)*u,yy-25*u);g.fill();});g.fillStyle=rf;g.beginPath();g.moveTo(x+48*u,yy-37*u);g.lineTo(x+70*u,yy-43*u);g.lineTo(x+82*u,yy-34*u);g.lineTo(x+57*u,yy-25*u);g.fill();
      box(g,x,yy+2*u,29*u,35*u,6*u,st,C([176,158,130]));g.fillStyle=st;g.beginPath();g.moveTo(x-17*u,yy-33*u);g.lineTo(x,yy-44*u);g.lineTo(x+17*u,yy-33*u);g.fill();g.fillStyle=wn;g.beginPath();g.arc(x,yy-21*u,7.500*u,Math.PI,0);g.fill();g.fillRect(x-7.500*u,yy-21*u,15*u,11*u);g.fillRect(x-4*u,yy-7*u,8*u,9*u);
      for(var i=0;i<6;i++){[-50,18].forEach(function(o){g.fillRect(x+(o+i*6)*u,yy-20*u,3.4*u,7*u);g.fillRect(x+(o+i*6)*u,yy-7*u,3.4*u,5*u);});}g.globalAlpha=1;});
    it.sort(function(a,b){return a[0]-b[0];});
    /* houses follow today's streets; more appear as the census count climbs */
    var j=0,hs=L.houses,tr2=ss(1995,2020,y);for(i=0;i<hs.length;i++){var h=hs[i];while(j<it.length&&it[j][0]<=h[1])it[j++][1]();if(h[3]>pop)continue;var x=sX(h[0]);if(x<-14||x>W+14)continue;var yy=sY(h[1]),z=h[2]/10*k*20,wl=WALL[h[4]],ro=ROOF[h[4]];if(z<5.2){g.fillStyle=C(ro);g.fillRect(x-z*.55,yy-z*.72,z*1.1,z*.42);g.fillStyle=(night>.3&&h[4]<5)?'rgba(255,214,134,'+night*.95+')':C(wl);g.fillRect(x-z*.5,yy-z*.32,z,z*.32);continue;}
      var w=z*1.12,ht=z*.36,rh=z*.34;g.fillStyle=C(wl);g.fillRect(x-w/2,yy-ht,w,ht);g.fillStyle=C(ro);g.beginPath();if(h[5]){g.moveTo(x-w*.58,yy-ht+.5);g.lineTo(x-w*.34,yy-ht-rh);g.lineTo(x+w*.34,yy-ht-rh);g.lineTo(x+w*.58,yy-ht+.5);}else{g.moveTo(x-w*.58,yy-ht+.5);g.lineTo(x-w*.12,yy-ht-rh*1.15);g.lineTo(x+w*.42,yy-ht-rh);g.lineTo(x+w*.58,yy-ht+.5);}g.fill();
      if(z>7){if(night>.05&&h[4]!==3){g.fillStyle='rgba(255,212,126,'+night+')';g.fillRect(x-w*.32,yy-ht*.78,z*.15,z*.17);g.fillRect(x+w*.06,yy-ht*.78,z*.28,z*.2);}else{g.fillStyle=C([92,100,110]);g.fillRect(x-w*.32,yy-ht*.78,z*.14,z*.16);g.fillRect(x+w*.06,yy-ht*.78,z*.28,z*.2);}if((i*7)%5<2&&tr2){g.fillStyle=C([74+h[4]*5,112,60]);g.beginPath();g.arc(x+w*.72,yy-z*.3*tr2,z*.27*tr2,0,7);g.fill();}}}
    while(j<it.length)it[j++][1]();
  }
  /* ---- everything that moves ---- */
  var lastStill=0;
  function along(p,f){f=cl(f)*(p.length-1);var i=Math.min(p.length-2,f|0),u=f-i;return [p[i][0]+(p[i+1][0]-p[i][0])*u,p[i][1]+(p[i+1][1]-p[i][1])*u,p[i][2]+(p[i+1][2]-p[i][2])*u];}
  var trail=L.old.slice().sort(function(a,b){return b.length-a.length;}).filter(function(p){return p.some(function(q){return q[1]>520;});})[0]||L.old[0];if(trail[0][1]>trail[trail.length-1][1])trail=trail.slice().reverse(); /* town to valley */
  function render(y,T,changed){
    if(changed){var n=performance.now();if(y<1995||!auto||n-lastStill>38){still(y);lastStill=n;}else dirty2=true;}else if(dirty2){still(y);dirty2=false;}
    cx.globalAlpha=1;cx.drawImage(bg,0,0,W,H);var night=ss(2014,2026,y),pre=1-ss(1845,1851,y);
    var st=night*.7;if(st>.05)stars.forEach(function(s){cx.fillStyle='rgba(255,255,255,'+st*(.4+.4*Math.sin(T*1.3+s[3]))+')';cx.fillRect(s[0]*W,s[1]*hor*.62,s[2],s[2]);});
    /* light on the water */
    var fl=1-.7*ss(1892,1908,y);L.creek.forEach(function(p){if(p.length<8)return;for(var i=0;i<14;i++){var q=along(p,(i/14+T*.006)%1),s=pt(q);cx.fillStyle='rgba(255,255,255,'+.55*fl*(.5+.5*Math.sin(T*3+i*2))+')';cx.fillRect(s[0]-2*s[2],s[1]-.5,4*s[2],Math.max(1,s[2]*.7));}});
    var cam=win(1838,1840,1849,1851,y);if(cam)[[1560,372,4.6],[1610,386,4.9]].forEach(function(q,i){var p=pt(q);puff(p[0],p[1],24*p[2],cam,T+i*3);cx.fillStyle='rgba(255,170,80,'+cam*(.7+.3*Math.sin(T*9+i))+')';cx.beginPath();cx.arc(p[0],p[1],2*p[2],0,7);cx.fill();});
    var home=win(1850,1851,1855.4,1856.4,y);if(home)CAB.forEach(function(q,i){var p=pt(q);puff(p[0]+8*p[2],p[1]-19*p[2],22*p[2],home,T+i*5);});
    var fo=win(1854,1855,1857,1857.8,y);if(fo){var p=pt(A.fort);[-48,-8,38].forEach(function(o,i){puff(p[0]+o*p[2],p[1]-46*p[2],18*p[2],fo,T+i*4);});}
    var sh=win(1866,1885,1968,1994,y);if(sh)sheep.forEach(function(q,i){if(q[3]>sh)return;var p=pt([q[0]+Math.sin(T*.13+q[2])*5,q[1],2+q[1]/110]),s=3.1*p[2];cx.fillStyle='rgba(30,34,20,.25)';cx.fillRect(p[0]-s,p[1]-s*.15,s*2,s*.4);cx.fillStyle='#f5f1e6';cx.beginPath();cx.ellipse(p[0],p[1]-s*.8,s,s*.62,0,0,7);cx.fill();cx.fillStyle='#3b332c';cx.beginPath();cx.arc(p[0]+(i%2?1:-1)*s*1.05,p[1]-s*.95,s*.34,0,7);cx.fill();});
    function train(v0,v1,a,b,n){if(y<v0||y>v1)return;var f=(y-v0)/(v1-v0);for(var i=n-1;i>=0;i--){var u=a+(b-a)*f+(b>a?-1:1)*i*.09;if(u<0||u>1)continue;var q=along(trail,u),q2=along(trail,u+(b>a?.02:-.02)),p=pt(q),s=1.15*Math.sqrt(p[2]);wagon(p[0],p[1],(q2[0]<q[0]?-1:1)*s,T*(1+i*.1));}}
    train(1846.5,1851,1.05,.2,2);train(1851.4,1854.8,1.3,.1,4);train(1856.2,1859.4,-.05,1.5,5);
    /* September 2010 */
    var fire=win(2006,2010,2010.4,2013,y);if(fire){var R=L.ridge;cx.globalCompositeOperation='lighter';for(var i=0;i<R.length;i++){if(R[i][0]>820)break;var X=sX(R[i][0]);if(X<-30||X>W+30)continue;var Y=sY(R[i][1])+Math.sin(i*1.7)*7*k+6*k,f=(Math.sin(T*7+i*1.9)+Math.sin(T*4.3+i*.7)+2)/4,r=(5+f*(10+9*Math.abs(Math.sin(i*2.3))))*k/.6,G=cx.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'rgba(255,214,120,'+.6*fire+')');G.addColorStop(.35,'rgba(255,110,24,'+.34*fire+')');G.addColorStop(1,'rgba(255,70,10,0)');cx.fillStyle=G;cx.fillRect(X-r,Y-r,r*2,r*2);}
      cx.globalCompositeOperation='source-over';for(i=0;i<18;i++){var q=((T*.04+i/18)%1),XX=sX((i*97)%700)+q*W*.2,YY=sY(130)-q*hor*.8,Rr=(40+q*210)*k/.641;G=cx.createRadialGradient(XX,YY,0,XX,YY,Rr);G.addColorStop(0,'rgba(64,44,46,'+.46*fire*(1-q)+')');G.addColorStop(1,'rgba(64,44,46,0)');cx.fillStyle=G;cx.fillRect(XX-Rr,YY-Rr,Rr*2,Rr*2);}}
    /* cars, once Main Street is busy */
    var car=ss(2002,2014,y);if(car)L.old.forEach(function(p,n){if(p.length<12)return;for(var i=0;i<7;i++){var u=((i/7+T*.012*(i%2?1:-1))%1+1)%1,s=pt(along(p,u));cx.fillStyle=i%2?'rgba(255,240,200,'+car*(.35+.6*night)+')':'rgba(255,90,70,'+car*(.35+.55*night)+')';cx.fillRect(s[0]-1.4*s[2],s[1]-1.500*s[2],2.8*s[2],1.6*s[2]);}});
    /* name tags */
    var small=W<760;cx.font='600 '+(small?11.5:13)+'px "Public Sans",Arial,sans-serif';cx.textBaseline='middle';TAGS.forEach(function(g){var a=win(g[2],g[2]+(g[3]-g[2])*.12,g[3]-(g[3]-g[2])*.12,g[3]+.001,y);if(g[3]>=2030)a=ss(g[2],g[2]+3,y);if(a<=.02)return;var x=sX(g[0][0]),b=sY(g[0][1]),u=Math.max(.8,Math.min(2,k/.6)),yy=b-g[4]*u,w=cx.measureText(g[1]).width+16;if(x<8||x>W-8)return;var bx=Math.max(8,Math.min(W-w-8,x-w/2+(g[5]||0)*u));cx.globalAlpha=a;cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.2;if(Math.abs(g[4])>12){cx.beginPath();cx.moveTo(Math.max(bx+8,Math.min(bx+w-8,x)),yy+(g[4]>0?11:-11));cx.lineTo(x,g[4]>0?Math.max(yy+15,b-(g[4]>40?g[4]*.74:6)*u):yy-19);cx.stroke();}cx.fillStyle='rgba(16,28,40,.82)';cx.beginPath();if(cx.roundRect)cx.roundRect(bx,yy-11,w,22,4);else cx.rect(bx,yy-11,w,22);cx.fill();cx.fillStyle='#fff';cx.fillText(g[1],bx+8,yy+.5);cx.globalAlpha=1;});
  }
  var dirty2=false;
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
      if(dirty||!reduce){render(yearAt(t),reduce?1:ms/1000,dirty);if(dirty)ui();dirty=false;}}
    requestAnimationFrame(frame);}
  size();ui();setPlay();requestAnimationFrame(frame);
  window.__scene={set:function(v){auto=false;target=null;t=v;dirty=true;ui();setPlay();}};
})();
