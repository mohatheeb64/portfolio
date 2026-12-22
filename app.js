const $=s=>document.querySelector(s);
function closeMenu(){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('nav').onclick=closeMenu;
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeMenu()});
document.addEventListener('click',e=>{if(!e.target.closest('nav,#menu'))closeMenu()});
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Colombo',hour:'2-digit',minute:'2-digit'});
function tick(){$('time').textContent=clock.format(new Date())}
tick();setInterval(tick,10000);
$('#year').textContent=new Date().getFullYear();
$('#study').onclick=()=>{$('dialog').showModal();$('dialog').scrollTop=0};
$('#copy').onclick=async e=>{
const el=e.currentTarget;
try{await navigator.clipboard.writeText('mohatheeb64@gmail.com');el.textContent='Copied!'}catch{const r=document.createRange();r.selectNodeContents($('#contact .primary'));getSelection().removeAllRanges();getSelection().addRange(r);el.textContent='Email selected'}
setTimeout(()=>el.textContent='Copy email',2400)
};
const links=[...document.querySelectorAll('nav a')];
function mark(){const active=links.filter(l=>$(l.hash).getBoundingClientRect().top<=innerHeight*.4).pop();links.forEach(l=>l.classList.toggle('current',l===active))}
mark();addEventListener('scroll',mark,{passive:true});
