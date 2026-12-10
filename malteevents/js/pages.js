(function(){
var nav=document.getElementById('nav'),b=document.getElementById('menu-btn'),l=document.getElementById('navlinks');
if(!nav)return;
function s(){nav.classList.toggle('scrolled',window.scrollY>40)}
s();window.addEventListener('scroll',s,{passive:true});
if(b&&l){
b.addEventListener('click',function(){
var o=nav.classList.toggle('menu-open');
b.setAttribute('aria-expanded',o?'true':'false');
b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu');
document.documentElement.style.setProperty('--nav-h',nav.offsetHeight+'px');
});
l.addEventListener('click',function(e){
if(e.target.closest&&e.target.closest('a')){nav.classList.remove('menu-open');b.setAttribute('aria-expanded','false');}
});
}
})();
