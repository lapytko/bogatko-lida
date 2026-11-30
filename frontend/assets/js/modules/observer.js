export function initObserver() {
  const rvElements = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('vid');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    rvElements.forEach((el) => io.observe(el));
  } else {
    rvElements.forEach((el) => el.classList.add('vid'));
  }
}