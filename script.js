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
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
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
  function setBusinessType(type){
    toggleBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.type === type));
    document.querySelectorAll('[data-form-link]').forEach(link => {
      link.href = FORM_LINKS[type] || FORM_LINKS.clinic;
    });
  }
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => setBusinessType(btn.dataset.type));
  });
  setBusinessType('clinic');
}
