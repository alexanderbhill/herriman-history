(function(){
  var f=document.getElementById('give'),m=document.getElementById('msg'),b=f.querySelector('button');
  function say(t,c){m.textContent=t;m.className=c||'';}
  /* shrink the picture in the browser so it sends quickly */
  function shrink(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var s=1800,out;for(var q=.82;q>.4;q-=.14){var k=Math.min(1,s/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<1300000)break;s*=.85;}URL.revokeObjectURL(u);out.length<1500000?ok(out):no();};i.onerror=no;i.src=u;});}
  f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
    if(!d.get('story').trim()){say('Please tell us a little about it.','err');f.story.focus();return;}
    if(!d.get('name').trim()){say('Please add your name.','err');f.elements.name.focus();return;}
    if(!f.email.checkValidity()||!d.get('email')){say('Please check your email address.','err');f.email.focus();return;}
    if(!d.get('ok')){say('Please check the box about permission.','err');f.ok.focus();return;}
    b.disabled=true;say('Sending…');var p=f.photo.files[0];
    (p?shrink(p).catch(function(){throw new Error('That picture couldn’t be read. Try a JPG or PNG, or send without it.');}):Promise.resolve('')).then(function(img){
      return fetch('https://alexanderbhill.com/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:d.get('kind'),message:d.get('story'),name:d.get('name'),email:d.get('email'),credit:d.get('credit'),website:d.get('website'),photo:img,file:p?p.name:'',page:location.pathname})});
    }).then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok)throw new Error(j.error||'It didn’t go through. Please try again in a few minutes.');});})
    .then(function(){f.reset();say('Got it. Thank you! We’ll write back if we have questions.','good');})
    .catch(function(x){say(x.message==='Failed to fetch'?'It didn’t go through. Check your connection and try again.':x.message,'err');}).then(function(){b.disabled=false;});});
})();
