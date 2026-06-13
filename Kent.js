// LIGHTBOX FUNCTION
function openLightbox(element) {
  const imgSrc = element.querySelector('img').src;
  document.getElementById('lightboxImg').src = imgSrc;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent scroll
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = 'auto';
}

// Close with ESC key
document.addEventListener('keydown', function(e) {
  if(e.key === 'Escape') closeLightbox();
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ 
      behavior: 'smooth' 
    });
  });
});