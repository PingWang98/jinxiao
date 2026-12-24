(function(){
  var cards=[].slice.call(document.querySelectorAll('.card')),left=document.getElementById('left'),hint=document.getElementById('hint'),fourth=document.getElementById('fourth'),again=document.getElementById('again');
  var says=['点一下头像，划掉他。','哼，下一位！','最后一个了……','没有了。……咦，怎么又冒出来一个？'];
  function draw(){
    var n=cards.filter(function(c){return c.classList.contains('x')}).length;
    left.textContent=n<3?'天天夸我的人，还剩 '+(3-n)+' 位':'没有更多孝顺儿子了';
    hint.textContent=says[n];fourth.hidden=again.hidden=n<3;
  }
  cards.forEach(function(c){c.setAttribute('aria-pressed','false');c.addEventListener('click',function(){c.classList.add('x');c.setAttribute('aria-pressed','true');draw()})});
  again.addEventListener('click',function(){cards.forEach(function(c){c.classList.remove('x');c.setAttribute('aria-pressed','false')});draw();cards[0].focus()});

  var top=document.querySelector('.top'),story=document.getElementById('story');
  function sky(){top.classList.toggle('night',story.getBoundingClientRect().top<56)}
  addEventListener('scroll',sky,{passive:true});sky();

  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clips=[].slice.call(document.querySelectorAll('video[data-auto]'));
  if(calm||!('IntersectionObserver'in window)){clips.forEach(function(v){v.controls=true});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=e.target.play();if(p&&p.catch)p.catch(function(){e.target.controls=true})}else e.target.pause()})},{threshold:.35});
  clips.forEach(function(v){io.observe(v)});

  // 片尾那句话，照曲子里的间隔一个字一个字打出来
  var t=document.getElementById('type'),s=t.textContent,at=[0,440,900,1340,2370,3390,4430];
  var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();t.textContent='';t.classList.add('go');at.forEach(function(ms,i){setTimeout(function(){t.textContent=s.slice(0,i+1)},ms+500)})},{threshold:1});
  o.observe(t);
})();
