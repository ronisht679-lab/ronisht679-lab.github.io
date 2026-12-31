const button = document.getElementById('menu');
const links = document.getElementById('navLinks');
button.addEventListener('click',()=>{
  const isOpen=links.classList.toggle('open');
  button.setAttribute('aria-expanded', String(isOpen));
  button.textContent=isOpen?'✕':'☰';
});
links.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  links.classList.remove('open');
  button.setAttribute('aria-expanded','false');
  button.textContent='☰';
}));
document.getElementById('year').textContent=new Date().getFullYear();
