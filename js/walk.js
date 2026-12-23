/* History Walk map: a Google map underneath, clickable pins on top.
   Pin positions are worked out from each stop's latitude and longitude, so the map stays put and the zoom buttons reload it. */
(function(){
  var S=window.STOPS,box=document.getElementById('gmap'),pins=document.getElementById('pins'),panel=document.getElementById('panel');if(!box)return;
  var KEY='hh-walk-v1',done=[];try{done=JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){}
  var cur=0,sat=false,me=null,view=null,token=0,talk='speechSynthesis' in window;
  function px(ll,z){var s=256*Math.pow(2,z),r=Math.sin(ll[0]*Math.PI/180);return [s*(ll[1]+180)/360,s*(.5-Math.log((1+r)/(1-r))/(4*Math.PI))];}
  function fit(){var w=box.clientWidth,h=box.clientHeight,la=S.map(function(s){return s.ll[0];}),lo=S.map(function(s){return s.ll[1];});
    var a=Math.min.apply(0,la),b=Math.max.apply(0,la),c=Math.min.apply(0,lo),d=Math.max.apply(0,lo),z=17;
    for(;z>12;z--){var p=px([b,c],z),q=px([a,d],z);if(q[0]-p[0]<w-110&&q[1]-p[1]<h-100)break;}
    return {ll:[(a+b)/2+30*360/(256*Math.pow(2,z))*.76,(c+d)/2],z:z};}
  function place(){pins.querySelectorAll('.pin,.me,svg.path').forEach(function(e){e.remove();});
    var w=box.clientWidth,h=box.clientHeight,c=px(view.ll,view.z);function at(ll){var p=px(ll,view.z);return [w/2+p[0]-c[0],h/2+p[1]-c[1]];}
    var corner=[40.51420,-112.03300],line=[S[0].ll,S[1].ll,corner,S[2].ll,S[3].ll,S[4].ll,[40.52430,-112.03300],S[5].ll].map(function(l){return at(l).map(Math.round).join(',');}).join(' ');
    pins.insertAdjacentHTML('beforeend','<svg class="path" aria-hidden="true"><polyline points="'+line+'" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/><polyline points="'+line+'" fill="none" stroke="#123f70" stroke-width="4.500" stroke-dasharray="1 9" stroke-linecap="round"/></svg>');
    S.forEach(function(s,i){var p=at(s.ll),b=document.createElement('button');b.type='button';b.className='pin'+(i===cur?' on':'')+(done.indexOf(i)>-1?' done':'');b.style.left=p[0]+'px';b.style.top=p[1]+'px';b.setAttribute('aria-label','Stop '+(i+1)+': '+s.n);
      b.innerHTML='<svg viewBox="0 0 42 50"><path class="bg" stroke="#fff" stroke-width="2.500" d="M21 48C10 33 3 27 3 19a18 18 0 0 1 36 0c0 8-7 14-18 29z"/><text x="21" y="26.500" text-anchor="middle" fill="#fff" font-family="Public Sans,Arial" font-weight="700" font-size="20">'+(i+1)+'</text></svg>';
      b.addEventListener('click',function(){show(i,true);});pins.appendChild(b);});
    if(me){var m=at(me),d=document.createElement('div');d.className='me';d.title='You are here';d.style.left=m[0]+'px';d.style.top=m[1]+'px';pins.appendChild(d);}}
  function load(v){view=v;var id=++token,f=document.createElement('iframe');f.title='Google map of old Herriman';f.setAttribute('aria-hidden','true');f.tabIndex=-1;
    f.src='https://maps.google.com/maps?ll='+v.ll[0].toFixed(6)+','+v.ll[1].toFixed(6)+'&z='+v.z+'&t='+(sat?'h':'m')+'&hl=en&output=embed';
    pins.style.opacity=0;box.querySelectorAll('iframe').forEach(function(o){o.className='old';});box.insertBefore(f,box.firstChild);var fin=false;
    function ready(){if(fin||id!==token)return;fin=true;place();pins.style.opacity=1;box.querySelectorAll('iframe').forEach(function(o){if(o!==f)o.remove();});}
    f.addEventListener('load',function(){setTimeout(ready,900);});setTimeout(ready,3500);}
  function close(i){return {ll:S[i].ll,z:18};}
  /* Narrator: always an English voice, and an old-sounding one when the device has it
     (Apple's "Grandpa", then other deep US male voices). Rate and pitch slowed for an old-timer's drawl. */
  var V=null;
  function voice(){
    if(!talk)return null; if(V)return V;
    var all=speechSynthesis.getVoices().filter(function(x){return /^en(-|_|$)/i.test(x.lang);});
    if(!all.length)return null;
    var want=[/grandpa/i,/\bfred\b/i,/ralph/i,/guy/i,/davis/i,/david/i,/mark/i,/aaron/i,/alex\b/i,/daniel/i,/male/i];
    var us=all.filter(function(x){return /en[-_]US/i.test(x.lang);});
    for(var i=0;i<want.length;i++){var m=us.filter(function(x){return want[i].test(x.name);})[0]||all.filter(function(x){return want[i].test(x.name);})[0];if(m)return V=m;}
    return V=us[0]||all[0];
  }
  if(talk&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',function(){V=null;voice();});
  function stop(){if(talk)speechSynthesis.cancel();}
  function show(i,zoom){cur=i;stop();var s=S[i];
    panel.innerHTML='<img class="ph" src="/images/'+s.img+'.jpg" alt="'+s.alt+'"><div class="b"><div class="n">Stop '+(i+1)+' of '+S.length+'</div><h3>'+s.n+'</h3><p class="ad">'+s.a+'</p><p>'+s.t+'</p>'+
      '<label class="spy"><input type="checkbox" '+(done.indexOf(i)>-1?'checked':'')+'><span><b>I Spy:</b> '+s.spy+'</span></label>'+
      '<div class="acts">'+(talk?'<button class="btn" type="button" id="say">Listen</button>':'')+'<a class="btn line" id="read" href="#stop-'+(i+1)+'">Read the full story</a><a class="btn line" href="https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+s.ll.join(',')+'" target="_blank" rel="noopener">Directions</a></div>'+
      '<div class="step"><button class="link" type="button" id="pv" '+(i?'':'disabled')+'>Previous stop</button><button class="link" type="button" id="nx" '+(i<S.length-1?'':'disabled')+'>Next stop</button></div></div>';
    panel.scrollTop=0;
    panel.querySelector('#pv').onclick=function(){show(i-1,true);};panel.querySelector('#nx').onclick=function(){show(i+1,true);};
    panel.querySelector('#read').onclick=function(){document.getElementById('stop-'+(i+1)).open=true;};
    panel.querySelector('input').onchange=function(e){done=done.filter(function(x){return x!==i;});if(e.target.checked)done.push(i);try{localStorage.setItem(KEY,JSON.stringify(done));}catch(x){}place();};
    var b=panel.querySelector('#say');if(b)b.onclick=function(){if(b.dataset.on){stop();b.dataset.on='';b.textContent='Listen';return;}stop();b.dataset.on='1';b.textContent='Stop';
      var parts=[s.n+'.'].concat(s.s,['I spy. '+s.spy.replace(/_+/g,'blank')]);parts.forEach(function(p,k){var u=new SpeechSynthesisUtterance(p);u.lang='en-US';var v=voice();if(v)u.voice=v;u.rate=.86;u.pitch=.78;if(k===parts.length-1)u.onend=function(){b.dataset.on='';b.textContent='Listen';};speechSynthesis.speak(u);});};
    if(zoom)load(close(i));else if(view)place();}
  document.getElementById('mAll').onclick=function(){load(fit());};
  document.getElementById('mSat').onclick=function(e){sat=!sat;e.target.textContent=sat?'Map':'Satellite';load(view);};
  document.getElementById('mMe').onclick=function(e){var b=e.target;if(!navigator.geolocation){b.textContent='Not available';return;}b.textContent='Looking…';navigator.geolocation.getCurrentPosition(function(p){me=[p.coords.latitude,p.coords.longitude];var a=px(me,16),c=px(S[3].ll,16),far=Math.hypot(a[0]-c[0],a[1]-c[1])>900;b.textContent=far?'You’re not in the area yet':'Where am I?';if(!far)load({ll:me,z:17});},function(){b.textContent='Location is off';});};
  addEventListener('pagehide',stop);
  var rt,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(function(){load(fit());},300);});
  function hash(){var m=/^#stop-(\d)$/.exec(location.hash);return m&&S[m[1]-1]?+m[1]-1:null;}
  var h=hash();show(h||0,false);load(fit());
  if(h!=null){var d=document.getElementById('stop-'+(h+1));d.open=true;scrollTo(0,0);}
})();
