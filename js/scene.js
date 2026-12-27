/* Splash: Herriman from above City Hall, looking west to the Oquirrhs.
   Every year is the same picture made the same way (images/years): U.S. Department of Agriculture aerial photos laid over U.S. Geological Survey elevation,
   with each building raised from its mapped outline in the year the county says it was built. Farm fields and sagebrush fill in ground the photos show already built on.
   Landmarks are drawn on top, larger than life for the few years they are featured, then they settle to their real size. The two locusts stay. */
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
    {y:2018,l:'2018',c:'Too big for its first city hall, Herriman has moved into a new one beside the park.',p:'More than 40,000 people'},
    {y:2027,l:'2027',c:'Look for the two trees.',p:'More than 63,000 people'}
  ];
  var N=STOPS.length-1,A=L.at;
  /* camera: the one the yearly pictures were made with, so anything placed by east, north and height lands on the right spot */
  var K=L.cam,CY=Math.cos(K.yaw),SY=Math.sin(K.yaw);
  function P3(e,n,h){var a=e-K.E,b=n-K.N,f=-a*CY+b*SY,r=a*SY+b*CY;return [K.cx+K.F*r/f,K.cy+K.F*(K.H-(h-1500)*K.up)/f,f];}
  var CAB=[[1392,376,4.6],[1462,350,4.3],[1470,396,5]];
  /* name tags: place, text, first year, last year, how far above the ground, nudge sideways. Each is up for the few years it is featured; only the locusts (year 9999) stay. */
  var TAGS=[
    [[1010,186],'Butterfield Canyon',1840,1850,8],[[2010,80],'Oquirrh Mountains',1840,1850,24],[[1880,520],'Butterfield Creek',1840,1850,34],
    [CAB[1],'First cabins',1850.2,1853.6,48],[A.fort,'Fort Herriman',1854.2,1858.8,44],
    [A.church,'Pioneer Rock Church',1875,1884,34],[[1857,354],'Herriman Cemetery',1875,1884,30],[A.fort,'Black locust seedlings',1859.2,1884,26],[A.fort,'The two black locusts',1885,9999,84],
    [[1300,160],'Mine tunnels',1897,1907,14],[A.dansie,'Rock farmhouse',1897,1907,30],
    [A.church,'New chapel',1922,1930,54],[A.merc,'Herriman Merc',1947,1959,34,-46],[[1222,374],'Elementary school',1947,1959,-32],
    [[1216,372],'Fire station',1980,1993,-36],[[1513,170],'Bingham Canyon Mine',1984,1994,14],[[214,310],'Butterfield Park',1998.6,2004,30],[[1277,356],'First city hall',1998.4,2004,40,40],
    [[-10,148],'Camp Williams fire',2008.4,2011.6,34],[[1440,560],'Recreation center, 2011',2010.9,2015,46,40],[[1085,585],'J. Lynn Crane Park',2016.4,2021,30,-30],[[1345,560],'City Hall, 2017',2016.4,2021,62,20]
  ];
  /* the yearly pictures: small ones first, in the order the slider meets them, then sharp ones if the screen can show the difference */
  var YR=[1845,1856,1879,1902,1925,1953,1978,1990,1997,2000,2003,2006,2010,2014,2018,2022,2027],IM=[],V='?v=2027a';
  function load(list,suf,done){var q=list.slice(),n=0;function next(){if(!q.length){if(!n&&done){done();done=null;}return;}var i=q.shift(),m=new Image();n++;m.onload=function(){IM[i]=m;dirty=true;n--;next();};m.onerror=function(){n--;next();};m.src='/images/years/'+YR[i]+suf+'.webp'+V;}next();next();next();}
  function pick(i){for(var d=0;d<YR.length;d++){if(IM[i-d])return IM[i-d];if(IM[i+d])return IM[i+d];}return null;}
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
  sheep=sheep.filter(function(q){return !(q[0]>1130&&q[0]<1400&&q[1]>300&&q[1]<392)&&!(q[0]>1490&&q[0]<1770&&q[1]<382);});
  function sX(x){return W/2+(x-X0)*k;} function sY(y){return hor+(y-L.hor)*k;}
  function pt(p){return [sX(p[0]),sY(p[1]),(p[2]||4.4)/4.4*k/.6];}  /* scale is about 1 at the fort on a laptop */
  function size(){D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=bg.width=W*D;cv.height=bg.height=H*D;cx.setTransform(D,0,0,D,0,0);bc.setTransform(D,0,0,D,0,0);
    hor=H*(W<760?.42:.42);k=Math.max(W/2080,(H-hor)/(L.h-L.hor),.5);var half=W/2/k;X0=W<760?1480:880;X0=Math.max(half-200,Math.min(L.w-half,X0));}
  /* ---- pieces ---- */
  function stroke(g,p,w,col){g.strokeStyle=col;for(var i=1;i<p.length;i++){g.lineWidth=Math.max(.5,w*(p[i][2]||4.4)/4.4*k/.641);g.beginPath();g.moveTo(sX(p[i-1][0]),sY(p[i-1][1]));g.lineTo(sX(p[i][0]),sY(p[i][1]));g.stroke();}}
  function poly(g,p,n){g.beginPath();for(var i=0;i<n;i++)g[i?'lineTo':'moveTo'](sX(p[i][0]),sY(p[i][1]));g.closePath();}
  function box(g,x,y,w,h,d,wall,side){g.fillStyle=wall;g.fillRect(x-w/2,y-h,w,h);if(d){g.fillStyle=side;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2+d,y-d*.38);g.lineTo(x+w/2+d,y-h-d*.38);g.lineTo(x+w/2,y-h);g.fill();}}
  function gable(g,x,y,w,h,r,d,roof,dark){/* roof with the ridge running back */g.fillStyle=dark;g.beginPath();g.moveTo(x,y-h-r);g.lineTo(x+d,y-h-r-d*.38);g.lineTo(x+w/2+d+w*.06,y-h-d*.38+1);g.lineTo(x+w/2+w*.06,y-h+1);g.fill();g.fillStyle=roof;g.beginPath();g.moveTo(x-w/2-w*.06,y-h+1);g.lineTo(x,y-h-r);g.lineTo(x+w/2+w*.06,y-h+1);g.fill();}
  /* The young locusts, drawn once and reused: a pale, furrowed trunk that forks low,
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
  /* solid buildings, set on the ground and seen from the same camera as everything else.
     at(e,n,h) is the spot, ang the direction of the long side (degrees north of east), z how much larger than life. */
  function solid(g,e,n,h,ang,z,lit,al,fn){var ca=Math.cos(ang*Math.PI/180),sa=Math.sin(ang*Math.PI/180),F=[],sun=[.42,-.52,.74];
    function w(p){var x=p[0]*z,y=p[1]*z;return P3(e+x*ca-y*sa,n+x*sa+y*ca,h+p[2]*z);}
    function sh(p){var a=[p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],m=p.length-1,b=[p[m][0]-p[0][0],p[m][1]-p[0][1],p[m][2]-p[0][2]],c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],q=Math.hypot(c[0],c[1],c[2])||1,X=c[0]*ca-c[1]*sa,Y=c[0]*sa+c[1]*ca;return .66+.44*Math.max(0,(X*sun[0]+Y*sun[1]+c[2]*sun[2])/q);}
    /* corners go counterclockwise seen from outside; faces that point away are skipped */
    var o={face:function(p,c,kids,lift){var q=p.map(w),A=0,d=0;q.forEach(function(a,i){var b=q[(i+1)%q.length];A+=a[0]*b[1]-b[0]*a[1];d+=a[2];});if(A>=0)return;F.push([d/q.length-(lift||0),q,c,sh(p),kids]);},
      wall:function(a,b,z0,z1,c,kids,lift){o.face([[a[0],a[1],z0],[b[0],b[1],z0],[b[0],b[1],z1],[a[0],a[1],z1]],c,kids&&kids.map(function(q){var u0=q[0],u1=q[1],x=b[0]-a[0],y=b[1]-a[1];return [[[a[0]+x*u0,a[1]+y*u0,q[2]],[a[0]+x*u1,a[1]+y*u1,q[2]],[a[0]+x*u1,a[1]+y*u1,q[3]],[a[0]+x*u0,a[1]+y*u0,q[3]]],q[4]];}),lift);},
      box:function(x0,y0,x1,y1,z0,z1,c,top,kids){var q=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];q.forEach(function(p,i){o.wall(p,q[(i+1)%4],z0,z1,c,kids&&kids(i,Math.hypot(q[(i+1)%4][0]-p[0],q[(i+1)%4][1]-p[1])));});o.face(q.map(function(p){return [p[0],p[1],z1];}),top||c,null,.5);},
      gable:function(x0,y0,x1,y1,z0,z1,rise,c,roof,kids){var ym=(y0+y1)/2,v=(y1-y0)*.05,t=z1+rise;o.wall([x0,y0],[x1,y0],z0,z1,c,kids&&kids(0,x1-x0));o.wall([x1,y1],[x0,y1],z0,z1,c,kids&&kids(2,x1-x0));
        [[x1,y0,y1,1],[x0,y1,y0,3]].forEach(function(q){o.wall([q[0],q[1]],[q[0],q[2]],z0,z1,c,kids&&kids(q[3],y1-y0));o.face([[q[0],q[1],z1],[q[0],q[2],z1],[q[0],ym,t]],c);});
        o.face([[x0-v,y0-v,z1-.1],[x1+v,y0-v,z1-.1],[x1+v,ym,t],[x0-v,ym,t]],roof,null,.5);o.face([[x1+v,y1+v,z1-.1],[x0-v,y1+v,z1-.1],[x0-v,ym,t],[x1+v,ym,t]],roof,null,.5);}};
    fn(o);F.sort(function(a,b){return b[0]-a[0];});g.save();g.globalAlpha=al;g.lineJoin='round';
    function put(q,c,s){g.fillStyle=g.strokeStyle='rgb('+[0,1,2].map(function(i){return Math.min(255,c[i]*s*lit[i]/255)|0;}).join()+')';g.beginPath();q.forEach(function(a,i){g[i?'lineTo':'moveTo'](sX(a[0]),sY(a[1]));});g.closePath();g.fill();}
    F.forEach(function(f){put(f[1],f[2],f[3]);g.lineWidth=.6;g.stroke();if(f[4])f[4].forEach(function(q){put(q[0].map(w),q[1],Math.max(.85,f[3]));});});g.restore();}
  /* rows of windows for a wall this wide: [from,to,low,high,color] in fractions along the wall and meters up */
  function win3(len,rows,gap,wd,c,skip){var n=Math.max(1,Math.floor(len/gap)),r=[];rows.forEach(function(h){for(var i=0;i<n;i++){var u=(i+.5)/n;if(skip&&u>skip[0]&&u<skip[1])continue;r.push([u-wd/len/2,u+wd/len/2,h[0],h[1],c]);}});return r;}
  var GL=[62,74,90],TL=[52,112,124];
  function cityHall(o){var br=[122,80,82],st=[222,204,168],s2=[196,176,140],rf=[86,82,92],wh=[232,230,226],X=63,Y=41,m0=27.5,m1=35.5;
    function side(p,q,len,mid){o.wall(p,q,0,4.6,st,win3(len,[[1,3.6]],4,2,GL,mid));o.wall(p,q,4.6,9.4,br,win3(len,[[5.4,8.4]],4,2,GL,mid));o.wall(p,q,9.4,12.6,st,win3(len,[[10,11.9]],4,2,GL,mid));o.wall(p,q,12.6,13.2,[74,68,76]);}
    side([0,0],[X,0],X,[.42,.58]);side([X,0],[X,Y],Y);side([X,Y],[0,Y],X,[.42,.58]);side([0,Y],[0,0],Y);
    /* a sloped roof runs around each half, with a flat white roof inside it */
    [[0,m0],[m1,X]].forEach(function(h){var a=h[0],b=h[1],d=6,t=16.4,z=13.2;o.face([[a,0,z],[b,0,z],[b-d,d,t],[a+d,d,t]],rf,null,2);o.face([[b,0,z],[b,Y,z],[b-d,Y-d,t],[b-d,d,t]],rf,null,2);o.face([[b,Y,z],[a,Y,z],[a+d,Y-d,t],[b-d,Y-d,t]],rf,null,2);o.face([[a,Y,z],[a,0,z],[a+d,d,t],[a+d,Y-d,t]],rf,null,2);o.face([[a+d,d,t],[b-d,d,t],[b-d,Y-d,t],[a+d,Y-d,t]],wh,null,3);});
    /* the entry hall crosses the middle, with a clock in the gable at each end */
    var xm=(m0+m1)/2,t=19.6,e=15.4;[[-1.8,1],[Y+1.8,-1]].forEach(function(q){var y=q[0],a=q[1]>0?m0:m1,b=q[1]>0?m1:m0,ck=[],i;for(i=0;i<14;i++)ck.push([xm+q[1]*Math.cos(i*.4488)*1.35,y,16.6+Math.sin(i*.4488)*1.35]);
      o.wall([a,y],[b,y],0,e,st,[[.26,.74,0,4.2,GL],[.26,.74,5,12.6,GL],[.49,.51,0,12.6,s2],[.2,.8,13.3,13.8,s2]],7);o.face([[a,y,e],[b,y,e],[xm,y,t]],st,[[ck,[250,250,246]]],7);});
    o.wall([m1,-1.8],[m1,0],0,e,s2,null,6);o.wall([m0,0],[m0,-1.8],0,e,s2,null,6);o.wall([m1,0],[m1,Y],13.2,e,st,null,4);
    o.face([[m0-.6,Y+2.3,e-.2],[m0-.6,-2.3,e-.2],[xm,-2.3,t],[xm,Y+2.3,t]],rf,null,6);o.face([[m1+.6,-2.3,e-.2],[m1+.6,Y+2.3,e-.2],[xm,Y+2.3,t],[xm,-2.3,t]],rf,null,6);}
  var FT=L.foot.rec,RC=[37,152];
  function recCenter(o){var tan=[206,184,158],gr=[168,160,150],wh=[238,238,234],p=FT.map(function(q){return [q[0]-RC[0],q[1]-RC[1]];}),A=0,i;p.forEach(function(a,i){var b=p[(i+1)%p.length];A+=a[0]*b[1]-b[0]*a[1];});if(A<0)p.reverse();
    p.forEach(function(a,i){var b=p[(i+1)%p.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),big=len>14;o.wall(a,b,0,8.6,i%3===1?gr:tan,big?[[0,1,0,1.4,[150,128,108]]].concat(win3(len,[[2.2,6.6]],6.5,4,TL)):[[.12,.88,1,7,TL]]);});
    o.face(p.map(function(q){return [q[0],q[1],8.6];}),wh,null,8);
    /* the gym stands taller, with a row of square windows */
    var y=[[18,-39],[79.4,18.5],[59,41],[-2,-17]];y.forEach(function(a,i){var b=y[(i+1)%4],len=Math.hypot(b[0]-a[0],b[1]-a[1]);o.wall(a,b,i>1?8.6:0,12.4,[222,184,142],win3(len,[[8.9,10.9]],7.5,2.6,TL).concat(i>1?[]:[[0,1,0,1.6,[160,120,88]]]),12);});o.face(y.map(function(q){return [q[0],q[1],12.4];}),wh,null,14);}
  /* a landmark is larger than life while it is featured, then eases to its real size and hands over to the picture behind it */
  function feat(y,a,b,big){return {z:big-(big-1)*ss(b,b+6,y),a:1-ss(b+3,b+7,y),in_:ss(a,a+1.2,y)};}
  /* The two old black locusts, after photographs of the trees themselves: huge gray trunks, furrowed and flared at the ground, forking low;
     crowns broader than they are tall, dense and dark inside with bright yellow-green at the ends. We look west, so the pair is seen from behind the street:
     the south tree (0, on the left) has the great limb leaning out to the south; the north tree (1) was topped, and throws a ring of limbs from a thick stub. */
  function oldLocust(kind){
    var c=document.createElement('canvas'),g=c.getContext('2d'),S=kind?7331:4409,limbs=[],tufts=[];c.width=1000;c.height=700;function R(){S=(S*16807)%2147483647;return S/2147483647;}
    /* a limb is a chain of points: x, y, thickness */
    function limb(a){limbs.push(a);}
    function twig(x,y,a,len,w,d){var n=5,i,q=[[x,y,w]];for(i=1;i<=n;i++){a+=(R()-.5)*.42;x+=Math.sin(a)*len/n;y-=Math.cos(a)*len/n;q.push([x,y,w*(1-i/n*.55)]);if(d<2&&i>1&&R()<.6)twig(x,y,a+(R()<.5?-1:1)*(.5+R()*.6),len*.55,w*.5,d+1);}limb(q);}
    if(kind){
      limb([[520,694,104],[516,640,82],[512,570,76],[508,500,78],[506,440,66],[510,392,50]]);
      limb([[490,540,44],[430,480,36],[372,424,30],[318,396,22],[250,372,13]]);limb([[486,480,36],[440,400,28],[404,320,22],[392,240,13]]);
      limb([[508,420,38],[500,330,28],[514,250,18],[506,170,10]]);limb([[530,460,36],[590,390,28],[632,310,20],[650,230,12]]);limb([[528,530,34],[600,480,28],[680,446,20],[756,424,11]]);
      [[250,372,-1.1],[392,240,-.3],[506,170,.1],[650,230,.5],[756,424,1.2],[372,424,-.5],[632,310,.9],[430,480,-1.4],[600,480,1.5]].forEach(function(t){for(var i=0;i<3;i++)twig(t[0],t[1],t[2]+(R()-.5)*1.1,86,8,0);});
    }else{
      limb([[590,694,116],[584,640,88],[574,580,86],[566,530,90]]);
      /* the leaning limb, nearly as thick as the trunk */
      limb([[572,560,70],[510,520,64],[446,478,58],[392,420,52],[338,360,44],[282,306,36],[232,250,26],[196,196,15]]);
      /* the upright stem, and a sawn stub beside it */
      limb([[584,540,62],[600,470,52],[606,400,44],[600,330,32],[612,250,20],[606,176,11]]);limb([[596,630,50],[622,560,44],[636,506,40]]);
      limb([[602,450,30],[656,390,24],[704,330,18],[742,272,10]]);limb([[598,470,24],[676,440,20],[752,420,14],[812,414,8]]);
      limb([[392,420,26],[404,350,22],[396,280,16],[410,210,9]]);limb([[446,478,24],[486,400,20],[492,320,15],[506,240,9]]);limb([[338,360,20],[262,362,16],[196,380,9]]);
      [[196,196,-.5],[410,210,.1],[506,240,.2],[606,176,.1],[742,272,.7],[812,414,1.3],[196,380,-1.3],[282,306,-1],[704,330,.3],[396,280,-.4],[492,320,.5],[262,362,-1.7]].forEach(function(t){for(var i=0;i<3;i++)twig(t[0],t[1],t[2]+(R()-.5)*1.1,84,8,0);});
    }
    /* the crown: overlapping masses of leaf, [x, y, wide, tall] */
    (kind?[[250,350,120,88],[330,262,122,96],[420,190,118,92],[520,150,122,92],[620,192,118,92],[704,268,116,94],[764,376,112,84],[400,330,120,88],[600,320,124,88],[506,270,130,92],[326,430,92,58],[694,452,92,56],[212,430,70,50]]
      :[[190,210,122,92],[262,150,112,82],[368,190,122,92],[486,186,122,96],[600,142,126,94],[708,214,120,94],[792,326,116,92],[178,330,116,84],[292,300,112,72],[430,300,108,72],[560,290,118,84],[690,350,112,76],[806,426,86,58],[150,416,74,46]]).forEach(function(t){tufts.push(t);});
    function spray(x,y,a,z,col){/* one compound leaf: paired leaflets along a drooping stem */g.fillStyle=col;for(var i=1;i<=5;i++){var q=i/5,X=x+Math.sin(a)*24*q*z,Y=y-Math.cos(a)*24*q*z+q*q*9*z,n=a+1.5;g.beginPath();g.ellipse(X+Math.sin(n)*4*z,Y-Math.cos(n)*4*z,5*z,2.7*z,n-1.9,0,7);g.ellipse(X-Math.sin(n)*4*z,Y+Math.cos(n)*4*z,5*z,2.7*z,n-1.2,0,7);g.fill();}}
    function leaves(n,k0,k1,z,shade){tufts.forEach(function(t){for(var i=0;i<n;i++){var a=R()*6.283,q=k0+(k1-k0)*Math.sqrt(R()),x=t[0]+Math.cos(a)*t[2]*q,y=t[1]+Math.sin(a)*t[3]*q,up=cl(.5-Math.sin(a)*q*.5+(330-t[1])/900+(R()-.5)*.34),c=shade(up);spray(x,y,a+1.57+(R()-.5)*1.6,z*(.75+R()*.5),rgb(c));}});}
    leaves(250,0,1,.8,function(u){return mix([36,56,32],[62,86,44],u);});
    /* bark: gray, lit from the left, with long dark furrows */
    function draw(q,f,col,dx){g.lineCap='round';g.strokeStyle=col;for(var i=1;i<q.length;i++){g.lineWidth=Math.max(1,(q[i-1][2]+q[i][2])/2*f);g.beginPath();g.moveTo(q[i-1][0]+dx*q[i-1][2],q[i-1][1]);g.lineTo(q[i][0]+dx*q[i][2],q[i][1]);g.stroke();}}
    limbs.sort(function(a,b){return a[0][2]-b[0][2];});limbs.forEach(function(q){draw(q,1,'rgb(66,58,50)',0);});limbs.forEach(function(q){if(q[0][2]<7)return;draw(q,.66,'rgb(122,111,97)',-.1);draw(q,.3,'rgb(160,148,130)',-.2);});
    limbs.forEach(function(q){if(q[0][2]<30)return;for(var n=0;n<9;n++){var o=(n/8-.5)*.84;g.strokeStyle=n%2?'rgba(48,41,35,.62)':'rgba(186,175,156,.45)';g.lineWidth=2.2;g.beginPath();q.forEach(function(p,i){var b=q[Math.min(i+1,q.length-1)],a=q[Math.max(i-1,0)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,w=(o+(R()-.5)*.09)*p[2];g[i?'lineTo':'moveTo'](p[0]-dy/l*w,p[1]+dx/l*w);});g.stroke();}});
    /* roots spread at the ground */
    var f=limbs[limbs.length-1][0],rx=f[0];g.fillStyle='rgb(84,75,65)';g.beginPath();g.moveTo(rx-92,699);g.quadraticCurveTo(rx-52,680,rx-40,628);g.lineTo(rx-26,699);g.moveTo(rx+92,699);g.quadraticCurveTo(rx+52,680,rx+40,628);g.lineTo(rx+26,699);g.fill();
    /* leaves in front leave the trunk and the big limbs showing through below */
    tufts=tufts.filter(function(t){return t[1]<440;});
    leaves(130,.1,1.02,.72,function(u){return mix([58,86,42],[106,134,60],u);});leaves(95,.4,1.1,.66,function(u){return mix([84,114,50],[150,172,80],u);});
    tufts=tufts.map(function(t){return [t[0]-t[2]*.12,t[1]-t[3]*.34,t[2]*.8,t[3]*.56];});leaves(48,.1,1.05,.6,function(u){return mix([122,148,68],[182,196,102],u);});
    return c;}
  var LOC=[oldLocust(0),oldLocust(1)],SAP=locust(5519,.03,0),tint=document.createElement('canvas');LOC[0].ax=.59;LOC[1].ax=.52;SAP.ax=.38;tint.width=1000;tint.height=700;
  function putTree(g,im,x,y,h,lit){var q=tint.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,1000,700);q.drawImage(im,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba('+[lit[0]*.32,lit[1]*.32,lit[2]*.38].map(Math.round)+','+(1-Math.min(1,(lit[0]+lit[1]+lit[2])/765))*.75+')';q.fillRect(0,0,1000,700);var w=h*1.4286;g.imageSmoothingQuality='high';g.drawImage(tint,x-w*im.ax,y-h*.986,w,h);}
  function cabin(g,x,y,s,a){g.globalAlpha=a;box(g,x,y,s,s*.46,s*.34,'#7a5a3e','#553c28');g.strokeStyle='rgba(40,26,16,.5)';g.lineWidth=Math.max(.5,s*.03);for(var i=1;i<4;i++){g.beginPath();g.moveTo(x-s/2,y-s*.115*i);g.lineTo(x+s/2,y-s*.115*i);g.stroke();}gable(g,x,y,s,s*.46,s*.34,s*.34,'#5d4631','#46331f');g.fillStyle='#1f150d';g.fillRect(x-s*.1,y-s*.32,s*.2,s*.32);g.globalAlpha=1;}
  function puff(x,y,s,a,T){for(var i=0;i<8;i++){var q=((T*.11+i/8)%1);cx.fillStyle='rgba(244,244,244,'+(.34*a*(1-q))+')';cx.beginPath();cx.arc(x+Math.sin(q*4+T*.4)*s*.16+q*s*.7,y-q*s*2.2,s*(.07+q*.22),0,7);cx.fill();}}
  function wagon(x,y,s,T){cx.save();cx.translate(x,y);cx.scale(s,Math.abs(s));cx.fillStyle='rgba(30,30,20,.25)';cx.beginPath();cx.ellipse(8,2,34,4,0,0,7);cx.fill();cx.fillStyle='#f6f3ea';cx.beginPath();cx.moveTo(-15,-9);cx.quadraticCurveTo(-21,-22,-13,-26);cx.quadraticCurveTo(0,-30,13,-26);cx.quadraticCurveTo(21,-22,15,-9);cx.fill();cx.strokeStyle='rgba(90,90,90,.5)';cx.lineWidth=.8;[-7,0,7].forEach(function(q){cx.beginPath();cx.moveTo(q,-27);cx.lineTo(q*.9,-9);cx.stroke();});cx.fillStyle='#4b3a2a';cx.fillRect(-15,-10,30,5);cx.strokeStyle='#3a2b1e';cx.lineWidth=1.6;[-10,10].forEach(function(q){cx.beginPath();cx.arc(q,-3,5,0,7);cx.stroke();for(var i=0;i<4;i++){var an=T*1.4+i*.785;cx.lineWidth=.8;cx.beginPath();cx.moveTo(q+Math.cos(an)*5,-3+Math.sin(an)*5);cx.lineTo(q-Math.cos(an)*5,-3-Math.sin(an)*5);cx.stroke();}});
    cx.fillStyle='#5a4030';[24,35].forEach(function(q){cx.fillRect(q,-13,9,6);cx.fillRect(q+7,-16,4,4);cx.fillRect(q+1,-7,1.4,8);cx.fillRect(q+7,-7,1.4,8);});cx.restore();}
  var ROOF=[[92,82,78],[78,82,92],[104,92,82],[72,72,78],[112,98,88],[86,78,82],[66,70,80],[98,84,74]],WALL=[[226,216,198],[206,204,198],[196,178,156],[222,222,220],[178,150,128],[212,200,182],[190,196,200],[232,226,214]];
  /* ---- everything that only changes with the year ---- */
  function still(y){
    var g=bc,P=pal(y),lit=P[2],night=.22*ss(2014,2026,y),rl=ss(2012,2020,y);
    function L_(c){return [c[0]*lit[0]/255,c[1]*lit[1]/255,c[2]*lit[2]/255];} function C(c){return rgb(L_(c));}
    g.globalAlpha=1;var s=g.createLinearGradient(0,0,0,hor);s.addColorStop(0,rgb(P[0]));s.addColorStop(.55,rgb(mix(P[0],P[1],.45)));s.addColorStop(1,rgb(P[1]));g.fillStyle=s;g.fillRect(0,0,W,H);
    /* the sun crosses the sky, and sets behind the Oquirrhs */
    var sp=cl((y-1851)/(2027-1851)),sx=W*(.98-sp*.3),sy=hor*(1-Math.sin(.5+sp*2.45)*.78)-hor*.02,sr=W*(.16+.16*night);s=g.createRadialGradient(sx,sy,0,sx,sy,sr);s.addColorStop(0,'rgba(255,246,216,.95)');s.addColorStop(.08,'rgba(255,238,190,.5)');s.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=s;g.fillRect(0,0,W,H);
    clouds.forEach(function(c){var x=((c[0]+y*.0021)%1.3-.15)*W,yy=c[1]*hor,w=c[2]*W,h=c[3]*H,a=(.2+.3*c[4])*(1-win(2006,2010,2010.4,2013,y)*.6),lo=mix([255,255,255],P[1],night*.8+.12);g.save();g.translate(x,yy);g.scale(1,h/w);[[0,1],[-.4,.6],[.45,.55]].forEach(function(o){var r=w*o[1]*.6,q=g.createRadialGradient(o[0]*w*.6,0,0,o[0]*w*.6,0,r);q.addColorStop(0,rgb(lo,a));q.addColorStop(1,rgb(lo,0));g.fillStyle=q;g.fillRect(o[0]*w*.6-r,-r,2*r,2*r);});g.restore();});
    /* land: this year's picture, fading into the next one */
    var yi=0;while(yi<YR.length-2&&y>YR[yi+1])yi++;var yf=cl((y-YR[yi])/(YR[yi+1]-YR[yi])),ia=pick(yi),ib=pick(yi+1);
    function land(i,a){if(!i||a<=0)return;g.globalAlpha=a;g.drawImage(i,sX(-200),sY(0),2800*k,L.h*k);g.globalAlpha=1;}
    g.imageSmoothingQuality='high';land(ia,1);if(ib!==ia)land(ib,yf);
    /* light on the land */
    g.save();g.beginPath();g.moveTo(sX(-200),H);L.sky.forEach(function(q){g.lineTo(sX(q[0]),sY(q[1]));});g.lineTo(sX(L.w),H);g.closePath();g.clip();g.globalCompositeOperation='multiply';g.fillStyle=rgb(lit);g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';
    if(night){s=g.createLinearGradient(0,hor-60*k,0,hor+150*k);s.addColorStop(0,'rgba(255,150,80,0)');s.addColorStop(.35,'rgba(255,160,90,'+.24*night+')');s.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=s;g.fillRect(0,0,W,H);}g.restore();
    /* things that stand up, back to front */
    var it=[];
    function add(p,fn){it.push([p[1],fn]);}
    if(y<1864&&y>1849.5){var ln=win(1849.8,1851,1855.6,1857,y);[[-1073.7,127.5,1500.5,20],[-1450.6,267.7,1507.7,75],[-871,230,1495,50]].forEach(function(c,i){add(CAB[i],function(){solid(g,c[0],c[1],c[2],c[3],5.2,lit,ln,function(o){o.gable(-2.8,-2.1,2.8,2.1,0,2.3,1.7,[138,104,74],[104,80,58],function(i,w){var r=[[0,1,.5,.6,[84,60,40]],[0,1,1.05,1.15,[84,60,40]],[0,1,1.6,1.7,[84,60,40]]];if(i===0||i===1)r.push([.4,.62,0,1.7,[42,30,22]]);return r;});});});});}
    var fort=win(1853.6,1855,1862,1882,y);
    if(fort){add([0,A.fort[1]+2],function(){var p=pt(A.fort),u=p[2],x=p[0],yy=p[1],hw=55*u,bw=47*u,d=24*u,h=9*u;g.globalAlpha=fort;g.fillStyle=C([176,152,108]);g.beginPath();g.moveTo(x-bw,yy-d);g.lineTo(x+bw,yy-d);g.lineTo(x+hw,yy);g.lineTo(x-hw,yy);g.fill();
      function wall(x1,y1,h1,x2,y2,h2,c){g.fillStyle=C(c);g.beginPath();g.moveTo(x1,y1);g.lineTo(x1,y1-h1);g.lineTo(x2,y2-h2);g.lineTo(x2,y2);g.fill();}
      wall(x-bw,yy-d,h*.8,x+bw,yy-d,h*.8,[206,180,136]);wall(x-hw,yy,h,x-bw,yy-d,h*.8,[172,146,106]);wall(x+hw,yy,h,x+bw,yy-d,h*.8,[190,164,122]);
      [[-.72,-.78],[-.42,-.84],[-.1,-.86],[.22,-.84],[.54,-.8],[-.76,-.44],[.7,-.46]].forEach(function(q){cabin(g,x+q[0]*bw,yy+q[1]*d+4*u,11*u,fort);});g.globalAlpha=fort;
      /* the near wall never got higher than three feet */
      wall(x-hw,yy,h*.45,x-17*u,yy,h*.45,[226,202,158]);wall(x+17*u,yy,h*.45,x+hw,yy,h*.45,[226,202,158]);g.globalAlpha=1;});}
    var gt=y<1854.6?0:.13+.87*ss(1855,1930,y);if(gt)[-1,1].forEach(function(q,n){add([0,A.fort[1]+4],function(){var p=pt(A.fort),h=(q<0?53:59)*p[2]*gt*(1+.18*ss(2005,2024,y)-.12*rl),x=p[0]+q*(12+7*ss(1870,1905,y)-6*rl)*p[2],yy=p[1]+3*p[2];if(night){var r=g.createRadialGradient(x,yy-h*.55,0,x,yy-h*.55,h*.95);r.addColorStop(0,'rgba(255,226,170,'+.4*night+')');r.addColorStop(1,'rgba(255,226,170,0)');g.fillStyle=r;g.fillRect(x-h,yy-h*1.6,h*2,h*2);}g.fillStyle='rgba(20,30,16,.28)';g.beginPath();g.ellipse(x+h*.1,yy,h*.3,h*.045,0,0,7);g.fill();var big=ss(1885,1910,y),lt=[lit[0]+(255-lit[0])*night*.6,lit[1]+(255-lit[1])*night*.6,lit[2]+(255-lit[2])*night*.3];if(big<1){g.globalAlpha=1-big;putTree(g,SAP,x,yy,h,lt);}if(big){g.globalAlpha=big;putTree(g,LOC[n],x,yy,h,lt);}g.globalAlpha=1;});});
    var rk=win(1873,1879,1921,1925,y);if(rk)add(A.church,function(){var q=feat(y,1873,1886,3.4);q.z=Math.max(q.z,1.7);solid(g,-1301.8,-112.8,1506.9,8,q.z,lit,rk,function(o){o.gable(-9,-6,9,6,0,5.4,4.6,[196,182,156],[124,108,94],function(i,w){return i%2?[[.4,.6,0,3.2,[66,50,40]],[.12,.24,1.6,3.8,GL],[.76,.88,1.6,3.8,GL]]:win3(w,[[1.5,3.9]],4.2,1.2,GL);});});});
    var bf=feat(y,1922,1931,1),bk=ss(1922,1926,y)*(1-ss(1936,1944,y)),town=0;if(bk)add([0,A.church[1]+3],function(){var p=pt(A.church),z=p[2]*.077*(1-.62*ss(1931,1940,y)),wh=rgb(mix(L_([246,243,235]),[255,240,214],night*.45)),br=C([172,108,78]),b2=C([140,86,62]),st=C([176,166,150]),rf=C([104,102,106]),gl=night>.05?rgb(mix(L_([120,134,150]),[255,216,136],night)):C([92,104,120]);g.save();g.globalAlpha=bk;g.translate(p[0]-3.6*p[2],p[1]+2.4*p[2]);g.scale(z,z);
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
    function old3(p,e,n,h,ang,a,b,big,al,fn){var q=feat(y,a,b,big);q.a*=al;if(q.a>.01)add(p,function(){solid(g,e,n,h,ang,q.z,lit,q.a,fn);});}
    /* Herriman Elementary: long, with a peaked entrance */
    old3(A.school,-1140.8,-177.7,1505,92,1906,1962,2.6,ss(1906,1912,y)*(1-ss(1966,1972,y)),function(o){o.gable(-21,-6,21,6,0,4.6,3,[206,178,146],[128,108,94],function(i,w){return i%2?[]:win3(w,[[1.4,3.6]],4.2,2.4,GL,i?null:[.4,.6]);});o.wall([-4,-8],[4,-8],0,5,[216,190,158],[[.32,.68,0,3.2,[78,60,52]]],8);o.face([[-4,-8,5],[4,-8,5],[0,-8,8.4]],[216,190,158],null,8);o.wall([4,-8],[4,-6],0,5,[206,178,146],null,7);});
    old3(A.school,-1140.8,-177.7,1505,92,1977,1994,2.6,ss(1975,1978.5,y),function(o){o.box(-10,-7,10,7,0,5.6,[232,226,214],[214,212,206],function(i,w){return i===0?[[.06,.32,0,4.2,[190,48,50]],[.37,.63,0,4.2,[190,48,50]],[.68,.94,0,4.2,[190,48,50]]]:[];});});
    old3(A.center,-1240,-62,1505.5,90,1950,2005,2.4,ss(1950,1955,y)*ss(1996,1999,y),function(o){o.gable(-15,-5,15,5,0,3.4,2.4,[214,202,180],[122,112,106],function(i,w){return i%2?[]:win3(w,[[1,2.5]],3.7,1.5,GL);});});
    old3(A.merc,-1529.7,-237.8,1512.7,90,1912,1960,2.8,ss(1912,1920,y),function(o){o.box(-7,-6,7,6,0,4.2,[238,234,224],[196,190,180],function(i,w){return i===0?[[.06,.36,.8,3,GL],[.64,.94,.8,3,GL],[.43,.57,0,3,[120,64,52]],[0,1,3.2,3.7,[104,98,96]]]:[];});o.wall([-4,-6],[4,-6],4.2,6.4,[244,240,230],[[.14,.86,4.9,5.8,[178,62,50]]],6);});
    old3(A.dansie,-3921.6,-578.6,1576.8,90,1874,1908,4.2,ss(1874,1880,y),function(o){o.gable(-6.5,-4.5,6.5,4.5,0,5.4,2.8,[186,172,150],[114,104,98],function(i,w){return i%2?[]:win3(w,[[.9,2.1],[3.4,4.6]],3.2,1,GL);});});
    /* the 2011 recreation center and the 2017 City Hall, on their real footprints */
    var re=ss(2009.6,2011.2,y);if(re)add([0,570],function(){solid(g,RC[0],RC[1],1474.6,0,1+.35*(1-ss(2014,2018,y)),lit,re,recCenter);});
    var ch=ss(2015.4,2017.2,y);if(ch)add([0,600],function(){var z=1+.45*(1-ss(2020,2024,y)),c=.793,s=.609;solid(g,99.4-(31.5*c-20.5*s)*z,55.9-(31.5*s+20.5*c)*z,1476.4,37.5,z,lit,ch,cityHall);});
    it.sort(function(a,b){return a[0]-b[0];});
    g.globalAlpha=1;it.forEach(function(q){g.globalAlpha=1;q[1]();});g.globalAlpha=1;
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
    var fl=(1-.7*ss(1892,1908,y))*(1-ss(1997,2003,y));if(fl>.02)L.creek.forEach(function(p){if(p.length<8)return;for(var i=0;i<14;i++){var q=along(p,(i/14+T*.006)%1),s=pt(q);cx.fillStyle='rgba(255,255,255,'+.55*fl*(.5+.5*Math.sin(T*3+i*2))+')';cx.fillRect(s[0]-2*s[2],s[1]-.5,4*s[2],Math.max(1,s[2]*.7));}});
    var cam=win(1838,1840,1849,1851,y);if(cam)[[1560,372,4.6],[1610,386,4.9]].forEach(function(q,i){var p=pt(q);puff(p[0],p[1],24*p[2],cam,T+i*3);cx.fillStyle='rgba(255,170,80,'+cam*(.7+.3*Math.sin(T*9+i))+')';cx.beginPath();cx.arc(p[0],p[1],2*p[2],0,7);cx.fill();});
    var home=win(1850,1851,1855.4,1856.4,y);if(home)CAB.forEach(function(q,i){var p=pt(q);puff(p[0]+2*p[2],p[1]-15*p[2],15*p[2],home,T+i*5);});
    var fo=win(1854,1855,1857,1857.8,y);if(fo){var p=pt(A.fort);[-48,-8,38].forEach(function(o,i){puff(p[0]+o*p[2],p[1]-46*p[2],18*p[2],fo,T+i*4);});}
    var sh=win(1866,1885,1968,1994,y);if(sh)sheep.forEach(function(q,i){if(q[3]>sh)return;var p=pt([q[0]+Math.sin(T*.13+q[2])*5,q[1],2+q[1]/110]),s=3.1*p[2];cx.fillStyle='rgba(30,34,20,.25)';cx.fillRect(p[0]-s,p[1]-s*.15,s*2,s*.4);cx.fillStyle='#f5f1e6';cx.beginPath();cx.ellipse(p[0],p[1]-s*.8,s,s*.62,0,0,7);cx.fill();cx.fillStyle='#3b332c';cx.beginPath();cx.arc(p[0]+(i%2?1:-1)*s*1.05,p[1]-s*.95,s*.34,0,7);cx.fill();});
    function train(v0,v1,a,b,n){if(y<v0||y>v1)return;var f=(y-v0)/(v1-v0);for(var i=n-1;i>=0;i--){var u=a+(b-a)*f+(b>a?-1:1)*i*.09;if(u<0||u>1)continue;var q=along(trail,u),q2=along(trail,u+(b>a?.02:-.02)),p=pt(q),s=1.15*Math.sqrt(p[2]);wagon(p[0],p[1],(q2[0]<q[0]?-1:1)*s,T*(1+i*.1));}}
    train(1846.5,1851,1.05,.2,2);train(1851.4,1854.8,1.3,.1,4);train(1856.2,1859.4,-.05,1.5,5);
    /* September 2010 */
    var fire=win(2006,2010,2010.4,2013,y);if(fire){var R=L.ridge;cx.globalCompositeOperation='lighter';for(var i=0;i<R.length;i++){var X=sX(R[i][0]);if(X<-30||X>W+30)continue;var Y=sY(R[i][1])+Math.sin(i*1.7)*7*k+6*k,f=(Math.sin(T*7+i*1.9)+Math.sin(T*4.3+i*.7)+2)/4,r=(5+f*(10+9*Math.abs(Math.sin(i*2.3))))*k/.6,G=cx.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'rgba(255,214,120,'+.6*fire+')');G.addColorStop(.35,'rgba(255,110,24,'+.34*fire+')');G.addColorStop(1,'rgba(255,70,10,0)');cx.fillStyle=G;cx.fillRect(X-r,Y-r,r*2,r*2);}
      cx.globalCompositeOperation='source-over';for(i=0;i<18;i++){var q=((T*.04+i/18)%1),XX=sX((i*97)%700)+q*W*.2,YY=sY(150)-q*hor*.8,Rr=(40+q*210)*k/.641;G=cx.createRadialGradient(XX,YY,0,XX,YY,Rr);G.addColorStop(0,'rgba(64,44,46,'+.46*fire*(1-q)+')');G.addColorStop(1,'rgba(64,44,46,0)');cx.fillStyle=G;cx.fillRect(XX-Rr,YY-Rr,Rr*2,Rr*2);}}
    /* cars, once Main Street is busy */
    var car=ss(2002,2014,y);if(car)L.old.forEach(function(p,n){if(p.length<12)return;for(var i=0;i<7;i++){var u=((i/7+T*.012*(i%2?1:-1))%1+1)%1,s=pt(along(p,u));cx.fillStyle=i%2?'rgba(255,240,200,'+car*(.35+.6*night)+')':'rgba(255,90,70,'+car*(.35+.55*night)+')';cx.fillRect(s[0]-1.4*s[2],s[1]-1.500*s[2],2.8*s[2],1.6*s[2]);}});
    /* name tags */
    var small=W<760;cx.font='600 '+(small?11.5:13)+'px "Public Sans",Arial,sans-serif';cx.textBaseline='middle';TAGS.forEach(function(g){var fa=Math.min(3,(g[3]-g[2])*.15),a=win(g[2],g[2]+fa,g[3]-fa,g[3]+.001,y);if(a<=.02)return;var x=sX(g[0][0]),b=sY(g[0][1]),u=Math.max(.8,Math.min(2,k/.6)),yy=b-g[4]*u,w=cx.measureText(g[1]).width+16;if(x<8||x>W-8)return;var bx=Math.max(8,Math.min(W-w-8,x-w/2+(g[5]||0)*u));cx.globalAlpha=a;cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.2;if(Math.abs(g[4])>12){cx.beginPath();cx.moveTo(Math.max(bx+8,Math.min(bx+w-8,x)),yy+(g[4]>0?11:-11));cx.lineTo(x,g[4]>0?Math.max(yy+15,b-(g[4]>40?g[4]*.74:6)*u):yy-19);cx.stroke();}cx.fillStyle='rgba(16,28,40,.82)';cx.beginPath();if(cx.roundRect)cx.roundRect(bx,yy-11,w,22,4);else cx.rect(bx,yy-11,w,22);cx.fill();cx.fillStyle='#fff';cx.fillText(g[1],bx+8,yy+.5);cx.globalAlpha=1;});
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
  function frame(ms){var dt=Math.min(.05,(ms-last)/1000);last=ms;if(!IM.length)dt=0;if(vis){
      if(auto){/* linger at each stop so the caption can be read */var f=t*N,near=Math.abs(f-Math.round(f));var sp=near<.05?.16:.62;t=Math.min(1,t+dt*sp/N);if(t>=1)auto=false;setPlay();dirty=true;}
      else if(target!=null){t+=(target-t)*Math.min(1,dt*4.5);if(Math.abs(target-t)<.0006){t=target;target=null;}setPlay();dirty=true;}
      if(dirty||!reduce){render(yearAt(t),reduce?1:ms/1000,dirty);if(dirty)ui();dirty=false;}}
    requestAnimationFrame(frame);}
  size();ui();setPlay();requestAnimationFrame(frame);
  var order=YR.map(function(_,i){return i;});if(reduce)order.reverse();load(order,'-s',function(){if(k*D>1)load(order,'');});
  window.__scene={trees:LOC,set:function(v){auto=false;target=null;t=v;dirty=true;ui();setPlay();}};
})();
