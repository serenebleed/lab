(function(){var n=document.getElementById('nav'),c=0,k=document.getElementById('cnt');
function o(v){n.classList.toggle('on',v);n.setAttribute('aria-hidden',!v)}
document.getElementById('mb').onclick=function(){o(true)};document.getElementById('nx').onclick=function(){o(false)};
n.querySelectorAll('a').forEach(function(a){a.onclick=function(){o(false)}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')o(false)});
document.querySelectorAll('.prods button').forEach(function(b){b.onclick=function(){c++;k.textContent='('+c+')';b.textContent='Added ✓';setTimeout(function(){b.textContent='Add to bag'},1400)}});
document.getElementById('nf').onsubmit=function(e){e.preventDefault();e.target.querySelector('button').textContent='Thank you ✓'};
})();
