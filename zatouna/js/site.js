(function(){
  var tabs=document.querySelectorAll('.tab');
  tabs.forEach(function(t){
    t.addEventListener('click',function(){
      tabs.forEach(function(x){x.classList.remove('active')});
      document.querySelectorAll('.panel').forEach(function(p){p.classList.remove('active')});
      t.classList.add('active');
      var p=document.getElementById(t.getAttribute('data-tab'));
      if(p)p.classList.add('active');
      window.scrollTo({top:0,behavior:'smooth'});
    });
  });
})();
