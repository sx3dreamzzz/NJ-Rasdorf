
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
 if(btn&&nav)btn.addEventListener('click',()=>nav.classList.toggle('open'));
 const modal=document.querySelector('.modal-backdrop');
 if(modal&&!sessionStorage.getItem('norma-popup-dismissed')){
   setTimeout(()=>modal.classList.add('show'),900);
 }
 document.querySelectorAll('[data-close-modal]').forEach(el=>el.addEventListener('click',()=>{
   modal?.classList.remove('show');sessionStorage.setItem('norma-popup-dismissed','1');
 }));
 modal?.addEventListener('click',e=>{if(e.target===modal){modal.classList.remove('show');sessionStorage.setItem('norma-popup-dismissed','1')}});
});

// Enable submissions only after a private form service has been configured.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-memorial-form]').forEach(form => {
    const endpoint = window.MEMORIAL_FORM_ENDPOINTS?.[form.dataset.memorialForm];
    const fieldset = form.querySelector('fieldset');
    const message = form.nextElementSibling;
    let url;
    try { url = new URL(endpoint); } catch {}
    if (!url || url.protocol !== 'https:') {
      form.addEventListener('submit', event => event.preventDefault());
      return;
    }
    form.action = url.href;
    fieldset.disabled = false;
    if (message?.dataset.readyMessage) message.textContent = message.dataset.readyMessage;
    if (form.dataset.memorialForm === 'stay-connected') {
      const explanation = form.previousElementSibling;
      if (explanation) explanation.textContent = 'Get notified when new information is shared or changed on this website. Enter your email to receive family correspondence and memorial updates.';
    }
  });
  const modal = document.querySelector('.modal-backdrop');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal?.classList.contains('show')) {
      modal.querySelector('[data-close-modal]').click();
    }
  });
});
