/* Water Turn. Rotate the ditches until the creek reaches every field. */
(function(){
  var g=document.getElementById('dg'),msg=document.getElementById('dmsg'),nx=document.getElementById('dnx'),lv=0,SZ=[[4,4],[5,5],[6,6],[7,7]],C,R,cells,src,mv,done;
  var DX=[0,1,0,-1],DY=[-1,0,1,0];/* up, right, down, left */
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function make(){C=SZ[lv][0];R=SZ[lv][1];mv=0;done=false;cells=[];for(var i=0;i<C*R;i++)cells.push({m:0,r:0});src=C*(R>>1);
    /* grow a branching ditch from the creek until it touches every square */
    var seen={},fr=[src];seen[src]=1;while(fr.length){var k=Math.random()<.62?fr.length-1:Math.random()*fr.length|0,c=fr[k],x=c%C,y=c/C|0,o=shuffle([0,1,2,3]).filter(function(d){var X=x+DX[d],Y=y+DY[d];return X>=0&&X<C&&Y>=0&&Y<R&&!seen[Y*C+X];});if(!o.length||bits(cells[c].m)>=3){fr.splice(k,1);continue;}var d=o[0],n=(y+DY[d])*C+x+DX[d];cells[c].m|=1<<d;cells[n].m|=1<<((d+2)%4);seen[n]=1;fr.push(n);}
    for(i=0;i<C*R;i++)if(!seen[i])return make();
    cells[src].m|=8;cells.forEach(function(c,i){c.field=bits(c.m)===1&&i!==src;c.r=0;var n=1+(Math.random()*3|0);if(i!==src)c.r=n;c.t=c.r;});
    g.style.setProperty('--n',C);g.innerHTML='';cells.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.className='dq'+(c.field?' fd':'')+(i===src?' sr':'');b.innerHTML=svg(c);b.onclick=function(){turn(i);};b.onkeydown=function(e){var d={ArrowUp:-C,ArrowDown:C,ArrowLeft:-1,ArrowRight:1}[e.key];if(!d)return;e.preventDefault();var q=g.children[i+d];if(q&&!(Math.abs(d)===1&&((i/C|0)!==((i+d)/C|0))))q.focus();};g.appendChild(b);c.b=b;});nx.hidden=true;flow();}
  function bits(m){return (m&1)+(m>>1&1)+(m>>2&1)+(m>>3&1);}
  function mask(c){var m=c.m;for(var i=0;i<c.r%4;i++)m=((m<<1)|(m>>3))&15;return m;}
  function svg(c){var L=['M50 50V-2','M50 50H102','M50 50V102','M50 50H-2'],p='';for(var d=0;d<4;d++)if(c.m>>d&1)p+=L[d];return '<svg viewBox="0 0 100 100" aria-hidden="true">'+'<g class="rt" style="transform:rotate('+c.t*90+'deg)"><path class="bk" d="'+p+'"/><path class="wa" d="'+p+'"/></g>'+(c.field?'<rect class="so" x="17" y="17" width="66" height="66" rx="9"/><g class="cr"><path d="M30 74V44M50 74V36M70 74V44"/><path d="M30 52l-7-7M30 52l7-7M50 45l-8-8M50 45l8-8M70 52l-7-7M70 52l7-7M30 62l-7-7M30 62l7-7M50 56l-8-8M50 56l8-8M70 62l-7-7M70 62l7-7"/></g>':'')+'</svg>';}
  function turn(i){if(done||i===src)return;var c=cells[i];c.r=(c.r+1)%4;c.t++;mv++;c.b.querySelector('.rt').style.transform='rotate('+c.t*90+'deg)';flow();}
  function flow(){var w={},q=[src];w[src]=1;while(q.length){var c=q.shift(),x=c%C,y=c/C|0,m=mask(cells[c]);for(var d=0;d<4;d++){if(!(m>>d&1))continue;var X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=C||Y>=R)continue;var n=Y*C+X;if(!w[n]&&mask(cells[n])>>((d+2)%4)&1){w[n]=1;q.push(n);}}}
    var f=0,a=0;cells.forEach(function(c,i){c.b.classList.toggle('wet',!!w[i]);if(c.field){a++;if(w[i])f++;}c.b.setAttribute('aria-label',(i===src?'Headgate from the creek':c.field?'Field':'Ditch')+', row '+((i/C|0)+1)+', column '+(i%C+1)+', '+(w[i]?'wet':'dry'));});
    if(f===a){done=true;msg.textContent='Every field is wet. That took '+mv+' turns.'+(lv===SZ.length-1?' That was the biggest farm in the valley.':'');nx.textContent=lv===SZ.length-1?'Start over':'A bigger farm';nx.hidden=false;nx.focus({preventScroll:true});}else msg.textContent=f+' of '+a+' fields have water. '+mv+(mv===1?' turn.':' turns.');}
  nx.onclick=function(){lv=(lv+1)%SZ.length;make();};document.getElementById('dre').onclick=make;make();
  window.__ditch={solve:function(){cells.forEach(function(c,i){while(c.r%4)turn(i);});}};
})();
