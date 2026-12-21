const trigger = document.querySelector('#company'), modal = document.querySelector('#company-modal');

if (trigger) {
  const companies = [
    '凱基金控',
    '凱基人壽',
    '凱基銀行暨關係企業',
    '凱基證券暨子公司',
    '中華開發資本暨關係企業',
    '凱基投信'
  ];
  const nextButton = document.querySelector('button[form="employee-form"]');
  const employeeNumber = document.querySelector('#number');
  const companySelection = document.querySelector('#company-selection');

  function updateNextButton() {
    const ready = Boolean(companySelection.value && /^[A-Za-z0-9]+$/.test(employeeNumber.value) && document.querySelector('#privacy-consent').checked);
    nextButton.disabled = !ready;
    nextButton.classList.toggle('check', ready);
  }

  employeeNumber.addEventListener('input', updateNextButton);
  employeeNumber.addEventListener('change', updateNextButton);
  document.querySelector('#privacy-consent').addEventListener('change', updateNextButton);
  window.addEventListener('pageshow', updateNextButton);
  updateNextButton();

  const list = modal.querySelector('.select-modal-list');
  let closeTimer, openingFrame;

  function close() {
    if (modal.hidden || !modal.classList.contains('is-open')) return;

    cancelAnimationFrame(openingFrame);
    modal.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');

    const finish = () => {
      modal.hidden = true;
      trigger.focus({ preventScroll: true });
    };

    clearTimeout(closeTimer);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    else closeTimer = setTimeout(finish, 240);
  }

  companies.forEach(name => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'select-modal-item';

    const title = document.createElement('span');
    title.className = 'select-modal-item-title';
    title.textContent = name;
    button.append(title);

    button.addEventListener('click', () => {
      document.querySelector('#company-selection').value = name;
      document.querySelector('#company-value').textContent = name;
      trigger.classList.remove('is-placeholder');
      updateNextButton();

      list.querySelectorAll('button').forEach(item => {
        item.classList.remove('active');
        item.removeAttribute('aria-current');
        item.querySelector('.select-modal-check')?.remove();
      });

      button.classList.add('active');
      button.setAttribute('aria-current', 'true');

      const check = document.createElement('span');
      check.className = 'select-modal-check';
      check.setAttribute('aria-hidden', 'true');
      button.append(check);
      document.querySelector('#form-error').hidden = true;
      close();
    });

    list.append(button);
  });

  trigger.addEventListener('click', () => {
    clearTimeout(closeTimer);
    modal.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');

    openingFrame = requestAnimationFrame(() => {
      openingFrame = requestAnimationFrame(() => {
        modal.classList.add('is-open');
        (list.querySelector('.active') || list.firstElementChild).focus({ preventScroll: true });
      });
    });
  });

  function blockBackgroundScroll(event, delta) {
    const inside = list.contains(event.target);
    const canScroll = inside && (
      (delta < 0 && list.scrollTop > 0) ||
      (delta > 0 && list.scrollTop + list.clientHeight < list.scrollHeight - 1)
    );
    if (!canScroll) event.preventDefault();
  }

  modal.addEventListener('wheel', event => blockBackgroundScroll(event, event.deltaY), { passive: false });

  let touchY = 0;

  modal.addEventListener('touchstart', event => {
    touchY = event.touches[0]?.clientY || 0;
  }, { passive: true });

  modal.addEventListener('touchmove', event => {
    const y = event.touches[0]?.clientY || 0;
    blockBackgroundScroll(event, touchY - y);
    touchY = y;
  }, { passive: false });

  modal.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key) && !list.contains(event.target)) event.preventDefault();
  });

  modal.querySelector('.select-modal-close').addEventListener('click', close);

  modal.addEventListener('click', e => {
    if (e.target === modal) close();
  });

  modal.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }

    if (e.key === 'Tab') {
      const items = [...modal.querySelectorAll('button')];
      const first = items[0], last = items.at(-1);

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.querySelector('#employee-form').addEventListener('submit', e => {
    e.preventDefault();
    updateNextButton();

    if (!document.querySelector('#employee-form').reportValidity()) return;

    if (!/^[A-Za-z0-9]+$/.test(employeeNumber.value)) {
      employeeNumber.focus();
      return;
    }

    if (!document.querySelector('#company-selection').value) {
      document.querySelector('#form-error').hidden = false;
      trigger.focus();
      return;
    }

    document.querySelector('#benefits-modal').showModal();
  });
}

document.querySelector('#back')?.addEventListener('click', () => {
  if (history.length > 1) history.back();
});

const benefitsModal=document.querySelector('#benefits-modal');
benefitsModal.querySelector('.dialog-close').addEventListener('click',()=>benefitsModal.close());
benefitsModal.addEventListener('click',e=>{if(e.target===benefitsModal){const r=benefitsModal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)benefitsModal.close();}});
benefitsModal.addEventListener('close',()=>document.querySelector('button[form="employee-form"]').focus());
// Placeholder destinations are intentionally reserved for IT integration.
document.querySelectorAll('[data-it-link]').forEach(link=>link.addEventListener('click',event=>{if(link.getAttribute('href')==='#')event.preventDefault();}));
document.querySelectorAll('.qa-list button').forEach(button=>button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));document.getElementById(button.getAttribute('aria-controls')).hidden=expanded;button.querySelector('.toggle').textContent=expanded?'+':'−';}));

function updateCompanyHeader(){const y=window.scrollY;document.querySelector('.header').classList.toggle('sType',y>100);const top=document.querySelector('.topBtn');top.style.transform=y>100?'matrix(1,0,0,1,0,0)':'matrix(1,0,0,1,0,400)';top.style.opacity=y>100?'1':'0';}window.addEventListener('scroll',updateCompanyHeader,{passive:true});updateCompanyHeader();

const backToTop=document.querySelector('.topBtn a');
backToTop.addEventListener('click',function(event){event.preventDefault();window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});});

// Mobile-only notice accordion; preserve full desktop notice text.
(function initNoticeAccordion(){
  const media=window.matchMedia('(max-width:767px)');
  const button=document.querySelector('#notice-toggle');
  const heading=document.querySelector('#notice-heading');
  const content=document.querySelector('#notice-content');
  let mobileExpanded=false;
  function updateNotice(){
    const expanded=!media.matches||mobileExpanded;
    button.hidden=!media.matches;
    heading.hidden=media.matches;
    content.hidden=!expanded;
    button.setAttribute('aria-expanded',String(expanded));
    button.querySelector('.toggle').textContent=expanded?'−':'+';
  }
  button.addEventListener('click',()=>{mobileExpanded=!mobileExpanded;updateNotice();});
  media.addEventListener('change',updateNotice);
  updateNotice();
})();
