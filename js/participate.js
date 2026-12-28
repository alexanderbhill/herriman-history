(function(){
  var f=document.getElementById('give'),m=document.getElementById('msg'),b=f.querySelector('button');
  /* the form asks only what fits: sharing something, or offering to help */
  var HELP={'I’d like to help':['Anything else we should know?','A skill, a time that works for you, or an idea of your own. Optional.'],'A class, club, or group':['Tell us about your group','How many people, what ages, and what you have in mind.']},SHARE=[document.getElementById('ask').textContent,document.getElementById('hint').textContent];
  function fit(){var h=HELP[f.kind.value],vol=f.kind.value==='I’d like to help';document.getElementById('ask').textContent=(h||SHARE)[0];document.getElementById('hint').textContent=(h||SHARE)[1];
    f.querySelectorAll('[data-for=share]').forEach(function(e){e.hidden=!!h;});f.querySelectorAll('[data-for=help]').forEach(function(e){e.hidden=e.tagName==='FIELDSET'?!vol:!h;});}
  f.kind.addEventListener('change',fit);
  document.querySelectorAll('[data-kind]').forEach(function(a){a.addEventListener('click',function(){f.kind.value=a.dataset.kind;fit();setTimeout(function(){f.kind.focus({preventScroll:true});},400);});});
  if(location.hash==='#volunteer'){f.kind.value='I’d like to help';f.scrollIntoView();}fit();
  var sb=document.getElementById('share'),sm=document.getElementById('shared');
  sb.addEventListener('click',function(){var u='https://herrimanhistory.alexanderbhill.com/',d={title:'Herriman History',text:'Slide through 175 years of Herriman, Utah.',url:u};
    if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share(d).catch(function(){});return;}
    (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){sm.textContent='Link copied. Paste it anywhere.';},function(){sm.textContent='Copy this link: '+u;});});
  function say(t,c){m.textContent=t;m.className=c||'';}
  /* shrink the picture in the browser so it sends quickly */
  function shrink(file){return new Promise(function(ok,no){var u=URL.createObjectURL(file),i=new Image();i.onload=function(){var s=1800,out;for(var q=.82;q>.4;q-=.14){var k=Math.min(1,s/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<1300000)break;s*=.85;}URL.revokeObjectURL(u);out.length<1500000?ok(out):no();};i.onerror=no;i.src=u;});}
  f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f),help=!!HELP[d.get('kind')],can=d.get('kind')==='I’d like to help'?d.getAll('can').join(', '):'',msg=d.get('story').trim()||(can?'Would like to help with: '+can:'');
    if(!msg){say(d.get('kind')==='I’d like to help'?'Please check a box or tell us how you’d like to help.':'Please tell us a little about it.','err');f.story.focus();return;}
    if(!d.get('name').trim()){say('Please add your name.','err');f.elements.name.focus();return;}
    if(!f.email.checkValidity()||!d.get('email')){say('Please check your email address.','err');f.email.focus();return;}
    if(!help&&!d.get('ok')){say('Please check the box about permission.','err');f.ok.focus();return;}
    b.disabled=true;say('Sending…');var p=help?null:f.photo.files[0];
    (p?shrink(p).catch(function(){throw new Error('That picture couldn’t be read. Try a JPG or PNG, or send without it.');}):Promise.resolve('')).then(function(img){
      return fetch('https://alexanderbhill.com/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:d.get('kind'),message:msg,context:can,name:d.get('name'),email:d.get('email'),credit:help?'':d.get('credit'),website:d.get('website'),photo:img,file:p?p.name:'',page:location.pathname})});
    }).then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok)throw new Error(j.error||'It didn’t go through. Please try again in a few minutes.');});})
    .then(function(){f.reset();fit();say(help?'Thank you! We’ll write back soon.':'Got it. Thank you! We’ll write back if we have questions.','good');})
    .catch(function(x){say(x.message==='Failed to fetch'?'It didn’t go through. Check your connection and try again.':x.message,'err');}).then(function(){b.disabled=false;});});
})();
