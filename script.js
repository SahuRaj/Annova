const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  });
},{threshold:0.2, rootMargin:'0px 0px -8% 0px'});

document.querySelectorAll('.reveal, .hl-mark, .hl-underline').forEach((el, i)=>{
  el.style.transitionDelay = (i % 6) * 0.06 + 's';
  io.observe(el);
});

const contactForm = document.getElementById('contactForm');
if(contactForm){
  const QUICK_ENQUIRY_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSeXw_bPaI1Op6D4e2AQ1bSrECCqoK2auBVt5YebsP_Wyme4dQ/formResponse';
  const QUICK_ENQUIRY_FIELDS = {
    name: 'entry.1231329635',
    email: 'entry.1688579242',
    phone: 'entry.1954587793',
    message: 'entry.511086181'
  };

  contactForm.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const phoneRaw = document.getElementById('cf-phone').value.trim();
    const phone = phoneRaw ? ('+91 ' + phoneRaw) : '';
    const message = document.getElementById('cf-message').value.trim();

    const body = new URLSearchParams();
    body.append(QUICK_ENQUIRY_FIELDS.name, name);
    body.append(QUICK_ENQUIRY_FIELDS.email, email);
    body.append(QUICK_ENQUIRY_FIELDS.phone, phone);
    body.append(QUICK_ENQUIRY_FIELDS.message, message);

    // Google Forms' endpoint doesn't send CORS headers back, so the response is
    // opaque in no-cors mode — we can't read a real success/failure status from it.
    // We fire the request and show our own confirmation regardless.
    fetch(QUICK_ENQUIRY_ACTION, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString()
    }).catch(function(err){
      console.error('Quick enquiry submission failed to send:', err);
    });

    document.getElementById('formSuccess').hidden = false;
    contactForm.reset();
  });
}

// Clinic / Restaurant pricing-page toggle — swaps which Google Form the CTA buttons open
const FORM_LINKS = {
  clinic: 'https://docs.google.com/forms/d/e/1FAIpQLSdjWSrfTY5QRB2N1PJj59qJvX8Vd2K88EwcQc5lSy1mrbSjVw/viewform',
  restaurant: 'https://docs.google.com/forms/d/e/1FAIpQLSdM9FFIGuoNzDrbdvuuonrv7TlzR9oSjZqAYNk6dB0nIdBR1A/viewform'
};

const toggleBtns = document.querySelectorAll('.toggle-btn');
if(toggleBtns.length){
  const pricingSection = document.getElementById('pricing');
  const typeLabels = document.querySelectorAll('[data-type-label]');
  const modeIcons = document.querySelectorAll('[data-mode-icon]');
  const targetTypeSpans = document.querySelectorAll('.form-target-type');
  const TYPE_NAME_SINGULAR = { clinic: 'Clinic', restaurant: 'Restaurant' };
  const MODE_ICONS = { clinic: '🩺', restaurant: '🍴' };

  function setBusinessType(type){
    toggleBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.type === type));
    document.querySelectorAll('[data-form-link]').forEach(link => {
      link.href = FORM_LINKS[type] || FORM_LINKS.clinic;
    });
    if(pricingSection){
      pricingSection.classList.remove('type-clinic', 'type-restaurant');
      pricingSection.classList.add('type-' + type);
    }
    typeLabels.forEach(el => { el.textContent = TYPE_NAME_SINGULAR[type] || TYPE_NAME_SINGULAR.clinic; });
    modeIcons.forEach(el => { el.textContent = MODE_ICONS[type] || MODE_ICONS.clinic; });
    targetTypeSpans.forEach(el => { el.textContent = TYPE_NAME_SINGULAR[type] || TYPE_NAME_SINGULAR.clinic; });
  }
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => setBusinessType(btn.dataset.type));
  });
  setBusinessType('clinic');
}
