/* History Walk map: drag it, zoom it, or tap a pin. Leaflet (lib/leaflet) handles the moving and zooming. */
(function(){
  var S=window.STOPS,box=document.getElementById('gmap'),panel=document.getElementById('panel');if(!box)return;
  var KEY='hh-walk-v1',done=[];try{done=JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){}
  var cur=0,sat=false,me=null,calm=matchMedia('(prefers-reduced-motion: reduce)').matches,talk='speechSynthesis' in window;
  /* The map: drawn here from OpenStreetMap shapes (walk-map.js), so it shows streets, buildings and parks and no business names. Aerial photo on request. */
  var M=window.WALKMAP,OSM='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  var map=L.map(box,{zoomControl:false,scrollWheelZoom:false,minZoom:14,maxZoom:20,zoomSnap:.5,center:S[3].ll,zoom:15,maxBounds:[[40.5058,-112.0522],[40.5322,-112.0168]],maxBoundsViscosity:.9,renderer:L.canvas({padding:.4})});
  map.attributionControl.setPrefix('');L.control.zoom({position:'bottomright'}).addTo(map);L.DomEvent.disableClickPropagation(box.querySelector('.mapui'));
  function un(a){var o=[],y=0,x=0;for(var i=0;i<a.length;i+=2){y+=a[i];x+=a[i+1];o.push([40.5+y/1e5,-112+x/1e5]);}return o;}
  var streets=L.layerGroup().addTo(map),lines=[],WIDE=[15,12,9,5,2.4,3];
  function area(k,fill,edge){(M.area[k]||[]).forEach(function(a){L.polygon(un(a),{stroke:!!edge,color:edge,weight:.8,fillColor:fill,fillOpacity:1,interactive:false,smoothFactor:.5}).addTo(streets);});}
  function road(n,col,add){(M.road[n]||[]).forEach(function(a){var l=L.polyline(un(a),{color:col,weight:2,interactive:false,smoothFactor:.6,dashArray:n===4?'4 4':null});l.w=WIDE[n];l.add=add;lines.push(l);l.addTo(streets);});}
  area('f','#eef0dc');area('s','#f3ecdf');area('g','#cfe5bd');area('p','#b9d8a5');area('k','#e7e8ea');area('w','#a9d0e8');road(5,'#8fc3e0',0);
  [3,2,1,0].forEach(function(n){road(n,n<2?'#d9b978':'#ccd3d8',1.8);});road(4,'#b9a98d',0);[3,2,1,0].forEach(function(n){road(n,n<2?'#ffeec4':'#fff',0);});
  area('b','#dcd3c6','#c2b6a5');
  var photo=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:20,maxNativeZoom:19,attribution:'Imagery © Esri, Maxar, Earthstar Geographics'});
  map.attributionControl.addAttribution('© '+OSM+' contributors');
  /* street widths and names follow the zoom; a name is left out when it would cover another */
  var names=L.layerGroup().addTo(map);
  function dress(){var z=map.getZoom(),k=Math.pow(2,z-18)*1.75;lines.forEach(function(l){l.setStyle({weight:Math.max(l.w<4?.8:1.4,l.w*k)+l.add});});
    names.clearLayers();var used=[];function put(ll,t,ang,c){var p=map.latLngToLayerPoint(ll),w=t.length*3.6,r=Math.abs(ang)*Math.PI/180,a=w*Math.cos(r)+9,b=w*Math.sin(r)+9;if(used.some(function(u){return Math.abs(u[0]-p.x)<u[2]+a&&Math.abs(u[1]-p.y)<u[3]+b||(u[4]===t&&Math.hypot(u[0]-p.x,u[1]-p.y)<340);}))return;used.push([p.x,p.y,a,b,t]);
      L.marker(ll,{interactive:false,keyboard:false,icon:L.divIcon({className:'mapname '+c,iconSize:[0,0],html:'<span style="transform:translate(-50%,-50%) rotate('+ang+'deg)">'+t+'</span>'}),zIndexOffset:-500}).addTo(names);}
    S.forEach(function(s){var p=map.latLngToLayerPoint(s.ll);used.push([p.x,p.y-26,20,30]);});
    M.labels.forEach(function(q){if(z>=(q[4]<1?14:q[4]<2?15:16.5))put([q[0],q[1]],q[2],q[3],'st');});if(z>=15.5)M.places.forEach(function(q){put([q[0],q[1]],q[2],0,'pk');});}
  map.on('zoomend',dress);
  /* the wheel zooms the map only after someone clicks on it, so it doesn't trap the page */
  map.on('click dragstart',function(){map.scrollWheelZoom.enable();});box.addEventListener('mouseleave',function(){map.scrollWheelZoom.disable();});
  var walk=[S[0].ll,[40.51420,-112.03148],[40.51426,-112.02905],S[1].ll,[40.51426,-112.02905],[40.51420,-112.03296],[40.51495,-112.03296],S[2].ll,[40.51495,-112.03296],[40.51546,-112.03296],S[3].ll,[40.51546,-112.03296],[40.52072,-112.03294],S[4].ll,[40.52072,-112.03294],[40.52492,-112.03292],S[5].ll];
  var route=[L.polyline(walk,{color:'#fff',weight:9,opacity:.95,interactive:false}).addTo(map),L.polyline(walk,{color:'#123f70',weight:4.5,dashArray:'1 9',interactive:false}).addTo(map)];
  function icon(i){return L.divIcon({className:'',iconSize:[50,58],iconAnchor:[25,56],html:'<div class="pin'+(i===cur?' on':'')+(done.indexOf(i)>-1?' done':'')+'"><svg viewBox="0 0 42 50"><path class="bg" stroke="#fff" stroke-width="2.5" d="M21 48C10 33 3 27 3 19a18 18 0 0 1 36 0c0 8-7 14-18 29z"/><text x="21" y="26.5" text-anchor="middle" fill="#fff" font-family="Public Sans,Arial" font-weight="700" font-size="20">'+(i+1)+'</text></svg></div>'});}
  var marks=S.map(function(s,i){return L.marker(s.ll,{icon:icon(i),alt:'Stop '+(i+1)+': '+s.n,title:s.n,riseOnHover:true}).on('click',function(){show(i,true);}).addTo(map);});
  function place(){marks.forEach(function(m,i){m.setIcon(icon(i));m.setZIndexOffset(i===cur?1000:0);});}
  function fit(slow){map.fitBounds(L.latLngBounds(S.map(function(s){return s.ll;})),{paddingTopLeft:[46,76],paddingBottomRight:[46,34],animate:!!slow});}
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
    place();if(zoom)map.flyTo(s.ll,Math.max(18,map.getZoom()),{duration:calm?0:.8});}
  document.getElementById('mAll').onclick=function(){fit(!calm);};
  document.getElementById('mSat').onclick=function(e){sat=!sat;e.target.textContent=sat?'Map':'Satellite';map.removeLayer(sat?streets:photo);(sat?photo:streets).addTo(map);box.classList.toggle('sat',sat);route.forEach(function(l){l.bringToFront();});};
  document.getElementById('mMe').onclick=function(e){var b=e.target;if(!navigator.geolocation){b.textContent='Not available';return;}b.textContent='Looking…';navigator.geolocation.getCurrentPosition(function(p){var ll=[p.coords.latitude,p.coords.longitude],far=map.distance(ll,S[3].ll)>2500;b.textContent=far?'You’re not in the area yet':'Where am I?';if(far)return;if(me)me.setLatLng(ll);else me=L.marker(ll,{icon:L.divIcon({className:'me',iconSize:[18,18]}),title:'You are here',interactive:false}).addTo(map);map.flyTo(ll,18);},function(){b.textContent='Location is off';});};
  addEventListener('pagehide',stop);
  function hash(){var m=/^#stop-(\d)$/.exec(location.hash);return m&&S[m[1]-1]?+m[1]-1:null;}
  var h=hash();fit();dress();show(h||0,false);
  if(h!=null){var d=document.getElementById('stop-'+(h+1));d.open=true;scrollTo(0,0);}
})();
