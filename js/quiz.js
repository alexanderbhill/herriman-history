(function(){
  var Q=[["What was Herriman called first?",["Fort Crane","Butterfield Settlement","Oquirrh Springs","Stockingville"],1,"Thomas Butterfield found the water, and the first families named the place after him."],
  ["What’s left of Fort Herriman?",["The east wall","The gate","Two locust trees","A well"],2,"The two black locusts stood on either side of the gate. You can still walk between them."],
  ["What were the fort’s walls made of?",["Logs","Brick","Mud, gravel, grass, and straw","Granite"],2,"The settlers mixed it themselves. One wall was never finished."],
  ["Why did everyone leave in 1858?",["A flood","An army was coming","Gold in Nevada","Grasshoppers"],1,"They were told to move south as a U.S. army marched on Utah. Many came back that same year."],
  ["What happened to the springs in the 1890s?",["They froze","Mine tunnels were dug above town and some springs dried up","They were sold","A dam was built"],1,"Herriman’s farmers took it to the Utah Supreme Court twice."],
  ["What could you trade for candy at the Merc?",["A nickel only","Wool","An egg","A song"],2,"That’s what longtime residents remember about Tan Crump’s store."],
  ["About how many people lived here in 2000?",["150","1,500","15,000","50,000"],1,"The census counted 1,523. There are more than 63,000 now."]];
  var i=0,n=0,z=document.getElementById('quiz');
  function go(){if(i>=Q.length){z.innerHTML='<h3>You got '+n+' out of '+Q.length+'.</h3><p>'+(n===Q.length?'You could lead the History Walk.':n>4?'Not bad at all.':'The answers are all in the story.')+'</p><div class="acts"><button class="btn" type="button">Play again</button><a class="btn line" href="/story" target="_blank" rel="noopener">Read the story</a></div>';z.querySelector('button').onclick=function(){i=n=0;go();};return;}
    var q=Q[i];z.innerHTML='<span>Question '+(i+1)+' of '+Q.length+'</span><h3>'+q[0]+'</h3><div class="opts">'+q[1].map(function(o){return '<button type="button">'+o+'</button>';}).join('')+'</div><p class="fb" aria-live="polite"></p><button class="btn" type="button" hidden>'+(i<Q.length-1?'Next question':'See how you did')+'</button>';
    var b=[].slice.call(z.querySelectorAll('.opts button')),nx=z.querySelector('.btn');
    b.forEach(function(x,k){x.onclick=function(){b.forEach(function(y,j){y.disabled=true;if(j===q[2])y.classList.add('ok');});if(k===q[2])n++;else x.classList.add('no');z.querySelector('.fb').innerHTML='<b>'+(k===q[2]?'Yes.':'Not quite.')+'</b> '+q[3];nx.hidden=false;nx.focus();};});
    nx.onclick=function(){i++;go();};}
  go();
})();
