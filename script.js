// Year
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  // Intersection Observer for fadeUp animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fadeUp').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });

  // Gallery filter pills
  document.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });
});

// Form submission → WhatsApp
function submitForm(e, form) {
  e.preventDefault();
  const name    = form.name?.value || '';
  const phone   = form.phone?.value || '';
  const city    = form.city?.value || '';
  const type    = form.type?.value || form.service?.value || '';
  const date    = form.date?.value || '';
  const budget  = form.budget?.value || '';
  const message = form.message?.value || '';

  const text = [
    `*New Enquiry – Hari Om Digital & Events*`,
    `👤 Name: ${name}`,
    `📞 Phone: ${phone}`,
    city   ? `📍 City: ${city}` : '',
    type   ? `🎉 Service: ${type}` : '',
    date   ? `📅 Date: ${date}` : '',
    budget ? `💰 Budget: ${budget}` : '',
    message ? `📝 Message: ${message}` : '',
  ].filter(Boolean).join('\n');

  window.open(`https://wa.me/919214411463?text=${encodeURIComponent(text)}`, '_blank');
  form.reset();
  showToast('Enquiry sent via WhatsApp! ✅');
}

// Toast notification
function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position:'fixed', bottom:'90px', right:'22px', zIndex:'999',
    background:'linear-gradient(135deg,#e91e8c,#ff6b2b)',
    color:'#fff', padding:'12px 20px', borderRadius:'14px',
    fontWeight:'600', fontSize:'14px',
    boxShadow:'0 4px 20px rgba(233,30,140,.4)',
    fontFamily:"'Plus Jakarta Sans',sans-serif",
    transition:'opacity .4s',
  });
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; setTimeout(()=>t.remove(),400); }, 3000);
}
