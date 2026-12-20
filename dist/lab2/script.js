(function(){var n=document.getElementById('nav');
function o(v){n.classList.toggle('on',v);n.setAttribute('aria-hidden',!v)}
document.querySelectorAll('.mb').forEach(function(b){b.addEventListener('click',function(){o(true)})});
document.getElementById('nx').addEventListener('click',function(){o(false)});
n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){o(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')o(false)});
var p=document.getElementById('pz');p.addEventListener('click',function(){var m=p.textContent.indexOf('Play')===0;p.textContent=m?'Pause / Mute':'Play / Unmute'});
document.getElementById('cf').addEventListener('submit',function(e){e.preventDefault();var b=e.target.querySelector('.sub');b.lastChild.textContent='Thank you';});
})();
