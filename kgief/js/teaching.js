(function () {
  const section = document.getElementById('teaching');
  if (!section) return;
  const tabs = Array.from(section.querySelectorAll('[role="tab"]'));
  const panels = Array.from(section.querySelectorAll('[role="tabpanel"]'));
  const jq = window.jQuery;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function slider(panel) {
    if (!jq || !jq.fn.slick) return;
    const el = jq(panel).find('.teaching-slider');
    if (!el.hasClass('slick-initialized')) {
      el.slick({ slidesToShow:1, slidesToScroll:1, autoplay:false, autoplaySpeed:5000,
        speed:reduced ? 0 : 500, adaptiveHeight:true, infinite:true, dots:true,
        pauseOnHover:false, pauseOnFocus:true,
        prevArrow:'<button type="button" class="slick-prev slick-arrow" aria-label="上一步">‹</button>',
        nextArrow:'<button type="button" class="slick-next slick-arrow" aria-label="下一步">›</button>' });
    } else { el.slick('slickGoTo',0,true); el.slick('setPosition'); }
  }
  function select(index) {
    tabs.forEach((tab,i) => {tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;tab.parentElement.classList.toggle('active',i===index);});
    panels.forEach((panel,i) => {
      panel.hidden=i!==index;
      if(i!==index && jq && jq.fn.slick) {
        const el=jq(panel).find('.slick-initialized');if(el.length)el.slick('slickPause');
      }
    });
    slider(panels[index]);
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click',()=>select(index));
    tab.addEventListener('keydown',event=>{
      let next;
      if(event.key==='ArrowRight')next=(index+1)%tabs.length;
      if(event.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;
      if(event.key==='Home')next=0;
      if(event.key==='End')next=tabs.length-1;
      if(next!==undefined){event.preventDefault();select(next);tabs[next].focus();}
    });
  });
  select(0);
})();
