import { useEffect } from 'react';

// Utility hook to animate elements on scroll (fade-in/slide-up)
export function useScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    const observer = new window.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );
    elements.forEach((el) => {
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}