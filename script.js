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
