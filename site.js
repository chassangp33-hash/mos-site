/* MOS Maîtrise d'œuvre · menu, page active, intro */
(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  if(b&&m)b.addEventListener('click',function(){var o=m.classList.toggle('ouvert');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')});
  var d=document.querySelector('.deroule');
  if(d){var db=d.querySelector('button');db.addEventListener('click',function(){var o=d.classList.toggle('ouvert');db.setAttribute('aria-expanded',o?'true':'false')});
    document.addEventListener('click',function(e){if(!d.contains(e.target)){d.classList.remove('ouvert');db.setAttribute('aria-expanded','false')}})}
  var f=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('.nav a').forEach(function(a){if(a.getAttribute('href')===f){a.classList.add('actif');a.setAttribute('aria-current','page');var p=a.closest('.deroule');if(p)p.classList.add('actif')}});
  var top=document.querySelector('.top');
  if(top){var maj=function(){top.classList.toggle('reduit',scrollY>60)};addEventListener('scroll',maj,{passive:true});maj()}
  var e=document.getElementById('entree');
  if(e){
    var vu=false;try{vu=sessionStorage.getItem('mos-intro')}catch(x){}
    if(vu){e.remove()}else{
      try{sessionStorage.setItem('mos-intro','1')}catch(x){}
      var t;function fin(){clearTimeout(t);e.classList.add('part');setTimeout(function(){e.remove()},700)}
      requestAnimationFrame(function(){requestAnimationFrame(function(){e.classList.add('la')})});
      t=setTimeout(fin,2000);e.addEventListener('click',fin);
      document.addEventListener('keydown',function k(ev){if(ev.key==='Escape'){fin();document.removeEventListener('keydown',k)}});
    }
  }
})();
