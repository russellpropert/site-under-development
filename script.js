document.addEventListener('wheel', (event) => {
  event.preventDefault();
}, { passive: false });

document.addEventListener('touchmove', (event) => {
  event.preventDefault();
}, { passive: false });
