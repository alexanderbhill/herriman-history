/* Splash: Herriman from above City Hall, looking west to the Oquirrhs.
   Earlier years are a painted rendering of U.S. Geological Survey elevation and aerial photos (images/land-before, land-mine, land-town).
   Today is the real town (images/land-today.webp): USDA aerial photos laid over the elevation model, with every building raised from its mapped outline.
   Streets, creek, and landmarks are placed from real coordinates (js/scene-data.js). Old buildings are drawn larger than life. */
(function(){
  var cv=document.getElementById('scene'),L=window.LAND; if(!cv||!L) return;
  var cx=cv.getContext('2d'),bg=document.createElement('canvas'),bc=bg.getContext('2d'),W,H,D,hor,k,X0;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STOPS=[
    {y:1845,l:'1845',c:'Snowmelt runs down from the Oquirrhs. Ute families camp and hunt along the water.',p:'No town yet'},
    {y:1851,l:'1851',c:'A farmer unhappy with his water finds a clear stream. Three cabins go up.',p:'3 cabins'},
    {y:1855,l:'1855',c:'A mud wall rises around the settlement. Two locust seedlings go in at the gate.',p:'71 people by 1853'},
    {y:1858,l:'1858',c:'An army is marching on Utah. Everybody leaves.',p:'Empty'},
    {y:1879,l:'1879',c:'They came back, laid out streets, and built a church out of rock.',p:'About 150 people in 1870'},
    {y:1902,l:'1902',c:'Mine tunnels have cut into the mountain, and the springs are failing.',p:'Water in court'},
    {y:1925,l:'1925',c:'Sheep country. A new chapel, a store, and one long road to town.',p:'345 in the ward, 1930'},
    {y:1953,l:'1953',c:'Elevation 4,931. Unincorporated.',p:'Still a farm town'},
    {y:1990,l:'1990',c:'The mine has buried the foothills, and the rest of the valley is getting closer.',p:'885 people'},
    {y:2000,l:'2000',c:'Neighbors went door to door, and on June 1, 1999, Herriman became a town.',p:'1,523 people'},
    {y:2010,l:'2010',c:'Ten years later. In September, fire comes over the ridge.',p:'21,785 people'},
    {y:2026,l:'2026',c:'Look for the two trees.',p:'More than 63,000 people'}
  ];
  var N=STOPS.length-1,A=L.at;
  var CAB=[[1392,376,4.6],[1462,350,4.3],[1470,396,5]];
  var STAIR=[522,272,2.6]; /* Challenge Staircase at Wide Hollow Trailhead, 6602 W Wide Hollow Dr; 258 steps, opened 2026 */
  /* name tags: place, text, first year, last year, how far above the ground, nudge sideways */
  var TAGS=[
    [[1010,186],'Butterfield Canyon',1840,1853,8],[[2010,80],'Oquirrh Mountains',1840,1853,24],[[1880,520],'Butterfield Creek',1840,1857,34],
    [CAB[1],'First cabins',1850.4,1853.6,48],[A.fort,'Fort Herriman',1854.2,1859.8,44],
    [A.church,'Pioneer Rock Church',1874,1915,32],[A.fort,'Black locust seedlings',1859.2,1888,26],[A.fort,'Black locust trees',1890,1940,64],[[1010,186],'Mine tunnels',1893,1914,8],[A.dansie,'Rock farmhouse',1893,1914,30],
    [A.church,'New chapel',1921,1972,50],[A.merc,'Herriman Merc',1938,1972,40,-46],[[1378,384],'Elementary school',1938,1968,-32],
    [[1323,374],'Fire station',1980,1999,-36],[A.mine,'Bingham Canyon Mine',1974,2006,22],[[214,310],'Butterfield Park',1999.4,2030,30],[[1866,358],'Herriman City Cemetery',1996,2030,34],[[1120,600],'J. Lynn Crane Park',2018,2030,34],[A.center,'First city hall',1998.4,2005,56,40],
    [[330,150],'Camp Williams fire',2008.4,2011.6,34],[[1530,560],'Recreation center, 2011',2013,2030,44,40],[[1350,575],'City Hall, 2017',2018,2030,50],[STAIR,'Challenge Staircase, 2026',2023.4,2030,74],[A.fort,'The two black locusts',2021,2030,84],[A.church,'1925 chapel',2018,2030,58]
  ];
  var IM={};['before','mine','town','today'].forEach(function(n){var i=new Image();i.onload=function(){IM[n]=i;dirty=true;};i.src='/images/land-'+n+'.webp?v=66269c86';});
  function yearAt(t){var f=t*N,i=Math.min(N-1,Math.floor(f));return STOPS[i].y+(STOPS[i+1].y-STOPS[i].y)*(f-i);}
  function cl(v){return v<0?0:v>1?1:v;}
  function ss(a,b,v){v=cl((v-a)/(b-a));return v*v*(3-2*v);}
  function win(a,b,c,d,v){return ss(a,b,v)*(1-ss(c,d,v));}
  function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
  function rgb(c,a){return 'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a==null?1:a)+')';}
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  /* light by year: sky top, sky at the ridge, light on the land */
  var PAL=[[1845,[92,132,184],[255,220,182],[250,232,220]],[1855,[96,156,212],[228,236,234],[255,253,246]],[1879,[96,162,220],[228,240,242],[255,255,252]],[1925,[92,150,200],[238,232,210],[255,248,228]],[1990,[92,146,204],[250,226,184],[255,238,212]],[2003,[90,136,192],[252,214,162],[255,230,198]],[2010,[78,66,96],[246,134,72],[222,158,130]],[2014,[80,124,182],[252,216,166],[252,232,208]],[2026,[82,142,208],[255,230,184],[255,247,232]]];
  function pal(y){for(var i=0;i<PAL.length-1;i++)if(y<=PAL[i+1][0]){var t=cl((y-PAL[i][0])/(PAL[i+1][0]-PAL[i][0]));return [1,2,3].map(function(q){return mix(PAL[i][q],PAL[i+1][q],t);});}return PAL[PAL.length-1].slice(1);}
  var clouds=[],stars=[],sheep=[],poplars=[],i;
  for(i=0;i<16;i++)clouds.push([rnd(),.12+rnd()*.72,.1+rnd()*.24,.012+rnd()*.03,rnd()]);
  for(i=0;i<110;i++)stars.push([rnd(),rnd()*.6,rnd()*1.2+.3,rnd()*6]);
  for(i=0;i<70;i++){var f=L.fields[[0,2,4,5,6,7,8,9][i%8]]||L.fields[0],u=rnd(),v=rnd(),a=f[0],b=f[1],c=f[2],d=f[3];sheep.push([(a[0]*(1-u)+b[0]*u)*(1-v)+(d[0]*(1-u)+c[0]*u)*v,(a[1]*(1-u)+b[1]*u)*(1-v)+(d[1]*(1-u)+c[1]*u)*v,rnd()*9,rnd()]);}
  L.grid.concat(L.old).forEach(function(p){p.forEach(function(q){if(rnd()<.55&&q[0]>1000&&q[0]<1760)poplars.push([q[0]+(rnd()-.5)*10,q[1]+1,q[2],rnd(),1862+rnd()*70]);});});
  var KEEP=[A.church,A.school,A.center,A.merc,A.cityhall,A.rec,A.fort,A.park,A.dansie];function clear(q){return KEEP.concat([[1660,560,8.9]]).every(function(a){var w=(a[2]>6?100:44)*a[2]/4.4;return Math.abs(q[0]-a[0])>w||q[1]<a[1]-6||q[1]>a[1]+(a[2]>6?46:20);});}
  poplars=poplars.filter(function(q){return clear(q)&&!(q[0]>1275&&q[0]<1445&&q[1]>370&&q[1]<430)&&(q[1]<430||q[3]<.35);});
  L.creek.forEach(function(p){p.forEach(function(q){for(var n=0;n<2;n++)if(rnd()<.6)poplars.push([q[0]+(rnd()-.5)*q[2]*7,q[1]+(rnd()-.4)*q[2]*1.2,q[2],rnd()*.5,1700,1]);});});
  sheep=sheep.filter(function(q){return !(q[0]>1130&&q[0]<1400&&q[1]>300&&q[1]<392)&&!(q[0]>1540&&q[0]<1720&&q[1]<378);});
  function sX(x){return W/2+(x-X0)*k;} function sY(y){return hor+(y-L.hor)*k;}
  function pt(p){return [sX(p[0]),sY(p[1]),(p[2]||4.4)/4.4*k/.6];}  /* scale is about 1 at the fort on a laptop */
  function size(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=bg.width=W*D;cv.height=bg.height=H*D;cx.setTransform(D,0,0,D,0,0);bc.setTransform(D,0,0,D,0,0);
    hor=H*(W<760?.42:.42);k=Math.max(W/1960,(H-hor)/(L.h-L.hor),W<760?.5:.6);var half=W/2/k;X0=W<760?1480:1010;X0=Math.max(half,Math.min(L.w-half,X0));}
  /* ---- pieces ---- */
  function stroke(g,p,w,col){g.strokeStyle=col;for(var i=1;i<p.length;i++){g.lineWidth=Math.max(.5,w*(p[i][2]||4.4)/4.4*k/.641);g.beginPath();g.moveTo(sX(p[i-1][0]),sY(p[i-1][1]));g.lineTo(sX(p[i][0]),sY(p[i][1]));g.stroke();}}
  function poly(g,p,n){g.beginPath();for(var i=0;i<n;i++)g[i?'lineTo':'moveTo'](sX(p[i][0]),sY(p[i][1]));g.closePath();}
  function box(g,x,y,w,h,d,wall,side){g.fillStyle=wall;g.fillRect(x-w/2,y-h,w,h);if(d){g.fillStyle=side;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2+d,y-d*.38);g.lineTo(x+w/2+d,y-h-d*.38);g.lineTo(x+w/2,y-h);g.fill();}}
  function gable(g,x,y,w,h,r,d,roof,dark){/* roof with the ridge running back */g.fillStyle=dark;g.beginPath();g.moveTo(x,y-h-r);g.lineTo(x+d,y-h-r-d*.38);g.lineTo(x+w/2+d+w*.06,y-h-d*.38+1);g.lineTo(x+w/2+w*.06,y-h+1);g.fill();g.fillStyle=roof;g.beginPath();g.moveTo(x-w/2-w*.06,y-h+1);g.lineTo(x,y-h-r);g.lineTo(x+w/2+w*.06,y-h+1);g.fill();}
  /* Black locusts, after the old photograph of the two at the fort gate: a pale, furrowed trunk that forks low,
     limbs reaching up, and feathery leaves with sky between them. Drawn once each, then reused. */
  function locust(sd,lean,old){
    var c=document.createElement('canvas'),g=c.getContext('2d'),S=sd,limbs=[],tips=[];c.width=760;c.height=700;function R(){S=(S*16807)%2147483647;return S/2147483647;}
    function grow(x,y,a,len,w,d){var n=6,i,px=x,py=y;for(i=1;i<=n;i++){a+=(R()-.5)*.2+(Math.abs(a)>1.15?-a*.05:0);var nx=px+Math.sin(a)*len/n,ny=py-Math.cos(a)*len/n;limbs.push([px,py,nx,ny,w*(1-(i-1)/n*.32),d]);px=nx;py=ny;if(d>=2&&R()<.5)tips.push([px,py,a,d]);
        if(d>0&&d<4&&i>1&&i<n&&R()<(d<2?.5:.34))grow(px,py,a+(R()<.5?-1:1)*(.6+R()*.5),len*(.46+R()*.2),w*.42,d+1);}
      if(d>=5||w<1.5){tips.push([px,py,a,d]);return;}
      var k=d===0?(old?3:2):2;for(i=0;i<k;i++)grow(px,py,a*(d<2?.8:.72)+(i-(k-1)/2)*(d===0?.3:.42)+(R()-.5)*.24,len*(d===0?1.02:.74+R()*.1),w*(d===0?.6:.62),d+1);}
    if(old)grow(380,690,lean,158,42,0);else grow(380,690,lean,250,17,1);
    /* fit the crown to the picture: tall, and about two-thirds as wide */
    var mx=0,my=690;tips.forEach(function(t){mx=Math.max(mx,Math.abs(t[0]-380));my=Math.min(my,t[1]);});var fx=(old?250:190)/mx,fy=(old?625:560)/(690-my);function F(a,i){a[i]=380+(a[i]-380)*fx;a[i+1]=690+(a[i+1]-690)*fy;}limbs.forEach(function(l){F(l,0);F(l,2);});tips.forEach(function(t){F(t,0);});
    function spray(x,y,a,z,dk){/* one compound leaf: a stem with paired leaflets, drooping */var L1=26*z,dr=.5+R()*.5,i;for(i=1;i<=6;i++){var q=i/6,X=x+Math.sin(a)*L1*q,Y=y-Math.cos(a)*L1*q+q*q*12*dr*z,n=a+1.5;g.fillStyle=dk;[-1,1].forEach(function(e){g.beginPath();g.ellipse(X+Math.sin(n)*e*4.4*z,Y-Math.cos(n)*e*4.4*z,4.6*z,2.3*z,n+(e<0?.35:-.35)-Math.PI/2,0,7);g.fill();});}}
    var DK=['rgb(52,82,42)','rgb(62,94,48)','rgb(46,74,40)'],MD=['rgb(86,122,58)','rgb(98,136,64)','rgb(78,112,56)'],LT=['rgb(132,164,82)','rgb(150,180,96)','rgb(120,154,78)'];
    /* leaves sit in loose tufts at the ends of the limbs, with gaps between */
    var tuft=[];tips.sort(function(a,b){return (Math.abs(b[0]-380)*.7+(690-b[1]))-(Math.abs(a[0]-380)*.7+(690-a[1]));}).forEach(function(t){if(t[1]>(old?452:560))return;if(tuft.every(function(u){return Math.hypot(u[0]-t[0],(u[1]-t[1])*1.35)>(old?66:46);})&&R()<.8)tuft.push([t[0],t[1],(old?.8:.6)+R()*.5]);});
    function leaves(set,n,z,dy,rx,ry){tuft.forEach(function(t){for(var i=0;i<n;i++){var a=R()*6.28,q=Math.sqrt(R())*t[2];spray(t[0]+Math.cos(a)*rx*q,t[1]+Math.sin(a)*ry*q+dy,a*.5+(R()-.5)*2,z*(.75+R()*.45),set[R()*3|0]);}});}
    leaves(DK,11,.95,9,40,20);
    g.lineCap='round';limbs.forEach(function(l){g.lineWidth=l[4];g.strokeStyle='rgb(92,80,68)';g.beginPath();g.moveTo(l[0],l[1]);g.lineTo(l[2],l[3]);g.stroke();});
    limbs.forEach(function(l){if(l[4]<3)return;g.lineWidth=l[4]*.5;g.strokeStyle='rgb(156,142,124)';g.beginPath();g.moveTo(l[0]+l[4]*.17,l[1]);g.lineTo(l[2]+l[4]*.17,l[3]);g.stroke();});
    if(old){/* root flare and furrows */g.fillStyle='rgb(104,91,78)';g.beginPath();g.moveTo(334,697);g.quadraticCurveTo(356,680,359,640);g.lineTo(401,640);g.quadraticCurveTo(405,682,430,697);g.fill();g.lineWidth=2;for(var i=0;i<9;i++){g.strokeStyle=i%2?'rgba(60,50,42,.6)':'rgba(196,184,166,.55)';g.beginPath();g.moveTo(360+i*5,694);g.quadraticCurveTo(362+i*4.6+(i%3)*2,630,366+i*3.6+lean*130,556);g.stroke();}}
    leaves(MD,9,.92,0,38,19);leaves(LT,6,.85,-9,32,13);
    /* white blossoms hang in strings in late spring */
    tuft.forEach(function(t){for(var b=0;b<2;b++){if(R()>.34)continue;var x=t[0]+(R()-.5)*60,y=t[1]+6+R()*10;for(var i=0;i<6;i++){g.fillStyle=i%2?'rgb(250,248,236)':'rgb(232,232,214)';g.beginPath();g.arc(x+(R()-.5)*5,y+i*4.4,3.3-i*.34,0,7);g.fill();}}});
    return c;}
  var LOC=[locust(48271,-.03,1),locust(90217,.05,1)],SAP=locust(5519,.03,0),tint=document.createElement('canvas');tint.width=760;tint.height=700;
  function putTree(g,im,x,y,h,lit){var q=tint.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,760,700);q.drawImage(im,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba('+[lit[0]*.32,lit[1]*.32,lit[2]*.38].map(Math.round)+','+(1-Math.min(1,(lit[0]+lit[1]+lit[2])/765))*.75+')';q.fillRect(0,0,760,700);var w=h*1.0857;g.imageSmoothingQuality='high';g.drawImage(tint,x-w/2,y-h*.986,w,h);}
  function cabin(g,x,y,s,a){g.globalAlpha=a;box(g,x,y,s,s*.46,s*.34,'#7a5a3e','#553c28');g.strokeStyle='rgba(40,26,16,.5)';g.lineWidth=Math.max(.5,s*.03);for(var i=1;i<4;i++){g.beginPath();g.moveTo(x-s/2,y-s*.115*i);g.lineTo(x+s/2,y-s*.115*i);g.stroke();}gable(g,x,y,s,s*.46,s*.34,s*.34,'#5d4631','#46331f');g.fillStyle='#1f150d';g.fillRect(x-s*.1,y-s*.32,s*.2,s*.32);g.globalAlpha=1;}
  function puff(x,y,s,a,T){for(var i=0;i<8;i++){var q=((T*.11+i/8)%1);cx.fillStyle='rgba(244,244,244,'+(.34*a*(1-q))+')';cx.beginPath();cx.arc(x+Math.sin(q*4+T*.4)*s*.16+q*s*.7,y-q*s*2.2,s*(.07+q*.22),0,7);cx.fill();}}
  function wagon(x,y,s,T){cx.save();cx.translate(x,y);cx.scale(s,Math.abs(s));cx.fillStyle='rgba(30,30,20,.25)';cx.beginPath();cx.ellipse(8,2,34,4,0,0,7);cx.fill();cx.fillStyle='#f6f3ea';cx.beginPath();cx.moveTo(-15,-9);cx.quadraticCurveTo(-21,-22,-13,-26);cx.quadraticCurveTo(0,-30,13,-26);cx.quadraticCurveTo(21,-22,15,-9);cx.fill();cx.strokeStyle='rgba(90,90,90,.5)';cx.lineWidth=.8;[-7,0,7].forEach(function(q){cx.beginPath();cx.moveTo(q,-27);cx.lineTo(q*.9,-9);cx.stroke();});cx.fillStyle='#4b3a2a';cx.fillRect(-15,-10,30,5);cx.strokeStyle='#3a2b1e';cx.lineWidth=1.6;[-10,10].forEach(function(q){cx.beginPath();cx.arc(q,-3,5,0,7);cx.stroke();for(var i=0;i<4;i++){var an=T*1.4+i*.785;cx.lineWidth=.8;cx.beginPath();cx.moveTo(q+Math.cos(an)*5,-3+Math.sin(an)*5);cx.lineTo(q-Math.cos(an)*5,-3-Math.sin(an)*5);cx.stroke();}});
    cx.fillStyle='#5a4030';[24,35].forEach(function(q){cx.fillRect(q,-13,9,6);cx.fillRect(q+7,-16,4,4);cx.fillRect(q+1,-7,1.4,8);cx.fillRect(q+7,-7,1.4,8);});cx.restore();}
  var ROOF=[[92,82,78],[78,82,92],[104,92,82],[72,72,78],[112,98,88],[86,78,82],[66,70,80],[98,84,74]],WALL=[[226,216,198],[206,204,198],[196,178,156],[222,222,220],[178,150,128],[212,200,182],[190,196,200],[232,226,214]];
  /* ---- everything that only changes with the year ---- */
  function still(y){
    var g=bc,P=pal(y),lit=P[2],night=.22*ss(2014,2026,y),town=ss(1999,2016,y),rl=IM.today?ss(2012,2020,y):0,fd=1-rl,dn=1-(lit[0]+lit[1]+lit[2])/765;
    function L_(c){return [c[0]*lit[0]/255,c[1]*lit[1]/255,c[2]*lit[2]/255];} function C(c){return rgb(L_(c));}
    g.globalAlpha=1;var s=g.createLinearGradient(0,0,0,hor);s.addColorStop(0,rgb(P[0]));s.addColorStop(.55,rgb(mix(P[0],P[1],.45)));s.addColorStop(1,rgb(P[1]));g.fillStyle=s;g.fillRect(0,0,W,H);
    /* the sun crosses the sky, and sets behind the Oquirrhs */
    var sp=cl((y-1851)/(2026-1851)),sx=W*(.98-sp*.3),sy=hor*(1-Math.sin(.5+sp*2.45)*.78)-hor*.02,sr=W*(.16+.16*night);s=g.createRadialGradient(sx,sy,0,sx,sy,sr);s.addColorStop(0,'rgba(255,246,216,.95)');s.addColorStop(.08,'rgba(255,238,190,.5)');s.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=s;g.fillRect(0,0,W,H);
    clouds.forEach(function(c){var x=((c[0]+y*.0021)%1.3-.15)*W,yy=c[1]*hor,w=c[2]*W,h=c[3]*H,a=(.2+.3*c[4])*(1-win(2006,2010,2010.4,2013,y)*.6),lo=mix([255,255,255],P[1],night*.8+.12);g.save();g.translate(x,yy);g.scale(1,h/w);[[0,1],[-.4,.6],[.45,.55]].forEach(function(o){var r=w*o[1]*.6,q=g.createRadialGradient(o[0]*w*.6,0,0,o[0]*w*.6,0,r);q.addColorStop(0,rgb(lo,a));q.addColorStop(1,rgb(lo,0));g.fillStyle=q;g.fillRect(o[0]*w*.6-r,-r,2*r,2*r);});g.restore();});
    /* land */
    function land(i,a){if(!i||a<=0)return;g.globalAlpha=a;g.drawImage(i,sX(0),sY(0),L.w*k,L.h*k);g.globalAlpha=1;}
    if(fd){land(IM.before,Math.min(1,fd*1.6));land(IM.mine,(.12*ss(1893,1912,y)+.88*ss(1935,1988,y))*Math.min(1,fd*1.6));}
    var FC=[[186,172,92],[108,140,74],[146,116,78],[156,160,84]];
    L.fields.forEach(function(f){var q=f[4],a=ss(q[0],q[0]+7,y)*(1-town);if(a<=0)return;if(y>1857.5&&y<1859)a*=.6;g.globalAlpha=a*.8;g.fillStyle=rgb(FC[q[1]]);poly(g,f,4);g.fill();g.save();g.clip();g.strokeStyle='rgba(50,44,16,.2)';g.lineWidth=1;for(var i=1;i<16;i++){var u=i/16;g.beginPath();g.moveTo(sX(f[0][0]+(f[1][0]-f[0][0])*u),sY(f[0][1]+(f[1][1]-f[0][1])*u));g.lineTo(sX(f[3][0]+(f[2][0]-f[3][0])*u),sY(f[3][1]+(f[2][1]-f[3][1])*u));g.stroke();}g.restore();g.globalAlpha=1;});
    var pv=win(1966,1974,2002,2008,y);if(pv){var c=L.pivot[0];g.globalAlpha=pv*.85;g.fillStyle=rgb([92,128,66]);poly(g,c,c.length);g.fill();g.fillStyle=rgb([146,146,82]);g.beginPath();for(var i=0;i<=c.length/2;i++){var q=c[(i+11)%c.length];g[i?'lineTo':'moveTo'](sX(q[0]),sY(q[1]));}g.fill();g.globalAlpha=1;}
    if(fd)land(IM.town,town*Math.min(1,fd*1.6));
    if(town>.4&&fd){c=L.crane;g.globalAlpha=ss(2014,2017,y)*fd;g.fillStyle=rgb([84,138,58]);poly(g,c,c.length);g.fill();g.strokeStyle='rgba(222,216,204,.9)';g.lineWidth=2.4*k;g.stroke();g.globalAlpha=1;}
    /* today */
    land(IM.today,rl);
    /* old roads, then the creek */
    var tr=ss(1849,1853,y)*.5+.5*ss(1858,1868,y),gr=ss(1858.6,1868,y),pv2=ss(1928,1955,y),rc=mix([168,140,104],[112,112,114],pv2);
    g.lineCap='round';L.old.forEach(function(p){stroke(g,p,(1.5+tr*2.2),rgb(rc,tr*(1-town*.7)*fd));});if(gr)L.grid.forEach(function(p){stroke(g,p,2.6,rgb(rc,gr*(1-town*.7)*fd));});
    var flow=1-.55*ss(1892,1908,y);g.globalAlpha=fd;L.creek.forEach(function(p){stroke(g,p,3.6*flow+1.4,'rgba(58,84,52,.55)');stroke(g,p,2.7*flow,rgb([112,164,190],.95));stroke(g,p,1*flow,rgb([206,232,240],.7));});g.globalAlpha=1;
    /* light on the land */
    g.save();g.beginPath();g.moveTo(sX(0),H);(rl>.5?L.sky2:L.sky).forEach(function(q){g.lineTo(sX(q[0]),sY(q[1]));});g.lineTo(sX(L.w),H);g.closePath();g.clip();g.globalCompositeOperation='multiply';g.fillStyle=rgb(lit);g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
    if(night){s=g.createLinearGradient(0,hor-60*k,0,hor+150*k);s.addColorStop(0,'rgba(255,150,80,0)');s.addColorStop(.35,'rgba(255,160,90,'+.24*night+')');s.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=s;g.fillRect(0,0,W,H);}g.restore();
    /* things that stand up, back to front */
    var it=[],pop=y<1862?0:y<1880?.004*ss(1862,1880,y):y<1950?.004+.004*(y-1880)/70:y<1990?.008+.01*(y-1950)/40:y<2000?.018+.024*(y-1990)/10:y<2010?.042+.303*(y-2000)/10:y<2020?.345+.525*(y-2010)/10:.87+.13*cl((y-2020)/6);
    function add(p,fn){it.push([p[1],fn]);}
    poplars.forEach(function(q){var a=ss(q[4],q[4]+18,y);if(!a||!fd||(q[5]&&town>.5&&q[3]>.25))return;add(q,function(){var p=pt(q),h=p[2]*(q[5]?6+q[3]*9:9+q[3]*9)*a*fd;if(p[0]<-20||p[0]>W+20)return;g.fillStyle=C(q[5]?mix([78,108,62],[112,124,74],q[3]*2):mix([72,104,58],[96,118,62],q[3]));g.beginPath();g.ellipse(p[0],p[1]-h*.5,h*(q[5]?.42:.24),h*.55,0,0,7);g.fill();});});
    if(y<1864&&y>1849.5){var ln=win(1849.8,1851,1855.6,1857,y);CAB.forEach(function(p){add(p,function(){var q=pt(p);cabin(g,q[0],q[1],27*q[2],ln);});});}
    var fort=win(1853.6,1855,1862,1882,y);
    if(fort){add([0,A.fort[1]+2],function(){var p=pt(A.fort),u=p[2],x=p[0],yy=p[1],hw=55*u,bw=47*u,d=24*u,h=9*u;g.globalAlpha=fort;g.fillStyle=C([176,152,108]);g.beginPath();g.moveTo(x-bw,yy-d);g.lineTo(x+bw,yy-d);g.lineTo(x+hw,yy);g.lineTo(x-hw,yy);g.fill();
      function wall(x1,y1,h1,x2,y2,h2,c){g.fillStyle=C(c);g.beginPath();g.moveTo(x1,y1);g.lineTo(x1,y1-h1);g.lineTo(x2,y2-h2);g.lineTo(x2,y2);g.fill();}
      wall(x-bw,yy-d,h*.8,x+bw,yy-d,h*.8,[206,180,136]);wall(x-hw,yy,h,x-bw,yy-d,h*.8,[172,146,106]);wall(x+hw,yy,h,x+bw,yy-d,h*.8,[190,164,122]);
      [[-.72,-.78],[-.42,-.84],[-.1,-.86],[.22,-.84],[.54,-.8],[-.76,-.44],[.7,-.46]].forEach(function(q){cabin(g,x+q[0]*bw,yy+q[1]*d+4*u,11*u,fort);});g.globalAlpha=fort;
      /* the near wall never got higher than three feet */
      wall(x-hw,yy,h*.45,x-17*u,yy,h*.45,[226,202,158]);wall(x+17*u,yy,h*.45,x+hw,yy,h*.45,[226,202,158]);g.globalAlpha=1;});}
    var gt=y<1854.6?0:.13+.87*ss(1855,1930,y);if(gt)[-1,1].forEach(function(q,n){add([0,A.fort[1]+4],function(){var p=pt(A.fort),h=(q<0?53:59)*p[2]*gt*(1+.18*ss(2005,2024,y)-.12*rl),x=p[0]+q*(12+7*ss(1870,1905,y)-6*rl)*p[2],yy=p[1]+3*p[2];if(night){var r=g.createRadialGradient(x,yy-h*.55,0,x,yy-h*.55,h*.95);r.addColorStop(0,'rgba(255,226,170,'+.4*night+')');r.addColorStop(1,'rgba(255,226,170,0)');g.fillStyle=r;g.fillRect(x-h,yy-h*1.6,h*2,h*2);}g.fillStyle='rgba(20,30,16,.28)';g.beginPath();g.ellipse(x+h*.1,yy,h*.3,h*.045,0,0,7);g.fill();var big=ss(1885,1910,y),lt=[lit[0]+(255-lit[0])*night*.6,lit[1]+(255-lit[1])*night*.6,lit[2]+(255-lit[2])*night*.3];if(big<1){g.globalAlpha=1-big;putTree(g,SAP,x,yy,h,lt);}if(big){g.globalAlpha=big;putTree(g,LOC[n],x,yy,h,lt);}g.globalAlpha=1;});});
    var rk=win(1873,1879,1921,1925,y);if(rk)add(A.church,function(){var p=pt(A.church),u=p[2]*.6,w=26*u;g.globalAlpha=rk;box(g,p[0],p[1],w,15*u,16*u,C([176,162,138]),C([140,126,104]));gable(g,p[0],p[1],w,15*u,12*u,16*u,C([112,96,82]),C([88,74,62]));g.fillStyle=C([176,162,138]);g.beginPath();g.moveTo(p[0]-w*.44,p[1]-15*u);g.lineTo(p[0],p[1]-25*u);g.lineTo(p[0]+w*.44,p[1]-15*u);g.fill();g.fillStyle=C([54,42,34]);[-.3,0,.3].forEach(function(q){g.fillRect(p[0]+q*w-2*u,p[1]-(q?12:11)*u,4*u,q?8*u:11*u);});g.globalAlpha=1;});
    var bk=ss(1922,1926,y);if(bk)add([0,A.church[1]+3],function(){var p=pt(A.church),z=p[2]*.077*(1-.1*town-.38*rl),wh=rgb(mix(L_([246,243,235]),[255,240,214],night*.45)),br=C([172,108,78]),b2=C([140,86,62]),st=C([176,166,150]),rf=C([104,102,106]),gl=night>.05?rgb(mix(L_([120,134,150]),[255,216,136],night)):C([92,104,120]);g.save();g.globalAlpha=bk;g.translate(p[0]-3.6*p[2],p[1]+2.4*p[2]);g.scale(z,z);
      function P(c,a){g.fillStyle=c;g.beginPath();for(var i=0;i<a.length;i+=2)g[i?'lineTo':'moveTo'](a[i],a[i+1]);g.closePath();g.fill();}
      function arch(x,b,w,h,c){g.fillStyle=c;g.beginPath();g.moveTo(x-w/2,b);g.lineTo(x-w/2,b-h+w/2);g.arc(x,b-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,b);g.fill();}
      /* the long wing added later */
      var ad=ss(1955,1975,y);if(ad){g.globalAlpha=bk*ad;P(br,[520,-60,900,-92,900,-250,520,-240]);P(rf,[500,-236,560,-330,880,-322,916,-246]);P(br,[770,-70,900,-80,900,-250,835,-318,770,-250]);P(wh,[762,-246,835,-326,908,-246,908,-234,835,-310,762,-234]);[580,640,700].forEach(function(x){g.fillStyle=wh;g.fillRect(x-14,-200,28,70);g.fillStyle=gl;g.fillRect(x-10,-196,20,62);});arch(835,-120,34,90,wh);arch(835,-124,24,80,gl);g.globalAlpha=bk;}
      /* side wall, roof, and the cross wing */
      P(b2,[150,0,470,-62,470,-250,150,-232]);P(st,[150,0,470,-62,470,-94,150,-46]);P(rf,[0,-372,330,-352,486,-246,156,-228]);P(wh,[150,-232,480,-252,480,-238,150,-214]);[214,286,352,414].forEach(function(x,i){var b=-78-i*13;arch(x,b,27-i*2,108-i*5,wh);arch(x,b-4,17-i,96-i*5,gl);});
      P(br,[430,-50,610,-86,610,-262,520,-346,430,-256]);P(rf,[330,-330,520,-356,440,-250,400,-250]);P(wh,[422,-250,520,-356,622,-256,622,-240,520,-336,422,-232]);P(st,[430,-50,610,-86,610,-114,430,-82]);arch(520,-130,40,110,wh);arch(520,-135,28,96,gl);P(b2,[560,-300,590,-300,590,-392,560,-392]);
      /* front */
      P(br,[-150,0,150,0,150,-234,0,-366,-150,-234]);P(st,[-150,0,150,0,150,-46,-150,-46]);P(wh,[-150,-52,150,-52,150,-46,-150,-46]);P(wh,[-172,-226,0,-390,172,-226,172,-206,122,-206,122,-224,0,-352,-122,-224,-122,-206,-172,-206]);[-100,100].forEach(function(x){arch(x,-84,30,112,wh);arch(x,-88,19,98,gl);});
      P(wh,[-74,-222,0,-286,74,-222,74,-206,-74,-206]);P(br,[-46,-226,0,-264,46,-226]);arch(0,-56,74,150,C([96,60,46]));arch(0,-56,62,142,wh);g.fillStyle=gl;[-22,3].forEach(function(x){g.fillRect(x,-150,19,42);});g.fillStyle='rgba(60,50,44,.5)';g.fillRect(-1,-156,2,100);[-56,42].forEach(function(x){g.fillStyle=st;g.fillRect(x,-206,14,154);g.fillStyle=wh;g.fillRect(x-4,-212,22,10);g.fillRect(x-4,-60,22,10);});P(st,[-56,-52,56,-52,84,0,-84,0]);g.strokeStyle='rgba(70,60,50,.45)';g.lineWidth=3;[1,2,3].forEach(function(i){g.beginPath();g.moveTo(-56-7*i,-52+13*i);g.lineTo(56+7*i,-52+13*i);g.stroke();});
      /* brick base, white belfry */
      P(br,[-42,-340,42,-340,42,-432,-42,-432]);P(b2,[42,-340,84,-352,84,-438,42,-432]);P(wh,[-50,-432,50,-432,90,-440,90,-452,50,-446,-50,-446]);P(wh,[-32,-446,34,-446,30,-478,-28,-478]);P(wh,[-24,-478,26,-478,24,-566,-22,-566]);arch(1,-490,18,62,C([84,88,98]));P(wh,[-34,-566,36,-566,30,-582,-28,-582]);var sp=ss(1965,1985,y);P(wh,[-20,-582,22,-582,1+2*sp,-606-120*sp,1-2*sp,-606-120*sp]);g.restore();});
    var sc=win(1906,1912,1968,1974,y);if(sc)add(A.school,function(){var p=pt(A.school),u=p[2];p[0]+=92*u;p[1]+=4*u;g.globalAlpha=sc;box(g,p[0]+4*u,p[1]+8*u,46*u,11*u,8*u,C([188,160,128]),C([146,120,94]));g.fillStyle=C([110,92,80]);g.beginPath();g.moveTo(p[0]-21*u,p[1]-3*u);g.lineTo(p[0]-14*u,p[1]-10*u);g.lineTo(p[0]+29*u,p[1]-10*u);g.lineTo(p[0]+36*u,p[1]-6*u);g.lineTo(p[0]+27.500*u,p[1]-3*u);g.fill();gable(g,p[0]+4*u,p[1]+8*u,14*u,12*u,8*u,0,C([128,106,90]),C([90,76,66]));g.fillStyle=C([60,54,54]);[-16,-9,14,21].forEach(function(q){g.fillRect(p[0]+q*u,p[1]+0*u,4*u,5*u);});g.fillRect(p[0]+1.500*u,p[1]+1*u,5*u,7*u);g.globalAlpha=1;});
    var fs=ss(1975,1978.5,y)*fd;if(fs)add(A.school,function(){var p=pt(A.school),u=p[2]*(1-.25*town);g.globalAlpha=fs;p=[p[0]+62*u,p[1]+3*u];box(g,p[0],p[1]+7*u,34*u,11*u,8*u,C([232,228,220]),C([190,186,180]));g.fillStyle=C([186,44,48]);[-13,-3.5,6].forEach(function(q){g.fillRect(p[0]+q*u,p[1]-1.500*u,7.5*u,8.5*u);});g.globalAlpha=1;});
    var cc=ss(1950,1955,y)*fd;if(cc)add(A.center,function(){var p=pt(A.center),u=p[2]*(1-.2*town);g.globalAlpha=cc;box(g,p[0]+16*u,p[1]+2*u,30*u,8*u,7*u,C([206,196,176]),C([164,154,136]));gable(g,p[0]+16*u,p[1]+2*u,30*u,8*u,5*u,7*u,C([112,104,98]),C([90,84,80]));g.globalAlpha=1;});
    var mc=win(1912,1920,2004,2012,y);if(mc)add(A.merc,function(){var p=pt(A.merc),u=p[2];g.globalAlpha=mc;box(g,p[0],p[1],27*u,9*u,9*u,C([236,232,222]),C([196,190,178]));g.fillStyle=C([236,232,222]);g.fillRect(p[0]-6*u,p[1]-16*u,13*u,8*u);g.fillStyle=C([96,92,90]);g.fillRect(p[0]-14*u,p[1]-10*u,28*u,1.6*u);g.fillStyle=C([62,80,92]);g.fillRect(p[0]-10*u,p[1]-7*u,7*u,4*u);g.fillRect(p[0]+3*u,p[1]-7*u,4*u,7*u);g.fillStyle=C([188,48,40]);g.fillRect(p[0]+18*u,p[1]-6*u,2.6*u,6*u);g.fillRect(p[0]-1.500*u,p[1]-19*u,3*u,3*u);g.globalAlpha=1;});
    var da=ss(1874,1880,y)*fd;if(da)add(A.dansie,function(){var p=pt(A.dansie),u=p[2]*1.5*(1-.3*town);g.globalAlpha=da;box(g,p[0],p[1],20*u,13*u,7*u,C([170,158,140]),C([134,124,108]));gable(g,p[0],p[1],20*u,13*u,6*u,7*u,C([100,92,86]),C([78,72,68]));g.fillStyle=C([56,50,46]);[-7,-2.5,2,6.500].forEach(function(q){g.fillRect(p[0]+q*u-1*u,p[1]-11*u,2*u,3*u);g.fillRect(p[0]+q*u-1*u,p[1]-5*u,2*u,3*u);});g.globalAlpha=1;});
    /* Butterfield Park, west to east: soccer lawns and ball diamonds, then the rodeo grounds */
    var ar=ss(1999,2003,y)*fd;if(ar)add([0,296],function(){g.globalAlpha=ar;L.bpark.forEach(function(q){g.fillStyle=C([[118,156,86],[196,164,124],[176,138,100],[150,146,138]][q[0]]);poly(g,q[1],q[1].length);g.fill();if(q[0]===2){g.strokeStyle=C([238,238,232]);g.lineWidth=Math.max(.6,1.1*k);g.stroke();}});g.globalAlpha=1;});
    /* the cemetery: four long rows of graves on the north side, open lawn and a circle drive on the south */
    var cm=ss(1862,1875,y)*fd;if(cm)add(A.cem,function(){var lawn=ss(1975,1985,y);if(lawn){g.globalAlpha=lawn*cm;g.fillStyle=C([92,138,72]);poly(g,L.cemP,L.cemP.length);g.fill();}g.globalAlpha=cm;g.strokeStyle=C([190,186,174]);g.lineWidth=Math.max(.6,1.3*k);L.cemR.forEach(function(p){g.beginPath();p.forEach(function(q,i){g[i?'lineTo':'moveTo'](sX(q[0]),sY(q[1]));});g.stroke();});
      var u=pt(A.cem)[2];g.fillStyle=C([236,234,228]);L.cemS.forEach(function(q,i){if((i%7)/7>ss(1862,1990,y))return;g.fillRect(sX(q[0]),sY(q[1])-1.500*u,Math.max(.8,.9*u),1.700*u);});g.globalAlpha=1;});
    function face(p,z,sl){g.save();g.translate(p[0],p[1]);g.transform(z,z*sl,0,z,0,0);}
    function q4(c,a){g.fillStyle=c;g.beginPath();for(var i=0;i<a.length;i+=2)g[i?'lineTo':'moveTo'](a[i],a[i+1]);g.closePath();g.fill();}
    function bx(c,x,yb,w,h){g.fillStyle=c;g.fillRect(x,-yb-h,w,h);}
    var teal=rgb(mix(L_([44,104,116]),[255,222,150],night*.92)),teal2=rgb(mix(L_([96,150,160]),[255,236,188],night*.92));
    var re=ss(2008.5,2011.2,y);if(re)add([0,540],function(){var p=pt([1640-138*rl,538+46*rl,8.9]),tan=C([190,174,156]),gr=C([150,144,138]),bk2=C([212,172,128]),sl=C([84,86,94]),rf=C([226,224,220]),st=C([186,152,112]),ed=C([112,110,108]);g.globalAlpha=re;face(p,p[2]*.093*(1-.5*rl),.055+.12*rl);
      q4(C([146,108,78]),[640,0,800,-62,800,-262,640,-226]);
      /* gym: sand brick with a row of square windows */
      bx(bk2,180,0,460,214);q4(rf,[180,-214,640,-214,800,-262,340,-256]);bx(C([222,180,138]),180,206,460,8);bx(C([160,116,82]),180,0,460,26);[214,300,386,472,558].forEach(function(x){bx(teal,x,122,52,52);bx(teal2,x,164,52,10);});
      /* entry block, with the raised roof over it */
      bx(gr,-20,0,220,176);bx(ed,40,176,120,14);bx(teal,52,190,96,22);bx(ed,30,212,140,12);[4,58,112,154].forEach(function(x){bx(teal,x,104,34,38);});bx(C([70,66,66]),-10,0,200,62);bx(teal,20,4,130,50);
      /* slate fin and glass drum */
      bx(sl,-66,0,50,196);bx(teal,-150,0,86,150);[-150,-122,-94].forEach(function(x){bx(teal2,x,0,4,150);});bx(ed,-164,150,104,12);
      /* long wing: ribbon windows under a floating roof */
      bx(tan,-520,0,372,158);bx(C([170,146,122]),-520,0,372,34);bx(teal,-510,112,350,32);for(var i=0;i<9;i++)bx(ed,-510+i*40,112,4,32);bx(teal,-440,34,190,44);bx(rf,-540,158,400,13);bx(ed,-540,154,400,4);
      /* corner tower: four round stone columns and a flat roof */
      bx(teal,-690,0,170,196);[-690,-647,-604,-561].forEach(function(x){bx(teal2,x,0,4,196);});bx(ed,-690,96,170,6);[-706,-656,-606,-556].forEach(function(x){bx(st,x,0,26,200);bx(C([214,184,146]),x+4,0,7,200);bx(C([150,118,86]),x+20,0,6,200);});bx(ed,-740,200,240,8);bx(rf,-740,208,240,12);g.restore();g.globalAlpha=1;});
    var cs=ss(2024.6,2025.8,y);if(cs)add(STAIR,function(){var p=pt(STAIR),u=p[2],n=26,i,dx=14*u,dy=64*u;g.save();g.globalAlpha=cs;g.fillStyle='rgba(60,44,30,.35)';g.beginPath();g.moveTo(p[0]-5*u,p[1]+1*u);g.lineTo(p[0]+dx-4*u,p[1]-dy);g.lineTo(p[0]+dx+5*u,p[1]-dy);g.lineTo(p[0]+5*u,p[1]+1*u);g.fill();g.strokeStyle=C([96,70,48]);g.lineWidth=Math.max(1,1.2*u);[-3.4,3.4].forEach(function(o){g.beginPath();g.moveTo(p[0]+o*u,p[1]);g.lineTo(p[0]+dx+o*u,p[1]-dy);g.stroke();});g.fillStyle=C([248,236,210]);for(i=0;i<n;i++){var t=i/(n-1);g.fillRect(p[0]+t*dx-3.2*u,p[1]-t*dy-.6*u,6.4*u,Math.max(1,1.2*u));}g.restore();});
    var ch=ss(2015,2017.4,y);if(ch)add(A.cityhall,function(){var p=pt([A.cityhall[0]-28*rl,A.cityhall[1]+8*rl,A.cityhall[2]]),br=C([98,66,74]),st=C([214,194,156]),s2=C([190,168,130]),rf=C([72,68,76]),r2=C([92,88,96]),cap=C([56,50,56]),z=p[2]*.0705*(1-.42*rl);g.globalAlpha=ch;p[0]-=4*p[2]*fd;face(p,z,.05+.09*rl);
      /* the end that faces north, going away from us */
      q4(C([74,50,58]),[512,0,700,-74,700,-268,512,-206]);q4(C([160,142,110]),[512,0,700,-74,700,-160,512,-104]);q4(C([160,142,110]),[512,-164,700,-232,700,-268,512,-206]);q4(cap,[512,-206,700,-268,700,-274,512,-212]);[540,590,640].forEach(function(x,i){var o=(x-512)*.394;q4(teal,[x,-122-o,x+26,-132-o,x+26,-166-o,x,-156-o]);q4(teal,[x,-34-o,x+26,-44-o,x+26,-80-o,x,-70-o]);});
      /* both wings: stone, plum brick, stone cornice, dark cap */
      [[-512,-66],[72,512]].forEach(function(w){var W1=w[1]-w[0];bx(st,w[0],0,W1,104);bx(s2,w[0],0,W1,14);bx(br,w[0],104,W1,60);bx(st,w[0],164,W1,44);bx(s2,w[0],164,W1,5);bx(cap,w[0],208,W1,5);});
      [[-458,-73],[87,460]].forEach(function(w){q4(rf,[w[0],-212,w[0]+92,-262,w[1]-88,-262,w[1],-212]);g.strokeStyle=r2;g.lineWidth=2;for(var i=1;i<12;i++){var a=w[0]+(w[1]-w[0])*i/12,b=w[0]+92+(w[1]-w[0]-180)*i/12;g.beginPath();g.moveTo(a,-213);g.lineTo(b,-261);g.stroke();}});
      q4(rf,[372,-262,560,-300,650,-262,460,-212]);
      [-492,-446,-396,-352,-306,-260,-214,-168,-124].forEach(function(x,i){[x,-x-28].forEach(function(X){bx(teal,X,98,28,58);bx(teal,X,28,28,50);bx(teal2,X,98,28,5);bx(s2,X-3,24,34,4);});});
      /* the stone entry, with the clock in the gable */
      q4(C([168,148,112]),[68,0,90,-8,90,-236,68,-226]);bx(st,-66,0,134,226);q4(st,[-66,-226,0,-272,68,-226]);q4(cap,[-78,-224,0,-280,80,-224,80,-232,0,-290,-78,-232]);bx(s2,-66,196,134,6);bx(s2,-66,222,134,5);g.fillStyle='#fff';g.beginPath();g.arc(1,-244,11,0,7);g.fill();g.strokeStyle=cap;g.lineWidth=3;g.stroke();g.beginPath();g.moveTo(1,-251);g.lineTo(1,-244);g.lineTo(7,-241);g.stroke();
      bx(s2,-34,0,70,160);bx(teal,-28,82,58,70);bx(teal,-28,0,58,62);g.fillStyle=cap;[-9,9].forEach(function(x){g.fillRect(x,-152,2.500,70);g.fillRect(x,-62,2.500,62);});bx(cap,-22,178,46,5);bx(cap,-15,187,32,4);q4(s2,[-60,0,62,0,78,14,-76,14]);g.restore();
      /* the round plaza's lamps and timber shade */
      face(p,z,.05+.09*rl);[-330,-190,190,330].forEach(function(x){g.fillStyle=cap;g.fillRect(x,-60,5,96);g.fillStyle=night>.1?'rgb(255,240,200)':C([240,240,236]);g.fillRect(x-4,-78,13,18);});g.strokeStyle=C([206,156,84]);g.lineWidth=12;g.beginPath();g.moveTo(-250,4);g.quadraticCurveTo(-170,-16,-90,8);g.stroke();g.lineWidth=5;[-246,-172,-96].forEach(function(x){g.beginPath();g.moveTo(x,2);g.lineTo(x,40);g.stroke();});g.restore();g.globalAlpha=1;});
    it.sort(function(a,b){return a[0]-b[0];});
    /* houses follow today's streets; more appear as the census count climbs */
    var j=0,hs=L.houses,tr2=ss(1995,2020,y);for(i=0;i<hs.length;i++){var h=hs[i];while(j<it.length&&it[j][0]<=h[1]){g.globalAlpha=1;it[j++][1]();}if(h[3]>pop||!fd)continue;g.globalAlpha=fd;var x=sX(h[0]);if(x<-14||x>W+14)continue;var yy=sY(h[1]),z=h[2]/10*k*20,wl=WALL[h[4]],ro=ROOF[h[4]];if(z<5.2){g.fillStyle=C(ro);g.fillRect(x-z*.55,yy-z*.72,z*1.1,z*.42);g.fillStyle=(night>.3&&h[4]<5)?'rgba(255,214,134,'+night*.95+')':C(wl);g.fillRect(x-z*.5,yy-z*.32,z,z*.32);continue;}
      var w=z*1.12,ht=z*.36,rh=z*.34;g.fillStyle=C(wl);g.fillRect(x-w/2,yy-ht,w,ht);g.fillStyle=C(ro);g.beginPath();if(h[5]){g.moveTo(x-w*.58,yy-ht+.5);g.lineTo(x-w*.34,yy-ht-rh);g.lineTo(x+w*.34,yy-ht-rh);g.lineTo(x+w*.58,yy-ht+.5);}else{g.moveTo(x-w*.58,yy-ht+.5);g.lineTo(x-w*.12,yy-ht-rh*1.15);g.lineTo(x+w*.42,yy-ht-rh);g.lineTo(x+w*.58,yy-ht+.5);}g.fill();
      if(z>7){if(night>.05&&h[4]!==3){g.fillStyle='rgba(255,212,126,'+night+')';g.fillRect(x-w*.32,yy-ht*.78,z*.15,z*.17);g.fillRect(x+w*.06,yy-ht*.78,z*.28,z*.2);}else{g.fillStyle=C([92,100,110]);g.fillRect(x-w*.32,yy-ht*.78,z*.14,z*.16);g.fillRect(x+w*.06,yy-ht*.78,z*.28,z*.2);}if((i*7)%5<2&&tr2){g.fillStyle=C([74+h[4]*5,112,60]);g.beginPath();g.arc(x+w*.72,yy-z*.3*tr2,z*.27*tr2,0,7);g.fill();}}}
    g.globalAlpha=1;while(j<it.length)it[j++][1]();
  }
  /* ---- everything that moves ---- */
  var lastStill=0;
  function along(p,f){f=cl(f)*(p.length-1);var i=Math.min(p.length-2,f|0),u=f-i;return [p[i][0]+(p[i+1][0]-p[i][0])*u,p[i][1]+(p[i+1][1]-p[i][1])*u,p[i][2]+(p[i+1][2]-p[i][2])*u];}
  var trail=L.old.slice().sort(function(a,b){return b.length-a.length;}).filter(function(p){return p.some(function(q){return q[1]>520;});})[0]||L.old[0];if(trail[0][1]>trail[trail.length-1][1])trail=trail.slice().reverse(); /* town to valley */
  function render(y,T,changed){
    if(changed){var n=performance.now();if(y<1995||!auto||n-lastStill>38){still(y);lastStill=n;}else dirty2=true;}else if(dirty2){still(y);dirty2=false;}
    cx.globalAlpha=1;cx.drawImage(bg,0,0,W,H);var night=.22*ss(2014,2026,y),pre=1-ss(1845,1851,y);
    var st=(night-.22)*.7;if(st>.05)stars.forEach(function(s){cx.fillStyle='rgba(255,255,255,'+st*(.4+.4*Math.sin(T*1.3+s[3]))+')';cx.fillRect(s[0]*W,s[1]*hor*.62,s[2],s[2]);});
    /* light on the water */
    var fl=(1-.7*ss(1892,1908,y))*(1-ss(2012,2018,y));if(fl>.02)L.creek.forEach(function(p){if(p.length<8)return;for(var i=0;i<14;i++){var q=along(p,(i/14+T*.006)%1),s=pt(q);cx.fillStyle='rgba(255,255,255,'+.55*fl*(.5+.5*Math.sin(T*3+i*2))+')';cx.fillRect(s[0]-2*s[2],s[1]-.5,4*s[2],Math.max(1,s[2]*.7));}});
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
    var small=W<760;cx.font='600 '+(small?11.5:13)+'px "Public Sans",Arial,sans-serif';cx.textBaseline='middle';TAGS.forEach(function(g){if(small&&g[1]==='The two black locusts')return;var a=win(g[2],g[2]+(g[3]-g[2])*.12,g[3]-(g[3]-g[2])*.12,g[3]+.001,y);if(g[3]>=2030)a=ss(g[2],g[2]+3,y);if(a<=.02)return;var x=sX(g[0][0]),b=sY(g[0][1]),u=Math.max(.8,Math.min(2,k/.6)),yy=b-g[4]*u,w=cx.measureText(g[1]).width+16;if(x<8||x>W-8)return;var bx=Math.max(8,Math.min(W-w-8,x-w/2+(g[5]||0)*u));cx.globalAlpha=a;cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.2;if(Math.abs(g[4])>12){cx.beginPath();cx.moveTo(Math.max(bx+8,Math.min(bx+w-8,x)),yy+(g[4]>0?11:-11));cx.lineTo(x,g[4]>0?Math.max(yy+15,b-(g[4]>40?g[4]*.74:6)*u):yy-19);cx.stroke();}cx.fillStyle='rgba(16,28,40,.82)';cx.beginPath();if(cx.roundRect)cx.roundRect(bx,yy-11,w,22,4);else cx.rect(bx,yy-11,w,22);cx.fill();cx.fillStyle='#fff';cx.fillText(g[1],bx+8,yy+.5);cx.globalAlpha=1;});
  }
  var dirty2=false;
  /* controls */
  var r=document.getElementById('yr'),big=document.getElementById('yrBig'),cap=document.getElementById('yrCap'),pop=document.getElementById('yrPop'),ticks=document.getElementById('ticks'),play=document.getElementById('playBtn');
  STOPS.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.textContent=s.l;b.style.left=(i/N*100)+'%';b.addEventListener('click',function(){auto=false;target=i/N;setPlay();});ticks.appendChild(b);});
  var t=0,target=null,auto=!reduce,last=0,shown=-1,vis=true,hold=0,dirty=true;
  if(reduce)t=1;
  function setPlay(){play.textContent=auto?'Pause':(t>=.999?'Watch again':'Play');}
  function ui(){var i=Math.round(t*N),y=yearAt(t);big.textContent=Math.round(y);r.value=Math.round(t*1000);r.setAttribute('aria-valuetext',big.textContent+'. '+STOPS[i].c);r.style.setProperty('--v',t*100+'%');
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
